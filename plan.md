# Relay AI — implementation plan

## Product direction
Relay AI helps people understand important documents without needing reliable connectivity or sending sensitive text to a server by default. It turns pasted text into a plain-language brief, evidence-linked risks, and a prioritized action plan. The product is intentionally useful for everyday documents such as school notices, utility letters, workplace policies, and public-service instructions; it is not legal or medical advice.

## Why this can stand out in #BuildHybridAI
The hybrid inference behavior is the product, not a technical footnote: short/private text is routed to on-device Gemini Nano when available, while longer or complex requests use Firebase AI Logic cloud inference. The UI explains the route, privacy trade-off, and fallback state in plain language. The demo visibly compares local, cloud, offline, and demo states.

## Design
Three style directions considered: editorial field guide (0.04), warm civic utility (0.07), and dark developer console (0.03). Chosen: **warm civic utility**.

- Design movement: calm editorial utility inspired by public-service wayfinding and premium note-taking tools.
- Core principles: clarity before decoration; visible provenance; calm confidence; one decision at a time.
- Color philosophy: warm paper and ink establish trust, while a single electric teal marks live AI routing and actions.
- Layout paradigm: asymmetric two-column workspace with a persistent “signal rail” rather than a centered dashboard grid.
- Signature elements: teal route pulse, evidence chips, and a slim vertical relay mark.
- Interaction philosophy: every AI result explains why it exists and where it came from.
- Animation: short 180–280ms transitions, route pulse during inference, no distracting looping motion.
- Typography: Geist/Inter-style sans with generous line height and compact uppercase metadata.
- Brand essence: private, practical clarity for moments when instructions matter. Personality: grounded, transparent, capable.
- Brand voice: “Turn the fine print into your next three moves.” / “Your words stay on your device when they can.”
- Wordmark: Relay with a two-stroke bridge mark between the a/y rhythm.
- Signature color: Signal Teal #18B7A0.

## Implementation
- React/Vite frontend in `client/src`.
- `hybridInference.ts` owns routing decisions and Firebase AI Logic calls; local-first when supported, cloud fallback for long/complex inputs, demo fallback without Firebase config.
- `sampleAnalysis.ts` provides a deterministic presentation-ready sample so judges can understand the product immediately.
- `manus-routes.json` declares the public route.
- Firebase configuration is read from `VITE_FIREBASE_*` environment variables; the interface remains usable in demo mode until a Firebase project is connected.
- No document text is persisted by default. The selected managed database remains unused until an authenticated history feature is explicitly added.

## Project structure
- `client/src/pages/Home.tsx`: main product workspace and result rendering.
- `client/src/lib/hybridInference.ts`: Firebase AI Logic setup, route selection, and demo fallback.
- `client/src/lib/sampleAnalysis.ts`: sample document and structured result.
- `client/src/index.css`: visual system and responsive layout.
- `public/manus-routes.json`: route manifest.
- `README.md`: hackathon setup, Firebase connection, demo script, and submission notes.
