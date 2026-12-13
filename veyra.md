---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
templateEngineOverride: njk,md
benchmarks:
  crossFunction:
    id: cross-function-holdout
    title: "Cross-function reasoning · 10 new program families"
    description: Untuned Qwen3.5-4B interpreting static evidence locally on Radeon Vulkan.
    series:
      - label: Correct predictions
        style: solid
    metrics:
      - label: All four fields correct
        cases: 40
        scores: [31]
      - label: Both views fully correct
        cases: 20
        scores: [14]
      - label: Known final values
        cases: 30
        scores: [26]
      - label: Required abstentions
        cases: 10
        scores: [10]
  signFlag:
    id: sign-flag-benchmark
    title: "Second native holdout: sign-flag coverage"
    description: Matched evidence-card reviews with the same Qwen3.5-4B on Radeon Vulkan.
    series:
      - label: Before sign-flag support
        style: striped
      - label: After sign-flag support
        style: solid
    metrics:
      - label: Correct findings
        cases: 24
        scores: [21, 24]
      - label: Findings with exact citations
        cases: 24
        scores: [20, 24]
      - label: Exactly cited blockers
        cases: 7
        scores: [6, 7]
  snapshot:
    id: six-family-benchmark
    title: Original six-family disassembly snapshot
    description: Both Qwen reviews used the same untuned Qwen3.5-4B locally.
    series:
      - label: Offline verifier
        style: solid
      - label: Qwen · disassembly only
        style: striped
      - label: Qwen · evidence cards
        style: segmented
    metrics:
      - label: Correct findings
        cases: 24
        scores: [24, 3, 22]
      - label: Findings with exact citations
        cases: 24
        scores: [24, 0, 9]
  adapters:
    id: branch-adapter-benchmark
    title: "Raw disassembly: earlier QLoRA pilots"
    description: Qwen3.5-4B compared on identical prompts from three benign program families.
    series:
      - label: Untuned
        style: striped
      - label: Branch-only adapter
        style: solid
      - label: Grounded adapter
        style: segmented
    metrics:
      - label: Correct file outcomes
        cases: 12
        scores: [1, 8, 6]
      - label: Fully supported predictions
        cases: 12
        scores: [1, 0, 0]
---
{% from "veyra-chart.njk" import benchmarkChart %}
<p class="label">Axioryx / Project 001</p>

# Veyra

**Beyond decompilation. Towards program understanding.**

Veyra is a specialised language model under development for semantic program analysis and evidence-grounded malware behaviour reconstruction. The project targets open weights and local inference.

<p class="status">Malware comprehension · Local-first · Verification-driven · Under development</p>

<nav class="project-links" aria-label="Veyra project">
  <a href="#progress">Progress</a>
  <a href="#approach">Approach</a>
  <a href="#evaluation">Evaluation</a>
  <a href="https://github.com/Axioryx/veyra">Workbench code ↗</a>
</nav>

<h2 id="progress">Research progress</h2>

### Following values across functions

Can a model tell which function ran, what it returned and how the caller used that value? We tested 20 inputs on 10 new benign Windows programs. Each input appeared twice: once with the full listing and once with a helper removed. Half the omissions affected the answer.

{{ benchmarkChart(benchmarks.crossFunction) }}

The model saw one static path at a time, including helper returns and arithmetic operands, but not the final answer. We checked four fields against native runs: the first helper’s return, the selected route, that route’s return and the final result.

Getting the final number right did not always mean understanding the path. In three cases, Qwen returned the right number but named the wrong helper. A register the verifier didn’t support stopped analysis of four more cases. We kept them in the [frozen holdout results](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#frozen-cross-function-holdout).

This measures how an existing model interprets evidence, not a gain from training Veyra.

### Earlier disassembly experiments

The workbench can follow sign-flag jumps after supported comparisons and register self-tests. We reran the second private holdout on the same cases and native reference observations to isolate the change in verifier coverage.

{{ benchmarkChart(benchmarks.signFlag) }}

Total runtime was 278.47 s before and 283.24 s after. Neither run guessed on blocked paths. The verifier supplied better evidence; the model was not retrained.

The [original frozen disassembly benchmark](https://github.com/Axioryx/veyra/blob/main/README.md#frozen-disassembly-benchmark) covered six benign Windows x64 families. Debugger traces and independent file observations supplied the reference. Each input was scored with intact disassembly and again with a helper body withheld.

{{ benchmarkChart(benchmarks.snapshot) }}

Evidence cards helped Qwen reach the right conclusions, but it still made definite claims on two blocked paths. Checked model explanations remain opt-in and never override deterministic findings.

<script defer src="{{ '/veyra-progress.js' | url }}"></script>

## The problem

Decompilers recover code representations, static analysis identifies possible capabilities, and sandboxes record what happened in a particular run. None alone establishes what a program does across inputs and execution paths. Optimisation, obfuscation and missing or contradictory evidence make that distinction harder.

<h2 id="approach">Our approach</h2>

Start with Windows x86/x64 binaries. Give the model assembly, pseudocode, static findings and recorded execution evidence when available. Ask it to explain how logic and data flow across functions, cite the evidence for each behaviour claim, and state what remains unknown.

The workbench reads ordinary GNU objdump listings for Windows x64 without executing the binary. Given a concrete input, it follows supported calls and branches to a selected target, an entry return, or an explicit evidence gap. It keeps static reachability separate from recorded execution: reaching a file-writing function is not an observed write. A local model can propose an explanation but cannot override the verifier.

That is a different objective from making pseudocode readable, identifying a known signature, or labelling a sample malicious. The initial supervised experiments use benign programs with known reference behaviour. Preference optimisation and reinforcement learning are later experiments, conditional on having a reliable way to check correctness.

## Local and open

The goal is technically useful, private analysis on commodity hardware without mandatory cloud services. Tool access and execution permissions stay separate from the model. The project will measure incorrect refusals on legitimate analysis tasks, rather than treating unrestricted responses as a measure of competence.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The [behaviour prediction pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BEHAVIOUR.md) compiles and runs bundled benign Windows programs. It withholds the result for a new input until predictions are recorded, then scores both the original predictions and trace-cited revisions. These controlled exercises validate the workflow, not a trained model. The [earlier claim-scoring pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#run-the-pilot) remains available.

The [disassembly-only branch pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md) asks the model to compute the decisive comparison operand, predict branch direction and cite the instructions without seeing a trace. This pilot uses a separate holdout from the verifier evaluations above.

{{ benchmarkChart(benchmarks.adapters) }}

In these small adapter pilots, the best file-outcome result matched a rule that predicts a write for the larger input. Neither adapter improved fully supported predictions, which also require the right operand, jump direction and citations. A subsequent caller-inversion test holds the callee's return value fixed and flips which caller path reaches the write.

The [resumable QLoRA notebook](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#build-a-supervised-branch-corpus) now supports Kaggle and Colab. The expanded branch corpus contains 504 training examples and 72 validation examples. We keep the private holdouts separate. No new checkpoint results are available for this expanded corpus.

These controlled benign programs do not establish general reverse-engineering or malware analysis ability. A broader benchmark would need independent review, more compiler variants and ambiguous evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/Axioryx/veyra) contains the local workbench, benchmark pilots and training workflow. Experimental adapters have been trained and evaluated locally, but no model weights have been publicly released.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
