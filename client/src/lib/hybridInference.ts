import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAI, getGenerativeModel, GoogleAIBackend, InferenceMode, type AI } from "firebase/ai";
import { sampleAnalysis, type RelayAnalysis } from "./sampleAnalysis";

export type InferenceRoute = "local" | "cloud" | "offline" | "demo";

export type InferenceMeta = {
  route: InferenceRoute;
  label: string;
  reason: string;
  latency: string;
};

export type RelayResult = {
  analysis: RelayAnalysis;
  meta: InferenceMeta;
};

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const hasFirebaseConfig = Object.values(firebaseConfig).every(Boolean);
let app: FirebaseApp | undefined;
let ai: AI | undefined;
let appCheckReady = false;

function getFirebaseAI() {
  if (!hasFirebaseConfig) return undefined;
  if (!app) app = getApps()[0] ?? initializeApp(firebaseConfig);
  const appCheckSiteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY;
  if (!appCheckReady && appCheckSiteKey) {
    initializeAppCheck(app, { provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey), isTokenAutoRefreshEnabled: true });
    appCheckReady = true;
  }
  if (!ai) ai = getAI(app, { backend: new GoogleAIBackend() });
  return ai;
}

function chooseRoute(text: string): { route: InferenceRoute; reason: string } {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const localAvailable = typeof window !== "undefined" &&
    ("LanguageModel" in window || "ai" in window.navigator || /Chrome/i.test(navigator.userAgent));

  if (!hasFirebaseConfig) return { route: "demo", reason: "Firebase is not connected yet, so Relay is showing a safe interactive demo." };
  if (!navigator.onLine) return { route: localAvailable ? "offline" : "offline", reason: "You are offline. Relay keeps the document on this device." };
  if (wordCount <= 220 && localAvailable) return { route: "local", reason: "Short, focused text is eligible for on-device Gemini Nano processing." };
  return { route: "cloud", reason: wordCount > 220 ? "This document is longer, so Relay uses cloud inference for more context." : "This browser does not expose Gemini Nano, so Relay uses the Firebase cloud fallback." };
}

function parseAnalysis(text: string): RelayAnalysis | null {
  try {
    const parsed = JSON.parse(text) as RelayAnalysis;
    if (!parsed.summary || !Array.isArray(parsed.keyPoints) || !Array.isArray(parsed.actions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

const relaySchema: any = {
  type: "object",
  properties: {
    documentType: { type: "string" },
    summary: { type: "string" },
    keyPoints: { type: "array", items: { type: "object", properties: { title: { type: "string" }, detail: { type: "string" }, evidence: { type: "string" } }, required: ["title", "detail", "evidence"] } },
    dates: { type: "array", items: { type: "object", properties: { date: { type: "string" }, label: { type: "string" }, urgency: { type: "string", enum: ["high", "medium", "low"] }, evidence: { type: "string" } }, required: ["date", "label", "urgency", "evidence"] } },
    obligations: { type: "array", items: { type: "object", properties: { title: { type: "string" }, detail: { type: "string" }, evidence: { type: "string" } }, required: ["title", "detail", "evidence"] } },
    risks: { type: "array", items: { type: "object", properties: { title: { type: "string" }, detail: { type: "string" }, level: { type: "string", enum: ["high", "medium", "low"] }, evidence: { type: "string" } }, required: ["title", "detail", "level", "evidence"] } },
    actions: { type: "array", items: { type: "object", properties: { title: { type: "string" }, detail: { type: "string" }, priority: { type: "string", enum: ["now", "next", "later"] }, evidence: { type: "string" } }, required: ["title", "detail", "priority", "evidence"] } },
  },
  required: ["documentType", "summary", "keyPoints", "dates", "obligations", "risks", "actions"],
};

const analysisPrompt = (documentText: string) => `You are Relay, a careful document clarity assistant. Analyze the document below for a general audience. Do not give legal, medical, or financial advice. Return ONLY valid JSON with exactly these keys: documentType (string), summary (string), keyPoints (array of {title:string, detail:string, evidence:string}), dates (array of {date:string, label:string, urgency:"high"|"medium"|"low", evidence:string}), obligations (array of {title:string, detail:string, evidence:string}), risks (array of {title:string, detail:string, level:"high"|"medium"|"low", evidence:string}), actions (array of {title:string, detail:string, priority:"now"|"next"|"later", evidence:string}). Keep it concise and evidence-aware. Document:\n\n${documentText}`;

export async function analyzeDocument(documentText: string): Promise<RelayResult> {
  const started = performance.now();
  const selection = chooseRoute(documentText);
  const aiClient = getFirebaseAI();

  if (selection.route === "demo" || !aiClient) {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return { analysis: sampleAnalysis, meta: { route: "demo", label: "Interactive demo", reason: selection.reason, latency: `${Math.round(performance.now() - started)} ms` } };
  }

  try {
    const preferOnDevice = selection.route === "local";
    const model = getGenerativeModel(aiClient, {
      mode: preferOnDevice ? InferenceMode.PREFER_ON_DEVICE : InferenceMode.PREFER_IN_CLOUD,
      inCloudParams: { model: "gemini-3.5-flash-lite", generationConfig: { responseMimeType: "application/json", responseSchema: relaySchema } },
      onDeviceParams: { promptOptions: { responseConstraint: relaySchema } },
    });
    if (preferOnDevice && "initializeDeviceModel" in model && typeof model.initializeDeviceModel === "function") {
      await model.initializeDeviceModel();
    }
    const response = await model.generateContent(analysisPrompt(documentText));
    const parsed = parseAnalysis(response.response.text());
    if (!parsed) throw new Error("The model returned an unexpected response.");
    const inferenceSource = (response.response as { inferenceSource?: string }).inferenceSource;
    const actualRoute: InferenceRoute = inferenceSource === "ON_DEVICE" ? "local" : "cloud";
    return { analysis: parsed, meta: { route: actualRoute, label: actualRoute === "local" ? "On-device Gemini Nano" : "Firebase cloud", reason: actualRoute === "local" ? "Processed locally by the hybrid SDK; the document stays on this device." : selection.reason, latency: `${Math.round(performance.now() - started)} ms` } };
  } catch (error) {
    console.warn("[Relay] Falling back to demo analysis", error);
    return { analysis: sampleAnalysis, meta: { route: navigator.onLine ? "demo" : "offline", label: navigator.onLine ? "Demo fallback" : "Offline mode", reason: "The AI service was unavailable, so no document was uploaded or lost. Try again when ready.", latency: `${Math.round(performance.now() - started)} ms` } };
  }
}
