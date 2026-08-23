// Style reminder: Afterglow Relay — the result reveal is theatrical but composed, letting the tone change do the emotional work.

import { motion } from "framer-motion";
import type { FlamesResult } from "@/lib/flames";
import { RelationMotif } from "@/components/RelationMotif";

export function ResultReveal({ result }: { result: FlamesResult }) {
  return <motion.section className={`result-reveal tone-${result.tone}`} initial={{ opacity: 0, y: 20, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.68, ease: [0.23, 1, 0.32, 1] }}>
    <div className="result-art" />{result.tone === "marriage" && <div className="marriage-celebration" aria-hidden="true"><span className="celebration-arc" /><span className="celebration-band" /><span className="celebration-pearl" /><span className="celebration-pearl" /><span className="celebration-pearl" /><span className="celebration-pearl" /><span className="celebration-pearl" /></div>}<div className="result-reveal-copy"><span className="eyebrow">The letters have made their case</span><div className="result-icon"><RelationMotif tone={result.tone} className="relation-motif-reveal" /></div><h1>{result.label}</h1><p>{result.description}</p><div className="result-quote">“Looks like the universe has something to say.”</div></div><div className="result-stamp"><span>FLAMES</span><strong>{result.finalLetter}</strong></div>
  </motion.section>;
}
