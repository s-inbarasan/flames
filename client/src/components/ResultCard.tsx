// Style reminder: Afterglow Relay — the relation card is a premium keepsake, designed to travel beautifully between people.

import { Check, Copy, Download, RotateCcw, Send, Share2 } from "lucide-react";
import { useState } from "react";
import type { CSSProperties } from "react";
import type { FlamesResult } from "@/lib/flames";
import { resultShareText } from "@/lib/flames";
import { createResultCardImage, getResultPalette, getShareCardFileName } from "@/lib/shareCard";

interface ResultCardProps { result: FlamesResult; onTryAgain: () => void; }
type ActionState = "idle" | "shared" | "downloaded" | "copied";

export function ResultCard({ result, onTryAgain }: ResultCardProps) {
  const [action, setAction] = useState<ActionState>("idle");
  const palette = getResultPalette(result.tone);
  const resetAction = (next: ActionState) => { setAction(next); window.setTimeout(() => setAction("idle"), 2200); };
  const getFile = async () => new File([await createResultCardImage(result)], getShareCardFileName(result), { type: "image/png" });

  const downloadCard = async () => {
    try { const file = await getFile(); const url = URL.createObjectURL(file); const link = document.createElement("a"); link.href = url; link.download = file.name; link.click(); window.setTimeout(() => URL.revokeObjectURL(url), 500); resetAction("downloaded"); } catch { setAction("idle"); }
  };
  const shareCard = async () => {
    const text = resultShareText(result);
    try {
      const file = await getFile();
      const shareData = { title: "My FLAMES result", text, files: [file] };
      if (navigator.canShare?.(shareData)) { await navigator.share(shareData); resetAction("shared"); return; }
      if (navigator.share) { await navigator.share({ title: "My FLAMES result", text }); resetAction("shared"); return; }
      await downloadCard();
    } catch { setAction("idle"); }
  };
  const copyText = async () => { try { await navigator.clipboard.writeText(resultShareText(result)); resetAction("copied"); } catch { setAction("idle"); } };

  const cardStyle = { "--relation-accent": palette.accent, "--relation-soft": palette.soft, "--relation-deep": palette.deep, "--relation-glow": palette.glow } as CSSProperties;

  return <section className="result-card">
    <div className={`relation-share-card tone-${result.tone}`} style={cardStyle} aria-label={`${result.label} FLAMES relation card for ${result.first} and ${result.second}`}>
      <div className="share-card-grain" aria-hidden="true" /><div className="share-card-orbit" aria-hidden="true"><span>F</span><span>L</span><span>A</span><span>M</span><span>E</span><span>S</span></div>
      <div className="share-card-head"><span>FLAMES / RELATION SIGNAL</span><i>{result.finalLetter}</i></div>
      <div className="share-card-body"><span className="share-card-label">{palette.label}</span><h2>{result.label}</h2><p>{result.description}</p></div>
      <div className="share-card-pair"><span>{result.first}</span><i>×</i><span>{result.second}</span></div>
      <div className="share-card-foot"><span>TRADITIONAL FLAMES METHOD</span><span>FINAL LETTER / {result.finalLetter}</span></div>
    </div>
    <div className="card-topline"><span className="eyebrow">Your share-ready card</span><span className="card-code">{result.tone.toUpperCase()} / 06</span></div>
    <div className="readout-grid"><div><span>FLAMES letter</span><strong>{result.finalLetter}</strong></div><div><span>Unmatched count</span><strong>{result.remainingCount}</strong></div><div><span>Matches crossed</span><strong>{result.commonLetters.length}</strong></div></div>
    <div className="result-actions"><button className="button button-quiet" type="button" onClick={onTryAgain}><RotateCcw size={15} /> Try again</button><button className="button button-share" type="button" onClick={shareCard}>{action === "shared" ? <Check size={15} /> : <Send size={15} />} {action === "shared" ? "Sent" : "Share card"}</button><button className="button button-soft" type="button" onClick={downloadCard}>{action === "downloaded" ? <Check size={15} /> : <Download size={15} />} {action === "downloaded" ? "Saved" : "Download"}</button><button className="button button-soft" type="button" onClick={copyText}>{action === "copied" ? <Check size={15} /> : <Copy size={15} />} {action === "copied" ? "Copied" : "Copy"}</button></div>
    <p className="share-help"><Share2 size={13} /> Share sends the premium card when your device supports it. Otherwise, download it and send it your way.</p>
  </section>;
}

