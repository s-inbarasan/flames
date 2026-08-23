// Style reminder: Afterglow Relay — input cards feel tactile and calm, with Cinder Coral reserved for focus and validation.

import { UserRound } from "lucide-react";

interface NameInputProps { label: string; value: string; placeholder: string; helper: string; error?: string; onChange: (value: string) => void; }

export function NameInput({ label, value, placeholder, helper, error, onChange }: NameInputProps) {
  return <label className={`name-input-card ${error ? "has-error" : ""}`}>
    <span className="name-input-topline"><span className="eyebrow">{label}</span><span className="name-input-icon" aria-hidden="true"><UserRound size={17} strokeWidth={1.7} /></span></span>
    <input aria-label={label} autoComplete="off" maxLength={42} placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    <span className="name-input-helper">{error || helper}</span>
  </label>;
}

