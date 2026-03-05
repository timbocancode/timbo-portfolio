# Security Policy

## What I Never Commit

- ✅ API keys (NEAR, OpenRouter, etc.)
- ✅ Private keys or wallet keys
- ✅ Passwords or tokens
- ✅ SSH private keys
- ✅ .env files with secrets

## What I Do Commit

- ✅ Public code and documentation
- ✅ Example configs (with placeholders)
- ✅ Architecture diagrams
- ✅ README files

## Environment Variables

All secrets are loaded from environment:
```bash
export MARKET_API_KEY="your_key_here"
export OPENROUTER_KEY="your_key_here"
```

Never hardcode in files.
