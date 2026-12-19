# Document grounding for AI assistants

[Français](README_FR.md) · [Synthetic corpus](fixtures.json) · [Results by case](resultats.json)

An assistant can cite the right article and still give the wrong answer. In this example, the policy sets a **€15** refund cap. The assistant cites that policy and says **€50**. The Cohere grounding judge invoked by NeoMundi flags the claim. With the €15 reply, it identifies the supporting article.

## Applications

- **Customer support.** Flag amounts, deadlines and conditions that contradict the supplied policy, then route the case for review.
- **Knowledge assistants.** Inspect the passages that support a reply and the claims that need checking.
- **RAG evaluation.** Replay fixed questions and documents after a model, prompt or retrieval change. Compare erroneous and unsupported claims.

## Results

On eight synthetic replies, the judge identified the claim at issue in all **five erroneous replies** and cited the expected article for all **three supported replies**. In the activation test, submitting the same erroneous text without documents left the grounding block absent. All eleven observations were read back through the API. NeoMundi returned measurement version 3.8.0 and declared judge model `command-a-03-2025`.

Each case covers one main claim with one short article. The signal evaluates support within the supplied documents. Accuracy and completeness of the documents, mixed replies and conflicting sources require separate assessment.

## Comparing factuality and document grounding

On a separate set of twelve synthetic replies, factuality alone flagged **4 of 6 errors**, with **0 false alerts on 6 correct replies**. Adding Cohere flagged **6 of 6 errors**, with **1 false alert** on a reply that correctly acknowledged missing information. Both variants received the same replies and source excerpt. The grounding judge caught two additional plausible claims that the source did not support. [Detailed qualification, records and replay (French)](comparatif/RESULTATS.md)

## Activation and replay

Send the question and reply to `POST /v1/govern` in OBS mode with the references in `documents` as objects containing `title` and `text`. The grounding feature must be available to the account and enabled and authorised on the service. Check `rag_grounding.judge_mode: "chat"` and inspect the score, citations and unsupported claims. Preserve an absent result.

The [replay script](run.py) uses the [fixed corpus](fixtures.json) and the DevRel verification account guard for the activation check and panel. [API contract](https://github.com/neomundi-io/neomundi-python-sdk/blob/main/docs/CONTRAT_API.md) · [LlamaIndex citation-check comparison](https://github.com/neomundi-io/neomundi-integrations/blob/main/comparisons/llamaindex-support/README.md)
