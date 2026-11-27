# BuildSentry Sentinel Lab

A disposable, intentionally failing TypeScript project used to demonstrate BuildSentry Sentinel's Developer Workflow track.

## Demo fixture

The first fixture contains a deliberately incorrect implementation of `add`. The unit test expects addition, while the implementation subtracts. GitHub Actions should report a failing test on the default branch.

BuildSentry's target behaviour is to identify the mismatch from the test output and source evidence, prepare a minimal change under `src/logic/`, push it to a repair branch, wait for this repository's secret-free CI workflow, and open a pull request only after the workflow passes.

## Safety

- This repository contains no credentials or secrets.
- The workflow has read-only permissions.
- The workflow does not receive BuildSentry's GitHub token or model key.
- Test code runs only on an ephemeral GitHub-hosted runner.
- The repository is disposable and contains no production data.

To reset the demo, close the repair PR without merging and recreate the intentionally failing `src/logic/math.ts` fixture on `main`.
