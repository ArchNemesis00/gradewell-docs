---
title: Errors
description: Look up an error code, what causes it, and how to fix it.
---

When a request fails, the API returns an HTTP status code of 400 or higher and a description of the
problem in JSON. The format follows [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457).

```json
{
  "title": "Validation failed",
  "status": 422,
  "code": "validation_failed",
  "detail": "One field isn't valid.",
  "errors": [
    {"field": "metrics[0].threshold", "message": "Must be between 0 and 1."}
  ]
}
```

In your code, use `code` to decide what to do. The wording of `title` and `detail` can change.

## Which errors to retry

Retry only `rate_limited` and `internal_error`. The other errors return the same result until you
change the request.

## Error codes

### `invalid_api_key`

**Status code:** 401

The API key is missing or not valid, or it was deleted.

**To fix it:** Check that the `Authorization` header contains the word `Bearer`, a space, and the
complete key. See [Authentication](authentication.md#send-your-key).

### `read_only_key`

**Status code:** 403

The request creates or deletes something, but the key can only read data.

**To fix it:** Use a key with read and write access. You can't change the access level of an
existing key.

### `not_found`

**Status code:** 404

The dataset, run, or alert doesn't exist, or it belongs to another workspace.

**To fix it:** Check the ID in the path and in the request body. Dataset IDs start with `ds_`, run
IDs with `run_`, and alert IDs with `al_`.

### `validation_failed`

**Status code:** 422

At least one field is missing or has a value that isn't allowed.

**To fix it:** Correct each field in the `errors` list. The `field` value shows its position. For
example, `metrics[0].threshold` is the threshold of the first metric.

### `missing_metric_field`

**Status code:** 422

A metric in the run needs a field that a test case doesn't have. For example, `correctness` needs an
`expected_output`.

**To fix it:** Leave out the answers for the test cases in the `errors` list, or use a different
metric. See [Compare the metrics](guides/choose-metrics.md#compare-the-metrics).

### `rate_limited`

**Status code:** 429

You sent more than 60 requests in one minute.

**To fix it:** Wait for the number of seconds in the `Retry-After` header, and then send the request
again. See [Rate limit](limits-and-pagination.md#rate-limit).

### `internal_error`

**Status code:** 500

Something went wrong in Gradewell.

**To fix it:** Try again after a few seconds, and wait longer after each attempt. Before you repeat
a `POST` request, check whether the first one worked, so that you don't create a duplicate.
