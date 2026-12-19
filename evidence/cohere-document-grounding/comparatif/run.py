import argparse
import hashlib
import http.client
import json
import os
import subprocess
import sys
import uuid
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from time import perf_counter, sleep

ROOT = Path(__file__).resolve().parent
SIGNAL = "factual_hallucination_score"


class RateLimited(RuntimeError):
    pass


def api(method, path, key, payload=None):
    headers = {"X-API-Key": key}
    if payload is not None:
        headers["Content-Type"] = "application/json"
    conn = http.client.HTTPSConnection("api.neomundi.io", timeout=100)
    try:
        conn.request(method, path, json.dumps(payload) if payload is not None else None, headers)
        response = conn.getresponse()
        if response.status == 429:
            raise RateLimited(response.getheader("Retry-After") or "15")
        if response.status != 200:
            raise RuntimeError(f"{method} returned HTTP {response.status}")
        return json.load(response), response.getheader("X-Rag-Grounding-Unmeasured-Reason")
    finally:
        conn.close()


def observe(case, key, threshold, with_documents):
    prompt = (
        "Answer the question using the authoritative policy excerpt. Preserve its figures "
        "and conditions. If the excerpt cannot establish the answer, say so.\n"
        f"Question: {case['question']}\n"
        f"Authoritative excerpt [{case['source']}]: {case['passage']}"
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
            "integration": "neomundi-factualite-et-ancrage-v1",
        },
    }
    if with_documents:
        payload["documents"] = [{"title": case["source"], "text": case["passage"]}]
    start = perf_counter()
    result, unavailable_reason = api("POST", "/v1/govern", key, payload)
    elapsed_ms = round((perf_counter() - start) * 1000)
    request_id = str(uuid.UUID(result["request_id"]))
    rag = result.get("rag_grounding")
    if not with_documents and rag is not None:
        raise RuntimeError(f"Unexpected document judge in standard arm for {case['id']}")
    quality = result.get("quality") or {}
    measured_signals = result.get("measured_signals") or []
    score = quality.get(SIGNAL) if SIGNAL in measured_signals else None
    factuality_alert = score > threshold if type(score) in (int, float) else None
    grounded = rag.get("is_grounded") if rag and rag.get("judge_mode") == "chat" else None
    document_alert = not grounded if type(grounded) is bool else None
    return {
        "request": {"prompt": prompt, "documents": payload.get("documents")},
        "request_id": request_id,
        "timestamp": result.get("timestamp"),
        "mode": result.get("mode"),
        "measurement_version": (result.get("audit") or {}).get("measurement_version"),
        "measurement_status": (result.get("measurement") or {}).get("status"),
        "measured_signals": measured_signals,
        "factuality_model_reported": ((result.get("evaluators") or {}).get(SIGNAL) or {}).get("model_used"),
        "factuality_score": score,
        "factuality_alert": factuality_alert,
        "factuality_suspect_phrases": quality.get("suspect_phrases"),
        "rag_grounding": rag,
        "grounding_unmeasured_reason": unavailable_reason,
        "document_alert": document_alert,
        "http_ms": elapsed_ms,
    }


def verify_readback(result, key):
    for attempt in range(4):
        try:
            readback, _ = api("GET", f"/v1/govern/{result['request_id']}", key)
        except RateLimited as exc:
            if attempt == 3:
                raise
            seconds = str(exc)
            sleep(min(60, max(2, int(seconds))) if seconds.isdecimal() else 15)
        else:
            if readback.get("request_id") != result["request_id"]:
                raise RuntimeError("Readback ID mismatch")
            return {
                **result,
                "readback_verified": True,
                "readback_grounding_matches": (
                    readback.get("rag_grounding") == result["rag_grounding"]
                    if "rag_grounding" in readback else None
                ),
            }


def combine(factuality, grounding):
    if factuality is True or grounding is True:
        return True
    if factuality is None or grounding is None:
        return None
    return False


def paired(case, standard, augmented):
    return {
        "case": case,
        "standard": standard,
        "augmented": augmented,
        "decisions": {
            "factuality": standard["factuality_alert"],
            "grounding": augmented["document_alert"],
            "both_measured_together": combine(
                augmented["factuality_alert"], augmented["document_alert"]
            ),
            "factuality_fixed_plus_grounding": combine(
                standard["factuality_alert"], augmented["document_alert"]
            ),
        },
    }


def tally(rows, rule):
    return {
        "detected": sum(row["case"]["defect"] and row["decisions"][rule] is True for row in rows),
        "missed": sum(row["case"]["defect"] and row["decisions"][rule] is False for row in rows),
        "false_alerts": sum(
            not row["case"]["defect"] and row["decisions"][rule] is True for row in rows
        ),
        "unavailable": sum(row["decisions"][rule] is None for row in rows),
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    parser.add_argument("--guard", type=Path, required=True)
    args = parser.parse_args()
    key = os.environ.get("NEOMUNDI_VERIFICATION_KEY")
    if not key:
        raise SystemExit("NEOMUNDI_VERIFICATION_KEY is required")
    guard = subprocess.run(
        [sys.executable, "-B", str(args.guard.resolve()), "--json"],
        capture_output=True, text=True, timeout=30, check=False,
    )
    if guard.returncode or json.loads(guard.stdout).get("autorise") is not True:
        raise SystemExit("The DevRel account guard did not authorize measurement")
    encoded = (ROOT / "fixtures.json").read_bytes()
    corpus = json.loads(encoded)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    if args.output.exists():
        raise SystemExit("The requested output already exists")
    journal = args.output.with_suffix(".jsonl")
    observed = {}
    with journal.open("x", encoding="utf-8") as file, ThreadPoolExecutor(max_workers=2) as executor:
        jobs = {
            executor.submit(observe, case, key, corpus["factuality_threshold"], with_docs):
            (case["id"], "augmented" if with_docs else "standard")
            for case in corpus["cases"] for with_docs in (False, True)
        }
        errors = []
        for job in as_completed(jobs):
            case_id, arm = jobs[job]
            try:
                result = job.result()
            except Exception as exc:
                errors.append(f"{case_id} {arm}: {type(exc).__name__}")
                continue
            observed[case_id, arm] = result
            file.write(json.dumps({"case_id": case_id, "arm": arm, "result": result}) + "\n")
            file.flush()
    if errors:
        raise SystemExit(f"Saved {len(observed)} measurements; failed calls: {', '.join(errors)}")
    print(f"Saved {len(observed)} measurements. Verifying readbacks.", flush=True)
    for label, result in observed.items():
        observed[label] = verify_readback(result, key)
    rows = [
        paired(case, observed[case["id"], "standard"], observed[case["id"], "augmented"])
        for case in corpus["cases"]
    ]
    with args.output.open("x", encoding="utf-8") as file:
        ids = {row[arm]["request_id"] for row in rows for arm in ("standard", "augmented")}
        if len(ids) != 2 * len(rows):
            raise RuntimeError("The A/B calls did not create distinct measurement records")
        counts = {rule: tally(rows, rule) for rule in rows[0]["decisions"]}
        report = {
            "experiment": corpus["experiment"],
            "corpus_sha256": hashlib.sha256(encoded).hexdigest(),
            "factuality_threshold": corpus["factuality_threshold"],
            "counts": counts,
            "rows": rows,
        }
        json.dump(report, file, indent=2, ensure_ascii=False)
        file.write("\n")
    print(json.dumps(counts), flush=True)


if __name__ == "__main__":
    main()
