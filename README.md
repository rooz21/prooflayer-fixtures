# prooflayer-fixtures

Intentionally-bad fixture repo for the **x402 Prooflayer cluster scanners**.

> **DO NOT DEPLOY.** Every file in this repo is deliberately broken to
> exercise one of six security scanners. The "secrets" are documented
> public placeholder values (e.g. AWS's well-known `AKIAIOSFODNN7EXAMPLE`),
> not live credentials.

## Used by

- https://x402-deployer.x402-deployer.workers.dev/secrets-exposure-check
- https://x402-deployer.x402-deployer.workers.dev/deploy-config-risk
- https://x402-deployer.x402-deployer.workers.dev/db-migration-risk
- https://x402-deployer.x402-deployer.workers.dev/dep-risk-summary
- https://x402-deployer.x402-deployer.workers.dev/prompt-injection-surface
- https://x402-deployer.x402-deployer.workers.dev/production-readiness-score

Any agent can call these via x402 with:
`{"repo": "rooz21/prooflayer-fixtures"}`
