/* Style reminder: Afterglow Relay — every relation is a physical emblem with its own emotional geometry, never a generic icon. */

import type { ResultTone } from "@/lib/flames";
import { MarriageRing } from "@/components/MarriageRing";

interface RelationMotifProps { tone: ResultTone; className?: string; }

export function RelationMotif({ tone, className = "" }: RelationMotifProps) {
  if (tone === "marriage") return <MarriageRing className={`relation-motif-marriage ${className}`.trim()} />;
  return <span className={`relation-motif relation-motif-${tone} ${className}`.trim()} aria-hidden="true"><i /><b /><em /></span>;
}
