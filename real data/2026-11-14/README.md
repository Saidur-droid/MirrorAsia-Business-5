# Bangladesh research sources · 14 November 2026

This index was added on December 16 to restore the research link. It describes the [existing MCP source registry and quality checks](../../mcp/src/research.ts) for snapshot `2026-11-14`. It contains no individual responses or republished raw datasets.

## What the registry supports

| Source | Recorded use | Limit |
| --- | --- | --- |
| BBS Population and Housing Census 2022 | Selected city totals and Chattogram and Sylhet ward records | No Dhaka ward extraction or individual purchasing data |
| BBS Household Income and Expenditure Survey 2022 | Household expenditure context | No concept choice or willingness-to-pay benchmark |

The registry identifies four extracted source records. Other entries include candidates and methodological references. See each record for its original URL, geography, processing status and rights limitations.

## A reproducible quality check

Subtract the printed household count from the sum across wards. Chattogram yields 823,242 − 822,882 = **360**. Sylhet yields 116,711 − 116,711 = **0**. Keep the Chattogram discrepancy visible until the underlying definitions and table totals have been reconciled.

The [Research MCP tools](../../docs/MCP-USAGE-EVIDENCE.md) expose this context. The [preview model](../../src/lib/engine.ts) uses illustrative assumptions. Neither the census nor HIES validates beverage preferences. Commercial redistribution rights remain unreviewed.

[Review the demo](../../docs/JUDGE-READINESS.md) · [Evidence and research plan](../../docs/MIRRORASIA-RESEARCH-TO-PRODUCT.md)
