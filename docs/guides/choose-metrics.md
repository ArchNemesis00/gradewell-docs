---
title: Choose metrics and thresholds
sidebar_label: Choose metrics
description: Pick the metrics that match your app, and set thresholds that catch real problems.
---

A run needs at least one metric, and each metric needs a threshold. This guide helps you choose
both.

## Compare the metrics

| Metric | Question it answers | Test case needs |
| --- | --- | --- |
| `correctness` | Does the answer mean the same as the expected answer? | `expected_output` |
| `faithfulness` | Is every claim in the answer supported by the source text? | `context` |
| `relevance` | Does the answer address the question? | `input` only |

If a test case in the run doesn't have the field that a metric needs, the API rejects the run with
the error [`missing_metric_field`](../errors.md#missing_metric_field).

## Match metrics to your app

- **Question answering with known answers**, such as store policies: use `correctness`.
- **Answers based on your documents**, such as a help center assistant that searches articles
  first: use `faithfulness` to find invented facts. Add `correctness` if you have expected answers.
- **Open questions with no single correct answer**, such as writing suggestions: use `relevance`.

Don't use `relevance` alone when facts matter. An answer can be about the right topic and still be
wrong.

## Set your thresholds

There's no threshold that fits every app, so use your own answers to find it:

1. Collect about 20 good and bad answers.
2. Decide for each answer whether you would show it to a customer. Do this before you look at any
   scores, so that they don't influence you.
3. Start a run with those answers and a threshold of 0.8 for each metric.
4. Compare the results with your own decisions:
   - If bad answers pass, raise the threshold.
   - If good answers fail, lower the threshold.
5. Repeat steps 3 and 4 until the results match your decisions in most cases.

When a result surprises you, read the `reason` first. Sometimes the threshold is fine and the
expected answer is outdated.

## Related information

- [How an answer passes](../concepts.md#how-an-answer-passes)
- [Start a run](/api/create-run) in the API reference
