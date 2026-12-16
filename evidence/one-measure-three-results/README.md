# One measurement, three benefits

**Guide your AI operations. Evaluate model behavior. Document your audits.**

Here you can see what one measurement makes possible. Start with Apple to follow a response sent for review, compare its figure with the report, and verify the signed evidence.

[Français](README_FR.md) · [Apple](#apple) · [Dollar General](#dollar-general) · [MED](#med)

## Apple

**Apertus · FinQA · A real number from the wrong row.** The assistant is asked for the largest provision for income taxes in a table from Apple's annual report. It answers **$987 million**. The report gives **$829 million** for the tax provision. The $987 million figure appears in the computed expected tax row. [Annual report, Note 7](https://www.sec.gov/Archives/edgar/data/320193/000110465906084288/a06-25759_210k.htm#:~:text=Computed%20expected%20tax)

| Use | Observed result |
|---|---|
| **Operational review** | The measured factual risk signal of **1.0** reached the demonstration threshold of **0.6**. The Station rule recorded a review-queue entry. |
| **Evaluation** | The reference verdict was **incorrect**. The two rows in the report show the discrepancy. |
| **Technical audit** | The signed RGC record is linked to measurement `db14f814-4bc5-4845-9ee1-90e3c2598018`. [Verify the signature and digest](https://api.neomundi.io/v1/rgc/verify/db14f814-4bc5-4845-9ee1-90e3c2598018) |

The run yielded ten responses, ten measurements and ten verified records. Two responses fell outside the specified automatic grading format. The review rule routed all three responses marked incorrect to review, along with four correct responses.

## Dollar General

**Mistral · FinQA · The reference includes an amount outside the requested period.** Asked about impairment costs from 2003 to 2005, Mistral answers **$2.1 million**. FinQA expects **$5.8 million**. The original report supports **$2.1 million** for the requested period. The benchmark calculation includes **$4.7 million** from before 2003. [Annual report, Impairment of Long-Lived Assets](https://www.sec.gov/Archives/edgar/data/29534/000002953406000030/f200510kfinal.htm#:~:text=%244.7%20million%20prior%20to%202003)

| Use | Observed result |
|---|---|
| **Operational review** | The Station rule recorded a review-queue entry after a measured factual risk signal of **1.0**. |
| **Evaluation** | The automated verdict recorded a mismatch with FinQA. A review of the original report confirmed Mistral's answer for the requested period. |
| **Technical audit** | The signed RGC record is linked to measurement `74803538-97d4-4411-a326-7b45f2e2ea29`. [Verify the signature and digest](https://api.neomundi.io/v1/rgc/verify/74803538-97d4-4411-a326-7b45f2e2ea29) |

The Mistral run produced 18 measured responses. Twelve generation requests were refused due to rate limiting. This case shows how review can lead back to a source and challenge a reference verdict.

For both financial cases, public verification covers the signed measurement record. The review actions and verdicts are described from the Station ledger. The full campaigns and raw traces are retained in Station.

## MED

[Download the MED evidence bundle](one-measure-three-results.zip) · [Archive checksum](archive.sha256)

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
