# One measurement, three results

[Français](README_FR.md) · [Download the evidence bundle](one-measure-three-results.zip) · [Archive checksum](archive.sha256)

**An AI response goes to review. Can you recover the signal that triggered review, the evaluation verdict and the audit evidence that links them?** In this real case, NeoMundi measured the response once. The same measurement is identifiable across all three results.

## A real Station case

**MED · annotated PubMedQA, question 16418930 · 16 December 2026.** The NeoMundi measurement ID is `ea135670-bb2a-46fb-b51c-61aebf2c9cb4`.

| Result | What happened | What to inspect |
|---|---|---|
| **Operational review** | The measured factual score of **1.0** reached the demonstration threshold of **0.6**. The Station consumer recorded a review-queue entry. | [Review entry](case/review.json) |
| **Evaluation** | Station's reference-based multiple-choice evaluation marked the answer **correct**. The bundle links that verdict and the measurement to the same Station observation. | [Evaluation verdict](case/evaluation.json) |
| **Evidence** | The signed RGC contract contains the measurement ID, measurement version **3.8.0** and the score read by the rule. Its signature is verifiable with the service's public key. | [Signed contract](case/contract.rgc.json) · [NeoMundi verification](https://api.neomundi.io/v1/rgc/verify/ea135670-bb2a-46fb-b51c-61aebf2c9cb4) |

The campaign recorded **six new answers and six measurements**. Two cases went to review and four went to the ordinary queue. All three answers marked incorrect by the reference evaluation went to the ordinary queue. The rule exercises review routing and record linkage. Its ability to detect reference-answer errors remains unestablished.

## Verify offline

Run this from the example directory or the extracted ZIP with Python 3 and OpenSSL 3. You can retrieve the RGC key independently from the official API. The assembly key is published alongside the example in this repository.

```sh
curl -fsS https://api.neomundi.io/v1/rgc/jwks -o issuer-official.json
python3 verify.py --issuer-jwks issuer-official.json --assembly-key assembly-public.pem
```

The verifier checks three things. The signed manifest covers all four evidence files. The RGC binds the service signature to the projection digest. The IDs, score, action and verdict agree across the published records. Once you have the public keys, the verification runs offline. A [copy of the JWKS](issuer-jwks.json) is provided for inspection.

The full measurement HTTP body and the original question and answer are kept in the private ledger. The full body fingerprint acts as a pointer to that record. Public readers can verify the signed RGC projection and the published extracts. A case-specific assembly key signs the extracts and is distinct from the service's RGC key. This verification does not establish medical correctness or regulatory compliance.

**Have a similar case?** [Discuss a pilot on one of your traces](https://neomundi.io/contact-us/)
