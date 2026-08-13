// Style reminder: Afterglow Relay — the wheel is the primary game object, precise and luminous only when a letter is active.

import { motion } from "framer-motion";
import { Activity, CircleDashed } from "lucide-react";
import type { FlamesLetter } from "@/lib/flames";

interface FlamesWheelProps { remaining: FlamesLetter[]; active?: FlamesLetter | null; count: number; eliminated: FlamesLetter[]; }
const angles: Record<FlamesLetter, number> = { F: -90, L: -30, A: 30, M: 90, E: 150, S: 210 };

export function FlamesWheel({ remaining, active, count, eliminated }: FlamesWheelProps) {
  return <div className="wheel-wrap">
    <div className="wheel-halo wheel-halo-one" /><div className="wheel-halo wheel-halo-two" />
    <div className="flames-wheel" role="img" aria-label={`FLAMES wheel with ${remaining.join(", ")} remaining`}>
      <div className="wheel-grid" />
      {Object.entries(angles).map(([letter, angle]) => { const typedLetter = letter as FlamesLetter; const isAlive = remaining.includes(typedLetter); const isActive = active === typedLetter; return <motion.div className={`wheel-letter ${isAlive ? "is-alive" : "is-eliminated"} ${isActive ? "is-active" : ""}`} key={typedLetter} animate={{ opacity: isAlive ? 1 : 0.19, scale: isActive ? 1.16 : isAlive ? 1 : 0.86 }} transition={{ type: "spring", stiffness: 260, damping: 19 }} style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-132px) rotate(${-angle}deg)` }}><span>{typedLetter}</span>{isActive ? <i /> : null}</motion.div>; })}
      <div className="wheel-center"><span className="wheel-center-kicker">REMAINING</span><strong>{remaining.length}</strong><span className="wheel-center-note">{eliminated.length ? `${eliminated.length} cleared` : `${count || 1} count`}</span></div>
      <div className="wheel-marker"><Activity size={12} /></div>
    </div>
    <div className="wheel-caption"><span><CircleDashed size={13} /> Elimination theatre</span><span>{eliminated.length ? `Removed ${eliminated.at(-1)}` : "Listening for the first cut"}</span></div>
  </div>;
}

