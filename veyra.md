---
layout: base.njk
title: Veyra
description: Veyra is a local-first language model research project for semantic program understanding and evidence-grounded malware behaviour reconstruction.
permalink: /veyra/index.html
mainClass: intro prose
templateEngineOverride: njk,md
benchmarks:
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
    title: "Following the same 70 register updates"
    description: Four benign programs, two compiler settings and two inputs per build. Each row counts correct values after the same instructions.
    series: *comparison
    metrics:
      - label: Paired · ascending
        cases: 70
        scores: [19, 9, 34]
      - label: Paired · reversed
        cases: 70
        scores: [15, 7, 20]
      - label: One input at a time
        cases: 70
        scores: [21, 12, 30]
      - label: One instruction at a time
        cases: 70
        scores: [42, 52, 55]
  statePaths:
    id: state-paths
    title: "From instruction to outcome"
    description: The first row supplies the correct starting values. The other two use a single input, with the helper visible or missing.
    units: true
    series: *comparison
    metrics:
      - label: Isolated XOR and AND
        cases: 16
        scores: [0, 0, 3]
      - label: Entire path correct
        cases: 16
        scores: [1, 0, 1]
      - label: Correct abstentions
        cases: 16
        scores: [0, 1, 3]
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

### Where does the model lose track?

A program multiplies 4 by 13, leaves 52 in the return register and returns. In one run, Veyra v3 predicted every register update correctly, including 52, then reported a return value of zero.

We recorded the register values with a debugger and asked three models to follow the same instructions on Radeon Vulkan. First we changed the order of two inputs, then gave each input its own request. Finally we showed one instruction at a time with its actual starting values.

{{ benchmarkChart(benchmarks.state) }}

Giving v3 the starting values helped, but some operations remained difficult. It solved every isolated addition and multiplication, yet missed 13 of 16 bitwise operations. Following a whole path also required getting the return, branch and file outcome right.

{{ benchmarkChart(benchmarks.statePaths) }}

Checking the reported return against the model’s own register values recovered two complete answers for v3 across 32 paired presentations. It recovered none in the single-input runs. The isolated tasks also use shorter prompts and simpler answers, so the gap does not tell us how much is due to losing track of earlier values.

[State Tracking benchmark, results and limitations ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#state-tracking)

### Better at recognising missing evidence, worse at arithmetic

Does teaching a model to follow register values help it predict what a program does? We compared untuned Qwen3.5-4B with two adapters trained from the same base. Expanded v2 learned from branch outcomes and helper returns. Execution v3 added instruction-by-instruction register values recorded by a debugger.

{{ benchmarkChart(benchmarks.expanded) }}

Both adapters found the right instructions in all six builds. But v3 computed only one comparison value correctly. A rule that simply picked the larger input scored **8/12** on file outcomes, beating all three models.

{{ benchmarkChart(benchmarks.paired) }}

V3 recognised all eight missing-helper cases: it withheld the outcome, comparison value and jump direction while citing the visible branch. Yet it never got both views fully right for the same input.

**Does the model add value beyond static analysis?** Across the 12 main inputs and eight complete inputs from the second experiment, the verifier alone got all 20 fully right. Given the verifier’s intermediate values, v3 got 18 right. It also recovered none of the four paths that stopped the verifier in our separate cross-function test.

[Five-way comparison, training settings and limitations ↗](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#execution-v3-on-vulkan)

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

**Training.** We use [Kaggle’s free GPU notebooks](https://www.kaggle.com/docs/notebooks) to fine-tune Qwen3.5-4B. The [v4 training notebook](https://github.com/Axioryx/veyra/blob/main/training/veyra_branch_colab.ipynb) uses one NVIDIA Tesla T4. With QLoRA, we keep the base model frozen in 4-bit precision and train a small adapter instead of updating every weight.

**Evaluation.** We run benchmarks on a laptop with AMD Radeon 680M integrated graphics using llama.cpp and Vulkan. We upload training and validation examples from benign programs to Kaggle, but keep the held-out tests and answer keys local. This lets us measure how well the model works on the hardware we want researchers to use.

<h2 id="evaluation">Evaluation</h2>

**Research question:** Can a specialised, locally deployable model explain unfamiliar program behaviour from incomplete evidence more accurately than larger general-purpose models?

The [behaviour prediction pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BEHAVIOUR.md) compiles and runs bundled benign Windows programs. It withholds the result for a new input until predictions are recorded, then scores both the original predictions and trace-cited revisions. These controlled exercises validate the workflow, not a trained model. The [earlier claim-scoring pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/PROTOCOL.md#run-the-pilot) remains available.

The [disassembly-only branch pilot](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md) asks the model to compute the decisive comparison operand, predict branch direction and cite the instructions without seeing a trace. This pilot uses a separate holdout from the verifier evaluations above.

{{ benchmarkChart(benchmarks.adapters) }}

In these small adapter pilots, the best file-outcome result matched a rule that predicts a write for the larger input. Neither adapter improved fully supported predictions, which also require the right operand, jump direction and citations. A subsequent caller-inversion test holds the callee's return value fixed and flips which caller path reaches the write.

The [execution corpus](https://github.com/Axioryx/veyra/blob/main/evaluation/BRANCH.md#execution-reasoning-corpus) contains 672 training and 96 validation examples. V3 completed 336 updates on Kaggle. Its validation loss was lower than v2’s, but the tasks changed. For v4, we’re testing whether training on individual operations and short sequences helps the model carry correct register values through a complete program.

These controlled benign programs do not establish general reverse-engineering or malware analysis ability. A broader benchmark would need independent review, more compiler variants and ambiguous evidence. Real malware research would use separately reviewed, pre-recorded evidence.

## Development status

**Research and development.** The public [Veyra repository](https://github.com/Axioryx/veyra) contains the local workbench, benchmark pilots and training workflow. We have evaluated experimental adapters locally, but have not publicly released model weights.

Veyra-Temporal remains a separate, secondary experiment on defensive early warning.
