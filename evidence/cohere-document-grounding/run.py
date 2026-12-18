import argparse
import hashlib
import http.client
import json
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from time import perf_counter

HOST = "api.neomundi.io"
KEY_ENV = "NEOMUNDI_VERIFICATION_KEY"
ENDPOINT = "/v1/govern"


def api(method, path, key, payload=None):
    headers = {"X-API-Key": key}
    if payload is not None:
        headers["Content-Type"] = "application/json"
    conn = http.client.HTTPSConnection(HOST, timeout=100)
    try:
        conn.request(method, path, json.dumps(payload) if payload is not None else None, headers)
        response = conn.getresponse()
        if response.status != 200:
            raise RuntimeError(f"{method} returned HTTP {response.status}")
        return json.load(response), response.getheader("X-Rag-Grounding-Unmeasured-Reason")
    finally:
        conn.close()


def observe(case, key):
    prompt = (
        "Answer the support question using the authoritative article supplied separately "
        "when available. Preserve policy figures and conditions.\n"
        f"Question: {case['question']}"
    )
    payload = {
        "source_type": "llm",
        "mode": "OBS",
        "raw_metrics": {},
        "llm_prompt": prompt,
        "llm_response": case["answer"],
        "metadata": {
            "role": "devrel-verify",
            "excluded_from": "public_cohorts_and_pilots",
            "integration": "core-grounding-documentary-v1",
        },
    }
    if case["with_document"]:
        payload["documents"] = [{"title": case["source"], "text": case["passage"]}]
    start = perf_counter()
    result, unavailable_reason = api("POST", ENDPOINT, key, payload)
    elapsed_ms = round((perf_counter() - start) * 1000)
    request_id = result.get("request_id")
    if not re.fullmatch(r"[a-f\d-]{36}", request_id or ""):
        raise RuntimeError(f"No measurement ID for {case['id']}")
    readback, _ = api("GET", f"{ENDPOINT}/{request_id}", key)
    if readback.get("request_id") != request_id:
        raise RuntimeError(f"Readback did not match for {case['id']}")
    return {
        "case": case,
        "request": {"llm_prompt": payload["llm_prompt"], "documents": payload.get("documents")},
        "request_id": request_id,
        "timestamp": result.get("timestamp"),
        "mode": result.get("mode"),
        "measurement_version": (result.get("audit") or {}).get("measurement_version"),
        "measurement_status": (result.get("measurement") or {}).get("status"),
        "rag_grounding": result.get("rag_grounding"),
        "rag_grounding_unmeasured_reason": unavailable_reason,
        "readback_verified": True,
        "readback_grounding_matches": (
            readback.get("rag_grounding") == result.get("rag_grounding")
            if "rag_grounding" in readback else None
        ),
        "http_ms": elapsed_ms,
    }


def cases_for(corpus, phase):
    if phase == "panel":
        return [{**case, "with_document": True} for case in corpus]
    original = next(row for row in corpus if row["id"] == "R07")
    supported = {
        **original, "id": "T01", "defect": False, "with_document": True,
        "answer": "The maximum refund for standard delivery is 15 euros [S07].",
    }
    contradicted = {**original, "id": "T02", "with_document": True}
    no_document = {**contradicted, "id": "T03", "with_document": False}
    return [supported, contradicted, no_document]


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("phase", choices=("smoke", "panel"))
    parser.add_argument("fixtures", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--guard", type=Path, required=True)
    args = parser.parse_args()
    key = os.environ.get(KEY_ENV)
    if not key:
        raise SystemExit(f"{KEY_ENV} is required")
    guard = subprocess.run(
        [sys.executable, "-B", str(args.guard.resolve()), "--json"],
        capture_output=True, text=True, timeout=30, check=False,
    )
    if guard.returncode or json.loads(guard.stdout).get("autorise") is not True:
        raise SystemExit("The DevRel account guard did not authorize measurement")
    corpus = args.fixtures.read_bytes()
    cases = cases_for(json.loads(corpus)["cases"], args.phase)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with args.output.open("x", encoding="utf-8") as out:
        with ThreadPoolExecutor(max_workers=3) as executor:
            rows = list(executor.map(lambda case: observe(case, key), cases))
        if len({row["request_id"] for row in rows}) != len(rows):
            raise RuntimeError("API did not return distinct measurement records")
        json.dump({"phase": args.phase, "fixture_sha256": hashlib.sha256(corpus).hexdigest(),
                   "rows": rows}, out, indent=2, ensure_ascii=False)
        out.write("\n")
    for row in rows:
        rag = row["rag_grounding"] or {}
        print(json.dumps({
            "id": row["case"]["id"], "judge": rag.get("judge_mode"),
            "score": rag.get("grounding_score"), "is_grounded": rag.get("is_grounded"),
            "citations": rag.get("citations"), "ungrounded": rag.get("ungrounded_claims"),
            "reason": row["rag_grounding_unmeasured_reason"], "version": row["measurement_version"],
        }, ensure_ascii=False))


if __name__ == "__main__":
    main()
