---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
templateEngineOverride: njk,md
benchmarks:
  curriculum:
    id: curriculum-v6
    title: "From one calculation to a complete sequence"
    description: Four models on the same synthetic tasks. A complete sequence needs every register value, the jump direction and the simulated write.
    series: &curriculumModels
      - label: Qwen3.5-4B
        style: striped
      - label: V5
        style: lined
      - label: V6 pilot
        style: segmented
      - label: V6 full
        style: solid
    metrics:
      - label: Exact answers · all tasks
        cases: 400
        scores: [32, 38, 112, 144]
      - label: Arithmetic
        cases: 80
        scores: [12, 14, 22, 36]
      - label: Short register traces
        cases: 80
        scores: [0, 0, 3, 11]
      - label: Complete sequences
        cases: 80
        scores: [0, 0, 0, 4]
      - label: Individual register updates · partial credit
        cases: 864
        scores: [24, 28, 153, 319]
  evidence:
    id: evidence-v6
    title: "Decisions, calls and missing evidence"
    description: Standalone branches supply the value to compare. Calls require the model to compute both helper returns and the caller’s result.
    series: *curriculumModels
    metrics:
      - label: Standalone branches
        cases: 60
        scores: [20, 17, 59, 60]
      - label: Two helpers and caller
        cases: 40
        scores: [0, 0, 0, 3]
      - label: Missing helper
        cases: 40
        scores: [0, 7, 20, 22]
      - label: Trace audits
        cases: 20
        scores: [0, 0, 8, 8]
  curriculumCot:
    id: curriculum-cot-v8
    title: "Process supervision · v6 full vs v8"
    description: The same 400 synthetic tasks. v8 adds a verifier-derived work trace on the hidden-computation categories and is scored on the answer alone, with the trace stripped.
    series: &cotModels
      - label: V6 full
        style: segmented
      - label: V8 process supervision
        style: solid
    metrics:
      - label: Exact answers · all tasks
        cases: 400
        scores: [144, 158]
      - label: Arithmetic
        cases: 80
        scores: [36, 39]
      - label: Short register traces
        cases: 80
        scores: [11, 9]
      - label: Complete sequences
        cases: 80
        scores: [4, 7]
      - label: Individual register updates · partial credit
        cases: 864
        scores: [319, 358]
  evidenceCot:
    id: evidence-cot-v8
    title: "Decisions, calls and audits · v6 full vs v8"
    description: Standalone branches supply the value to compare. Calls need both helper returns and the caller’s result. Audits ask the model to find a planted error in a proposed trace.
    series: *cotModels
    metrics:
      - label: Standalone branches
        cases: 60
        scores: [60, 60]
      - label: Two helpers and caller
        cases: 40
        scores: [3, 4]
      - label: Missing helper
        cases: 40
        scores: [22, 21]
      - label: Trace audits
        cases: 20
        scores: [8, 18]
  adapters:
    id: branch-adapter-benchmark
    title: "Earlier QLoRA pilots · CPU baseline"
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
  <a href="#compute">Compute</a>
  <a href="#evaluation">Evaluation</a>
  <a href="https://github.com/Axioryx/veyra">Workbench code ↗</a>
</nav>

<h2 id="progress">Research progress</h2>

### Veyra v8 · Process supervision lifts auditing, not arithmetic

v8 puts a short, verifier-derived work trace ahead of the answer on the three hidden-computation categories (calls, missing helpers and trace audits), while arithmetic, registers, sequences and branches keep the bare v6 target. Constrained decoding emits the trace first. We score the answer alone on the same frozen 400-task benchmark as v6, strip the work, and add a self-consistency check: does the stated answer follow from the model's own trace?

The gain over v6 full concentrates almost entirely in **trace audits, which rose from 8/20 to 18/20**. Exact answers across all 400 tasks went from 144 to 158. Every other category moved within three cases, which is noise at this size.

{{ benchmarkChart(benchmarks.curriculumCot) }}

{{ benchmarkChart(benchmarks.evidenceCot) }}

On the 100 hidden-computation tasks the stated answer followed from the model's own work in **99 cases**. It never claimed a return where the evidence forced abstention and never abstained when it could answer. At the signed-equality boundary it erred on 3 of 28. Where the model does show work, the remaining errors are in the arithmetic inside the trace, not in the link from work to answer; individual register updates reached just 358 of 864. More reasoning text would only narrate the same wrong sums more faithfully; the arithmetic is the verifier's job, not the model's.

We trained the adapter with QLoRA on Kaggle Tesla T4 GPUs and evaluated locally on Radeon Vulkan. These remain generated exercises, scored once at temperature zero with no variance bars, not compiled Windows binaries or malware. No v8 weights have been released.

### Veyra v7 · The verifier improved; neither checkpoint passed

We trained a small adapter on one Kaggle Tesla T4 using 164 training and 29 validation examples, then evaluated checkpoints 41 and 82 locally on Radeon Vulkan. **Neither passed the mixed known/unknown checkpoint gate.** Both scored zero exact mixed paths: withholding unsupported claims did not help if the model also missed facts it could have recovered.

In a separate development check on two compiled benign Windows programs, the **verifier-assisted system improved from 6/8 to 8/8 exact paths** with both checkpoints unchanged. The verifier proved two caller results despite a missing helper, so those inputs bypassed the model. This is a verifier result on development cases, not a blind model benchmark. No v7 weights have been released.

[Pilot results, gate thresholds, and limitations ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/V7-PILOT.md)

### Veyra v6 · More correct calculations, few complete paths

Full v6 solved **4 of 80 complete sequences**. None of the earlier models solved one. Across all 400 tasks, accuracy rose from **28% in the pilot to 36%**. We trained the two adapters separately on Kaggle, using 1,000 examples for the pilot and 10,000 for the full run.

{{ benchmarkChart(benchmarks.curriculum) }}

The model often got the decision right for the wrong reason. In 65 of 80 sequences it predicted the correct jump and simulated write, but only four also had every intermediate value right. We count individual register updates separately, not as extra tasks.

{{ benchmarkChart(benchmarks.evidence) }}

**Where it still fails.** Both helpers returned zero in all three successful call chains. When the first helper was missing, v6 correctly withheld all results in 20/20 cases. When only the second was missing, it preserved the known first return in just 2/20. It accepted every proposed trace, including all 12 with a deliberate error.

The [frozen benchmark](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#v6-transfer-benchmark) uses 20 synthetic program families excluded from the [training ZIP](https://github.com/Axioryx/veyra/raw/main/training/veyra_branch_colab_inputs.zip). We checked the labels against native x86-64 arithmetic and evaluated locally on Radeon Vulkan. These are generated exercises, not compiled Windows binaries or malware samples.

[Four-model results and decoding method ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#v6-results-on-vulkan) · [Training runs ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#v6-curriculum)

### Earlier runs · v2 through v5

The work before v6 built the pieces the current benchmark rests on. The full tables and training settings live in the linked docs rather than on this page.

**Base model and verifier.** On six benign x64 families the offline verifier scored 24/24 findings with exact citations; untuned Qwen3.5-4B reached 22/24 only when given evidence cards, and still made definite claims on blocked paths. Adding sign-flag support to the verifier lifted a second private holdout from 21/24 to 24/24 with no retraining. A 10-family cross-function holdout showed the untuned model often returns the right final number for the wrong reason, so the path, not the answer, is what needs checking.

**v2 and v3.** Expanded v2 learned branch outcomes and helper returns; Execution v3 added debugger register traces. Both found the right instructions in every build, but v3 computed only one comparison value correctly, and a rule that simply picks the larger input beat all three models on file outcomes (8/12). This is the result that set up the verifier split: the model recognises missing evidence well and does arithmetic badly.

**v4 and v5.** v4 and v5 added register-transition and signed-boundary training with paired inputs. v5 reached 80/136 register values in full listings and cut order-sensitivity from 27/32 to 21/32 paths, but still missed most exact paths. Both abstained on every marked omission, which does not test finding missing evidence unprompted.

Full numbers and methods: [state tracking and transfer](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#state-tracking) · [execution v3](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#execution-v3-on-vulkan) and [transitions v4](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#register-transitions-v4) · [cross-function holdout](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#frozen-cross-function-holdout) · [six-family disassembly benchmark](https://github.com/Axioryx/veyra/blob/main/README.md#frozen-disassembly-benchmark).


<script defer src="{{ '/veyra-progress.js' | url }}"></script>

## The problem

Decompilers recover code representations, static analysis identifies possible capabilities, and sandboxes record what happened in a particular run. None alone establishes what a program does across inputs and execution paths. Optimisation, obfuscation and missing or contradictory evidence make that distinction harder.

<h2 id="approach">Our approach</h2>

Start with Windows x86/x64 binaries. Give the model assembly, pseudocode, static findings and recorded execution evidence when available. Ask it to explain how logic and data flow across functions, cite the evidence for each behaviour claim, and state what remains unknown.

The workbench reads ordinary GNU objdump listings for Windows x64 without executing the binary. Given a concrete input, it follows supported calls and branches to a selected target, an entry return, or an explicit evidence gap. It keeps static reachability separate from recorded execution: reaching a file-writing function is not an observed write. A local model can propose an explanation but cannot override the verifier.

That is a different objective from making pseudocode readable, identifying a known signature, or labelling a sample malicious. The initial supervised experiments use benign programs with known reference behaviour. Preference optimisation and reinforcement learning are later experiments, conditional on having a reliable way to check correctness.

<h2 id="compute">Training on Kaggle, testing locally</h2>

**Training.** We use [Kaggle’s free GPU notebooks](https://www.kaggle.com/docs/notebooks) to fine-tune Qwen3.5-4B. The [training notebook](https://github.com/Axioryx/veyra/blob/main/training/veyra_branch_colab.ipynb) targets one NVIDIA Tesla T4. With QLoRA, we keep the base model frozen in 4-bit precision and train a small adapter instead of updating every weight.

**Evaluation.** We run benchmarks on a laptop with AMD Radeon 680M integrated graphics using llama.cpp and Vulkan. We upload training and validation examples from benign programs to Kaggle, but keep the held-out tests and answer keys local. This lets us measure how well the model works on the hardware we want researchers to use.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The [behaviour prediction pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BEHAVIOUR.md) compiles and runs bundled benign Windows programs. It withholds the result for a new input until predictions are recorded, then scores both the original predictions and trace-cited revisions. These controlled exercises validate the workflow, not a trained model. The [earlier claim-scoring pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#run-the-pilot) remains available.

The [disassembly-only branch pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md) asks the model to compute the decisive comparison operand, predict branch direction and cite the instructions without seeing a trace. This pilot uses a separate holdout from the verifier evaluations above.

{{ benchmarkChart(benchmarks.adapters) }}

In these small adapter pilots, the best file-outcome result matched a rule that predicts a write for the larger input. Neither adapter improved fully supported predictions, which also require the right operand, jump direction and citations. A subsequent caller-inversion test holds the callee's return value fixed and flips which caller path reaches the write.

[Execution v3](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#execution-reasoning-corpus) and [Transitions v4](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#register-transitions-v4) each trained for 336 updates on Kaggle using 672 training and 96 validation examples. The tasks changed, so we compare the adapters on identical benchmark prompts rather than by validation loss.

These controlled benign programs do not establish general reverse-engineering or malware analysis ability. A broader benchmark would need independent review, more compiler variants and ambiguous evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/Axioryx/veyra) contains the local workbench, benchmark pilots and training workflow. We have evaluated experimental adapters locally, but have not publicly released model weights.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
