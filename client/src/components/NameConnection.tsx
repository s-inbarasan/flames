// Style reminder: Afterglow Relay — the connector is a literal visual relay between two people, never decorative noise.

import { motion } from "framer-motion";

export function NameConnection({ compact = false }: { compact?: boolean }) {
  return <div className={`name-connection ${compact ? "compact" : ""}`} aria-hidden="true">
    <span className="connection-label">{compact ? "RELAY" : "YOU"}</span>
    <div className="connection-track"><span className="connection-node" /><motion.span className="connection-signal" animate={{ x: ["-10%", "110%"], opacity: [0, 1, 0] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} /><span className="connection-node" /></div>
    <span className="connection-label">{compact ? "MATCH" : "THEM"}</span>
  </div>;
}

