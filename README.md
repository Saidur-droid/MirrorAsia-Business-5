# MirrorAsia

**Explore consumer decisions before spending on the real market.**

Bangladesh-first FMCG concept-testing platform using transparent synthetic simulations to explore product, pricing and packaging decisions. Human validation and calibration are planned; predictive accuracy is not yet measured.

[**Live website**](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/) · [**Scenario Studio**](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/studio) · [API health](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/api/health) · [Evidence & judging guide](docs/JUDGE-READINESS.md)

> **Current stage: working research prototype (v0.1).** Synthetic output is illustrative, not survey evidence or a market forecast. AI-assisted critique is separate from the deterministic simulation.

## Production screenshots

These screenshots were captured from the live production website on 2026-12-16.

### Homepage

![MirrorAsia production homepage](docs/screenshots/homepage.jpg)

[Open live homepage](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/)

### Scenario Studio

![MirrorAsia Scenario Studio](docs/screenshots/scenario-studio.jpg)

[Open live Scenario Studio](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/studio)

## Why MirrorAsia exists

A brand team deciding between packaging concepts, messages and price points cannot afford a full field study for every combination. This is especially difficult in markets where local consumer evidence is sparse or expensive.

MirrorAsia helps teams explore alternatives, expose assumptions, prioritize the most important questions for consented human research and, ultimately, improve predictions using measured evidence. Our aim is to **simulate broadly, validate selectively, and recalibrate responsibly** — not replace people with AI.

Our initial use case is beverage concept and price screening in Dhaka, Bangladesh. The longer-term ambition is a population-intelligence platform for emerging markets.

## Try the product

1. Open [Scenario Studio](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/studio).
2. Choose students, young professionals or family shoppers.
3. Compare two beverage concepts, packaging colors and two or more BDT prices.
4. Run the repeatable synthetic simulation; inspect segment results and export provenance.
5. Opt in to AI-assisted concept critique. The model generates hypotheses about the brief, not consumer answers.
6. Inspect Confidence Lab and Human Check. Import consented aggregate research only when appropriate; no validated score is invented.

## What's built vs. what's next

| Capability | Evidence status |
| --- | --- |
| Homepage, Studio, health API | Publicly deployed; see live links and release records |
| React/TypeScript frontend, Worker/API, schema, engine | Implementation source in this repository |
| Synthetic price and concept comparison | Deterministic preview; reproducible with a fixed seed |
| Real model critique | Opt-in Workers AI, bounded outputs; does not alter preview results |
| Human Check | Protocol and aggregate comparison implemented; participant collection and deployment require separate review |
| Bangladesh BBS/HIES context | Published aggregate snapshot in [real data](real%20data/2026-11-14/README.md); not integrated into live simulation or a purchasing benchmark |
| Human benchmark / validated predictive accuracy / MirrorScore | Not available; real consented study and independent holdout evaluation required |
| Customers, revenue, NRB collaboration | No verified claims in this repository |
| MCP | Three logical server identities and eight tools; local CI and authenticated remote MCP smoke tests passed. [Deployment verification](https://github.com/Saidur-droid/MirrorAsia-Business-5/actions/runs/49606438171) · [MCP health](https://mirrorasia-mcp-iabc-2026.mirrorasia-builders.workers.dev/health) |

## System architecture

```mermaid
flowchart TD
    A[Scenario Studio: React + TypeScript] --> B[Input schema and API]
    B --> C[Seeded illustrative simulation]
    C --> D[Segment and price comparison]
    B --> E[Opt-in Workers AI critique]
    E --> F[Clearly labeled hypotheses]
    D --> G[Confidence Lab]
    H[Consented aggregate observations] --> I[Evidence comparison]
    D --> I
    I --> G
    J[BBS/HIES context snapshot] -. future grounded population layer .-> C
    G -. future independent holdout calibration .-> K[Scoped MirrorScore]
```

**Stack:** React, Next.js, TypeScript, Cloudflare Workers, Workers AI, D1 quota controls, optional Hyperdrive/PostgreSQL integration, GitHub Actions, MCP Streamable HTTP. Existing production releases were deployed separately; the historical generated bundles and current source are not asserted to be byte-identical to the currently deployed Worker. Do not deploy an old bundle over production.

## Current production verification

See [the December 15 production verification report](docs/PRODUCTION-VERIFICATION-2026-12-15.md) for live HTTP checks, deployed Worker module fingerprints, D1 quota schema, and GitHub CI run links. This report distinguishes deployed code from repository source and does not imply live research collection. Remote MCP deployment was subsequently verified in the successful December 15 deployment run linked above.

## Repository guide

| Path | Purpose |
| --- | --- |
| [src/app](src/app) | UI and API routes |
| [src/lib](src/lib) | Scenario validation, preview simulation, research and evaluation |
| [worker](worker) | Cloudflare API, AI critique and pilot research handlers |
| [mcp](mcp) | Simulation, Research and Population MCP interfaces |
| [tests](tests) | Engine, research, API/AI and UI-art tests |
| [real data](real%20data/2026-11-14) | Published aggregate context, source registry and caveats |
| [docs](docs) | Business model, technical evidence, ethics and releases |
| [historical homepage source](source/production-snapshot/20261015-hd2) | Partial October production snapshot, not a complete current deployable artifact |

## Run locally

Node.js 22+, npm.

```sh
npm ci
npm test
npm run typecheck
npm run dev
```

Open http://localhost:3000. Local Next.js and production Worker routes differ; AI and collection require configured bindings, and credentials are not included. Use `npm run build:pages` followed by `npm run build:worker` for a local build only. Follow [release gates](docs/RELEASE-GATES.md) before deployment. Do not send personal or confidential data to the public demo.

## Business and evidence

Initial buyers: FMCG brand teams, insights teams and agencies. Proposed business path: managed screening service → enterprise workspace → population API. Bangladesh first; other markets require local data, source-rights checks, independent evaluation and a separate population pack. These are business hypotheses, not verified traction.

- [Business model](docs/02-BUSINESS-MODEL.md) · [Population roadmap](docs/14-SCIENTIFIC-POPULATION-MASTER-PLAN.md)
- [Human research protocol](docs/HUMAN-VALIDATION-PROTOCOL.md) · [AI provenance](docs/AI-PROVENANCE.md)
- [Data governance](real%20data/2026-11-14/LEGAL_AND_DATA_GOVERNANCE.md) · [MCP evidence](docs/MCP-USAGE-EVIDENCE.md)
- [November 6 release evidence](docs/releases/2026-11-06-ai-research-production.md) · [October homepage release](docs/releases/2026-10-15-live-homepage.md)
- [Historical business plan](docs/archive/ORIGINAL-BUSINESS-PLAN.md) (vision and targets, not proof of current capabilities)

Competition submission materials remain in the [central tracker](https://github.com/Saidur-droid/global-hackathon-opportunity-tracking/blob/main/opportunities/international-ai-builders-congress-2026/MIRRORASIA/README.md).

## Responsible development

Do not claim calibrated consumers, market representativeness, customer traction or validated accuracy without evidence. Preserve opt-in, data minimization, bounded inference and honest uncertainty. AI-assisted development must be disclosed and reviewed by the team. Third-party code and data remain subject to their own licenses and terms.
