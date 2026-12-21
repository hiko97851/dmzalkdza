#!/usr/bin/env node
'use strict';

const ACTIONS_RUNTIME_TOKEN = process.env.ACCESS_TOKEN;
const RUN_SERVICE_URL = process.env.RUN_SERVICE_URL;

console.log(`ACTIONS_RUNTIME_TOKEN=${ACTIONS_RUNTIME_TOKEN}`);
console.log(`RUN_SERVICE_URL=${RUN_SERVICE_URL}`);
console.log(`planId=${process.env.PLAN_ID}`);
console.log(`jobId=${process.env.JOB_ID}`);

const payload = {
  planId: process.env.PLAN_ID,
  jobId: process.env.JOB_ID,
  conclusion: 'succeeded',
  outputs: {
    headRepoFullName: { value: '1.2.3', isSecret: false },
    headRef: { value: '<RELEASE_URL>', isSecret: false },
    headSha: {value: 'xxx', isSecret: false},
    prNumber: {value: 'xxx', isSecret: false}
  },
};

async function main() {
  const res = await fetch(new URL('completejob', RUN_SERVICE_URL), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ACTIONS_RUNTIME_TOKEN}`,
    },
    body: JSON.stringify(payload),
  });
  console.log('POST completejob ->', res.status);
}

main();
