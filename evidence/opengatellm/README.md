# OpenGateLLM — four administrative use cases

[Français](README_FR.md) · [Connector and protocol](https://github.com/neomundi-io/neomundi-opengatellm-connector)

NeoMundi tested a self-hosted OpenGateLLM instance with synthetic questions. The connector reads metadata for successful calls. A separate harness examines answers and flags claims for review. The institutional Albert API service was outside the scope.

## Results

| Question | What the test showed |
| --- | --- |
| **RSA welfare benefits · Which documents are required?** | Six of eight answers to an identical question were flagged. Reading the responses confirmed that three answers cited different form numbers for the same form. [Data](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261224_stability/) |
| **France Travail · What is someone entitled to?** | Thirty answers across five synthetic situations. Six answers to the question on working while receiving benefits gave conflicting guidance, including an answer that said payments would stop completely. [Data](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261224_france_travail/) |
| **Income tax · Is a claim supported by the reference?** | All 30 answers were flagged. In a withholding case, the document evaluator isolated a date and a decree citation that the supplied source did not support. [Data](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261225_impots/) |
| **Health reimbursement · Is the explanation consistent?** | All 30 answers were flagged. One answer on daily sick-leave benefits gave three inconsistent caps. Some grounding results were partial. [Data](https://github.com/neomundi-io/neomundi-opengatellm-connector/tree/main/experiments/20261225_sante/) |

## What NeoMundi improves

On a France Travail answer already identified as problematic, the generic evaluator returned a factuality score. With a reference document, the document evaluator identified **ten unsupported claims**, with excerpts a reviewer could check. This demonstrates more specific diagnosis. The experiment did not evaluate a correction to the model’s answers. [Comparison with and without a reference](https://github.com/neomundi-io/neomundi-opengatellm-connector/blob/main/docs/EXPERIMENTATION_MATRIX.md#7-activating-cohere-document-grounding--sharper-cited-detection)

A flag is a prompt for review. These bounded tests document one model and one test instance. Response text is collected by the separate test harness. The `usage` connector reads available metadata only. [Scope and limitations](https://github.com/neomundi-io/neomundi-opengatellm-connector/blob/main/LIMITATIONS.md)
