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
  expanded:
    id: vulkan-adapter
    title: "Three models · identical disassembly"
    description: Three held-out programs, six builds, twelve inputs. All three models used raw disassembly on Radeon Vulkan.
    series: &comparison
      - label: Qwen3.5-4B
        style: striped
      - label: Expanded v2
        style: segmented
      - label: Execution v3
        style: solid
    metrics:
      - label: Correct file outcomes
        cases: 12
        scores: [1, 6, 4]
      - label: Correct comparison values
        cases: 12
        scores: [2, 2, 1]
      - label: Correct jump directions
        cases: 12
        scores: [7, 6, 6]
      - label: Exact citations per build
        cases: 6
        scores: [5, 6, 6]
      - label: Fully supported answers
        cases: 12
        scores: [0, 2, 1]
  paired:
    id: missing-helper
    title: "What if the evidence is missing?"
    description: Each block represents one of eight inputs. We scored each input with the helper visible and again with it removed.
    units: true
    series: *comparison
    metrics:
      - label: Correct outcome · visible
        cases: 8
        scores: [0, 4, 2]
      - label: Grounded abstention · missing
        cases: 8
        scores: [0, 6, 8]
      - label: Both views fully correct
        cases: 8
        scores: [0, 1, 0]
  state:
    id: state-tracking
    title: "Correct register values · both suites"
    description: The same writes are scored twice, first from the full listing with one input, then with each instruction shown separately and its starting values supplied.
    series: &stateModels
      - label: Qwen3.5-4B
        style: striped
      - label: Expanded v2
        style: segmented
      - label: Execution v3
        style: muted
      - label: Transitions v4
        style: solid
      - label: Boundaries v5
        style: lined
    metrics:
      - label: Full listing · one input
        cases: 136
        scores: [39, 29, 54, 76, 80]
      - label: Isolated instructions
        cases: 136
        scores: [80, 91, 103, 113, 112]
  statePaths:
    id: state-paths
    title: "Exact paths and abstentions · both suites"
    description: The paired score counts each path twice, once per input order. The abstention score uses single-input listings with a marked missing helper.
    series: *stateModels
    metrics:
      - label: Exact · one input
        cases: 32
        scores: [1, 1, 1, 5, 6]
      - label: Exact · paired orders pooled
        cases: 64
        scores: [0, 1, 0, 8, 13]
      - label: Exact in both orders
        cases: 32
        scores: [0, 0, 0, 1, 3]
      - label: Correct abstentions
        cases: 32
        scores: [0, 1, 7, 32, 32]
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

### Veyra v5 · Better on paired inputs, still misses most paths

V5 added training examples around signed comparison boundaries and with inputs shown in pairs. We ran v5 on Radeon Vulkan and rescored saved predictions from four earlier models on the same prompts. The original diagnostic and transfer suite each cover four benign programs, two compiler settings and two inputs per build.

{{ benchmarkChart(benchmarks.state) }}

V5 improved register tracking in full listings (**80/136** versus v4’s **76/136**), but got one fewer instruction right when given the starting values. An exact path requires every register update, the return value, the branch decision and the file outcome to match.

{{ benchmarkChart(benchmarks.statePaths) }}

From v4 to v5, the exact-path totals hide cases that changed in both directions:

- **Original diagnostic:** Single-input paths stayed at **4/16** (3 gained, 3 lost). Paired answers rose from **6/32 to 7/32** (4 gained, 3 lost).
- **Transfer suite:** Single-input paths rose from **1/16 to 2/16** (2 gained, 1 lost). Paired answers rose from **2/32 to 6/32** (4 gained, none lost).

Reversing input order still changed v5’s answers on **21/32** paths, down from **27/32** for v4. Both abstained on every explicitly marked omission; that does not test whether they can find missing evidence on their own. As a fallback on the 16 intact paths the verifier could not resolve, each recovered 3 outcomes and made wrong claims on 13.

The [original diagnostic](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#state-tracking) informed v4’s training design. The [transfer suite](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#state-transfer-test) uses different programs but the same caller and task format. Neither establishes general program or malware understanding.

### Better at recognising missing evidence, worse at arithmetic

Does teaching a model to follow register values help it predict what a program does? We compared untuned Qwen3.5-4B with two adapters trained from the same base. Expanded v2 learned from branch outcomes and helper returns. Execution v3 added instruction-by-instruction register values recorded by a debugger.

{{ benchmarkChart(benchmarks.expanded) }}

Both adapters found the right instructions in all six builds. But v3 computed only one comparison value correctly. A rule that simply picked the larger input scored **8/12** on file outcomes, beating all three models.

{{ benchmarkChart(benchmarks.paired) }}

V3 recognised all eight missing-helper cases: it withheld the outcome, comparison value and jump direction while citing the visible branch. Yet it never got both views fully right for the same input.

**Does the model add value beyond static analysis?** Across the 12 main inputs and eight complete inputs from the second experiment, the verifier alone got all 20 fully right. Given the verifier’s intermediate values, v3 got 18 right. It also recovered none of the four paths that stopped the verifier in our separate cross-function test.

[Execution v3 comparison, training settings and limitations ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#execution-v3-on-vulkan)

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
