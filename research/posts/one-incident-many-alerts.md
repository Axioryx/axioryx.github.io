---
title: One incident, many alerts
date: 2026-12-11
kind: Synthetic study
description: A seven-case detection replay separates alert volume from the precision and recall of incident review.
---
A rule can generate a dozen correct alerts for the same incident without helping an analyst find a dozen incidents. When the decision is which cases to review, count cases first and measure alert volume separately.

## Design

Replay a fixed set of seven synthetic, independently labelled cases. Treat each case as queued for review if at least one alert is emitted. Count emitted alerts separately, including duplicates. The fixture gives each alert an unambiguous case ID; a real evaluation would need a documented and independently checked grouping policy.

| Case | In scope for review? | Alerts emitted |
| --- | --- | ---: |
| A | Yes | 4 |
| B | Yes | 2 |
| C | No | 1 |
| D | No | 1 |
| E | Yes | 0 |
| F | No | 0 |
| G | No | 0 |

## Results

Six of eight alert records come from in-scope cases, so alert-level precision is **75%**. At the case level, A and B are true positives, C and D are false positives, and E is missed. Case-level precision is **2/4 = 50%**, recall is **2/3 ≈ 67%**, and the false-positive rate is **2/4 = 50%** across negative cases C, D, F and G.

For a sensitivity check, replace A's four alerts with 40. Alert-level precision rises to **42/44 ≈ 95%**. Case-level results do not change: no additional useful case was found, and the raw alert volume rose from eight to 44.

## Reporting recommendation

Report case-level precision and recall alongside alert count and the number of reviewable cases. Define the grouping key and time window before comparing rules. If the data lacks reliable case IDs, audit a sample of groups for wrongly merged and split incidents. For review-queue decisions, the unit of evaluation should match the unit an analyst actually handles.

This fixture isolates duplication. It does not account for analyst triage time, overlapping incidents, or the cost of missing different classes of event.
