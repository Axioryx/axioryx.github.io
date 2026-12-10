---
title: Forecasting without hindsight
date: 2026-12-11
kind: Synthetic study
description: A six-case replay shows how late-arriving evidence can make a weak early-warning rule look more accurate.
---
A historical record tells you when something happened. It does not necessarily tell you when a defender could have known about it. Confusing the two can make an early-warning system look better in a replay than it would have been at decision time.

## Design

The table below is a synthetic fixture, not campaign data. For each case, freeze evidence at an investigation cutoff **T**. A clue counts only if both its event time and its first availability to the investigator were at or before T. The outcome is whether an independently labelled follow-on event occurs in the next 24 hours.

The same rule is evaluated twice: predict a follow-on event when at least two distinct clues count. The chronological replay uses the frozen snapshots. The hindsight replay incorrectly counts clues whose event time precedes T even if their records arrived later.

| Case | Clues visible at T | Clues in final record | Follow-on event |
| --- | ---: | ---: | --- |
| A | 2 | 2 | Yes, T + 6 h |
| B | 1 | 2 | Yes, T + 4 h |
| C | 0 | 2 | Yes, T + 12 h |
| D | 2 | 2 | No |
| E | 1 | 1 | No |
| F | 0 | 1 | No |

## Results

| Replay | True positives | False positives | False negatives | Precision | Recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| Chronological | 1 | 1 | 2 | 50% | 33% |
| Hindsight | 3 | 1 | 0 | 75% | 100% |

To reproduce the counts, predict positive for A and D using the first clue column, then for A, B, C and D using the second. Compare each set with the true positive cases A, B and C. The only valid measured lead time for the chronological replay is six hours, in case A. The apparent warnings for B and C cannot be credited at T.

## What to carry into real evaluations

Track both event and evidence-availability timestamps, and keep the outcome labels separate from the pre-cutoff snapshot. For records revised later, use the version the system could actually have seen. Delay precision and lead-time claims until the protocol handles late arrivals, observation gaps and repeated reports from the same campaign.

This fixture demonstrates how leakage affects these calculations; it does not estimate field performance. A meaningful comparison would use time-ordered, campaign-disjoint data, an explicit observation horizon, and a prospective test where predictions are recorded before outcomes arrive.
