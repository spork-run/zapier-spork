# Spork for Zapier (`zapier-spork`)

**More tools than you can shake a fork or spoon at.**

Official Zapier Platform CLI integration for [Spork](https://spork.run) — eight everyday web & media APIs behind one API key (`https://api.spork.run`), starting at \$0.005/call with 1,000 free credits and no card required.

## Actions Included
- **Take Website Screenshot** (`POST /v1/screenshot`)
- **Extract Markdown From URL** (`POST /v1/markdown`)
- **Extract Structured JSON** (`POST /v1/extract`)
- **Render HTML or URL to PDF** (`POST /v1/pdf`)
- **Remove Image Background** (`POST /v1/bg-remove`)
- **Transform Image** (`POST /v1/image`)
- **Transcribe Audio** (`POST /v1/transcribe`)
- **Generate Image** (`POST /v1/image-generate`)
- **Estimate Credit Cost** (`POST /v1/estimate`, 0 credits)
- **Get Account Credit Balance** (`GET /v1/balance`, 0 credits)

## Local Verification & Deploy
```bash
npm install
npm test
npm run validate
npx zapier login
npx zapier register "Spork"
npx zapier push
```

## Links
- Website: https://spork.run
- Zapier Guide: https://spork.run/automations/zapier
- API Docs: https://spork.run/docs/api
- OpenAPI Spec: https://api.spork.run/openapi.json
