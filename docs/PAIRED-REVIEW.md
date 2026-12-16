# MirrorAsia | Paired comparison review

**December 16, 2026 · Engineering candidate**  
This report covers a development build. The submitted video, competition form and public deployment are separate records. The [original review guide](JUDGE-READINESS.md) describes the live demo. Do not attribute candidate features to that demo.

## What changes a decision?

A Dhaka beverage manager has two labels and a limited fieldwork budget. The first question is whether the comparison itself is fair. In the original preview, changing only the concept identifier could change the sampled audience. The candidate assigns the same simulated shopper to both labels at all prices. This removes artificial A/B differences when inputs are identical. It does not prove the assumed preferences are true.

### Repeatable controls

Run `npm ci`, `npm test` and `node --experimental-strip-types scripts/paired-review.mjs` with Node 22.16 or later. The script makes no network calls. Use Students, 120 synthetic agents, seed 42, black packaging and identical Mango Fresh messages.

| BDT | Earlier public preview A / B | Candidate A / B | Candidate difference |
| ---: | ---: | ---: | ---: |
| 79 | 65.8 / 55.0 | 63.3 / 63.3 | 0.0 |
| 89 | 60.8 / 50.8 | 60.0 / 60.0 | 0.0 |
| 99 | 57.5 / 47.5 | 55.0 / 55.0 | 0.0 |

The [automated checks](../tests/paired.test.ts) cover 64 seeds × 3 agent counts × 3 segments × 3 prices = 1,728 A/A comparisons. They also check label swaps, copy-only edits and seed rollover. A versioned run ID separates paired output from old exports.

With A black and B red at BDT 79, the student A minus B gap ranged from −8.4 to −0.8 points over seeds 42–73. This reflects the embedded color assumptions. The range covers only random draw variation. Changing the color coefficients could reverse the ordering. It is neither a consumer confidence interval nor a reason to buy red packaging.

### Performance and deployment boundary

One local run on Node 24.24.0 x64, 50 warmups then 1,000 simulations per size. Each call produced 18 rows. Timing covers the simulation function only.

| Agents per segment | Median | 95th percentile |
| ---: | ---: | ---: |
| 120 | 0.520 ms | 0.860 ms |
| 500 | 2.323 ms | 4.007 ms |

These measurements exclude rendering, the 32-seed sweep, network latency, provider charges and concurrent production traffic. The sweep runs locally on the selected segment. It makes zero model calls. Production scaling needs end-to-end latency, failure rate and per-request usage measurements before any service guarantee.

## Three-minute candidate walkthrough

| Time | Show | Say |
| --- | --- | --- |
| 0–20 s | Two labels and a price | “A beverage team needs to decide which question is worth putting in front of real shoppers.” |
| 20–55 s | Identical inputs and zero gap | “First we check that changing a label ID cannot manufacture a winner.” |
| 55–85 s | Change B to red, then switch the explanation to Bangla | “The same synthetic shoppers see both options. The range shows how much the score moves across simulated samples.” |
| 85–115 s | Change only the message | “The numeric model cannot judge copy. Optional AI critique proposes a hypothesis for a controlled test.” |
| 115–145 s | Human Check protocol and comparison | “We freeze one question and evaluate consented observations against a fixed baseline. With no observations we report no accuracy.” |
| 145–165 s | Research registry | “Census and expenditure data describe context. They cannot tell us who prefers this drink.” |
| 165–180 s | Buyer decision | “The next decision is whether a paid pilot improves the research brief enough to justify the fee.” |

A local build can demonstrate Human Check without AI. Only demonstrate real model output when the configured service is available with consent. The UI test used a mock response to check export wiring. Never present a fixture as live inference.

## Pilot design and economics

**Buyer hypothesis.** An FMCG insights lead or agency strategist pays for a documented concept-screening brief before commissioning fieldwork. Deliver the two concepts, input assumptions, reproducible comparison, bilingual question and a falsifiable test. The buyer keeps full approval over research and launch decisions.

**Illustrative break-even calculation.** If a team spends 12 hours today and 7 hours with the tool, at BDT 1,200 per hour, gross time value is BDT 6,000. At a hypothetical BDT 4,000 fee and BDT 1,000 extra review cost, the remaining value is BDT 1,000. Break-even requires 4.17 hours saved. Saving only two hours loses BDT 2,600. These are examples, not measured savings, pricing commitments or sales. Budget fieldwork separately in both cases.

**Discovery record.** Log the last actual decision, current workflow, elapsed staff hours, rework, spending authority, acceptable pilot fee, dated evidence of interest and reasons for refusal. Count a paying customer only after payment. No interviews or commitments are asserted here.

**Primary study.** Freeze a single segment, one price and two messages with identical packaging. Randomize consenting adults to one message. Keep model output hidden. Ask “Would you buy this product at the price shown?” or “আপনি কি দেখানো দামে এই পণ্যটি কিনবেন?” Record yes, no and skip separately. Report skips and refusal rates by arm. Define recruitment, minimum detectable effect and sample size before fieldwork. Record exclusions, selection bias and language effects. Obtain consent and withdrawal procedures, retention limits and review before recruitment.

**Decision rule.** This copy-only test predicts a tie by construction. A meaningful observed gap challenges the model's scope. Keep independent holdout data separate from tuning. Compare equal-cell mean absolute error against a constant 50% reference and the buyer's existing forecast on the same cells. Report cell sizes and uncertainty. Stop expansion if the model fails to improve on the existing forecast. Never infer accuracy from a complete CSV alone.

**Expansion.** A second market needs licensed local sources, consented outcomes, translated prompts, a local reviewer and fresh holdout evaluation. No international partner or NRB contribution is claimed. Record actual work and contributor permission before attribution.

**Development disclosure.** OpenAI Codex assisted with the candidate implementation, automated checks, benchmark and review material. Human review, independent customer validation and final competition approval remain unverified.

## Can price improve a beverage choice forecast?

**Separate public-data experiment, December 16.** Open Price evidence in the candidate to explore the three evaluation windows, including every week in which the price model did worse. Open Pilot budget to vary the buyer's time and cost assumptions. Neither panel sends inputs over the network.

The [ISLR OJ dataset](https://rdrr.io/cran/ISLR/man/OJ.html) contains 1,070 orange juice purchases. The binary target is Citrus Hill versus Minute Maid, conditional on buying one of the two. We did not model non-purchase, willingness to pay, packaging or text. The dataset has no verified link to the target Dhaka population. No research participant records were collected for this project.

### Method and result

Use weeks 227–239 as the initial 258 training observations. Predict the next 13 weeks, refit using only earlier weeks, and repeat twice. Each test observation receives exactly one prediction. Models use the historical overall share, a logistic model with store intercepts, or those intercepts plus the difference in the two sale prices. No loyalty feature, identity or target-week brand share is used. Sale prices must be available at prediction time. Hyperparameters are fixed in the [script](../scripts/price-audit.mjs).

| Weeks tested | Earlier purchases | Test purchases | Overall share loss | Store loss | Store + price loss | Weeks improved vs store |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 240–252 | 258 | 190 | 0.2490 | 0.2560 | 0.2474 | 9/13 |
| 253–265 | 448 | 293 | 0.2389 | 0.1992 | 0.1724 | 12/13 |
| 266–278 | 741 | 329 | 0.2307 | 0.2064 | 0.1835 | 8/13 |
| Pooled | — | 812 | 0.2380 | 0.2154 | 0.1945 | 29/39 |

Brier loss is the mean squared difference between a probability and a binary outcome. We weight pooled scores by purchase count. Relative loss reduction is 1 − 0.19445168 / 0.21542894 = **9.74%**. A second local calculation using SciPy BFGS agreed to six decimal places for the window losses. This checks the computation only. It does not establish independent replication, statistical significance, causal price effects, or a gain in percentage accuracy. Repeat buyers, promotion effects and time trends can affect these results. Adding price failed to improve 10 of 39 weeks.

**Reproduce.** With Node 22.16+, download the [public CSV](https://vincentarelbundock.github.io/Rdatasets/csv/ISLR/OJ.csv) locally as OJ.csv. Run `node scripts/price-audit.mjs OJ.csv --check` from the repository root. This checks the source SHA-256, refits all models and compares [aggregate outputs](evidence/price-audit.json). The repository includes no raw purchase rows. To build the offline review after npm ci, run `node scripts/offline-review.mjs`. It runs the paired preview locally with cloud AI disabled.

**Decision for a buyer.** Use price as a candidate feature for the next local study. Require a separate, permissioned local holdout before using a trained model for Bangladeshi decisions. The public-data model never feeds the synthetic scores.

**বাংলা সারাংশ।** দোকানের তথ্যের সঙ্গে দুই ব্র্যান্ডের দামের ব্যবধান যোগ করে পরবর্তী সপ্তাহগুলোর কেনাকাটা যাচাই করেছি। ৮১২টি পরীক্ষার রেকর্ডে গড় ব্রায়ার ত্রুটি ৯.৭৪% কমেছে। ৩৯ সপ্তাহের ১০টিতে উন্নতি হয়নি। এই পরীক্ষা দিয়ে ঢাকার মানুষের কেনাকাটা বা পণ্যের মোট চাহিদা সম্পর্কে সিদ্ধান্ত নেওয়া যাবে না।
