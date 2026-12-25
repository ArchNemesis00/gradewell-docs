---
title: Core concepts
description: Understand datasets, test cases, runs, metrics, and results, and how they fit together.
---

Gradewell uses six terms throughout the product, the API, and these docs.

| Term | Meaning |
| --- | --- |
| Dataset | A group of test cases for one AI app or feature |
| Test case | One question for your app, usually with a correct answer to compare with |
| Run | One round of scoring: a set of answers, scored against the test cases in a dataset |
| Metric | One aspect of quality, such as correctness |
| Threshold | The lowest score that counts as a pass |
| Result | The scores for one answer in a run, with a reason for each score |

## How they fit together

A dataset stays the same while your app changes. Every time you change a prompt, a model,
or a source document, you start a new run with the same dataset. Because the questions are the
same, you can compare the runs and see whether the change helped.

```text
Dataset ── Test cases
   │
   ├── Run 1 (old prompt) ── Results
   └── Run 2 (new prompt) ── Results
```

## What Gradewell doesn't do

Gradewell doesn't call your AI app. You ask your app the questions, and send its
answers to Gradewell. This means that Gradewell works with any model or framework, and that you
don't have to give it access to your systems.

## How an answer passes

Each metric gives the answer a score from 0 (worst) to 1 (best). An answer passes only if it reaches
the threshold for **every** metric in the run.

For example, a run has a threshold of 0.8 for correctness and 0.7 for relevance:

| Answer | Correctness | Relevance | Result |
| --- | --- | --- | --- |
| A | 0.96 | 0.96 | Passed |
| B | 0.10 | 0.90 | Failed, because correctness is below 0.8 |

The **pass rate** of a run is the share of answers that passed. In this example, it's 0.5.

## Why scores can change

Gradewell uses an AI model to compare the meaning of two answers, not only their words. The same
answer can therefore get slightly different scores in two runs. Treat a difference of a few
hundredths as noise, and look at the pass rate of the whole run rather than one score.
