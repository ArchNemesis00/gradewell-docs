#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${GRADEWELL_BASE_URL:-https://api.gradewell.example/v1}"

# region create
curl --fail-with-body "$BASE_URL/alerts" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "dataset_id": "ds_7Kq2mXvB",
    "metric": "correctness",
    "threshold": 0.75,
    "email": "ai-team@store.example"
  }'
# endregion

# region list
curl --fail-with-body "$BASE_URL/alerts" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY"
# endregion

# region delete
curl --fail-with-body -X DELETE "$BASE_URL/alerts/al_2Wd6kGjP" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY"
# endregion
