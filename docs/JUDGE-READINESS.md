# MirrorAsia prototype review guide

[Open Scenario Studio](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/studio) · [Homepage](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/) · [API health](https://mirrorasia-iabc-2026.mirrorasia-builders.workers.dev/api/health)

## Try a price comparison

1. Choose a Dhaka customer segment and two beverage concepts. Use hypothetical details only.
2. Enter at least two prices in BDT and run the simulation.
3. Compare the concepts at the same price. Change one price and run again to see how the simulated results change.
4. Review Confidence Lab and Human Check for the evidence behind the results.

The [simulation engine](../src/lib/engine.ts) uses synthetic agents. Its results illustrate assumptions and do not establish actual demand or validated accuracy. Optional AI critique suggests questions to investigate. You can complete the comparison without using it.

## Check the evidence

| Question | Where to look |
| --- | --- |
| What ran in production? | [Verification record](PRODUCTION-VERIFICATION-2026-12-15.md) and [December 15 Worker snapshot](../source/production-snapshot/20261215-live) |
| How does the live homepage relate to the source? | [Homepage release](releases/2026-10-15-live-homepage.md) and [Studio release](releases/2026-11-06-ai-research-production.md). The deployed homepage can differ from a local build. |
| Which MCP tools were checked? | [Endpoint and tool list](MCP-USAGE-EVIDENCE.md) and [authenticated deployment checks](https://github.com/Saidur-droid/MirrorAsia-Business-5/actions/runs/49606438171) |
| What data informs this work? | [Bangladesh research source registry](../mcp/src/research.ts) and [AI provenance](AI-PROVENANCE.md) |
| How would human evidence be assessed? | [Research plan](MIRRORASIA-RESEARCH-TO-PRODUCT.md) and [aggregate evidence checks](../src/lib/research.ts) |

[Return to the project overview](../README.md)
