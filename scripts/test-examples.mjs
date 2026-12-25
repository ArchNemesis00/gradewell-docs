// Runs every example in examples/ against a mock server built from the OpenAPI file.
// The mock server rejects requests that don't match the spec, so an outdated example fails here.
import {spawn} from 'node:child_process';

const PORT = 4011;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const python = process.env.PYTHON ?? 'python';

const env = {
  ...process.env,
  GRADEWELL_BASE_URL: BASE_URL,
  GRADEWELL_API_KEY: 'test-key',
  GRADEWELL_DATASET_ID: 'ds_7Kq2mXvB',
};

const tests = [
  {name: 'quickstart.py', command: [python, 'examples/quickstart.py'], prints: 'Passed: 1 of 2'},
  {name: 'quickstart.sh', command: ['bash', 'examples/quickstart.sh'], prints: '"passed":false'},
  {name: 'alerts.sh', command: ['bash', 'examples/alerts.sh'], prints: 'al_2Wd6kGjP'},
  {
    name: 'ci_gate.py accepts a pass rate above the minimum',
    command: [python, 'examples/ci_gate.py'],
    env: {MIN_PASS_RATE: '0.5'},
    prints: 'Pass rate: 50%. Minimum: 50%.',
  },
  {
    name: 'ci_gate.py fails when the pass rate is too low',
    command: [python, 'examples/ci_gate.py'],
    env: {MIN_PASS_RATE: '0.9'},
    exitCode: 1,
    prints: 'Quality is too low.',
  },
];

function run([command, ...args], extraEnv = {}) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {env: {...env, ...extraEnv}});
    let output = '';
    child.stdout.on('data', (data) => (output += data));
    child.stderr.on('data', (data) => (output += data));
    child.on('error', (error) => resolve({exitCode: null, output: error.message}));
    child.on('close', (exitCode) => resolve({exitCode, output}));
  });
}

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      return await fetch(`${BASE_URL}/datasets`);
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error('The mock server did not start within 30 seconds.');
}

async function checkMockServer(noKeyResponse) {
  const badThreshold = await fetch(`${BASE_URL}/alerts`, {
    method: 'POST',
    headers: {Authorization: 'Bearer test-key', 'Content-Type': 'application/json'},
    body: JSON.stringify({
      dataset_id: 'ds_7Kq2mXvB',
      metric: 'correctness',
      threshold: 5,
      email: 'ai-team@store.example',
    }),
  });
  return [
    {name: 'mock server rejects a missing API key', expected: 401, actual: noKeyResponse.status},
    {name: 'mock server rejects a threshold above 1', expected: 422, actual: badThreshold.status},
  ];
}

const server = spawn(
  process.execPath,
  ['node_modules/@stoplight/prism-cli/dist/index.js', 'mock', '-p', String(PORT), 'openapi/gradewell.yaml'],
  {stdio: 'ignore'},
);

let failures = 0;
function report(name, passed, details) {
  console.log(`${passed ? 'PASS' : 'FAIL'}  ${name}`);
  if (!passed) {
    failures++;
    console.log(details.replace(/^/gm, '      '));
  }
}

try {
  const noKeyResponse = await waitForServer();
  for (const {name, expected, actual} of await checkMockServer(noKeyResponse)) {
    report(name, expected === actual, `Expected status ${expected}, got ${actual}.`);
  }
  const results = await Promise.all(tests.map((test) => run(test.command, test.env)));
  results.forEach(({exitCode, output}, index) => {
    const {name, prints, exitCode: expected = 0} = tests[index];
    const passed = exitCode === expected && output.includes(prints);
    report(name, passed, `Expected exit code ${expected} and "${prints}". Got ${exitCode}:\n${output}`);
  });
} finally {
  server.kill();
}

process.exitCode = failures ? 1 : 0;
