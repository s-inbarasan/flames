# Vercel deployment notes

The app is configured as a **static Vite deployment**. Vercel should use `pnpm build:vercel` and publish `dist/public`, as declared in `vercel.json`. The build intentionally excludes local Manus development plugins, debug collection, and the Manus storage proxy; all visual assets required by the page are packaged under `client/public/media`.

The rewrite from `/(.*)` to `/index.html` preserves direct navigation to client-side routes. The project presently uses a client-only flow and browser local storage, so no Vercel environment variables, functions, or database configuration are required.

## Deployment references

[1] [Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite) documents Vite deployment and its recommended SPA rewrite for deep links.

[2] [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json) documents the `buildCommand`, `framework`, and `outputDirectory` configuration fields.

[3] [Vercel rewrites](https://vercel.com/docs/routing/rewrites) documents same-application rewrite behavior.
