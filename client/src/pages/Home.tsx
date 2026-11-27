import { useMemo, useState } from "react";
import { AlertCircle, ArrowRight, CalendarDays, Check, ChevronDown, Clock3, FileText, Gauge, LockKeyhole, Menu, RotateCcw, Send, ShieldCheck, Sparkles, WifiOff, X } from "lucide-react";
import { analyzeDocument, type InferenceMeta, type InferenceRoute } from "@/lib/hybridInference";
import { sampleAnalysis, sampleDocument, type RelayAnalysis } from "@/lib/sampleAnalysis";

type Tab = "overview" | "actions" | "evidence";

const routeStyles: Record<InferenceRoute, { icon: typeof Sparkles; tone: string }> = {
  local: { icon: LockKeyhole, tone: "local" },
  cloud: { icon: Sparkles, tone: "cloud" },
  offline: { icon: WifiOff, tone: "offline" },
  demo: { icon: Gauge, tone: "demo" },
};

function RouteBadge({ meta }: { meta: InferenceMeta }) {
  const Icon = routeStyles[meta.route].icon;
  return <div className={`route-badge ${routeStyles[meta.route].tone}`}><span className="pulse-dot" /><Icon size={15} /><span>{meta.label}</span><span className="route-arrow">·</span><span className="route-reason">{meta.reason}</span></div>;
}

function EmptyState({ onSample }: { onSample: () => void }) {
  return <div className="empty-state"><div className="empty-orbit"><FileText size={25} /></div><p className="eyebrow">START WITH A DOCUMENT</p><h2>Make the important bits obvious.</h2><p className="empty-copy">Paste a notice, policy, email, or instruction. Relay will surface what changed, what matters, and what you can do next.</p><button className="sample-button" onClick={onSample}><Sparkles size={16} /> Try the guided sample <ArrowRight size={15} /></button><p className="privacy-note"><LockKeyhole size={13} /> Your document stays in this tab until you choose to analyze it.</p></div>;
}

function AnalysisError({ meta }: { meta: InferenceMeta }) {
  return <div className="empty-state analysis-error"><div className="empty-orbit"><AlertCircle size={25} /></div><p className="eyebrow">ANALYSIS NOT AVAILABLE</p><h2>Your document was not analyzed.</h2><p className="empty-copy">{meta.reason}</p><p className="privacy-note"><LockKeyhole size={13} /> Relay does not replace your document with a sample result.</p></div>;
}

function ResultCard({ icon, eyebrow, title, children, className = "" }: { icon: React.ReactNode; eyebrow: string; title: string; children: React.ReactNode; className?: string }) {
  return <section className={`result-card ${className}`}><div className="card-heading"><span className="card-icon">{icon}</span><div><p className="eyebrow">{eyebrow}</p><h3>{title}</h3></div></div>{children}</section>;
}

export default function Home() {
  const demoView = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("demo") : null;
  const demoMeta: InferenceMeta = { route: "demo", label: "Interactive demo", reason: "A safe presentation mode with no document upload.", latency: "650 ms" };
  const [document, setDocument] = useState(demoView ? sampleDocument : "");
  const [analysis, setAnalysis] = useState<RelayAnalysis | null>(demoView ? sampleAnalysis : null);
  const [meta, setMeta] = useState<InferenceMeta | null>(demoView ? demoMeta : null);
  const [tab, setTab] = useState<Tab>(demoView === "actions" ? "actions" : demoView === "evidence" ? "evidence" : "overview");
  const [loading, setLoading] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const wordCount = useMemo(() => document.trim() ? document.trim().split(/\s+/).length : 0, [document]);

  const loadSample = () => { setDocument(sampleDocument); setAnalysis(null); setMeta(null); };
  const runAnalysis = async () => { if (!document.trim()) return; setLoading(true); setTab("overview"); const result = await analyzeDocument(document); setAnalysis(result.analysis); setMeta(result.meta); setLoading(false); };
  const reset = () => { setDocument(""); setAnalysis(null); setMeta(null); setTab("overview"); };

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="/"><span className="brand-mark"><span /><span /></span><span>relay</span><sup>AI</sup></a><nav className={mobileMenu ? "nav-links open" : "nav-links"}><a href="#workspace">Workspace</a><a href="#how-it-works">How it works</a><a href="#privacy">Privacy</a></nav><div className="top-actions"><span className="saved-status"><span className="status-dot" /> No document saved</span><button className="menu-button" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle navigation">{mobileMenu ? <X size={19} /> : <Menu size={19} />}</button></div></header>
    <main id="workspace" className="workspace"><aside className="intro-rail"><div className="rail-kicker"><span className="rail-line" /> Hybrid clarity tool</div><h1>Turn the fine print into your <em>next three moves.</em></h1><p className="intro-text">Relay reads important documents with care, then gives you a plain-language brief and an action plan you can actually use.</p><div className="trust-stack"><div><ShieldCheck size={16} /><span>Private by default</span></div><div><WifiOff size={16} /><span>Works when signal doesn't</span></div><div><Sparkles size={16} /><span>Shows its sources</span></div></div><div className="rail-footer"><span>RELAY / 01</span><span>BuildHybridAI '26</span></div></aside>
      <section className="work-area"><div className="workspace-header"><div><p className="eyebrow">DOCUMENT CLARITY WORKSPACE</p><h2>{analysis ? "Your relay is ready" : "What do you need to understand?"}</h2></div>{analysis && <button className="text-button" onClick={reset}><RotateCcw size={14} /> New document</button>}</div>
        <div className={`input-panel ${analysis ? "has-result" : ""}`}><div className="input-toolbar"><div className="input-label"><FileText size={16} /><span>{document ? "Working document" : "Paste a document"}</span></div><span className="word-count">{wordCount} words</span></div><textarea value={document} onChange={e => { setDocument(e.target.value); setAnalysis(null); setMeta(null); }} placeholder="Paste an email, notice, policy, or instruction here…" aria-label="Document text"/><div className="input-footer"><button className="ghost-button" onClick={loadSample}><Sparkles size={14} /> Load sample</button><button className="analyze-button" disabled={!document.trim() || loading} onClick={runAnalysis}>{loading ? <><span className="spinner" /> Reading…</> : <><Send size={15} /> Relay this document</>}</button></div></div>
        {meta && <RouteBadge meta={meta} />}
        {loading && <div className="loading-panel"><div className="loading-orb"><Sparkles size={22} /></div><div><strong>Finding the signal…</strong><p>Relay is mapping dates, obligations, risks, and next steps.</p></div><div className="loading-bars"><span /><span /><span /></div></div>}
        {!analysis && !loading && meta ? <AnalysisError meta={meta} /> : null}
        {!analysis && !loading && !meta && <EmptyState onSample={loadSample} />}
        {analysis && !loading && <div className="results-wrap"><div className="tab-bar" role="tablist"><button className={tab === "overview" ? "active" : ""} onClick={() => setTab("overview")}>Overview <span>{analysis.keyPoints.length}</span></button><button className={tab === "actions" ? "active" : ""} onClick={() => setTab("actions")}>Next moves <span>{analysis.actions.length}</span></button><button className={tab === "evidence" ? "active" : ""} onClick={() => setTab("evidence")}>Evidence <span>{analysis.keyPoints.length + analysis.risks.length}</span></button></div>
          {tab === "overview" && <div className="result-grid"><ResultCard className="summary-card" icon={<Sparkles size={17} />} eyebrow={analysis.documentType.toUpperCase()} title="The short version"><p className="summary-text">{analysis.summary}</p><div className="disclaimer"><AlertCircle size={14} /> Relay highlights information. It is not legal, medical, or financial advice.</div></ResultCard><ResultCard icon={<CalendarDays size={17} />} eyebrow="DATES TO WATCH" title="Deadlines & moments"><div className="date-list">{analysis.dates.map(date => <div className="date-row" key={date.date}><div className={`date-tile ${date.urgency}`}><strong>{date.date.split(" ")[0]}</strong><small>{date.date.split(" ")[1]}</small></div><div><strong>{date.label}</strong><p>{date.evidence}</p></div><span className={`urgency-pill ${date.urgency}`}>{date.urgency === "high" ? "Act soon" : "Upcoming"}</span></div>)}</div></ResultCard><ResultCard icon={<Check size={17} />} eyebrow="WHAT MATTERS" title="Key points"><div className="point-list">{analysis.keyPoints.map(point => <div className="point" key={point.title}><span className="check-circle"><Check size={12} /></span><div><strong>{point.title}</strong><p>{point.detail}</p><small>“{point.evidence.replace(/[“”]/g, "")}”</small></div></div>)}</div></ResultCard><ResultCard icon={<AlertCircle size={17} />} eyebrow="READ THIS TWICE" title="Possible risks"><div className="risk-list">{analysis.risks.map(risk => <div className="risk-row" key={risk.title}><span className={`risk-dot ${risk.level}`} /><div><strong>{risk.title}</strong><p>{risk.detail}</p></div><span className={`risk-level ${risk.level}`}>{risk.level}</span></div>)}</div></ResultCard></div>}
          {tab === "actions" && <div className="actions-view"><div className="actions-intro"><p className="eyebrow">YOUR ACTION PLAN</p><h3>Three moves, in the right order.</h3><p>Relay turns the document into a small, calm checklist. You stay in control of every decision.</p></div><div className="action-list">{analysis.actions.map((action, index) => <div className="action-row" key={action.title}><span className={`action-number ${action.priority}`}>0{index + 1}</span><div className="action-content"><div className="action-meta"><span className={`priority ${action.priority}`}>{action.priority === "now" ? "Do now" : action.priority === "next" ? "Then" : "Keep in view"}</span><span><Clock3 size={12} /> {action.priority === "now" ? "Before the deadline" : "When you have a moment"}</span></div><h4>{action.title}</h4><p>{action.detail}</p><small>{action.evidence}</small></div><button className="circle-arrow" aria-label={`Mark ${action.title} complete`}><Check size={16} /></button></div>)}</div></div>}
          {tab === "evidence" && <div className="evidence-view"><div className="evidence-intro"><span className="evidence-stamp"><LockKeyhole size={15} /> EVIDENCE-AWARE</span><h3>Nothing important should feel like a guess.</h3><p>Every insight below points back to the words that triggered it. That makes Relay easier to trust—and easier to check.</p></div><div className="evidence-list">{[...analysis.keyPoints, ...analysis.obligations, ...analysis.risks].map(item => <div className="evidence-card" key={item.title}><div><strong>{item.title}</strong><p>{item.detail}</p></div><blockquote>“{item.evidence.replace(/[“”]/g, "")}”</blockquote></div>)}</div></div>}
        </div>}
      </section></main>
    <section id="how-it-works" className="how-section"><div><p className="eyebrow">THE RELAY PROMISE</p><h2>Useful even when your connection isn't.</h2></div><div className="how-copy"><p>Short, private text stays on your device when Gemini Nano is available. Longer documents use Firebase AI Logic cloud inference for more context. If neither is ready, the core experience still works in a safe demo/offline mode.</p><div className="route-legend"><span><i className="local-dot" /> On-device</span><span><i className="cloud-dot" /> Cloud fallback</span><span><i className="demo-dot" /> Demo / offline</span></div></div></section>
    <footer id="privacy" className="footer"><span className="brand small"><span className="brand-mark"><span /><span /></span><span>relay</span><sup>AI</sup></span><span>Built for clarity, designed for consent.</span><span>Firebase AI Logic / 2026</span></footer>
  </div>;
}
