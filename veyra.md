---
layout: base.njk
title: Veyra
description: Veyra is an AI-native proactive cyber defence system under development at Axioryx.
permalink: /veyra/index.html
mainClass: intro prose
---
<p class="label">Axioryx research · Model 001</p>

# Veyra

<p class="status">Under development · No public model release</p>

Veyra is an **AI-native proactive cyber defence system** under development at Axioryx. A specialised language model will reason over evidence to help defenders investigate emerging threats, anticipate likely next steps and act earlier.

Most security workflows start with an alert. Veyra is designed to start with a question: *What does the available evidence suggest, and what should a defender look for next?* The aim is to recognise signs of attack preparation, connect fragmented intelligence and produce detections that can be tested before deployment.

> **The ultimate goal is to detect threats before they become incidents.**

## What Veyra is being designed to do

- **Threat intelligence.** Examine passive intelligence and authorised telemetry for infrastructure associated with known or emerging campaigns. Record the provenance and timing of observations, and distinguish meaningful corroboration from shared infrastructure or duplicate reporting.
- **Malware intelligence.** Help analysts interpret provided samples and reports in isolated environments. Summarise observed behaviour and relate it to endpoint and network evidence.
- **Attack-chain reconstruction.** Build timelines from reports and telemetry, mark which steps are observed or inferred, and retain competing explanations when the evidence is incomplete.
- **Defensive forecasting.** Estimate which follow-on behaviours are plausible and what evidence would support or refute each prediction. Abstain when the evidence does not justify a useful warning.
- **Detection engineering.** Propose candidate detections with supporting evidence, test them on historical and benign telemetry, and surface false positives and blind spots for analyst review.

## How an investigation would work

1. **Scope the question.** Use a bounded set of read-only sources, such as passive intelligence reports and telemetry the defender is permitted to inspect.
2. **Form and check hypotheses.** Correlate dated evidence, look for independent support and counterevidence, and keep a record of what was checked. Do not treat a plausible model explanation as proof.
3. **Preserve the findings.** Keep an investigation history with citations, confidence, unresolved questions and explicit gaps in coverage. Make it possible for an analyst to reproduce or challenge the result.
4. **Propose a defensive action.** Produce a monitoring recommendation or candidate detection. Analysts review any change to production controls; Veyra is not designed to probe third-party systems or deploy responses on its own.

## First experiment: Veyra-Temporal

Can a specialised model forecast the next observable defensive signal in a campaign using only evidence available at a fixed cutoff? Veyra-Temporal will use timestamped historical reports and telemetry to build partial timelines, then compare model predictions against independently documented follow-on events.

Evaluation will compare an unmodified open-weight model and simple heuristic baselines against specialised variants. It will measure forecast accuracy, false alerts, warning lead time, evidence citation quality and how often the system can usefully abstain. Campaign-disjoint and time-ordered splits will help limit leakage; prospective evaluation is needed to test performance on genuinely new observations. The [research journal](../research/) documents small, reproducible examples of these evaluation problems.

## Model development

The plan starts with a local harness and an open-weight baseline, followed by a benchmark and supervised fine-tuning on curated investigation examples. Verification-driven reinforcement learning would come later, using independently checked outcomes and reproducible detections as signals. Fluent but unsupported claims are not a success criterion.

| Stage | Planned deliverable |
| --- | --- |
| Veyra 0.1 | Local research harness and baseline evaluation for defensive reasoning and malware comprehension |
| Veyra 0.2 | Persistent investigations and read-only defensive tool integration |
| Veyra-Bench | Independent benchmark for evidence grounding, forecasting and detection validation |
| Veyra 0.3 | First specialised supervised fine-tune |
| Veyra 0.4 | Experiments in learning from verified investigative outcomes |
| Veyra-Temporal | Early-warning and attack-chain forecasting experiments, beginning with historical replay |
| Veyra 1.0 | Evaluated public release, subject to results and release review |

These are research milestones, not release promises. Veyra has no published performance figures or model weights. The goal is to publish methods, evaluation results and eligible artefacts as the work progresses.
