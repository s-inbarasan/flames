# FLAMES

<p align="center">
  <img src="./client/public/media/flames-app-logo-og.jpg" alt="FLAMES app logo on a cinematic charcoal field" width="760" />
</p>

<p align="center">
  <strong>A cinematic two-name relationship ritual, rebuilt for the web.</strong><br />
  Private by design. Made to be shared.
</p>

<p align="center">
  <a href="#the-ritual">The ritual</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#deploy-to-vercel">Deploy to Vercel</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#creator">Creator</a>
</p>

> **FLAMES** turns two names into a considered relationship reading through the familiar six-letter ritual: **Friends, Love, Affection, Marriage, Enemies, Siblings**. It is not an answer engine. It is a small moment of curiosity, atmosphere, and play.

## The ritual

FLAMES pairs a deterministic client-side calculation with a cinematic editorial interface. The entire reading stays in the browser: there is no account, no server-side profile, and no submitted name data. Results can be kept locally, filtered, exported, imported, transformed into a premium card, and shared using the device’s native share options when available.

| Moment | What it does |
| --- | --- |
| **Name relay** | Takes two names and starts the cancellation ritual. |
| **Calculation theatre** | Animates the FLAMES elimination sequence with a reduced-motion-safe fallback. |
| **Relationship reading** | Reveals a distinct outcome with a premium icon motif for every relation type. |
| **Marriage reveal** | Uses an heirloom ring motif and a dedicated restrained celebration. |
| **Kept readings** | Stores past readings locally, supports search, relation/date filtering, and protected deletion. |
| **Portable archive** | Exports and imports versioned JSON archives between devices with validation and duplicate handling. |

## Design language

The visual system is called **Afterglow Relay**. It combines a charcoal field, Cinder Coral signal color, fine editorial rules, orbital traces, restrained afterglow, and small ritual mechanics that make the interface feel more like an instrument than a generic calculator. Every interaction is designed to remain readable on compact phones through wide desktop screens.

| Principle | Implementation |
| --- | --- |
| **Deliberate atmosphere** | Matte charcoal layers, warm copper traces, and generous negative space. |
| **Signal, not noise** | Cinder Coral identifies action, relation state, and the active relay. |
| **Personal but private** | Local-first archive behavior and share cards generated in the browser. |
| **Motion with purpose** | Short relay, reveal, and relation-specific motions with `prefers-reduced-motion` support. |

## Run locally

FLAMES uses React, TypeScript, Vite, Tailwind CSS, and Radix primitives.

```bash
pnpm install
pnpm dev
```

Then open the local URL shown by Vite. The project requires **Node.js 20.19 or newer** and uses pnpm.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Starts the Vite development server. |
| `pnpm check` | Runs TypeScript validation. |
| `pnpm build` | Builds the standard project output. |
| `pnpm build:vercel` | Produces the static Vercel-ready output in `dist/public`. |
| `pnpm preview` | Previews a built Vite application locally. |

## Deploy to Vercel

The repository includes `vercel.json` and a production build tailored for Vercel. Import the repository in Vercel, then use the following settings.

| Setting | Value |
| --- | --- |
| Framework preset | `Vite` |
| Install command | `pnpm install` |
| Build command | `pnpm build:vercel` |
| Output directory | `dist/public` |
| Node.js | `20.19` or newer |

Vercel automatically provides `VERCEL_URL` for builds. The build script derives the canonical URL and social-preview URLs from it. For another static host, set `VITE_SITE_URL` to the final public URL in that host’s build environment or an untracked local `.env.local` file before building.

The Open Graph image lives at `/media/flames-app-logo-og.jpg`. It places the FLAMES app logo on a 1200×630 cinematic charcoal field and is intentionally kept below 300 kB for fast social previews.

## Privacy

Names, notes, kept readings, and archives remain in the visitor’s browser. FLAMES does not require sign-in or transmit a reading to an application database. A local archive can be exported manually as JSON and imported by the user on another device.

## Project structure

```text
client/
  public/                 # Static web assets, social image, manifest, crawler files
  src/
    components/           # Ritual, relation motif, card, and archive UI
    lib/                  # FLAMES calculation, export/import, and card generation
    pages/                # Application screens
scripts/
  build-vercel.mjs        # Static Vercel build and portable-output cleanup
vercel.json               # Static hosting, cache headers, and SPA rewrite
```

## Contributing

Thoughtful improvements are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request. When changing the ritual, preserve the deterministic calculation behavior, local-first privacy posture, keyboard access, reduced-motion handling, and responsive layout quality.

## Security

If you find a security issue, please follow the private reporting guidance in [SECURITY.md](./SECURITY.md) rather than opening a public issue.

## License

This project is released under the [MIT License](./LICENSE).

## Creator

**Designed and created by Inbarasan.**

FLAMES is a digital ritual for the curious: two names, one small experiment, and a reading worth keeping.

[Portfolio](https://cook-inbarasan.vercel.app/)

<p align="center"><a href="https://buymeacoffee.com/inbarasan"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="48" /></a></p>
