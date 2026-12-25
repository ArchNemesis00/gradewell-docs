"""Score the current version of the assistant, and exit with an error if quality is too low."""

import os
import sys
import time

import requests

BASE_URL = os.environ.get("GRADEWELL_BASE_URL", "https://api.gradewell.example/v1")
DATASET_ID = os.environ["GRADEWELL_DATASET_ID"]
MIN_PASS_RATE = float(os.environ.get("MIN_PASS_RATE", "0.9"))

session = requests.Session()
session.headers["Authorization"] = f"Bearer {os.environ['GRADEWELL_API_KEY']}"


def ask_assistant(question):
    """Replace this with a call to your own AI app."""
    return f"Example answer to: {question}"


def get_test_cases():
    """Return every test case in the dataset, page by page."""
    cursor = None
    while True:
        params = {"limit": 100}
        if cursor:
            params["cursor"] = cursor
        response = session.get(
            f"{BASE_URL}/datasets/{DATASET_ID}/test-cases", params=params
        )
        response.raise_for_status()
        page = response.json()
        yield from page["data"]
        cursor = page["next_cursor"]
        if cursor is None:
            return


outputs = [
    {"test_case_id": case["id"], "output": ask_assistant(case["input"])}
    for case in get_test_cases()
]

response = session.post(
    f"{BASE_URL}/runs",
    json={
        "dataset_id": DATASET_ID,
        "metrics": [{"name": "correctness", "threshold": 0.8}],
        "outputs": outputs,
    },
)
response.raise_for_status()
run = response.json()

while run["status"] in ("queued", "running"):
    time.sleep(5)
    response = session.get(f"{BASE_URL}/runs/{run['id']}")
    response.raise_for_status()
    run = response.json()

if run["status"] == "failed":
    sys.exit(f"The run failed: {run['failure_reason']}")

pass_rate = run["summary"]["pass_rate"]
print(f"Pass rate: {pass_rate:.0%}. Minimum: {MIN_PASS_RATE:.0%}.")

if pass_rate < MIN_PASS_RATE:
    sys.exit("Quality is too low.")
