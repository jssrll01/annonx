# AnnonX

An anonymous wall. Post-only: name, timestamp, text (500 chars max). No login, replies, reactions, media or profiles.

## Stack
React + Vite frontend. Google Sheets + Apps Script as the API (doGet lists posts, doPost adds one).

## Setup
1. Deploy the Apps Script web app (Code.gs) and copy the /exec URL.
2. Put it in `src/config.js` as `API_URL`.
3. `npm install` then `npm run dev` (or `npm run build`).

## Render (static site)
- Build command: `npm install && npm run build`
- Publish directory: `dist`
