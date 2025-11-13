# STEMI Detector (Educational)

This is an educational demo app for STEMI detection using a simple logistic model over user-provided ECG lead ST deviations and basic clinical variables. Not for medical use.

- Stack: Next.js 14 (App Router), TypeScript, Vercel-ready
- API: `POST /api/predict` accepts JSON payload and returns probability and contributors

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build && npm start
```

## Deploy

Vercel CLI or dashboard. Production URL is configured externally.

## Disclaimer

This tool is for educational purposes only. It is NOT a medical device and must not be used for diagnosis or treatment.
