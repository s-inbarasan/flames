/* Style reminder: Afterglow Relay — the Marriage signal is a restrained heirloom ring, never a novelty icon. */

interface MarriageRingProps { className?: string; }

export function MarriageRing({ className = "" }: MarriageRingProps) {
  return <span className={`marriage-ring ${className}`.trim()} aria-hidden="true"><span className="marriage-ring-facet" /><span className="marriage-ring-glint" /></span>;
}
