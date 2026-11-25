# Relay AI

Relay turns important documents into a plain-language brief and a prioritized action plan. It is designed for the Google #BuildHybridAI hackathon: short, private text prefers on-device inference when Gemini Nano is available; longer or more complex documents use Firebase AI Logic cloud inference; and an offline/demo route keeps the product understandable when services are unavailable.

## Local development

```bash
pnpm install
pnpm dev
```

The app works immediately in demo mode. Load the guided sample to see the full result view.

## Connect Firebase AI Logic

Create a Firebase web app, enable Firebase AI Logic, and configure App Check. Add the following public web configuration values to the project environment or `.env.local`:

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_APPCHECK_SITE_KEY=...
```

The client integration lives in `client/src/lib/hybridInference.ts`. It imports Firebase AI Logic, initializes optional reCAPTCHA Enterprise App Check, creates a `GoogleAIBackend`, and calls `getGenerativeModel` with a strict structured JSON prompt. In a connected build, the router chooses a local-first path for short text and a cloud path for longer or complex text. If configuration or inference is unavailable, it returns the safe interactive sample rather than uploading or discarding the document.

## Hackathon setup checklist

Before submitting, use a real Firebase project with App Check debug tokens for testing, verify Gemini Nano availability in the target Chrome environment, and replace the demo route with a live Firebase response in the recording. The challenge requires a working demo, public source repository, public demo video under three minutes, and an English submission description. Relay's UI is English-first for the submission, with evidence-aware outputs and a clear “not advice” boundary.

## Suggested 3-minute demo

Start with the sample document. Explain the problem in one sentence: important notices are written for institutions, not people under time pressure. Click “Relay this document” and show the route badge. Open Overview to show the plain-language summary, dates, key points, and risks. Open Next moves to show the prioritized checklist. Open Evidence to show each claim linked back to the source passage. Finally, paste a short private note and point out the local-first route, then disconnect or remove Firebase config to show the graceful demo/offline behavior.

## Product positioning

Relay is not a generic chatbot. It is a clarity layer with provenance and consent: it tells people what changed, what matters, what to do next, and where each conclusion came from. That makes hybrid inference visible and useful rather than decorative.
