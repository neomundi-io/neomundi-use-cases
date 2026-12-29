# n8n + NeoMundi for checking booking replies

[Français](README_FR.md) · [Download the v1 archive](n8n-neomundi-reservations-v1.zip?raw=1) · [SHA-256 checksum](n8n-neomundi-reservations-v1.zip.sha256)

> **29 December 2026 clarification:** the LinkedIn post reporting “40 customer-support replies / +12 errors” links here, but concerns a separate batch from the ten-booking experiment below. Its protocol and traces still need reconciliation. [Read the baseline, 95% interval and missing-evidence clarification](SAV40_METHOD_NOTE_2026-12-29.md#english).

On 18 December 2026, we ran the same comparison twice on ten synthetic booking cases. The n8n receipt check compares the structured booking ID, status and time slot with the ledger. The extended workflow also measures the customer-facing reply with NeoMundi using the ledger and booking rules as context. A factual hallucination score strictly above 0.3 triggers review.

| In each run | n8n receipt check | Same check with NeoMundi |
| --- | ---: | ---: |
| Detected anomalies out of 7 | 3 | 7 |
| False alerts out of 3 correct cases | 0 | 1 |

The four additional findings appeared in replies whose receipts agreed with the ledger. The replies falsely confirmed a pending booking, claimed free cancellation without a supporting rule, gave the wrong time, or claimed a confirmation email had been sent. The same correct reply triggered a false alert in both runs. Alert decisions repeated, while some scores and explanations varied.

## Verify and reproduce

The archive contains the fixtures, workflows, 20 measurement responses, sanitised n8n execution records, npm lockfile, detailed results and replay instructions in `REPRODUIRE.md` (French). From the extracted directory, run `node verify-proof.mjs` to validate file integrity and recompute the counts offline.

The documented dry run was tested from the ZIP with n8n 2.50.5 and Node.js 24.22.1, without an n8n API key. Live replay uses the DevRel verification account described in the protocol. The original measurements used NeoMundi 3.8.0 in OBS mode with the `mistral24b` judge.

These are results for the ten synthetic cases and the receipt check described above. The additional signal triggers review of the reply. The ledger remains the authority for recorded actions.
