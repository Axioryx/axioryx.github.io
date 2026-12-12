---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
---
<p class="label">Axioryx Labs / Project 001</p>

# Veyra

**Beyond decompilation. Towards program understanding.**

Veyra is a specialised language model under development for semantic program analysis and evidence-grounded malware behaviour reconstruction. The project targets open weights and local inference.

<p class="status">Malware comprehension · Local-first · Verification-driven · Under development</p>

<nav class="project-links" aria-label="Veyra project">
  <a href="#approach">Approach</a>
  <a href="#evaluation">Evaluation</a>
  <a href="https://github.com/AxioryxLabs/veyra">Workbench code ↗</a>
</nav>

## The problem

Decompilers recover code representations, static analysis identifies possible capabilities, and sandboxes record what happened in a particular run. None alone establishes what a program does across inputs and execution paths. Optimisation, obfuscation and missing or contradictory evidence make that distinction harder.

<h2 id="approach">Our approach</h2>

Start with Windows x86/x64 binaries. Give the model assembly, pseudocode, static findings and recorded execution evidence when available. Ask it to explain how logic and data flow across functions, cite the evidence for each behaviour claim, and state what remains unknown.

The next step is to make those claims testable. For example, an imported file-writing API does not prove that a program writes a file. Veyra should predict which input leads to a write, record that prediction before seeing the run, and revise it if the observation disagrees. An independent verifier checks the observed outcome; the model does not execute the program.

That is a different objective from making pseudocode readable, identifying a known signature, or labelling a sample malicious. The initial supervised experiments use benign programs with known reference behaviour. Preference optimisation and reinforcement learning are later experiments, conditional on having a reliable way to check correctness.

## Local and open

The goal is technically useful, private analysis on commodity hardware without mandatory cloud services. Tool access and execution permissions stay separate from the model. The project will measure incorrect refusals on legitimate analysis tasks, rather than treating unrestricted responses as a measure of competence.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The [behaviour prediction pilot](https://github.com/AxioryxLabs/veyra/blob/main/evaluation/BEHAVIOUR.md) compiles and runs bundled benign Windows programs. It withholds the result for a new input until predictions are recorded, then scores both the original predictions and trace-cited revisions. These controlled exercises validate the workflow, not a trained model. The [earlier claim-scoring pilot](https://github.com/AxioryxLabs/veyra/blob/main/evaluation/PROTOCOL.md#run-the-pilot) remains available.

The [disassembly-only branch pilot](https://github.com/AxioryxLabs/veyra/blob/main/evaluation/BRANCH.md) measures whether the model can compute the decisive comparison operand, predict branch direction and cite the instructions before seeing a trace. Results use 12 held-out inputs from three benign program families; this is not a malware benchmark.

The first Qwen3.5-4B adapter raised correct file-outcome predictions from 1/12 to 8/12, matching a simple larger-input rule, but fully supported predictions fell from 1/12 to 0/12. The model answered more often without demonstrating better reasoning.

The second adapter trained on debugger-observed intermediate values and examples that require abstention when the helper code is missing. On the unchanged holdout, it got 6/12 file outcomes and 6/12 jump directions right, but computed 0/12 comparison operands correctly. Neither adapter produced a fully supported prediction. The next benchmark should test value tracking and justified abstention separately.

The larger, independently reviewed benchmark is still planned. It will hold out entire program families and compare equivalent builds, benign lookalikes and cases with missing evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/AxioryxLabs/veyra) contains the local workbench, benchmark pilots and training workflow. Experimental adapters have been trained and evaluated locally, but no model weights have been publicly released.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
