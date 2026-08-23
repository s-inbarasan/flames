// Style reminder: Afterglow Relay — asymmetric editorial stage, charcoal surfaces, Cinder Coral action, and deliberate calculation motion.

import { FormEvent, type CSSProperties, useEffect, useMemo, useState } from "react";
import { Archive, ArrowDownRight, ArrowLeft, ArrowRight, LockKeyhole, Radio } from "lucide-react";
import { CalculationTimeline } from "@/components/CalculationTimeline";
import { FlamesWheel } from "@/components/FlamesWheel";
import { FloatingParticles } from "@/components/FloatingParticles";
import { HistoryPanel, type HistoryItem } from "@/components/HistoryPanel";
import { NameConnection } from "@/components/NameConnection";
import { NameInput } from "@/components/NameInput";
import { ResultCard } from "@/components/ResultCard";
import { ResultReveal } from "@/components/ResultReveal";
import { SavedCardsGallery } from "@/components/SavedCardsGallery";
import { createArchiveExport, parseArchiveImport } from "@/lib/archiveTransfer";
import { calculateFlames, normalizeName, type FlamesResult } from "@/lib/flames";

const HERO_IMAGE = "/manus-storage/flames-hero-afterglow_e682eb7e.png";
const THEATRE_IMAGE = "/manus-storage/flames-calculation-theatre_8548410d.png";
const RESULT_IMAGE = "/manus-storage/flames-result-atmosphere_9fa9599e.png";
const HISTORY_KEY = "flames-afterglow-history";
const MAX_ARCHIVE_ITEMS = 8;
type Phase = "input" | "calculating" | "result" | "gallery";

function formatTime() { return new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(new Date()); }
function makeHistoryItem(result: FlamesResult, note = "", previous?: Pick<HistoryItem, "id" | "timestamp" | "createdAt">): HistoryItem { return { id: previous?.id ?? `${Date.now()}`, first: result.first, second: result.second, label: result.label, letter: result.finalLetter, timestamp: previous?.timestamp ?? formatTime(), createdAt: previous?.createdAt ?? new Date().toISOString(), tone: result.tone, description: result.description, remainingCount: result.remainingCount, commonCount: result.commonLetters.length, note: note.slice(0, 160) }; }
function restoreHistory(value: unknown): HistoryItem[] { if (!Array.isArray(value)) return []; return value.flatMap((entry) => { const item = entry as Partial<HistoryItem>; if (typeof item.first !== "string" || typeof item.second !== "string") return []; const restored = calculateFlames(item.first, item.second); const previous = item.id ? { id: item.id, timestamp: typeof item.timestamp === "string" ? item.timestamp : formatTime(), createdAt: typeof item.createdAt === "string" && !Number.isNaN(Date.parse(item.createdAt)) ? item.createdAt : new Date().toISOString() } : undefined; return [makeHistoryItem(restored, typeof item.note === "string" ? item.note : "", previous)]; }); }

export default function Home() {
  const previewParams = import.meta.env.DEV ? new URLSearchParams(window.location.search) : null;
  const previewMode = previewParams?.get("preview") ?? null;
  const previewTone = previewParams?.get("tone") ?? "marriage";
  const previewPairs: Record<string, [string, string]> = { friends: ["Ava", "Liam"], love: ["Olivia", "Ruby"], affection: ["Ava", "Henry"], marriage: ["Ava", "Ethan"], enemies: ["Ava", "Aisha"], siblings: ["Liam", "Mila"] };
  const [previewFirst, previewSecond] = previewPairs[previewTone] ?? previewPairs.marriage;
  const cardPreview = previewMode === "card";
  const calculationPreview = previewMode === "calculation";
  const galleryPreview = previewMode === "gallery";
  const previewResult = cardPreview || calculationPreview ? calculateFlames(previewFirst, previewSecond) : null;
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [errors, setErrors] = useState<{ first?: string; second?: string }>({});
  const [phase, setPhase] = useState<Phase>(galleryPreview ? "gallery" : calculationPreview ? "calculating" : previewResult ? "result" : "input");
  const [result, setResult] = useState<FlamesResult | null>(previewResult);
  const [timelineStep, setTimelineStep] = useState(0);
  const [eliminationStep, setEliminationStep] = useState(0);
  const [history, setHistory] = useState<HistoryItem[]>(() => galleryPreview ? [makeHistoryItem(calculateFlames("Maya", "Noah"), "Still smiling about this one."), makeHistoryItem(calculateFlames("Aisha", "Ethan"), "For the plot.")] : []);
  const [personalNote, setPersonalNote] = useState(cardPreview ? "Keep this little signal close." : "");
  const [archiveNotice, setArchiveNotice] = useState("");

  useEffect(() => {
    if (galleryPreview) return;
    try { const stored = window.localStorage.getItem(HISTORY_KEY); if (stored) setHistory(restoreHistory(JSON.parse(stored))); } catch { setHistory([]); }
  }, []);

  useEffect(() => {
    if (phase !== "calculating" || !result || calculationPreview) return;
    setTimelineStep(0); setEliminationStep(0);
    const timers: number[] = [];
    const schedule = (callback: () => void, delay: number) => { timers.push(window.setTimeout(callback, delay)); };
    schedule(() => setTimelineStep(1), 520);
    schedule(() => setTimelineStep(2), 1180);
    schedule(() => setTimelineStep(3), 1820);
    schedule(() => setTimelineStep(4), 2420);
    result.steps.forEach((_, index) => schedule(() => setEliminationStep(index + 1), 2920 + index * 650));
    schedule(() => {
      setTimelineStep(5); setPhase("result");
      const nextItem = makeHistoryItem(result);
      setHistory((current) => { const next = [nextItem, ...current.filter((item) => item.first !== result.first || item.second !== result.second)].slice(0, MAX_ARCHIVE_ITEMS); try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch { /* best effort */ } return next; });
    }, 2920 + result.steps.length * 650 + 780);
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [phase, result, calculationPreview]);

  const currentRemaining = useMemo(() => {
    if (!result || eliminationStep === 0) return ["F", "L", "A", "M", "E", "S"] as const;
    return result.steps[Math.min(eliminationStep - 1, result.steps.length - 1)]?.remaining ?? [result.finalLetter];
  }, [eliminationStep, result]);
  const currentActive = result && eliminationStep ? result.steps[Math.min(eliminationStep - 1, result.steps.length - 1)]?.removed : null;
  const eliminated = result ? result.steps.slice(0, eliminationStep).map((step) => step.removed) : [];

  const handleCalculate = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: { first?: string; second?: string } = {};
    if (!normalizeName(first)) nextErrors.first = "Add a name with at least one letter.";
    if (!normalizeName(second)) nextErrors.second = "Add a name with at least one letter.";
    if (normalizeName(first).length > 36) nextErrors.first = "Keep it under 36 letters.";
    if (normalizeName(second).length > 36) nextErrors.second = "Keep it under 36 letters.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setPersonalNote(""); setResult(calculateFlames(first.trim(), second.trim())); setPhase("calculating"); window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20);
  };

  const reset = () => {
    setPhase("input"); setResult(null); setPersonalNote(""); setTimelineStep(0); setEliminationStep(0); setErrors({});
    window.setTimeout(() => document.getElementById("name-form")?.scrollIntoView({ behavior: "smooth", block: "start" }), 20);
  };
  const persist = (items: HistoryItem[]) => { try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items)); } catch { /* best effort */ } };
  const openGallery = () => { setArchiveNotice(""); setPhase("gallery"); window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20); };
  const recall = (item: HistoryItem) => { setFirst(item.first); setSecond(item.second); setPersonalNote(item.note); setPhase("input"); setResult(null); setErrors({}); window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 20); };
  const openSaved = (item: HistoryItem) => { setResult(calculateFlames(item.first, item.second)); setPersonalNote(item.note); setPhase("result"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const removeSaved = (item: HistoryItem) => { setHistory((current) => { const next = current.filter((entry) => entry.id !== item.id); persist(next); return next; }); };
  const updatePersonalNote = (nextNote: string) => { const note = nextNote.slice(0, 160); setPersonalNote(note); if (!result) return; setHistory((current) => { const existing = current.find((item) => item.first === result.first && item.second === result.second); const record = makeHistoryItem(result, note, existing); const next = existing ? current.map((item) => item.id === existing.id ? record : item) : [record, ...current].slice(0, MAX_ARCHIVE_ITEMS); persist(next); return next; }); };
  const archiveKey = (item: Pick<HistoryItem, "first" | "second">) => [normalizeName(item.first), normalizeName(item.second)].sort().join("::");
  const exportArchive = () => { if (!history.length) return; const payload = JSON.stringify(createArchiveExport(history), null, 2); const blob = new Blob([payload], { type: "application/json" }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `flames-kept-readings-${new Date().toISOString().slice(0, 10)}.json`; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 500); setArchiveNotice("Archive exported. Keep the JSON file somewhere private, then import it on your other device."); };
  const importArchive = async (file: File) => { try { if (file.size > 400_000) throw new Error("This archive is too large to import safely."); const imported = parseArchiveImport(await file.text()); const existing = new Set(history.map(archiveKey)); const accepted: HistoryItem[] = []; let duplicates = 0; imported.forEach((entry, index) => { const key = archiveKey(entry); if (existing.has(key)) { duplicates += 1; return; } existing.add(key); const restored = calculateFlames(entry.first, entry.second); accepted.push(makeHistoryItem(restored, entry.note, { id: `import-${Date.now()}-${index}-${entry.id}`, timestamp: entry.timestamp, createdAt: entry.createdAt })); }); const available = Math.max(0, MAX_ARCHIVE_ITEMS - history.length); const additions = accepted.slice(0, available); if (!additions.length) { setArchiveNotice(duplicates ? "Those readings are already kept on this device." : "Your local archive is full. Remove a reading before importing more."); return; } const next = [...history, ...additions]; setHistory(next); persist(next); const skipped = imported.length - additions.length; setArchiveNotice(`Imported ${additions.length} ${additions.length === 1 ? "reading" : "readings"}${skipped ? `; ${skipped} duplicate or excess ${skipped === 1 ? "entry was" : "entries were"} skipped` : ""}.`); } catch (error) { setArchiveNotice(error instanceof Error ? error.message : "That archive could not be imported."); } };
  const examplePair = () => { setFirst("Maya"); setSecond("Noah"); setErrors({}); };

  return <div className={`flames-shell phase-${phase}`}>
    <FloatingParticles /><div className="ambient-glow ambient-glow-coral" aria-hidden="true" /><div className="ambient-glow ambient-glow-blue" aria-hidden="true" /><div className="grain-overlay" aria-hidden="true" />
    <header className="topbar"><button className="brand-lockup" type="button" onClick={reset} aria-label="Return to the FLAMES starting screen"><img src="/manus-storage/flames-relay-mark_e9f4838b.png" alt="" /><span><strong>FLAMES</strong><small>FIND YOUR RELATIONSHIP</small></span></button><div className="topbar-actions"><button type="button" className="archive-trigger" onClick={openGallery}><Archive size={14} /> Kept readings <b>{String(history.length).padStart(2, "0")}</b></button><div className="topbar-meta"><span className="live-dot" /><span>Client-side ritual</span><span className="meta-divider" /><LockKeyhole size={12} /><span>Private by design</span></div></div></header>

    {phase === "input" && <main className="editorial-layout"><aside className="story-rail"><div className="section-index"><span>01</span><span>THE NAME RITUAL</span></div><div className="story-copy"><p className="eyebrow">A playful little experiment</p><h1>Find your <em>FLAMES.</em></h1><p className="story-lede">A little mathematics. A little chaos. Let’s see where your names take you.</p><div className="story-mark"><span>F</span><i>↔</i><span>S</span></div><p className="story-note">The traditional six-letter game, re-staged for the curious, the hopeful, and the people who just want to know.</p></div><HistoryPanel items={history} onRecall={recall} onOpenGallery={openGallery} /><div className="rail-footer"><span>INDEX / 2026</span><span>V.01</span></div></aside><section className="hero-stage" style={{ "--hero-image": `url(${HERO_IMAGE})` } as CSSProperties}><div className="stage-image" aria-hidden="true" /><div className="idle-orbit" aria-hidden="true"><span>F</span><span>L</span><span>A</span><span>M</span><span>E</span><span>S</span></div><div className="stage-content"><div className="stage-kicker"><span className="stage-kicker-line" /><span>Two names. One little experiment.</span></div><div className="hero-prompt"><span>WHO IS IN THE ROOM?</span><span className="hero-prompt-sub">LET THE LETTERS DECIDE</span><ArrowDownRight size={17} /></div><form id="name-form" onSubmit={handleCalculate}><div className="name-pair"><NameInput label="Person 01" value={first} onChange={setFirst} placeholder="Your name" helper="The name you answer to." error={errors.first} /><NameConnection /><NameInput label="Person 02" value={second} onChange={setSecond} placeholder="Their name" helper="The name on your mind." error={errors.second} /></div><div className="form-actions"><button className="button button-primary" type="submit" aria-label="Calculate FLAMES and begin the reveal"><Radio size={17} /> Begin the relay <ArrowRight size={16} /></button><button className="example-button" type="button" onClick={examplePair}>Try Maya + Noah <ArrowDownRight size={13} /></button></div></form><div className="stage-microcopy">Name the pair. We’ll handle the drama.</div><div className="hero-footnote"><span>THE METHOD</span><span>Letters cancel. The circle counts. One relationship remains.</span></div></div></section></main>}

    {phase === "calculating" && result && <main className="theatre-layout"><aside className="theatre-rail"><button className="back-button" type="button" onClick={reset}><ArrowLeft size={15} /> Edit names</button><CalculationTimeline current={timelineStep} remainingCount={result.remainingCount} commonCount={result.commonLetters.length} eliminationTotal={result.eliminationCount} /><div className="theatre-names"><span>{result.first}</span><NameConnection compact /><span>{result.second}</span></div></aside><section className="calculation-stage" style={{ "--theatre-image": `url(${THEATRE_IMAGE})` } as CSSProperties}><div className="stage-image" aria-hidden="true" /><div className="calculation-header"><div><span className="eyebrow">Live calculation</span><h1>Something is <em>circling.</em></h1></div><span className="step-counter">0{Math.min(timelineStep + 1, 5)} / 05</span></div><div className="calculation-names"><span>{result.normalizedFirst}</span><i>×</i><span>{result.normalizedSecond}</span></div><FlamesWheel remaining={[...currentRemaining]} active={currentActive} count={result.eliminationCount} eliminated={eliminated} /><div className="calculation-status"><span className="status-pulse" />{timelineStep < 2 ? "Crossing the common ground" : timelineStep < 4 ? "Counting the unresolved" : "Letting one letter remain"}</div></section></main>}

    {phase === "result" && result && <main className="result-layout"><aside className="result-rail"><button className="back-button" type="button" onClick={reset}><ArrowLeft size={15} /> Start another reading</button><div className="section-index"><span>03</span><span>THE READOUT</span></div><p className="result-rail-copy">No prophecy here. Just a tiny game, a traditional method, and a little room for interpretation.</p><div className="result-rail-rule" /><div className="result-rail-meta"><span>PAIR</span><strong>{result.first} / {result.second}</strong><span>METHOD</span><strong>TRADITIONAL FLAMES</strong></div><HistoryPanel items={history} onRecall={recall} onOpenGallery={openGallery} /></aside><section className="result-stage" style={{ "--result-image": `url(${RESULT_IMAGE})` } as CSSProperties}><div className="stage-image" aria-hidden="true" /><div className="result-content"><ResultReveal result={result} /><ResultCard result={result} note={personalNote} onNoteChange={updatePersonalNote} onTryAgain={reset} /></div></section></main>}
    {phase === "gallery" && <SavedCardsGallery items={history} onBack={reset} onOpen={openSaved} onRemove={removeSaved} onExport={exportArchive} onImport={importArchive} notice={archiveNotice} />}

    <footer className="site-footer"><span>FLAMES / A NAME GAME FOR THE CURIOUS</span><span>Designed to be shared. Built to stay on your device.</span></footer>
  </div>;
}
