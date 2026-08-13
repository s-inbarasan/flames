// Style reminder: Afterglow Relay — history is a restrained archive, useful and human without turning the experience into a dashboard.

import { ArrowUpRight, History } from "lucide-react";

export interface HistoryItem { id: string; first: string; second: string; label: string; letter: string; timestamp: string; }
interface HistoryPanelProps { items: HistoryItem[]; onRecall: (item: HistoryItem) => void; }

export function HistoryPanel({ items, onRecall }: HistoryPanelProps) {
  return <section className="history-panel"><div className="history-heading"><span className="eyebrow"><History size={12} /> Local archive</span><span className="history-count">{String(items.length).padStart(2, "0")}</span></div>{items.length ? <div className="history-list">{items.slice(0, 3).map((item) => <button className="history-item" key={item.id} type="button" onClick={() => onRecall(item)}><span className="history-initials">{item.first.charAt(0)}{item.second.charAt(0)}</span><span className="history-names"><strong>{item.first} <i>×</i> {item.second}</strong><small>{item.label} · {item.timestamp}</small></span><ArrowUpRight size={14} /></button>)}</div> : <p className="history-empty">Your first reading will appear here, saved only on this device.</p>}</section>;
}

