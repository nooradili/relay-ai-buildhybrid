# Relay AI delivery outcomes

- [x] Deliver a polished responsive workspace for pasting a document, loading a guided sample, and generating an explanation.
  Acceptance: the user can paste text or load the sample; the interface includes clear empty, loading, success, and error states; keyboard and mobile use remain practical.

- [x] Deliver structured analysis that identifies document type, plain-language summary, key points, important dates, obligations, risks, evidence snippets, and a prioritized action plan.
  Acceptance: every visible insight has a source passage or an explicit “inferred” label; the UI states that Relay is not legal or medical advice.

- [x] Deliver hybrid inference routing suitable for the Google #BuildHybridAI challenge.
  Acceptance: short/simple requests prefer on-device Gemini Nano through Firebase AI Logic when available; long/complex requests fall back to Firebase cloud inference; unavailable Firebase configuration falls back to demo mode without breaking the experience.

- [x] Deliver privacy and route transparency.
  Acceptance: the current route visibly reports local, cloud, offline, or demo mode and explains why it was selected.

- [x] Deliver hackathon handoff documentation.
  Acceptance: README includes Firebase setup, App Check, local/cloud behavior, required submission assets, and a concise demo script.

- [x] Verify the project with TypeScript checks, production build, preview readiness, and a visual screenshot review.
  Acceptance: `pnpm check` and `pnpm build` complete successfully; the declared preview serves `/` and `/manus-routes.json`.
