---
title: Limits and pagination
description: Look up the size and rate limits of the API, and get long lists page by page.
---

## Rate limit

You can send 60 requests per minute with each API key. If you send more, the API returns the error
[`rate_limited`](errors.md#rate_limited), and the `Retry-After` header tells you how many seconds to
wait.

To stay under the limit:

- Add test cases in groups of up to 100, not one by one
- Wait at least 5 seconds between requests when you check the status of a run

## Size limits

| Item | Limit |
| --- | --- |
| Test cases in one request | 100 |
| Answers in one run | 500 |
| Metrics in one run | 3 |
| Length of a question or answer | 10,000 characters |
| Length of the `context` field | 50,000 characters |

If you go over a limit, the API returns the error [`validation_failed`](errors.md#validation_failed).

## Pagination

Endpoints that return a list send it in pages. Each page has two fields:

- `data` contains the items
- `next_cursor` contains the position of the next page, or `null` on the last page

To get the whole list:

1. Send the request without a `cursor`. To change the page size, set `limit` to a number from 1 to
   100. The default is 20.
2. If `next_cursor` isn't `null`, send the same request again with its value as `cursor`.
3. Repeat until `next_cursor` is `null`.

```http
GET /v1/datasets?limit=50&cursor=YOUR_CURSOR HTTP/1.1
```

Don't build or change cursors yourself, because their format can change. For a complete example in
Python, see `get_test_cases` in [Test answer quality in CI](guides/test-in-ci.mdx#step-1-add-the-script).
