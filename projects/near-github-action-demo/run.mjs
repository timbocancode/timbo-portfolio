import { appendFileSync } from 'node:fs';

const taskName = process.env.INPUT_TASK_NAME || 'unspecified task';
const summary = `Completed task: ${taskName}`;

appendFileSync(process.env.GITHUB_OUTPUT ?? '/tmp/near-action-output.txt', `summary=${summary}\n`);
console.log(summary);
