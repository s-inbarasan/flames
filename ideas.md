# FLAMES — Design Brainstorm

## Three directions

### Theme Name: Afterglow Relay
Very Brief Intro: A cinematic dark interface where two names enter a charged, editorial stage and the FLAMES result arrives like an afterimage. Deep charcoal, mineral highlights, and one ownable vermilion create drama without drifting into cyberpunk.
Probability: 0.07

### Theme Name: Paper Confession
Very Brief Intro: A tactile, warm-paper interpretation inspired by folded notes, annotated margins, and old parlor games. It would feel intimate, analogue, and collectible rather than tech-forward.
Probability: 0.04

### Theme Name: Signal Garden
Very Brief Intro: A luminous botanical system where names become orbiting seeds and the surviving letter blooms into a relationship archetype. It leans soft, optimistic, and atmospheric with layered greens and coral.
Probability: 0.09

## Selected approach: Afterglow Relay

### Design Movement
Neo-editorial cinematic UI: the restraint of contemporary magazine art direction fused with the tension of a film title sequence and the tactility of premium SaaS controls.

### Core Principles
1. **Drama in the reveal:** the calculation is staged as an event, not a utility step.
2. **Quiet luxury:** surfaces stay dark, matte, and spacious; glow is reserved for meaning.
3. **Human signal:** names, initials, and letter marks are treated as personal artifacts.
4. **Play with discipline:** motion and delight are intentional, short, and easy to interrupt.

### Color Philosophy
The base is near-black charcoal rather than pure black so glass surfaces and fine borders can breathe. A signature vermilion, **Cinder Coral**, brings heat and human energy to the action state; icy blue and muted lilac act as cool counterweights for connection and calculation. Result states borrow only small, controlled chromatic shifts so the app stays coherent rather than becoming a rainbow dashboard.

### Layout Paradigm
Use an asymmetric split-stage composition rather than a centered calculator. The left rail establishes the story with a small index, headline, and editorial notes; the right stage holds the name ritual and, later, the calculation theatre. On small screens, the rail collapses into a top strip and the stage remains vertically sequenced. Keep key content offset, with wide negative space and a thin vertical guide line acting as a visual spine.

### Signature Elements
1. **The relay line:** a thin animated line with two glowing nodes, connecting YOU and THEM and later carrying the calculation state.
2. **The letter orbit:** FLAMES letters sit around a precise circular track with an active counting marker.
3. **The index stamp:** compact uppercase labels, timestamps, and small measurement-like metadata give the product an editorial instrument-panel identity.

### Interaction Philosophy
Every action should feel like moving a physical control in a dark room: immediate press feedback, clear focus rings, and subtle state changes. Inputs validate without scolding. The primary action is bold and warm, while secondary actions remain quiet and reversible. The experience never traps the user in the reveal; Try Again is always nearby.

### Animation
Use spring-like transforms and opacity for stage transitions, with 160–260ms UI responses and a slower 700–1100ms calculation reveal. Nodes pulse once when names are submitted, matching letters flash and cross out, the orbit rotates only during the elimination phase, and the survivor expands with a soft halo. Background particles drift slowly and sparsely. All non-essential motion is disabled or shortened under `prefers-reduced-motion`.

### Typography System
Use **DM Sans** for interface copy and **Space Grotesk** for display headlines and letter marks. Headlines are large, tight, and slightly tracked negative; eyebrow labels use 11px uppercase with generous tracking; body copy stays relaxed at 15–17px. Numbers and calculation metadata use a medium-weight mono treatment to reinforce the instrument-panel language.

### Brand Essence
FLAMES is a cinematic name ritual for curious pairs who want a playful answer with more atmosphere than a calculator. **Personality:** magnetic, witty, composed.

### Brand Voice
Headlines are concise, knowing, and a little theatrical. CTAs sound like invitations to a reveal rather than software commands; microcopy reassures without flattening the mystery.

Example lines:

> “Two names. One little experiment.”

> “The letters have made their case.”

### Wordmark & Logo
The mark is a compact six-ray spark made from two offset brackets that almost meet, suggesting a relay between two names. It appears as a bold vermilion symbol without text in the header and favicon. The wordmark uses a custom-spaced `FLAMES` lockup in Space Grotesk with the A slightly lifted like a match flare.

### Signature Brand Color
**Cinder Coral — `#FF6B5F`**. It is warmer and more human than standard red, vivid enough to own the action state, and restrained enough to coexist with charcoal, ice blue, and lilac.

## Style Decisions

- Preserve the asymmetrical editorial stage; do not collapse the desktop experience into a generic centered card.
- Use glow only to mark active, meaningful states: connected names, current orbit position, and the final survivor.
- Keep the result palette tasteful and tokenized so each relationship state feels distinct without changing the entire product identity.
- Keep **Cinder Coral `#FF6B5F`** as the primary action and emotional-signal color; relation palettes may shade archival material but cannot replace the brand’s heat.
- Treat every saved card as a preserved name ritual, always carrying a relay trace, paired initials, letter-orbit remnant, or counting mark.
- Describe archive utilities as **kept readings** and **saved signals**, never generic storage or dashboard language.
