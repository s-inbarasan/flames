// Style reminder: Afterglow Relay — the result card behaves like a shareable keepsake, with actions that remain quiet and obvious.

import { Check, Copy, RotateCcw, Share2 } from "lucide-react";
import { useState } from "react";
import type { FlamesResult } from "@/lib/flames";
import { resultShareText } from "@/lib/flames";

interface ResultCardProps { result: FlamesResult; onTryAgain: () => void; }

export function ResultCard({ result, onTryAgain }: ResultCardProps) {
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);
  const copyText = async () => { try { await navigator.clipboard.writeText(resultShareText(result)); setCopied(true); window.setTimeout(() => setCopied(false), 1800); } catch { setCopied(false); } };
  const shareResult = async () => { try { if (navigator.share) { await navigator.share({ title: "My FLAMES result", text: resultShareText(result) }); } else { await navigator.clipboard.writeText(resultShareText(result)); } setShared(true); window.setTimeout(() => setShared(false), 1800); } catch { setShared(false); } };
  return <section className="result-card">
    <div className="card-topline"><span className="eyebrow">Your readout</span><span className="card-code">RSLT / 06</span></div>
    <div className="readout-names"><span>{result.first}</span><i>✦</i><span>{result.second}</span></div><div className="readout-rule" />
    <div className="readout-grid"><div><span>FLAMES letter</span><strong>{result.finalLetter}</strong></div><div><span>Unmatched count</span><strong>{result.remainingCount}</strong></div><div><span>Matches crossed</span><strong>{result.commonLetters.length}</strong></div></div>
    <p className="readout-description">{result.description}</p>
    <div className="result-actions"><button className="button button-quiet" type="button" onClick={onTryAgain}><RotateCcw size={15} /> Try again</button><button className="button button-soft" type="button" onClick={shareResult}>{shared ? <Check size={15} /> : <Share2 size={15} />} {shared ? "Shared" : "Share"}</button><button className="button button-soft" type="button" onClick={copyText}>{copied ? <Check size={15} /> : <Copy size={15} />} {copied ? "Copied" : "Copy result"}</button></div>
  </section>;
}

