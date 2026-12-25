#!/usr/bin/env bash
set -euo pipefail

# region setup
BASE_URL="${GRADEWELL_BASE_URL:-https://api.gradewell.example/v1}"
# endregion

# region create-dataset
curl --fail-with-body "$BASE_URL/datasets" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Store assistant",
    "description": "Common questions about orders and returns"
  }'
# endregion

# region add-test-cases
curl --fail-with-body "$BASE_URL/datasets/ds_7Kq2mXvB/test-cases" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "test_cases": [
      {
        "input": "How long do I have to return an item?",
        "expected_output": "You can return an item within 30 days of delivery."
      },
      {
        "input": "Do you ship to Norway?",
        "expected_output": "Yes. Delivery to Norway takes 5 to 7 working days."
      }
    ]
  }'
# endregion

# region start-run
curl --fail-with-body "$BASE_URL/runs" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "dataset_id": "ds_7Kq2mXvB",
    "metrics": [
      {"name": "correctness", "threshold": 0.8},
      {"name": "relevance", "threshold": 0.7}
    ],
    "outputs": [
      {
        "test_case_id": "tc_4Rt9pLwZ",
        "output": "You have 30 days from delivery to send an item back."
      },
      {
        "test_case_id": "tc_8Yb3nHsD",
        "output": "We currently ship only within the EU."
      }
    ]
  }'
# endregion

# region wait
curl --fail-with-body "$BASE_URL/runs/run_5Hc8vTqN" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY"
# endregion

# region failed-results
curl --fail-with-body "$BASE_URL/runs/run_5Hc8vTqN/results?passed=false" \
  -H "Authorization: Bearer $GRADEWELL_API_KEY"
# endregion
