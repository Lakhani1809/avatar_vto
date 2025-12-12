# Avatar Generation System (Next.js + Gemini Flash)

Generate a clean fashion mannequin-style avatar from a full-body photo using the Gemini Flash model.

## Setup

1) Install dependencies
```bash
npm install
```

2) Configure environment
```
cp .env.local.example .env.local
# set GEMINI_API_KEY in .env.local
```

## Run locally
```bash
npm run dev
```
Then open http://localhost:3000.

## Manual test UI
- Visit http://localhost:3000/avatar-test
- Upload a full-body photo (image/*)
- Click “Generate Avatar” to trigger the /api/avatar endpoint
- The generated avatar is saved to `public/avatars` and displayed in the UI

## Notes
- Uses Gemini Flash (`gemini-1.5-flash`) via `@google/generative-ai`
- Avatars are stored locally in `/public/avatars/<userId>.png` (modular for future storage backends)

