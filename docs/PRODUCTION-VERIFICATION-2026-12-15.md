# MirrorAsia production verification — 2026-12-15

This report records what was inspected against the live Cloudflare account and public production URL. It is not a release authorization and does not change any URL or deploy new code.

## Follow-up on December 16, 2026

The [MCP deployment run](https://github.com/Saidur-droid/MirrorAsia-Business-5/actions/runs/49606438171) subsequently passed deployment, health and authenticated tool checks. This supersedes the earlier MCP deployment status recorded below. On December 16 the public [MCP health endpoint](https://mirrorasia-mcp-iabc-2026.mirrorasia-builders.workers.dev/health) returned HTTP 200. Authenticated MCP tests were not repeated during this follow-up.

The production homepage, Studio, JavaScript, CSS and API health endpoint returned HTTP 200. A synthetic preview request to `/api/simulate` with two concepts, three prices and 120 agents returned 18 rows and zero real respondents.

## Public production checks

All checks below were fetched live on 2026-12-15:

| URL | HTTP | Result |
|---|---:|---|
| `/` | 200 | Existing public homepage served |
| `/studio` | 200 | Existing FMCG Scenario Studio served |
| `/api/health` | 200 | `mirrorasia-mvp`, Cloudflare Worker, v0.1.0 |
| `/api/research/study` | 404 | Research submission API is not exposed on current production Worker |
| `/api/research/results` | 404 | Research aggregate endpoint is not exposed on current production Worker |

The live Studio continues to show the useful product flow: two beverage concepts, three consumer segment choices, price exploration, optional AI concept critique, Confidence Lab and Human Check. Its outputs are explicitly illustrative and uncalibrated.

## Active Cloudflare deployment

- Worker: `mirrorasia-iabc-2026`
- Existing URL: https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/
- Active deployment: `6052a29f-66c7-430f-a875-8575ffd77068`
- Active version: `8acc7f85-8a5f-465d-b78a-cd301d3007c2` at 100% traffic
- Deployed: 2026-11-06T15:32:51Z
- Logs and traces enabled.
- Existing bindings: Workers AI, D1 quota, Hyperdrive, two rate-limit bindings.

## Deployed Worker module fingerprints

The Cloudflare Worker script download was read directly and its modules hashed. These fingerprints identify the live deployment, not a local build artifact.

| Module | Bytes | SHA-256 |
|---|---:|---|
| `worker.mjs` | 600 | `be27af277552d7d4f32308786306cd219c99288de8f86e0f319ae4dd27a3ca4b` |
| `legacy.mjs` | 258,984 | `b2ce3b84f96feeec5ef878bff2794b65a289ca10b39cc0b76a489270e6aa43df` |
| `homepage-router.mjs` | 1,931 | `5665f6e0d34cb0bf053f4f5c5694ce5cc17ab92303e4db0ef5194995166ef85d` |
| `homepage-assets.mjs` | 1,618,987 | `cedbae6e86f016c7055e3f23c064c70601b3d8c7c4e7640b2fd9bf6291a5759a` |
| `studio.mjs` | 310,657 | `b1a972de5e2b85764656c87d559135b29830f6c3834eda0405c584c3a31879be` |
| `ai-analysis.mjs` | 6,432 | `b7294e015eef34e05738b2559a1945c158113c953f0cf34bc3c30c345506716e` |

The deployed `legacy.mjs` hash matches the October 15 production release record. The full six-module Worker download was captured from the live Cloudflare script endpoint and archived byte-for-byte in [source/production-snapshot/20261215-live](../tree/main/source/production-snapshot/20261215-live). Each module's SHA-256 is recorded above; the archived source is an exact recovery snapshot of the current production upload. This closes the source-recovery gap. The original build pipeline is still not proven to deterministically regenerate these historical production modules, so the archive is a recovery snapshot, not a claim that `npm run build` recreates the production deployment. Do not upload an older generated bundle over this Worker.

## D1 quota database inspection

- Database: `mirrorasia-ai-usage-20261106`
- Database ID: `34f26f82-86ff-48c2-b71f-1259340e1a3a`
- Tables: `mirrorasia_ai_daily_quota` plus Cloudflare's internal `_cf_KV`.
- The application table enforces a maximum of 25 opt-in AI analysis requests per UTC day.
- No human respondent or research-response table exists in this database.

The current production Worker does not expose the research routes implemented in `worker/human-research.mjs`. That code requires a separate research D1 binding and rate-limit binding. Those bindings/tables are not present in the live Worker configuration, so the public Human Check UI is a protocol/plan, not a live respondent collection system.

## GitHub CI verification

Both workflows triggered by main commit `84b70e8169c764eb3cecb1d2c80146973d902541` completed successfully:

- [MirrorAsia MVP CI — success](https://github.com/Saidur-droid/MirrorAsia-Business-5/actions/runs/48994992776): locked install, frontend/Worker builds, tests, typecheck, production dependency audit and HTTP simulation smoke.
- [MirrorAsia MCP CI — success](https://github.com/Saidur-droid/MirrorAsia-Business-5/actions/runs/48994992756): typecheck, domain tests, Worker bundle build and local Streamable HTTP smoke across 3 server identities / 8 tools.

These MCP checks are local CI tests; they do not establish that a remote MCP Worker is deployed.

## Remaining operational items

- Repository name and every previously submitted URL are intentionally unchanged.
- Repository About and Homepage metadata need a repository-settings write capability; the available GitHub connector here can inspect repository metadata but does not expose a repository metadata update operation.
- Production screenshot capture was performed for the homepage and Studio during this review. A stable binary screenshot upload into the repository was not available through the connected tools, so no expiring screenshot URL is embedded here.
- Remote MCP Worker deployment remains unverified. The project has a manual deployment workflow, and CI now preserves the exact tested bundle as a short-retention artifact. The workflow still requires the owner to configure the two repository secrets `CLOUDFLARE_API_TOKEN` and `MCP_API_TOKEN`; the connected GitHub integration cannot create Actions secrets or dispatch a workflow. No remote MCP Worker currently exists under the expected Worker name. Do not claim remote MCP availability yet.

## Evidence boundary

This document deliberately does not claim human consumer validation, customer/design-partner evidence or NRB collaboration. Those three workstreams were explicitly excluded from this execution. No accuracy, representativeness, MirrorScore, revenue or traction is claimed.
