---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
benchmarkCases: 24
benchmarkScores:
  - label: Offline verifier
    findings: 24
    cited: 24
  - label: Qwen · disassembly only
    findings: 3
    cited: 0
  - label: Qwen · with evidence cards
    findings: 22
    cited: 9
---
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

The [frozen disassembly benchmark](https://github.com/Axioryx/veyra/blob/main/README.md#frozen-disassembly-benchmark) covers six benign Windows x64 program families. Twelve native executions supplied debugger traces and independent file observations. Each case was evaluated twice: once with intact disassembly and once with a helper body withheld.

<figure class="veyra-chart" aria-labelledby="veyra-chart-title" style="--case-count: {{ benchmarkCases }}">
  <figcaption id="veyra-chart-title">
    <strong>Six-family disassembly benchmark</strong>
    <span>{{ benchmarkCases }} scored cases. Both model runs used the same untuned Qwen3.5-4B locally.</span>
  </figcaption>
  <div class="veyra-chart__legend" aria-hidden="true">
    <span>Correct finding</span>
    <span>Finding + exact citations</span>
  </div>
  <ul class="veyra-chart__rows" role="list">
    {% for row in benchmarkScores %}
    <li>
      <span class="veyra-chart__approach">{{ row.label | escape }}</span>
      <div class="veyra-chart__score">
        <span class="veyra-chart__sr">Correct findings: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--score: {{ row.findings }}"></span></span>
        <span>{{ row.findings }}/{{ benchmarkCases }}</span>
      </div>
      <div class="veyra-chart__score veyra-chart__score--cited">
        <span class="veyra-chart__sr">Correct findings with exact citations: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--score: {{ row.cited }}"></span></span>
        <span>{{ row.cited }}/{{ benchmarkCases }}</span>
      </div>
    </li>
    {% endfor %}
  </ul>
</figure>

Withholding code blocked seven paths but left five still provable. The offline verifier distinguished all twelve. Evidence cards helped Qwen reach the right conclusions, but it still made definite claims on two blocked paths. The verifier remains the source of truth, and model explanations are opt-in. These are controlled benign programs, not a benchmark of general reverse-engineering or malware analysis ability.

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

The [disassembly-only branch pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md) measures whether the model can compute the decisive comparison operand, predict branch direction and cite the instructions before seeing a trace. Results use 12 held-out inputs from three benign program families; this is not a malware benchmark.

The first Qwen3.5-4B adapter raised correct file-outcome predictions from 1/12 to 8/12, matching a simple larger-input rule, but fully supported predictions fell from 1/12 to 0/12. The model answered more often without demonstrating better reasoning.

The second adapter trained on debugger-observed intermediate values and examples that require abstention when the helper code is missing. On the unchanged holdout, it got 6/12 file outcomes and 6/12 jump directions right, but computed 0/12 comparison operands correctly. Neither adapter produced a fully supported prediction. Subsequent paired tests exposed a shortcut: taking a jump is not the same as reaching a write. The caller-inversion test keeps the callee return fixed and flips which caller path reaches the write.

A larger, independently reviewed benchmark is still planned. The current six-family suite is frozen for regression testing and kept out of training. A broader study would add more compiler variants and ambiguous evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/Axioryx/veyra) contains the local workbench, benchmark pilots and training workflow. Experimental adapters have been trained and evaluated locally, but no model weights have been publicly released.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
