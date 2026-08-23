# Contributing to FLAMES

Thank you for improving FLAMES. The project values intentional design, local-first privacy, and an interaction quality that works as well on a narrow phone as it does on a wide desktop.

## Before you begin

Use Node.js 20.19 or newer with pnpm. Install dependencies with `pnpm install`, run `pnpm dev` for development, and run both `pnpm check` and `pnpm build:vercel` before opening a pull request.

## Design and interaction principles

Please preserve the **Afterglow Relay** system: charcoal surfaces, Cinder Coral as the active signal, editorial hierarchy, purposeful motion, and relation-specific motifs. New controls must be keyboard reachable, touch friendly, and intelligible with reduced motion enabled. Avoid introducing generic sparkle iconography, unnecessary gradients, or visual noise.

## Data and privacy

FLAMES readings are intentionally local-first. Do not add server-side name storage, analytics that capture user-entered names, or background syncing without explicit product approval. Archive imports must remain validated and backwards compatible whenever possible.

## Pull requests

Describe the user-facing change, explain how it was tested, and include screenshots for visual changes. Keep changes focused, use clear commit messages, and do not commit secrets, dependency caches, generated build output, or personal archive exports.
