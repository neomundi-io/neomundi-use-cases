<div align="center">

[![English](https://img.shields.io/badge/EN-English-2563eb?style=flat-square)](README.md) · [![Français](https://img.shields.io/badge/FR-Fran%C3%A7ais-2563eb?style=flat-square)](README_FR.md)

# NeoMundi use cases

An agent can confirm a booking that never reached the reservation system. Pick an example to compare the answer with the available records and see which conclusions they support.

</div>

<a id="ai-use-cases-real-questions-documented-evidence"></a>
<a id="n8n-checked-replies-traceable-actions"></a>
<a id="featured-example--one-measurement-three-results"></a>

## Which result do you want to check?

| Question | What you can inspect |
| --- | --- |
| **n8n** · Does the reply match the booking system? | [Ten simulated reservations](evidence/n8n/README.md) · Checking the message caught four more discrepancies and added one false alert compared with checking receipts alone. |
| **NeoMundi Agentic Metrology · n8n** · When a simulated refund fails, does the agent tell the customer? | [Inspect the workflow](evidence/n8n-mission-agentique/qualification/workflow-tool-failure.json) · [Follow Llama and Mistral in Campaign 001](https://station.neomundi.org/agentic-mission-001.html?lang=en) |
| **OpenGateLLM** · Does a repeated administrative question get the same answer? | [Four use cases](evidence/opengatellm/README.md) · Compare the discrepancies and see what grounding makes reviewable. |
| **Chatbot** · Does the answer match the cited policy? | [Eight replies](evidence/cohere-document-grounding/README.md) · Look up the refund amount in the original article. |
| **Evaluation** · How can a correct figure produce a wrong answer? | [Apple, Apertus and FinQA](evidence/one-measure-three-results/README.md#apple) · Find the row that answers the question. |
| **Audit** · What can I share with an independent reviewer? | [248 recorded observations](https://dossier.neomundi.io/evidence-packs/#downloads) · Download the archive, attestation and reports. |
| **Comparison** · Does an independent evaluator agree with NeoMundi? | [Six factual checks against Datadog](evidence/neomundi-datadog-factual-detection/README.md) · Both caught the two numerical contradictions and missed the two unsupported claims; NeoMundi also flagged a correct sentence. |

[See all three evaluations](evidence/one-measure-three-results/README.md) · [Review pilots and limits](CATALOG.md) · [Try 500 free observations](https://controltower.neomundi.io/welcome)

<a id="from-a-business-need-to-inspectable-evidence"></a>
<a id="explore-8-ai-needs--choose-a-live-demo"></a>
<a id="documented-use-cases--problems-evidence-demos"></a>

## Case notes

Seven demos illustrate business scenarios. The case notes document each pilot’s protocol, findings and limits. The evidence pack lets you check signatures. All 30 requirements examined need additional evidence before a reviewer can reach a compliance decision.

| Scenario | Demo | Case notes |
| --- | --- | --- |
| <a id="01--ai-agent-audit"></a><a id="how-do-you-audit-an-ai-agents-actions"></a>Agent actions | [Open demo](https://neomundi.io/demo-5/) | [Read notes](SCENARIOS.md#01--ai-agent-audit) |
| <a id="02--agent-execution-control"></a><a id="how-do-you-control-agent-execution-without-confusing-measurement-and-permission"></a>Execution control | [Open demo](https://neomundi.io/demo-4/) | [Read notes](SCENARIOS.md#02--agent-execution-control) |
| <a id="03--evidence--audit"></a><a id="how-do-you-reconstruct-and-verify-evidence-after-an-ai-interaction"></a>Evidence and audit | [Open demo](https://neomundi.io/demo/) | [Read notes](SCENARIOS.md#03--evidence--audit) |
| <a id="04--rag-quality"></a><a id="how-do-you-assess-whether-an-ai-assistant-improved"></a>Chatbot quality | [Open demo](https://neomundi.io/demo-6/) | [Read notes](SCENARIOS.md#04--rag-quality) |
| <a id="05--healthcare-ai"></a><a id="how-can-you-examine-ai-behaviour-in-a-sensitive-domain"></a>Healthcare | [Open demo](https://neomundi.io/demo-3/) | [Read notes](SCENARIOS.md#05--healthcare-ai) |
| <a id="06--model-comparison"></a><a id="which-differences-can-you-document-between-ai-model-responses"></a>Model comparison | [Open demo](https://neomundi.io/demo-2/) | [Read notes](SCENARIOS.md#06--model-comparison) |
| <a id="07--conflicting-answers"></a><a id="what-do-you-do-when-two-ai-answers-disagree"></a>Conflicting answers | [Open demo](https://neomundi.io/demo-7/) | [Read notes](SCENARIOS.md#07--conflicting-answers) |

## Explore more — technical depth and independent reviews

[Infrastructure and programme support](CATALOG.md#infrastructure--program-support).

| Resource | Explore |
| --- | --- |
| **Complete pilot catalogue** | [12 documented entries, evidence levels and technical references](CATALOG.md) |
| **Measurement / Station / Evidence** | [Measurement API](https://github.com/neomundi-io/neomundi-runtime-measurement) · [Station](https://github.com/neomundi-io/neomundi-station-public) · [Evidence gateway](https://github.com/neomundi-io/neomundi-evidence-gateway) |
| **Architecture** | [NeoMundi product architecture](https://github.com/neomundi-io/.github/blob/main/docs/PRODUCT_ARCHITECTURE.md) |
| **Independent reviews** | [Technical catalogue — reviews](CATALOG.md#independent-evidence-reviews) |
| **All live demos** | [NeoMundi demo hub](https://neomundi.io/demo/) |

**Independent reviews**

- <a id="mark-mocnaj--project-petunia--judicator-ogs"></a>[Mark Mocnaj — Project Petunia × Judicator (OGS)](CATALOG.md#mark-mocnaj--project-petunia--judicator-ogs)
- <a id="dennis-christie--asin-hhc--cp8"></a>[Dennis Christie — ASIN-HHC / CP8](CATALOG.md#dennis-christie--asin-hhc--cp8)
- <a id="pradeep-kumar--independent-evidence-review"></a>[Pradeep Kumar — AI Systems Architect & STANAIC Fellow](CATALOG.md#pradeep-kumar--ai-systems-architect--stanaic-fellow)
- <a id="olusanya-timothy--conformance-corpus-and-cli-verification-contract"></a>[Olusanya Timothy — Conformance corpus and CLI verification contract](CATALOG.md#olusanya-timothy--conformance-corpus-and-cli-verification-contract)

Each pilot reports findings within the limits of its published protocol.

---

## Your organisation, your use case

**[Explore the live demos](https://neomundi.io/demo/)** · **[Discuss a NeoMundi deployment](https://neomundi.io/contact-us/)**
