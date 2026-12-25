---
title: Changelog
description: See what changed in each version of the Gradewell API.
---

The newest version is first. Like the product, these versions are fictional.

## 1.2.0 (December 1, 2026)

### Added

- [Alerts](guides/set-up-alerts.mdx) send an email when the average score of a run is too low.

### Fixed

- [List results](/api/list-results) no longer returns results in a different order on each page.

## 1.1.0 (October 6, 2026)

### Added

- The `faithfulness` metric finds claims that your source text doesn't support. To use it, add a
  `context` to your test cases. See [Choose metrics and thresholds](guides/choose-metrics.md).
- The `passed` filter in [List results](/api/list-results) returns only the answers that passed or
  failed.

### Changed

- One request can now add up to 100 test cases. The previous limit was 25.

## 1.0.0 (August 18, 2026)

The first version, with datasets, runs, and the `correctness` and `relevance` metrics.
