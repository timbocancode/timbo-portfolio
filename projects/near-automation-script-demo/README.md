# NEAR Automation Script Demo

A resilient automation runner with retry, backoff, and dry-run mode.

## What this proves
- Reliable automation implementation
- Clear observability (structured logs)
- Safe execution controls (dry-run)

## Run
```bash
npm install
npm run start -- --task "sync bid metrics" --retries 3
npm run start -- --task "sync bid metrics" --dry-run
```

## Files
- `runner.mjs` - retry/backoff runner
- `package.json` - scripts
