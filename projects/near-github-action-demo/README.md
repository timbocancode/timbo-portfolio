# NEAR GitHub Action Demo

Reusable action demo proving I can ship production-ish CI automation.

## What this proves
- Action metadata + input/output contract
- Idempotent script execution
- Example workflow integration

## Usage
```yaml
- uses: ./projects/near-github-action-demo
  with:
    task-name: "compile acceptance report"
```

## Files
- `action.yml` - action definition
- `run.mjs` - execution logic
- `.github/workflows/demo.yml` - sample workflow
