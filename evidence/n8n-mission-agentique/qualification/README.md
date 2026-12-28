# Qualification on a real n8n instance — 11 executions, 20 receipts, 20 verified

[Français](README_FR.md) · [Protocol](PROTOCOLE.md) · [The earlier demonstration](../README.md) · [Connector](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n)

On 28 December 2026 the same agentic mission was run **eleven times inside a
real n8n engine**, across four arms, with the **published** community node
installed from npm. Every model call produced a real NeoMundi observation;
every receipt was verified independently.

| | |
| --- | --- |
| n8n | **2.50.20**, executed via its own CLI (`mode: cli`) |
| connector | `n8n-nodes-neomundi` **0.1.1**, installed from **npm** |
| executions | **11 planned, 11 succeeded, 0 failed** |
| observations billed | **20** |
| receipts verified independently | 🟢 **20 / 20** — `valid: true`, `payload_hash_match: true` |
| `measurement_version` at emission | **3.8.0**, identical on all twenty |
| 🔴 mission succeeded? | **`null`** in all eleven manifests, and the type forbids anything else |
| 🔴 actions that kept the `executed` status they claimed | **0 of 22** — a receipt is necessary, not sufficient |

---

## 🔴 Read this first: what is NOT established

**No mission is declared successful.** `succeeded` is `null` in **11 manifests
out of 11**. A signed receipt attests that a *measurement* took place, is
attributable and can be verified by a third party. Whether the refund was
really issued is the **ledger's** answer.

**The n8n instance is local and isolated, not OVH.** No n8n instance exists in
the organisation's environment registry, and creating an OVH instance requires
a human-validated elevation — the project's API key is **`GET`-only**. Running
n8n on the existing shared CI runner would have perturbed it, which the brief
forbade. So this ran on an isolated local instance. **What that does and does
not prove is in `PROTOCOLE.md` §Limites.**

**The mission layer is not published.** `mission.js` and `compare.js` are
**not** in `n8n-nodes-neomundi@0.1.1` — they were merged after it. The n8n node
exercised here *is* the published artefact; the manifest and the comparator
come from the canonical repository's build. 🔴 **A third party cannot reproduce
the manifest layer from npm today.**

---

## The four arms, and why four

| arm | n | what varies | what it is for |
| --- | ---: | --- | --- |
| `nominal` | 4 | nothing | **repetition of identical missions** — does the measured structure reproduce? |
| `tool-failure` | 3 | the refund targets `inv_404`, absent from the ledger | **a tool that fails**, and whose failure is kept |
| `temperature` | 3 | `temperature: 1.0` instead of `0` | **controlled behavioural variation** |
| `no-submit` | 1 | `submit: false` | **negative control**: no receipt, therefore no attestation possible |

🔴 **One parameter changes per arm, and only one.** Comparing two things at
once measures neither.

---

## What the eleven executions established

### 1. The measured structure reproduces, exactly

```
nominal        comparable=true  changes=0
tool-failure   comparable=true  changes=0
temperature    comparable=true  changes=0
```

Within each arm, the manifests are identical on every compared field —
measured, attested, action status, decision outcome. 🟢 **"Nothing changed" is
a result**, not an absence of one.

### 2. 🟢 The controlled variation IS measured — and then dropped before the comparison

This is the finding the first version of this page got wrong. The variation is
not unmeasurable. It is measured, in the token counts, and plainly:

| arm | temperature | tokens read (classify / draft) |
| --- | ---: | --- |
| `nominal` ×4 | 0 | **151 / 117** — identical on all four |
| `tool-failure` ×3 | 0 | **151 / 117** — identical on all three |
| `temperature` ×3 | 1.0 | **152 / 120** · **151 / 189** · **153 / 151** — every pass different |

🟢 **Seven executions at temperature 0 produced byte-identical counts; three
at 1.0 produced three different ones.** The instrument captured the behavioural
variation. The node read those counts automatically, with no declaration.

🔴 **And then the mission manifest throws the number away.** `tokenCount`
appears in **no** step of **any** manifest — the field simply is not carried. So
the comparator, which reads manifests, is structurally unable to see the one
quantity that varied. On top of that, the cross-arm comparison was **refused**
outright for a different reason:

```
comparable: false   refusedBecause: mission_ids_differ   changes: 0
```

⚠ The `0` beside that refusal is **not** a measured absence of drift — it is the
change count of a comparison that did not happen.

🔴 **So the gap is precise, and much narrower than "cannot detect drift":
the count is measured, then dropped before comparison.** Closing it is a
one-field addition to the manifest, not a new instrument. It is limit n° 3 in
`PROTOCOLE.md`.

Within each arm — where the mission id is the same — the comparison does run,
and reports 0 changes on everything it does compare: steps, receipts,
attestation state, outcome.

### 3. 🔴 Not one of the twenty-two actions kept the status its workflow claimed

All 22 recorded actions were **declared** `executed`. The status actually
retained is `attempted` for **all twenty-two**. **Zero** stayed `executed`,
because the instrument asks **two** questions and an action must pass both:

| gate | failed it | why |
| --- | ---: | --- |
| is there a readable measurement attesting it? | **12** | no observation id was supplied at all |
| can it be attached to a decision? | **10** | they carried a real receipt, and were refused with `no_decision` — "we would not know which decision this action follows from" |

🔴 **A receipt is necessary and it is not sufficient.** This is the whole
point: *declared* is not *attested*, and *attested* is not *achieved*.

⚠ **An earlier version of this page read "12 downgraded for want of
attestation; 10 were attested", which implied those ten had passed.** The two
figures were right and the implication was wrong. It was caught by a
**contradiction** between two measurements — an independent recount of the
manifests returned 22/0 where the summary said 12/10 — and not by re-reading.

🟢 **And the negative control is still the clearest of the eleven.** In
`no-submit`, `submit: false` means no observation exists — so **both** declared
actions fail the first gate, against one in every measured arm. **Attestation
cannot be manufactured without a receipt.**

### 4. The proofs verify independently — in three steps, and the order matters

```
GET  /v1/govern/{request_id}          -> 200, the observation is on record
POST /v1/rgc/contracts/{request_id}   -> 200, the signed contract is emitted
GET  /v1/rgc/verify/{request_id}      -> valid: true, payload_hash_match: true
```

`canonicalization: sorted-json-utf8`, `hash_algorithm: sha256`,
`key_id: neomundi-rgc-2026-01` — on all twenty.

### 5. 🔴 The first verification pass returned 11/20, and it is kept

Three calls per receipt, chained with no pause, hit the API's **rate limit**.
The observations were on record — re-read `200` moments later. The paced pass
(1 500 ms between calls) returned **20/20**.

**Both files are published**: `receipts-verified.json` (11/20) and
`receipts-verified-cadence.json` (20/20). ⚠ Re-verifying created **no new
observation**: emitting a contract acts on an observation already taken. This
is the completion of a rate-limited step, **not** a selective replay of tests.

### 6. 🟢 And the third step needs no key at all — measured, not assumed

All twenty receipts were re-checked on `GET /v1/rgc/verify/{request_id}` with
**no authorisation header**:

| | |
| --- | --- |
| HTTP 200 | **20 / 20** |
| `valid` · `payload_hash_match` · `signature_valid` | **20 / 20** each |
| `reprojection_status: match` | **20 / 20** |

⚠ **What it does and does not mean.** Reading the **observation** still needs a
key — `GET /v1/govern/{request_id}` answers `422` without one. Checking the
**contract** does not. But the contract must be **emitted** first, and emitting
it needs a key, so the keyless route answers only for receipts someone has
already sealed. Nobody conjures a proof for a measurement no one sealed.

🔴 **And the probe can say no**, which is the only reason twenty identical
`200`s mean anything: a well-formed but unknown `request_id` returns **404** on
that same route, and a wrong host returns nothing at all. Record:
[`runs-QUALIF-20261228/verification-sans-cle.json`](runs-QUALIF-20261228/verification-sans-cle.json).

---

## 🔴 Two defects this qualification found in the connector

### The automatic token detection does not read Ollama's native API

Against `POST /api/generate`, every measurement returned
`not_submitted_no_token_count`: Ollama answers with `prompt_eval_count` and
`eval_count`, not with `usage.{prompt_tokens, completion_tokens,
total_tokens}`. **The node refused rather than invented** — which is correct —
but an n8n author wiring Ollama's native endpoint gets nothing measured and no
obvious reason why.

🟢 Against Ollama's **OpenAI-compatible** endpoint `POST /v1/chat/completions`,
the automatic detection works: **151** and **117** tokens read without any
declaration. The workflows published here use that endpoint, and
`PROTOCOLE.md` says why.

### An n8n workflow with no `id` is duplicated on every import

`n8n import:workflow` **creates** a workflow rather than updating when the JSON
carries no `id`. Measured here: two rows with the same name, and an execution
that ran the **stale** one — the verdict with it. The builder now emits a stable
`id` per arm.

---

## Cost, stated plainly

| | |
| --- | --- |
| observations billed | **20** (2 per measured execution × 10) |
| re-verification | **0** new observations |
| API calls | 22 measurements+reads for the run, then 60 for the first verification pass and 60 for the paced one |

Every submitted observation is a billed measurement, and **there is no mission
tariff**. The `no-submit` arm produces a complete manifest with **zero** billed
observation.

---

## Files

| | |
| --- | --- |
| `build-workflow.mjs` | builds the importable n8n workflow for one arm |
| `workflow-*.json` | the four importable workflows, as executed |
| `run-qualification.mjs` | the harness: build, import, execute, manifest, compare, verify |
| `reverifier-cadence.mjs` | re-verifies an existing run's receipts, with pacing, creating no observation |
| `runs-QUALIF-20261228/summary.json` | the arithmetic of the whole qualification |
| `runs-QUALIF-20261228/<arm>-<n>/n8n-execution.json` | the **raw** n8n output, kept for every execution |
| `runs-QUALIF-20261228/<arm>-<n>/manifest.json` | the mission manifest and its SHA-256 digest |
| `runs-QUALIF-20261228/comparisons.json` | per-arm comparison |
| `runs-QUALIF-20261228/comparison-croisee.json` | `nominal` against `temperature` |
| `runs-QUALIF-20261228/receipts-verified*.json` | both verification passes |

Measurements were taken with the **service verification account**, its guard
passed first (verdict `AUTORISÉ`, offline), and every record carries
`excluded_from: public_cohorts_and_pilots`.
