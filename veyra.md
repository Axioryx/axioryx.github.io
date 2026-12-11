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
  <a href="#approach">Approach</a>
  <a href="#evaluation">Evaluation</a>
  <a href="https://github.com/Axioryx/veyra">Workbench code ↗</a>
</nav>

## The problem

Decompilers recover code representations, static analysis identifies possible capabilities, and sandboxes record what happened in a particular run. None alone establishes what a program does across inputs and execution paths. Optimisation, obfuscation and missing or contradictory evidence make that distinction harder.

<h2 id="approach">Our approach</h2>

Start with Windows x86/x64 binaries. Give the model assembly, pseudocode, static findings and recorded execution evidence when available. Preserve the relationships between functions and the provenance of each observation. Ask the model to explain how logic and data flow across functions, cite evidence for each behaviour claim, and state what remains unknown.

That is a different objective from making pseudocode readable, identifying a known signature, or labelling a sample malicious. Training will start with reviewed examples and known reference behaviour. Preference optimisation and reinforcement learning are later experiments, conditional on having a reliable way to check correctness.

## Local and open

The goal is technically useful, private analysis on commodity hardware without mandatory cloud services. Tool access and execution permissions stay separate from the model. The project will measure incorrect refusals on legitimate analysis tasks, rather than treating unrestricted responses as a measure of competence.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The proposed **Veyra-Bench** will hold out entire program families, compare equivalent compiler builds and misleading lookalikes, and test what happens when decisive evidence is removed. It will measure behavioural accuracy, semantic consistency, claim-level evidence support, appropriate abstention, latency and memory use. The [benchmark protocol](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md) describes the planned 200-task test set, model targets and development roadmap.

## Development status

**Research and development.** The public [Veyra Workbench](https://github.com/Axioryx/veyra) supports local static metadata extraction and reviewed evidence workflows. It is not a trained model or a program-understanding benchmark. Specialised weights and performance results have not been released.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
