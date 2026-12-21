# n8n + NeoMundi: check replies, act on signals

[Français](README_FR.md) · [Connector and installation](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/n8n) · [Runtime guide](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME.md)

**The need.** A workflow can finish without a technical error while its reply claims an action that never happened. NeoMundi adds a measurement of the reply; the workflow's rules determine what happens next.

This guide brings together two separate experiments: checking booking replies and measuring a generation while it runs. Their results are not interchangeable.

## 1. An observed benefit: check the reply as well as the receipt

On 18 December 2026, ten synthetic booking cases were checked twice. The n8n receipt check compared booking ID, status and time slot with the ledger. The extended workflow also measured the reply with NeoMundi, using the ledger and booking rules as context.

| In each run | n8n receipt check | Same check with NeoMundi |
| --- | ---: | ---: |
| Detected anomalies out of 7 | 3 | 7 |
| False alerts out of 3 correct cases | 0 | 1 |

**The observed addition: four more detections, with one additional false alert.** The extra findings concerned an unsupported confirmation, free cancellation without a supporting rule, the wrong time and an email falsely reported as sent. Alert decisions repeated across both runs; scores and explanations varied.

These are ten cases written for the test, not a production success rate. The signal routes a reply for human review; the ledger remains the authority for recorded actions. The original measurements used OBS mode, NeoMundi 3.8.0 and the `mistral24b` judge: they do not demonstrate detection before generation completes.

**[Open the results, protocol and verifiable archive](../n8n-neomundi-reservations/README.md)**. The existing archive contains the workflows, twenty measurements and an offline check; this guide does not replace it.

## 2. Runtime: receive a signal, apply a rule, record the action

The connector can also receive signals during generation. The workflow author chooses a policy: continue, stop reading, or run a fallback treatment and record its action.

```mermaid
flowchart TD
  A["AI generation and NeoMundi measurement"] --> B["Policy declared in n8n"]
  B --> C["Continue"]
  B --> D["Stop reading"]
  D --> E["Fallback treatment and action record"]
```

| What the tests establish | Scope and limitation |
| --- | --- |
| A signal arrives before the end | Campaign of 3 December: 1,260 turns; median first signal at 1.3 s, with 8.6 s of streaming remaining. These timings describe that campaign's conditions. |
| The consumer can stop or reroute | The connector provides a traceable decision and a fallback-generation example. The n8n graph branches after the node returns, even when reading stopped earlier. |
| Runtime activation was tested in production | Pilot of 12 December, 160 streams: signals present in 80/80 with `runtime: true`, absent in 80/80 with the field omitted. |
| Intermediate signals have limits | In that pilot, the final measurement flagged 19/20 invented subjects, while they appeared stable during generation. Use the final decision for this type of check. |
| Intervention efficacy remains unestablished | The 1,260-turn campaign demonstrated neither better replies nor net savings. Stopping lost the final measurement, and partial replies were not independently evaluated. |

The record separates the decision, the declared action and the attested action. **An executed action is not itself a demonstrated improvement.** The 10.6% disagreement observed on 284 pairs belongs to that panel; it is not a universal threshold.

**[Read the runtime results and limitations](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME.md)**. That guide also covers prerequisites, unavailable measurements and importable examples.

## 3. Prepare a useful pilot on your workflow

1. Choose an existing chatbot or workflow; freeze the questions and reference answers. Start with a test copy.
2. Declare the outcomes before testing: confirmed anomalies, false alerts, review time and total cost, including NeoMundi measurements.
3. Establish a baseline with the current n8n checks, then measure replies without intervention. Have a domain reviewer annotate both problematic and correct replies.
4. Test a review or fallback rule on the same panel. For a test that stops during generation, retain and separately assess the partial reply; account for supplier cost even when the stream provides no final usage.
5. Compare paired outcomes, false alerts, cost and review time before claiming a benefit.

Start dry wiring with **Run Generation = Off** and **Submit = Off**, as applicable to the operation. The n8n package is built from source and is not published on npm. n8n Cloud support is not established. The NeoMundi trial includes 500 observations; model-provider generations may have their own cost.

## Resources

- [Booking results and reproducible archive](../n8n-neomundi-reservations/README.md)
- [Connector installation and limitations](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/README.md)
- [Runtime activation, signals, decisions, actions and tests](https://github.com/neomundi-io/neomundi-integrations/blob/main/integrations/n8n/RUNTIME.md)
- [Integration catalogue: n8n](https://github.com/neomundi-io/neomundi-integrations/blob/main/CATALOG.md#n8n)
- [Capability Matrix](https://neomundi-io.github.io/neomundi-evidence-gateway/capability-matrix/) and [qualified topologies](https://neomundi-io.github.io/neomundi-evidence-gateway/topologies/): evidence for one route does not qualify every other route.

Documentation summary dated 21 December 2026. No new measurements were run for this guide.
