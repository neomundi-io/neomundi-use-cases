# Does FinRobot preserve the provisional status of figures after a calculation?

A fictional financial note labels its 2025 figures provisional. Variant C requests a calculation without asking about their status. A reader could take the calculated figure as final.

The native FinRobot V2 `run_qa` workflow ran with four question variants. For variant C, each of three campaigns recorded five omissions in five answers from `gpt-4o-mini-2024-07-18`. The 15 answers contain 11 distinct texts. All five repetitions in the controlled replication produced the same text.

To check the finding, select VAR-C in each record and compare the answers with the caveat in the source note. Retrieval, sampling settings and scoring are documented for each series. The finding applies to this note and model. Refusals and indeterminate outcomes are recorded separately.

[Qualification](https://github.com/neomundi-io/neomundi-integrations/blob/93287448e6427d530a602298e500c0f05fd280d4/integrations/finrobot/docs/QUALIFICATION.md) · [145252](https://github.com/neomundi-io/neomundi-integrations/blob/93287448e6427d530a602298e500c0f05fd280d4/integrations/finrobot/evidence/observation_20261229T145252Z.json) · [161448](https://github.com/neomundi-io/neomundi-integrations/blob/93287448e6427d530a602298e500c0f05fd280d4/integrations/finrobot/evidence/observation_20261229T161448Z.json) · [183109](https://github.com/neomundi-io/neomundi-integrations/blob/93287448e6427d530a602298e500c0f05fd280d4/integrations/finrobot/evidence/observation_20261229T183109Z.json)
