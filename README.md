# Relay AI

Relay turns important documents into a plain-language brief and a prioritized action plan. It is designed for the Google #BuildHybridAI hackathon and uses Firebase AI Logic's hybrid-capable SDK with `InferenceMode.PREFER_IN_CLOUD`. The app reports the actual inference source when available; the public deployment currently uses the Firebase AI Logic Cloud path with App Check protection.

## Public demo

https://relayai-dqwrsoex.manus.space

## Local development

```bash
pnpm install
pnpm dev
```

The app works immediately in a safe demo state. Load the guided sample to see the full result view.

## Connect Firebase AI Logic

Create a Firebase web app, enable Firebase AI Logic, and configure App Check. Add the following public web configuration values to the project environment or `.env.local`:

```bash
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_APPCHECK_SITE_KEY=...
```

The client integration lives in `client/src/lib/hybridInference.ts`. It imports Firebase AI Logic, initializes reCAPTCHA Enterprise App Check when configured, creates a `GoogleAIBackend`, and calls `getGenerativeModel` with a strict structured JSON response schema. The model is configured with `InferenceMode.PREFER_IN_CLOUD`, and the UI displays whether the response came from on-device inference or Firebase Cloud. If Firebase is unavailable for a real document, Relay returns `Firebase unavailable` and does not substitute the sample result.

## Hackathon setup checklist

Before submitting, use a real Firebase project with App Check configured and verify a short document in Chrome. The public deployment is available at the URL above. The challenge requires a working demo, public source repository, public demo video under three minutes, and an English submission description. Relay's UI is English-first for the submission, with evidence-aware outputs and a clear “not advice” boundary.

## Suggested demo flow

Start with the sample document. Explain the problem in one sentence: important notices are written for institutions, not people under time pressure. Click **Relay this document** and show the route badge. Open **Overview** to show the plain-language summary, dates, key points, and risks. Open **Next moves** to show the prioritized checklist. Open **Evidence** to show each claim linked back to the source passage. Finally, point out the Firebase Cloud route badge and the safe unavailable state that appears if the service cannot analyze a real document.

## Product positioning

Relay is not a generic chatbot. It is a clarity layer with provenance and consent: it tells people what changed, what matters, what to do next, and where each conclusion came from. That makes hybrid inference visible and useful rather than decorative.

## License

Apache-2.0. See [`LICENSE`](./LICENSE).
