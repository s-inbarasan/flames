// Style reminder: Afterglow Relay — steps read like an editorial index, with one warm marker moving through the ritual.

import { Check, Circle, Radio, ScanLine } from "lucide-react";

interface CalculationTimelineProps { current: number; remainingCount: number; commonCount: number; eliminationTotal: number; }
const steps = ["Clean the names", "Cross the matches", "Count leftovers", "Run the FLAMES loop", "Drop the result"];

export function CalculationTimeline({ current, remainingCount, commonCount, eliminationTotal }: CalculationTimelineProps) {
  return <div className="timeline-panel">
    <div className="section-index"><span>02</span><span>CALCULATION LOG</span></div>
    <div className="timeline-intro"><span className="mini-orb"><ScanLine size={16} /></span><div><p className="eyebrow">Vibe check in progress</p><h2>Let the letters do their thing.</h2></div></div>
    <div className="timeline-list">{steps.map((step, index) => { const isComplete = current > index; const isCurrent = current === index; const detail = index === 1 ? `${commonCount} shared ${commonCount === 1 ? "letter" : "letters"}` : index === 2 ? `${remainingCount} unmatched` : index === 3 ? `${eliminationTotal} in motion` : index === 4 ? "One left standing" : "Names are ready"; return <div className={`timeline-step ${isCurrent ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`} key={step}><span className="timeline-dot">{isComplete ? <Check size={12} /> : isCurrent ? <Radio size={12} /> : <Circle size={9} />}</span><div><strong>{step}</strong><span>{detail}</span></div></div>; })}</div>
    <p className="timeline-footnote">No data. No deep lore. Just FLAMES.</p>
  </div>;
}
