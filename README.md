# TONY | J.A.R.V.I.S. 1.0 — Command Center

React 18 + Vite app. This repository is prepared for mobile/PWA use and deployment.

## Run locally

1. Install Node.js (LTS).
2. In the project folder run `npm install`.
3. Run `npm run dev` and open the URL shown by Vite.
4. For a production build, run `npm run build`.

## Deploy

- **Vercel:** import this project/repository. Vite defaults (`npm run build`, output `dist`) are detected. `vercel.json` includes SPA routing.
- **Netlify:** deploy from the repository. `netlify.toml` sets build and SPA routing.

A real deployment requires an account and authorization on the hosting provider. This package has not yet had a successful dependency install or production build in this environment; those validations remain pending.

## iPhone installation

After deployment over HTTPS, open the URL in Safari on iPhone, tap Share, then Add to Home Screen. PWA installation and standalone behavior must be verified on the device.

## Data

The current app uses browser-local persistence. This does not automatically sync between devices. Export/back up data before changing browsers or clearing website data.
