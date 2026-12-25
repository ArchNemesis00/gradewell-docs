---
title: Authentication
description: Send your API key with each request, and keep it safe.
---

Every request to the Gradewell API needs an API key. The key identifies your workspace and controls
what the request can do.

## Send your key

Send the key in the `Authorization` header, after the word `Bearer`:

```http
GET /v1/datasets HTTP/1.1
Host: api.gradewell.example
Authorization: Bearer YOUR_API_KEY
```

If the key is missing or not valid, the API returns the error
[`invalid_api_key`](errors.md#invalid_api_key).

## Choose the access level

A key has one of two access levels. You choose the level when you create the key, and you can't
change it later.

| Access level | Allows | Use it for |
| --- | --- | --- |
| Read-only | `GET` requests | Dashboards and reports |
| Read and write | All requests | Scripts and pipelines that add test cases or start runs |

If you use a read-only key to create or delete something, the API returns the error
[`read_only_key`](errors.md#read_only_key).

## Keep your key safe

Anyone who has your key can use your workspace. To protect it:

- Store the key in an environment variable or a secrets manager, not in your code
- Call the API from your server, not from a web page or mobile app, where users can find the key
- Use a separate key for each app, so that you can replace one without stopping the others

## Replace a key

Replace a key right away if it appears in a public place, such as a repository or a log.

1. Create a new key with the same access level.
2. Update your app to use the new key.
3. Check that requests with the new key succeed.
4. Delete the old key. Requests that use it stop working immediately.

If the key was exposed, delete the old one first. Your app stops working until you finish
the update, but so does anyone else who uses the key.
