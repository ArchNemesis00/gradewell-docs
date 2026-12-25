# region setup
import os
import time

import requests

BASE_URL = os.environ.get("GRADEWELL_BASE_URL", "https://api.gradewell.example/v1")

session = requests.Session()
session.headers["Authorization"] = f"Bearer {os.environ['GRADEWELL_API_KEY']}"
# endregion

# region create-dataset
response = session.post(
    f"{BASE_URL}/datasets",
    json={
        "name": "Store assistant",
        "description": "Common questions about orders and returns",
    },
)
response.raise_for_status()
dataset = response.json()
print("Dataset:", dataset["id"])
# endregion

# region add-test-cases
response = session.post(
    f"{BASE_URL}/datasets/{dataset['id']}/test-cases",
    json={
        "test_cases": [
            {
                "input": "How long do I have to return an item?",
                "expected_output": "You can return an item within 30 days of delivery.",
            },
            {
                "input": "Do you ship to Norway?",
                "expected_output": "Yes. Delivery to Norway takes 5 to 7 working days.",
            },
        ]
    },
)
response.raise_for_status()
returns_case, shipping_case = response.json()["data"]
# endregion

# region start-run
response = session.post(
    f"{BASE_URL}/runs",
    json={
        "dataset_id": dataset["id"],
        "metrics": [
            {"name": "correctness", "threshold": 0.8},
            {"name": "relevance", "threshold": 0.7},
        ],
        "outputs": [
            {
                "test_case_id": returns_case["id"],
                "output": "You have 30 days from delivery to send an item back.",
            },
            {
                "test_case_id": shipping_case["id"],
                "output": "We currently ship only within the EU.",
            },
        ],
    },
)
response.raise_for_status()
run = response.json()
print("Run:", run["id"])
# endregion

# region wait
while run["status"] in ("queued", "running"):
    time.sleep(5)
    response = session.get(f"{BASE_URL}/runs/{run['id']}")
    response.raise_for_status()
    run = response.json()

if run["status"] == "failed":
    raise SystemExit(f"The run failed: {run['failure_reason']}")

print("Passed:", run["summary"]["passed"], "of", run["summary"]["total"])
# endregion

# region failed-results
response = session.get(
    f"{BASE_URL}/runs/{run['id']}/results", params={"passed": "false"}
)
response.raise_for_status()

for result in response.json()["data"]:
    print("Failed:", result["output"])
    for score in result["scores"]:
        if not score["passed"]:
            print(f"  {score['metric']} {score['score']}: {score['reason']}")
# endregion
