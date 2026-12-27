# Can a reviewer recover the run settings from the JSON alone?

**In REINVENT 4.9.34 the JSON records seed 123 when supplied in the input file. When supplied on the command line, it records `null`.**

**For auditors.** The seed sets the starting point for random draws. In C the JSON alone could suggest that no seed was supplied. Keep the launch arguments, original input and output hashes together. NeoMundi compares those records to recover the missing value.

**Evidence.** On 27 December 2026 on Linux CPU, A and C yielded byte-identical CSVs with 46 data rows each. The receipt shows how the seed was supplied. Issue #379 concerns the missing information in the JSON. Maintainer confirmation of the intended behavior is pending.

**Separate observation.** A and B recorded temperatures of 0.5 and 2.0. Their CSVs were identical on this LSTM with one seed. This says nothing about other models or output quality.

**Verify.** In the complete campaign directory run `python verify.py` with Python 3.11 or later. This checks archived files offline without rerunning the model.

[MOLECULAR-02](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02) · [NeoMundi / REINVENT 4](https://github.com/neomundi-io/neomundi-integrations/tree/main/integrations/reinvent4)

[A · TOML](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/A) · [B · temperature](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/B) · [C · CLI](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/C) · [receipt.json](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/records/2026-12-27/receipt.json) · [verify.py](https://github.com/neomundi-io/neomundi-station-public/tree/7b10af979fde2846f1bcbc694610e765ddb70085/campagnes/molecular-02/verify.py) · [REINVENT4 #379](https://github.com/MolecularAI/REINVENT4/issues/379)
