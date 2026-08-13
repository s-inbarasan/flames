// Style reminder: Afterglow Relay — steps read like an editorial index, with one warm marker moving through the ritual.

import { Check, Circle, ScanLine, Sparkles } from "lucide-react";

interface CalculationTimelineProps { current: number; remainingCount: number; commonCount: number; eliminationTotal: number; }
const steps = ["Normalize the names", "Cross out the matches", "Count what remains", "Run the FLAMES relay", "Reveal the survivor"];

export function CalculationTimeline({ current, remainingCount, commonCount, eliminationTotal }: CalculationTimelineProps) {
  return <div className="timeline-panel">
    <div className="section-index"><span>02</span><span>CALCULATION LOG</span></div>
    <div className="timeline-intro"><span className="mini-orb"><ScanLine size={16} /></span><div><p className="eyebrow">The relay is live</p><h2>Watch the letters make their case.</h2></div></div>
    <div className="timeline-list">{steps.map((step, index) => { const isComplete = current > index; const isCurrent = current === index; const detail = index === 1 ? `${commonCount} shared ${commonCount === 1 ? "letter" : "letters"}` : index === 2 ? `${remainingCount} unmatched` : index === 3 ? `${eliminationTotal} count in motion` : index === 4 ? "One answer remains" : "Characters made ready"; return <div className={`timeline-step ${isCurrent ? "is-current" : ""} ${isComplete ? "is-complete" : ""}`} key={step}><span className="timeline-dot">{isComplete ? <Check size={12} /> : isCurrent ? <Sparkles size={12} /> : <Circle size={9} />}</span><div><strong>{step}</strong><span>{detail}</span></div></div>; })}</div>
    <p className="timeline-footnote">No outside data, no guesswork. Just the traditional FLAMES method, staged with a little suspense.</p>
  </div>;
}

