# Next.js Todo (TypeScript) — Assignment scaffold

This is a minimal Next.js + TypeScript todo app that demonstrates:
- Mock authentication (local cookie)
- Offline persistence and simple service worker caching
- Instructions for deploying to Vercel and uploading to GitHub

## Run locally
1. `npm install`
2. `npm run dev`
3. Open `http://localhost:3000`

## Deploy
- Push to GitHub and import the repo into Vercel (https://vercel.com/new). Vercel will build and host automatically.
- After deployment you'll have a live URL to submit for your assignment.

## Notes
This scaffold intentionally keeps the backend mocked (no external DB). If you want a real backend:
- Add an API route or separate Express/Socket server.
- Use Supabase / Firebase / PlanetScale for auth + DB.
