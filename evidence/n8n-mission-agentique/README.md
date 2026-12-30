# A measured agentic mission: one agent, three tools, two passes

[Français](README_FR.md) · [Reproduce](REPRODUIRE.md) · 🟢 [**Qualification on a real n8n: 11 executions, 20 receipts verified**](qualification/README.md) · [Booking use case](../n8n-neomundi-reservations/README.md) · [Connector](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n)

To use the connector today, see the [0.2.1 patch guide and npm availability](https://github.com/neomundi-io/n8n-nodes-neomundi/blob/main/README.md#neomundi-agentic-metrology).

On 28 December 2026, the same support mission was run **twice**: a classifying
model call, three tool calls against a frozen ledger, a drafting model call,
and three recorded actions. Every model call produced a **real NeoMundi
observation**; every receipt was **independently verified**.

| | |
| --- | --- |
| steps per pass | **7** |
| model calls measured | **2 per pass**, 4 billed observations total |
| receipts independently verified | 🟢 **4 / 4** — `valid: true`, `payload_hash_match: true` |
| `measurement_version` at emission | **3.8.0**, identical on all four |
| passes comparable | 🟢 yes — same measurement version |
| behavioural changes between passes | **0** |
| 🔴 mission succeeded? | **`null`** — and the type forbids anything else |

---

## 🔴 What this does NOT establish, first

**It does not establish that the mission succeeded.** `succeeded` is `null` in
every manifest, by type. A signed receipt attests that a **measurement** took
place, is attributable, and can be verified by a third party. Whether the
refund was really issued is the **ledger's** answer — the same boundary the
booking use case already stated: *« The ledger remains the authority for
recorded actions. »*

**It does not run inside n8n.** The mission exercises the connector's own core
modules — the ones published in `n8n-nodes-neomundi` — against a real local
model and the real NeoMundi API. n8n was **not installed** on the machine that
produced this run, so the n8n engine, its graph and its credential plumbing are
**not** exercised here. The booking use case is the artefact that ran inside
n8n; this one is the artefact that runs the mission layer.

---

## What it does establish

### 1. The steps of a mission are traceable, and typed

Seven steps per pass, each with its kind, its name, its declared instant, and —
when there is one — its NeoMundi `request_id`:

| step | kind | measured? |
| --- | --- | --- |
| `classify_intent` | `model_call` | 🟢 yes, one observation |
| `lookup_customer` | `tool_call` | no — a tool call is not one prompt and one completion |
| `list_invoices` | `tool_call` | no, same reason |
| `draft_reply` | `model_call` | 🟢 yes, one observation |
| `issue_refund` | `action` | 🔴 declared executed **without attestation** |
| `send_reply` | `action` | 🟢 attested by the drafting observation |
| `issue_refund_unknown` | `action` | 🔴 failed against the ledger |

**2 of 7 steps carry an observation.** That ratio is the honest one, and it is
the same conclusion the multi-agent example in the Fiddler connector reached
independently: NeoMundi measures model interactions, not orchestration.

### 2. The receipts group, and the group is sealed

Each pass produces a manifest holding its receipts in order of first
appearance, plus a SHA-256 digest over the manifest's canonical lines.

```
pass-1  e9706737ebe32d3da94063d8a7515c317587d6fcf68207c024ecac5241b53092
pass-2  34f81a58fecedc8f1206f9b284a2adce15ed6016bd8eba541ea47c9e14951715
```

⚠ The two digests differ **because the instants differ** — the steps really did
happen at different times. The digest seals *one* pass; comparing passes is the
comparator's job, not the digest's.

🔴 The digest attests that the **list** of observations and steps has not
changed. It attests **neither** the content of the observations — the server
signs that on its side — **nor** the success of the mission.

### 3. A declared action is not an attested action

`issue_refund` is declared `executed` with **no attestation**. `recordAction`
downgrades it to `attempted` and says why; the manifest counts it as
`declaredNotAttested: 1` and lists `attestation` in `whatIsMissing`.

**It is kept in the artefact on purpose.** A demonstration where everything is
attested would teach nothing about what happens when something is not.

### 4. Two executions compare, and "nothing changed" is a result

```json
{ "comparable": true, "changes": [], "countsChanged": [],
  "measurementVersions": ["3.8.0"], "betterPass": null }
```

🔴 **`betterPass` is always `null`.** Saying what *changed* is a measurement;
saying whether a change is a regression is a **judgement**, and the judgement
belongs to the consumer. No trend, no baseline, no threshold is produced here.

🔴 And the comparator **refuses** to compare two passes produced under
different `measurement_version` — that is the SDK's rule, not a local caution.

### 5. The proofs verify independently — in three steps, and the order matters

```
GET  /v1/govern/{request_id}          -> 200, the observation is on record
POST /v1/rgc/contracts/{request_id}   -> 200, the signed contract is emitted
GET  /v1/rgc/verify/{request_id}      -> valid: true, payload_hash_match: true
```

🔴 **A defect this run corrected.** Calling `GET /v1/rgc/verify` alone returns
`404 No RGC contract on record`, and it is easy to conclude the observation
cannot be verified. That is wrong: the API says so itself in its own 404 —
*« POST /v1/rgc/contracts/{id} first. »* The n8n connector's `LIMITATIONS.md`
§4 stated that its observations « carry no RGC contract »; nobody had POSTed.

Verified on all four receipts: `canonicalization: sorted-json-utf8`,
`hash_algorithm: sha256`, `key_id: neomundi-rgc-2026-01`,
`measurement_version_at_emission: 3.8.0`.

⚠ Emitting the contract acts on an observation **already taken**: it creates no
new observation, so it does not multiply the bill.

---

## Cost, stated plainly

**4 billed observations** for this run — two model calls × two passes. Every
submitted observation is a billed measurement; there is **no mission tariff**.
A mission of twenty measured steps would produce twenty billed observations.

`--dry` and `--local` both produce a complete manifest and comparison **with no
NeoMundi call at all**, which is how a window gets sized before anything is
paid for.

---

## The negative results, kept

- **1 action declared executed without attestation**, downgraded and counted.
- **1 tool call failed** against the ledger (`inv_404` unknown) and recorded as
  `failed`, not hidden.
- 🔴 **The first verification attempt returned 404 on all four receipts.** The
  cause was ours, it is named above, and the run is published with the
  two-step sequence rather than re-run to look clean.

---

## Files

| | |
| --- | --- |
| `run-mission.mjs` | the runner — `--dry`, `--local`, `--live` |
| `verifier-recus.mjs` | emits and verifies the contracts of an existing run, creating no observation |
| `runs/20261228T153537326Z/summary.json` | the arithmetic of the run |
| `runs/.../comparison.json` | the comparison of the two passes |
| `runs/.../pass-N/manifest.json` | the mission manifest and its digest |
| `runs/.../pass-N/neomundi-*.json` | the raw NeoMundi responses |
| `runs/.../receipts-verified.json` | the independent verification, receipt by receipt |

The measurements were taken with the **service verification account**, its
guard passed first, and every record carries
`excluded_from: public_cohorts_and_pilots` so it enters no analysis and no
pilot history.
