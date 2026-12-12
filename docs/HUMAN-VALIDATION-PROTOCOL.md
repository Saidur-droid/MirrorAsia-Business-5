# Human validation protocol — draft, not approved for recruitment

The goal is to measure how a frozen illustrative model compares to actual **stated purchase intent** for the same beverage concept, price and audience in Dhaka. This cannot measure actual purchasing behavior or national representativeness.

## 1. Study governance

Owner must approve the study contact, eligibility (18+ adults in the target market), informed consent in Bangla/English, voluntary participation, data minimization, exact retention period, withdrawal process and security/bot-abuse plan before recruitment. No collection of names, email, phone, precise location, or raw respondent data in this public repo. Do not recruit until review is complete. The existing pilot handler is not certified, independently approved, or verified in production.

## 2. Fix the comparison

Freeze concept names, packaging, messages, prices, segment definitions, study version, question wording, seed, engine commit and predictions before any outcome is inspected. Use one assigned concept-price cell per eligible participant, randomly allocated within segment where feasible. Do not let respondents choose their treatment or mix responses from unrelated studies.

Use the same question for each cell: "At this price, how likely would you be to consider purchasing this fictional beverage?" Scale 1–5, with positive defined in advance as 4–5. This is stated intention, not observed sales. Avoid leading prompts. Do not show synthetic predictions to participants.

## 3. Pilot sample and evaluation

Start with a small feasibility pilot. For balanced coverage across 3 segments × 2 concepts × 3 prices, 10 completed independent participants per cell would mean 180 total. That is a minimum descriptive pilot target, not a power calculation or proof of accuracy. Design a larger study and sample-size calculation before any generalization.

Use a separate calibration dataset if model tuning occurs and a genuinely independent holdout for final evaluation; record study protocol and hashes before collection. Keep holdout inaccessible to the calibration team until freeze. Suppress cells below 10 and disclose recruitment bias, missing cells, denominator and non-response. Deduplication tokens cannot establish identity or independence.

## 4. Report

For each matched cell, report the observed positive fraction, Wilson 95% interval for the observed proportion (descriptive under independent sampling), model predicted propensity, absolute percentage-point error and denominator. Report macro MAE, weighted MAE, sample size and cell coverage, not a fake accuracy percentage. Compare to a prespecified baseline and report failures, drift and group-level disparities.

MirrorScore is unavailable until the governance, scope, baseline, coverage and independent holdout gates pass. A future score must specify the formula, metric units, model/version, population, category and date. Do not convert a convenience pilot into an accuracy claim.

## 5. Business evidence (separate)

Interview actual FMCG brand/insight teams; record the decision, current alternatives, pain, willingness to trial, and approval to share a redacted summary. Do not invent customer names, revenue, contracts or letters of intent. Maintain consented private notes and publish only authorized aggregate evidence.

## 6. Status

No genuine responses or holdout dataset supplied here; no error result or score claimed. The owner must approve and execute real recruitment or provide an authorized existing study. Test fixtures are software checks only and never enter the public evidence ledger.
