---
title: Gradewell documentation
sidebar_label: Overview
description: Learn what Gradewell does and where to start.
slug: /
---

Gradewell tests the quality of the answers that your AI app gives. You store questions with
their expected answers, send Gradewell the answers your app gave, and get a score and a
reason for each one.

Use it to:

- Compare two versions of a prompt or model before you release a change
- Stop a release automatically when answer quality drops
- Get an email when scores fall below your limit

## How it works

1. You create a **dataset** of test cases. A test case is a question, usually with a correct answer.
2. You ask your app the same questions, and send its answers to Gradewell in a **run**.
3. Gradewell scores each answer with the **metrics** you choose, such as correctness.
4. You read the **results**, and fix the prompts or sources behind the answers that failed.

For more about these terms, see [Core concepts](concepts.md).

## Where to start

| To | Go to |
| --- | --- |
| Score your first answers | [Quickstart](quickstart.mdx) |
| Decide what to measure | [Choose metrics and thresholds](guides/choose-metrics.md) |
| Test every code change | [Test answer quality in CI](guides/test-in-ci.mdx) |
| Get an email about problems | [Set up alerts](guides/set-up-alerts.mdx) |
| Look up an endpoint | [API reference](/api/gradewell-api) |
| Understand an error | [Errors](errors.md) |
