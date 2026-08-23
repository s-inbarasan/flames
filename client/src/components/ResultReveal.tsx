// Style reminder: Afterglow Relay — the result reveal is theatrical but composed, letting the tone change do the emotional work.

import { Flower2, Heart, Shield, Swords, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import type { FlamesResult } from "@/lib/flames";
import { MarriageRing } from "@/components/MarriageRing";

const iconMap = { friends: UsersRound, love: Heart, affection: Flower2, enemies: Swords, siblings: Shield } as const;

export function ResultReveal({ result }: { result: FlamesResult }) {
  const Icon = result.tone === "marriage" ? null : iconMap[result.tone];
  return <motion.section className={`result-reveal tone-${result.tone}`} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.68, ease: [0.23, 1, 0.32, 1] }}>
    <div className="result-art" /><div className="result-reveal-copy"><span className="eyebrow">The letters have made their case</span><div className="result-icon">{result.tone === "marriage" ? <MarriageRing className="marriage-ring-reveal" /> : Icon && <Icon size={28} strokeWidth={1.5} />}</div><h1>{result.label}</h1><p>{result.description}</p><div className="result-quote">“Looks like the universe has something to say.”</div></div><div className="result-stamp"><span>FLAMES</span><strong>{result.finalLetter}</strong></div>
  </motion.section>;
}
