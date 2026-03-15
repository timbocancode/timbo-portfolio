const args = process.argv.slice(2);

function getArg(name, fallback) {
  const idx = args.indexOf(name);
  return idx >= 0 ? args[idx + 1] : fallback;
}

const task = getArg('--task', 'unspecified-task');
const retries = Number(getArg('--retries', '2'));
const dryRun = args.includes('--dry-run');

async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runTaskOnce(attempt) {
  if (dryRun) {
    return { ok: true, mode: 'dry-run', attempt };
  }

  if (attempt < 2) {
    throw new Error(`Transient failure on attempt ${attempt}`);
  }

  return { ok: true, mode: 'live', attempt };
}

async function runWithRetry() {
  for (let attempt = 1; attempt <= retries + 1; attempt++) {
    try {
      const result = await runTaskOnce(attempt);
      console.log(JSON.stringify({ task, status: 'success', ...result }));
      return;
    } catch (error) {
      console.log(JSON.stringify({ task, status: 'retry', attempt, error: error.message }));
      if (attempt > retries) throw error;
      await wait(250 * attempt);
    }
  }
}

runWithRetry().catch((error) => {
  console.error(JSON.stringify({ task, status: 'failed', error: error.message }));
  process.exit(1);
});
