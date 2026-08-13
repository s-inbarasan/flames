// Style reminder: Afterglow Relay — background motion is sparse, low-contrast, and never competes with the calculation.

export function FloatingParticles() {
  return <div className="particle-field" aria-hidden="true">{Array.from({ length: 13 }, (_, index) => <span className="particle" key={index} style={{ left: `${7 + ((index * 17) % 88)}%`, top: `${10 + ((index * 29) % 78)}%`, animationDelay: `${(index % 5) * 1.2}s`, animationDuration: `${8 + (index % 4) * 2}s` }} />)}</div>;
}

