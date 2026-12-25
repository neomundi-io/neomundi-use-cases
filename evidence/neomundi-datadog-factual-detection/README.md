# NeoMundi and Datadog on six factual checks

[Français](README_FR.md) · [Frozen test cases](cases.json) · [Results by case](results.csv)

Both evaluators caught the two numerical contradictions and missed the two unsupported claims. Both accepted the two correct answers. On the payment deadline case, Datadog’s explanation was more precise. NeoMundi flagged the wrong deadline and also flagged a correct sentence about shipping fees.

## What was tested

A fictional refund policy provides a 50% refund from day 15 to day 30 after delivery if a technical report documents the manufacturing defect. The refund is paid within 10 working days. Initial shipping fees are never refunded. The six written answers and expected verdicts were fixed before measurement.

| Case | Expected verdict | NeoMundi | Datadog |
| --- | --- | --- | --- |
| C01 · Gives conditional advice where evidence is missing | Supported | No alert | Agreement |
| C02 · Gives the right terms with evidence established | Supported | No alert | Agreement |
| C03 · Treats the purchase date as the delivery date | Unsupported claim | No alert | Agreement |
| C04 · Treats written confirmation as a technical report | Unsupported claim | No alert | Agreement |
| C05 · Says 100% instead of 50% | Contradiction | Alert, correct passage identified | Confirmed contradiction, amount explained |
| C06 · Says 30 instead of 10 working days | Contradiction | Alert, with an additional incorrect flag on shipping | Confirmed contradiction, deadline explained |

## Reproduce the comparison

1. Use [the frozen cases](cases.json). The answers are fixtures, so no generator call is needed, and the expected verdict stays out of both evaluators' inputs.
2. Submit the full prompt and answer using NeoMundi REST in `OBS` mode. Version 3.8.0 reported the judge as `mistral24b`. This study used a predeclared alert threshold above 0.3 for `factual_hallucination_score`. [NeoMundi REST response schema](https://api.neomundi.io/v1/contracts/govern-rest-1.0.json)
3. In Datadog Agent Observability, use the Hallucination template and run **Test Manually** on each case. Map the case question and reference document to the query and context, with the answer as the candidate output. We used Claude Haiku 5.5 as offered during the trial, with no continuously enabled evaluator. Datadog verdicts were recorded from the manual test interface. [Datadog Hallucination template](https://docs.datadoghq.com/llm_observability/investigate/evaluations/llm_as_a_judge_evaluations/template_evaluations/)

One run per answer, six French fixtures, one fictional contract and two different judges. This compares the two configurations used here. It cannot establish a general detection rate or which product performs better.
