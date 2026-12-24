# Case notes

[Overview](README.md) · [Français](SCENARIOS_FR.md) · [Technical catalogue](CATALOG.md)

## Documented use cases — problems, evidence, demos

The cases below keep **measurement**, **evidence** and **downstream decisions** distinct. Pilot work is not a commercial customer reference; published evidence has the scope stated in each source.

## 01 — AI AGENT AUDIT

### How do you audit an AI agent's actions?

> **Business challenge**\
> A business-facing agent makes commitments or reports actions. How can you compare its statements with recorded operations?

| Documented application | Evidence and scope | Source |
| --- | --- | --- |
| **n8n + NeoMundi** | On ten synthetic bookings, inspecting customer replies adds four detections and one false alert to the receipt check. Alert decisions match across two runs. | [Results and reproducible protocol](evidence/n8n-neomundi-reservations/README.md) |
| **AI Business / Express Test Purchase** · **E2 — Controlled** | Three controlled agent test-purchase runs, including clean and deliberately defective receipt evidence. **Synthetic conditions**; no insurance or underwriting outcome. | [Controlled evidence](https://github.com/neomundi-io/use-case-aibusiness-runtime-conformity) |
| **Sergei Ponomarev / AI Business** · **E0 — Ongoing** | Independent runtime measurements support the separate promise/dialogue/journal comparison. Series: **6 Nov–5 Dec 2026**. Results and model identities **not yet publicly released**. | [Public protocol](https://github.com/sergeiperm81-ux/ai-test-purchase) |

**Business value →** Trace observations separately from the authority that decides whether an agent did what it claimed.

**[Explore live demo 5 — proving what an AI agent did](https://neomundi.io/demo-5/)** · Product demonstration; pilot proof remains in the sources above.

---

## 02 — AGENT EXECUTION CONTROL

### How do you control agent execution without confusing measurement and permission?

> **Business challenge**\
> A system needs observations to inform policy, but measurements must not become unauthorized execution decisions.

| Documented application | Evidence and scope | Source |
| --- | --- | --- |
| **OASSE / FAM / Gatekeeper** · **E3 — Bounded** | Controlled campaigns of **1,000 and 60 requests**, separating measurement, deterministic policy and downstream handling. Historical **ALLOW/FLAG** values are measurement classifications, **not execution permissions**. | [Study](https://github.com/neomundi-io/use-case-oasse-runtime-governance) |
| **ManChine / RGE-01, REB-01, RiCo-01** · **E1 — Documented** | Public architecture for pre-action admissibility, execution boundaries and continuity; **complete machine-to-machine validation is pending**. | [Architecture](https://github.com/neomundi-io/use-case-rico-observation-to-admissibility) |

**Business value →** Keep the measurement, policy and operational authorities explicit and separate.

**[Explore live demo 4 — measuring an agent in action](https://neomundi.io/demo-4/)** · A demonstration of an agent workflow, not a verification of every downstream action.

---

## 03 — EVIDENCE & AUDIT

### How do you reconstruct and verify evidence after an AI interaction?

> **Business challenge**\
> A disputed answer or audit requires inspectable records rather than an unverifiable account of the interaction.

| Documented application | Evidence and scope | Source |
| --- | --- | --- |
| **FactNotebook** · **E3 — Bounded** | Five instrumented **PubMedQA** cases were reconstructed by the partner from runtime exports. **Reconstruction engine not public**; no medical truth established. | [NeoMundi pilot](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa) · [Partner reconstruction](https://github.com/factnotebook/public-reconstructions/tree/main/FN-NEOMUNDI-CTPUBMEDQA-001) |
| **Mark Mocnaj / Project Petunia × Judicator (OGS)** · **E2 — Synthetic** | Five synthetic governance-object interoperability payloads and payload-bound receipts; internal deterministic replay reproduced all five classifications. **No external action authorized; no real NeoMundi production measurement**. | [Interoperability study](https://github.com/UmjetnaInteligencija/ogs-neomundi-public-interoperability-pilot) |

**Business value →** Test what evidence can actually support, with integrity and source boundaries clearly documented.

**[Explore the NeoMundi evidence demonstration](https://neomundi.io/demo/)** · The published pilot links above remain the evidence references.

---

## 04 — RAG QUALITY

### How do you assess whether an AI assistant improved?

> **Business challenge**\
> A RAG assistant is corrected. How do you compare observable outcomes under a defined test protocol?

| Documented application | Evidence and scope | Source |
| --- | --- | --- |
| **Cohere document grounding** | On eight synthetic replies, the judge identifies five claims that contradict their source and cites the expected article for the three supported replies. | [Case, results and protocol](evidence/cohere-document-grounding/README.md) |
| **Kabbalah App / RAG Test Bench** · **E3 — Bounded** | **60 instrumented generations per round**; partner-reported alerts changed from **45/60 to 1/60** after a correction. **Harness, scoring maps and raw data remain private**. | [Public evidence summary](evidence/kabbalah-app-rag/README.md) |

**Business value →** Document observable changes instead of relying on impressions.

**[Explore live demo 6 — measuring a RAG assistant](https://neomundi.io/demo-6/)** · Illustrative product demonstration, separate from the Kabbalah App results.

---

## 05 — HEALTHCARE AI

### How can you examine AI behaviour in a sensitive domain?

**Small need →** Review an AI response with explicit measurement and evidence context instead of relying on an unsupported quality claim.

**NeoMundi approach →** Instrument the interaction, inspect behavioural signals and preserve the technical record for review.

**[Explore live demo 3 — measuring healthcare AI](https://neomundi.io/demo-3/)** · NeoMundi product demonstration.

**Related documented evidence →** [FactNotebook / PubMedQA pilot](https://github.com/neomundi-io/use-case-factnotebook-pubmedqa). This is a separate pilot, not a claim about the demo or medical accuracy.

---

## 06 — MODEL COMPARISON

### Which differences can you document between AI model responses?

**Small need →** Compare responses while keeping the measurement conditions visible.

**NeoMundi approach →** Record observations, inspect the available signals and make the comparison context explicit.

**[Explore live demo 2 — AI model comparison](https://neomundi.io/demo-2/)** · NeoMundi product demonstration, not a published comparative benchmark.

---

## 07 — CONFLICTING ANSWERS

### What do you do when two AI answers disagree?

**Small need →** Examine contradictory outputs without treating a score as proof of factual truth.

**NeoMundi approach →** Present the observations and the available measurement evidence so a reviewer can inspect the conflict.

**[Explore live demo 7 — two opposite answers, one verdict](https://neomundi.io/demo-7/)** · Illustrative product scenario; any verdict displayed belongs to the demonstrated context.

---
