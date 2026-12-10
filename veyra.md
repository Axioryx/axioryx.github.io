---
layout: base.njk
title: Veyra
description: Veyra is Axioryx’s specialised language model in development for proactive defensive threat research, malware analysis and adversarial intelligence.
permalink: /veyra/index.html
mainClass: intro prose
---
<p class="label">Axioryx research · Model 001</p>

# Veyra

<p class="status">Model under development · Workbench source available · No model weights released</p>

Veyra is a **specialised language model for autonomous defensive threat research, malware analysis and adversarial intelligence** under development at Axioryx.

The goal is to help drive an investigation, not just summarise a submitted artefact. Veyra is being designed to spot emerging patterns in passive intelligence and authorised telemetry, follow evidence across related observations, triage suspicious files supplied for analysis, and reconstruct documented infection chains. Its answers should distinguish observation from inference and say what evidence would change the conclusion.

<nav class="project-links" aria-label="Veyra project">
  <a href="https://github.com/Axioryx/veyra">Workbench code ↗</a>
  <a href="#scope">Research scope</a>
  <a href="#workbench">Workbench</a>
  <a href="#evaluation">Evaluation</a>
</nav>

<h2 id="scope">Research scope</h2>

- **Proactive threat research.** Identify suspicious changes and relationships across passive intelligence, historical infrastructure observations and authorised telemetry. Use archived open-directory observations as one source of evidence, not as proof of compromise.
- **Malware triage and analysis.** Prioritise authorised samples, interpret static findings, distinguish imported functionality from observed behaviour, and connect artefacts to documented infection chains.
- **Reverse engineering.** Test whether a specialised model can read assembly and decompiler output, explain what a binary does and avoid inventing behaviour not supported by the artefact.
- **Detection engineering.** Turn corroborated findings into candidate detections and measure how those candidates perform on positive and benign examples before deployment.

Investigative autonomy means forming hypotheses, choosing among permitted evidence sources and checking alternative explanations. It does not grant permission to act on third-party systems. The research goal is technically direct answers for legitimate analysis, with clear limits when evidence is missing. The current workbench does not probe systems, retrieve samples or execute untrusted files.

<h2 id="workbench">What is available now</h2>

The [Veyra Workbench](https://github.com/Axioryx/veyra) is a local Python research tool, not a trained Veyra checkpoint. It can import supplied intelligence archives, freeze a reviewable evidence set, inspect a local file without executing it, and export sanitised examples after analyst review. It can request a cited draft from a compatible local model, or replay an archive offline without one.

<h2 id="evaluation">How we’ll measure it</h2>

Compare the untuned model and specialised variants on the same tasks and evidence. For malware triage, score correct behaviour claims and false positives. For binary analysis, test whether explanations or recovered code match the artefact rather than merely looking plausible. For investigative reasoning, check citations, independently corroborated conclusions and abstention under missing evidence.

The first training priority is reviewed threat-intelligence and malware-analysis examples, with held-out cases and explicit licensing. Start with supervised fine-tuning against an open-weight baseline; test verification-driven training only once the evaluation can reliably distinguish correct from unsupported findings.

**Veyra-Temporal** remains a secondary experiment on early warning. Its current baseline runs on synthetic fixtures and does not measure field performance. The [research journal](../research/) contains reproducible examples of the evaluation problems it addresses.

No trained Veyra weights or model-performance results have been released.
