# Can a reviewer recover the run settings from the JSON alone?

**In REINVENT 4.9.34 the JSON records seed 123 when supplied in the input file. When supplied on the command line, it records `null`.**

**Keep for each run**

1. The exact command line used to start the run, including all arguments.
2. The original configuration file (TOML).
3. The exact REINVENT version.
4. The JSON file exported by REINVENT.
5. The output files (CSV) and their SHA-256 hashes.

Keep the originals secure. Remove secrets and private paths from shared copies.

**What NeoMundi automates**

In MOLECULAR-02, NeoMundi creates a launch receipt (receipt.json). It records the command arguments (args) and the seed in the exported JSON (saved_seed). In run C, the arguments show 123 while the JSON says null. REINVENT alone does not produce this receipt.

**Evidence.** On 27 December 2026 on Linux CPU, A and C yielded byte-identical CSVs with 46 data rows each. The receipt shows how the seed was supplied. Issue #379 concerns the missing information in the JSON. Maintainer confirmation of the intended behavior is pending.

**A separate temperature test**

Runs A and B produced identical CSVs at temperatures of 0.5 and 2.0. In REINVENT 4.9.34 the code applies this setting only to Transformer models. This test covered one LSTM model and one seed. The result is expected and is separate from the seed report. [See the code](https://github.com/MolecularAI/REINVENT4/blob/0f075b349ed22015e0406350c6f426701bb0815d/reinvent/runmodes/setup_sampler.py#L34-L54)

**Verify.** In the complete campaign directory run `python verify.py` with Python 3.11 or later. This checks archived files offline without rerunning the model.

[MOLECULAR-02](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02) · [NeoMundi / REINVENT 4](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/reinvent4)

[A · TOML](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/A) · [B · temperature](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/B) · [C · CLI](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/C) · [receipt.json](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/receipt.json) · [verify.py](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/verify.py) · [REINVENT4 #379](https://github.com/MolecularAI/REINVENT4/issues/379)
