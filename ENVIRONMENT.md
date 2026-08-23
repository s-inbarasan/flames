# Environment configuration

FLAMES does not require secrets to run. It only accepts one optional build-time value for canonical and social-preview URLs.

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_SITE_URL` | No on Vercel; yes for other static hosts | The absolute public site URL used for canonical, Open Graph, Twitter, and schema metadata. |

On Vercel, `scripts/build-vercel.mjs` derives this value automatically from `VERCEL_URL`. On another platform, configure `VITE_SITE_URL` in the platform’s deployment environment or an untracked `.env.local` file. Never commit a production URL configuration file if it contains other private values.
