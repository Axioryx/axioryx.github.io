---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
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

The [local workbench](https://github.com/Axioryx/veyra/blob/3591bba38ef40c1ccbb635b32bead5f83bb0b361/evaluation/BRANCH.md#analyst-report) now produces a cited static report without a model. On eight cases across four benign Windows builds, it matched every independently checked path and left every path unknown when the helper body was withheld. Reaching a file-writing function in static analysis is not an observed write.

<figure class="veyra-chart" aria-labelledby="veyra-chart-title">
  <figcaption id="veyra-chart-title">
    <strong>Accepted model explanations</strong>
    <span>Qwen3.5-4B on the same local pilot. Eight inputs per condition.</span>
  </figcaption>
  <div class="veyra-chart__legend" aria-hidden="true">
    <span>Helper visible</span>
    <span>Helper withheld</span>
  </div>
  <ul class="veyra-chart__rows" role="list">
    <li>
      <span class="veyra-chart__model">Untuned model</span>
      <div class="veyra-chart__score">
        <span class="veyra-chart__sr">Helper visible: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 5"></span></span>
        <span>5/8</span>
      </div>
      <div class="veyra-chart__score veyra-chart__score--withheld">
        <span class="veyra-chart__sr">Helper withheld: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 8"></span></span>
        <span>8/8</span>
      </div>
    </li>
    <li>
      <span class="veyra-chart__model">Branch-only adapter</span>
      <div class="veyra-chart__score">
        <span class="veyra-chart__sr">Helper visible: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 5"></span></span>
        <span>5/8</span>
      </div>
      <div class="veyra-chart__score veyra-chart__score--withheld">
        <span class="veyra-chart__sr">Helper withheld: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 6"></span></span>
        <span>6/8</span>
      </div>
    </li>
    <li>
      <span class="veyra-chart__model">Grounded adapter</span>
      <div class="veyra-chart__score">
        <span class="veyra-chart__sr">Helper visible: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 4"></span></span>
        <span>4/8</span>
      </div>
      <div class="veyra-chart__score veyra-chart__score--withheld">
        <span class="veyra-chart__sr">Helper withheld: </span>
        <span class="veyra-chart__track" aria-hidden="true"><span class="veyra-chart__fill" style="--accepted: 4"></span></span>
        <span>4/8</span>
      </div>
    </li>
  </ul>
</figure>

An explanation was accepted only if its finding, basis, and citations matched the static evidence. Neither adapter beat the untuned model on this task. Model explanations are opt-in and cannot change verified findings. This is a small synthetic pilot, not a measure of general reverse-engineering or malware analysis ability.

<script defer src="{{ '/veyra-progress.js' | url }}"></script>

## The problem

Decompilers recover code representations, static analysis identifies possible capabilities, and sandboxes record what happened in a particular run. None alone establishes what a program does across inputs and execution paths. Optimisation, obfuscation and missing or contradictory evidence make that distinction harder.

<h2 id="approach">Our approach</h2>

Start with Windows x86/x64 binaries. Give the model assembly, pseudocode, static findings and recorded execution evidence when available. Ask it to explain how logic and data flow across functions, cite the evidence for each behaviour claim, and state what remains unknown.

The workbench separates a static path finding from a runtime observation. For example, an imported file-writing API does not prove that a program writes a file. On supported fixtures, the verifier links a concrete input to the callee return, the caller's conditional jump, and the instruction the path reaches. A local model can propose a cited explanation; it does not execute the program or override the verifier.

That is a different objective from making pseudocode readable, identifying a known signature, or labelling a sample malicious. The initial supervised experiments use benign programs with known reference behaviour. Preference optimisation and reinforcement learning are later experiments, conditional on having a reliable way to check correctness.

## Local and open

The goal is technically useful, private analysis on commodity hardware without mandatory cloud services. Tool access and execution permissions stay separate from the model. The project will measure incorrect refusals on legitimate analysis tasks, rather than treating unrestricted responses as a measure of competence.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The [behaviour prediction pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BEHAVIOUR.md) compiles and runs bundled benign Windows programs. It withholds the result for a new input until predictions are recorded, then scores both the original predictions and trace-cited revisions. These controlled exercises validate the workflow, not a trained model. The [earlier claim-scoring pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#run-the-pilot) remains available.

The [disassembly-only branch pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md) measures whether the model can compute the decisive comparison operand, predict branch direction and cite the instructions before seeing a trace. Results use 12 held-out inputs from three benign program families; this is not a malware benchmark.

The first Qwen3.5-4B adapter raised correct file-outcome predictions from 1/12 to 8/12, matching a simple larger-input rule, but fully supported predictions fell from 1/12 to 0/12. The model answered more often without demonstrating better reasoning.

The second adapter trained on debugger-observed intermediate values and examples that require abstention when the helper code is missing. On the unchanged holdout, it got 6/12 file outcomes and 6/12 jump directions right, but computed 0/12 comparison operands correctly. Neither adapter produced a fully supported prediction. Subsequent paired tests exposed a shortcut: taking a jump is not the same as reaching a write. The caller-inversion test keeps the callee return fixed and flips which caller path reaches the write.

The larger, independently reviewed benchmark is still planned. It will hold out entire program families and compare equivalent builds, benign lookalikes and cases with missing evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/Axioryx/veyra) contains the local workbench, benchmark pilots and training workflow. Experimental adapters have been trained and evaluated locally, but no model weights have been publicly released.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
