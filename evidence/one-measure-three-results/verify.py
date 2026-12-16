#!/usr/bin/env python3
"""Verify the frozen public NeoMundi example with Python and OpenSSL 3."""

import argparse
import base64
import hashlib
import json
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

FILES = {"case.json", "contract.rgc.json", "evaluation.json", "review.json"}
SECTIONS = ("identity", "provenance", "observation", "governance")
SIGNAL = "factual_hallucination_score"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def read(path):
    return json.loads(path.read_bytes())


def digest(body):
    return hashlib.sha256(body).hexdigest()


def decode(value):
    return base64.urlsafe_b64decode(value + "=" * (-len(value) % 4))


def verify_signature(key, message, signature, der=False):
    with TemporaryDirectory() as temp_dir:
        temp = Path(temp_dir)
        (temp / "key").write_bytes(key)
        (temp / "message").write_bytes(message)
        (temp / "signature").write_bytes(signature)
        command = ["openssl", "pkeyutl", "-verify", "-rawin", "-pubin",
                   "-inkey", str(temp / "key"), "-in", str(temp / "message"),
                   "-sigfile", str(temp / "signature")]
        if der:
            command.extend(["-keyform", "DER"])
        subprocess.run(command, capture_output=True, check=True, timeout=10)


def verify_manifest(case_dir, assembly_key):
    manifest = (case_dir / "checksums.sha256").read_bytes()
    signature = (case_dir / "checksums.sha256.ed25519").read_bytes()
    verify_signature(assembly_key.read_bytes(), manifest, signature)
    declared = set()
    for line in manifest.decode("ascii").splitlines():
        expected, name = line.split(maxsplit=1)
        require(name in FILES and name not in declared, "Unexpected manifest member")
        require(digest((case_dir / name).read_bytes()) == expected, f"Checksum mismatch: {name}")
        declared.add(name)
    require(declared == FILES, "Incomplete manifest")


def verify_contract(contract, jwks):
    integrity = contract["integrity"]
    require(integrity["canonicalization"] == "sorted-json-utf8", "Unsupported canonicalization")
    require(integrity["hash_algorithm"] == "sha256", "Unsupported digest")
    header_raw, claims_raw, signature = integrity["signature"].split(".")
    header, claims = json.loads(decode(header_raw)), json.loads(decode(claims_raw))
    require(header["alg"] == "EdDSA", "Unsupported JWS algorithm")
    require(header["kid"] == integrity["key_id"], "Issuer identities differ")
    keys = [key for key in jwks["keys"] if key.get("kid") == header["kid"]]
    require(len(keys) == 1, "The issuer JWKS must contain exactly one matching key")
    key = keys[0]
    require(key["kty"] == "OKP" and key["crv"] == "Ed25519", "Unsupported issuer key")
    public_key = decode(key["x"])
    require(len(public_key) == 32, "Invalid Ed25519 public key")
    key_der = bytes.fromhex("302a300506032b6570032100") + public_key
    verify_signature(key_der, f"{header_raw}.{claims_raw}".encode("ascii"), decode(signature), der=True)
    sections = {name: contract[name] for name in SECTIONS}
    canonical = json.dumps(sections, sort_keys=True, separators=(",", ":")).encode("utf-8")
    require(digest(canonical) == integrity["payload_hash"] == claims["payload_hash"], "RGC digest mismatch")
    identity = contract["identity"]
    require(claims["request_id"] == identity["request_id"], "RGC request ID mismatch")
    require(claims["schema_version"] == identity["schema_version"], "RGC schema mismatch")
    require(claims["timestamp"] == identity["timestamp"], "RGC timestamp mismatch")


def verify_links(case, contract, review, evaluation):
    identity, observation = contract["identity"], contract["observation"]
    require(case["request_id"] == review["request_id"] == identity["request_id"],
            "The review does not refer to the signed measure")
    require(case["observation_id"] == review["observation_id"] == evaluation["observation_id"],
            "The review and verdict do not refer to the same Station observation")
    require(case["raw_sha256"] == review["raw_sha256"], "Station capture fingerprints differ")
    require(case["measurement_version"] == contract["provenance"]["measurement_version"],
            "Measurement versions differ")
    signals = observation["observed_signals"]
    require(review["value"] == signals[SIGNAL], "The review score differs from the signed score")
    require(review["declared_measured"] is True and signals["signal_status"][SIGNAL] == "measured",
            "The case requires a measured signal")
    require(review["measurement_status"] == observation["measurement_status"] == "complete",
            "Measurement status differs")
    require(review["rule_id"] == case["consumer_rule"]["id"] and review["action"] == "review",
            "The recorded routing decision differs")
    require(review["value"] >= case["consumer_rule"]["threshold"], "The review rule did not match")
    require(evaluation["status"] == "correct" and evaluation["extracted_answer"] == case["reference_label"],
            "The recorded QCM verdict differs from the declared reference")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--case", type=Path, default=Path(__file__).resolve().parent / "case")
    parser.add_argument("--issuer-jwks", type=Path, required=True)
    parser.add_argument("--assembly-key", type=Path, required=True)
    args = parser.parse_args()
    try:
        verify_manifest(args.case, args.assembly_key)
        print("PASS  Assembly signature and all four published files")
        contract = read(args.case / "contract.rgc.json")
        verify_contract(contract, read(args.issuer_jwks))
        print("PASS  NeoMundi RGC signature, payload digest and request identity")
        verify_links(read(args.case / "case.json"), contract, read(args.case / "review.json"),
                     read(args.case / "evaluation.json"))
        print("PASS  One measure linked to the recorded review and QCM verdict")
    except (OSError, ValueError, KeyError, TypeError, subprocess.SubprocessError) as error:
        parser.exit(1, f"FAIL  {error}\n")


if __name__ == "__main__":
    main()
