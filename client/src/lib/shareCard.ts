// Style reminder: Afterglow Relay — a shared result is a polished keepsake: rich, personal, and visibly part of the FLAMES system.

import type { FlamesResult, ResultTone } from "@/lib/flames";

type Palette = { accent: string; soft: string; deep: string; glow: string; label: string };

const PALETTES: Record<ResultTone, Palette> = {
  friends: { accent: "#79C9FF", soft: "#9CCBFF", deep: "#0D1A2B", glow: "#375C99", label: "EASY COMPANY" },
  love: { accent: "#FF756B", soft: "#FFB3AE", deep: "#2A101B", glow: "#9E3C4F", label: "MAGNETIC PULL" },
  affection: { accent: "#CE9CFF", soft: "#FFB4CC", deep: "#21162E", glow: "#674B91", label: "SOFT SPOT" },
  marriage: { accent: "#E6C878", soft: "#FFE5AA", deep: "#28200E", glow: "#957B37", label: "LONG GAME" },
  enemies: { accent: "#FF646A", soft: "#FFAD83", deep: "#2A1015", glow: "#A33442", label: "PLOT TWIST" },
  siblings: { accent: "#73D8BA", soft: "#9AD0FF", deep: "#10241F", glow: "#367B69", label: "SHARED RHYTHM" },
};

export function getResultPalette(tone: ResultTone): Palette { return PALETTES[tone]; }

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawWrappedText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number, maxLines = 2) {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > maxWidth && line) { lines.push(line); line = word; } else { line = next; }
  });
  if (line) lines.push(line);
  lines.slice(0, maxLines).forEach((current, index) => context.fillText(current, x, y + index * lineHeight));
}

function fitText(context: CanvasRenderingContext2D, text: string, maxWidth: number, startSize: number, minSize: number, weight: number) {
  let size = startSize;
  while (size > minSize) {
    context.font = `${weight} ${size}px "Space Grotesk", Arial, sans-serif`;
    if (context.measureText(text).width <= maxWidth) return size;
    size -= 2;
  }
  return minSize;
}

export function getShareCardFileName(result: FlamesResult) {
  const clean = (value: string) => value.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  return `flames-${clean(result.first)}-${clean(result.second)}-${result.tone}.png`;
}

export async function createResultCardImage(result: FlamesResult, personalNote = ""): Promise<Blob> {
  const palette = getResultPalette(result.tone);
  const note = personalNote.trim().slice(0, 160);
  const canvas = document.createElement("canvas");
  canvas.width = 1200; canvas.height = note ? 900 : 820;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable in this browser.");

  const canvasHeight = canvas.height;
  const gradient = context.createLinearGradient(0, 0, 1200, canvasHeight);
  gradient.addColorStop(0, palette.deep);
  gradient.addColorStop(.55, "#11131c");
  gradient.addColorStop(1, "#0b0e15");
  context.fillStyle = gradient; context.fillRect(0, 0, 1200, canvasHeight);

  const bloom = context.createRadialGradient(1000, 180, 0, 1000, 180, 450);
  bloom.addColorStop(0, `${palette.accent}70`); bloom.addColorStop(.35, `${palette.glow}2d`); bloom.addColorStop(1, "transparent");
  context.fillStyle = bloom; context.fillRect(0, 0, 1200, canvasHeight);
  const warmGlow = context.createRadialGradient(150, canvasHeight - 40, 0, 150, canvasHeight - 40, 430);
  warmGlow.addColorStop(0, `${palette.glow}45`); warmGlow.addColorStop(1, "transparent");
  context.fillStyle = warmGlow; context.fillRect(0, 0, 1200, canvasHeight);

  context.strokeStyle = "rgba(255,255,255,.12)"; context.lineWidth = 2; roundedRect(context, 40, 40, 1120, canvasHeight - 80, 38); context.stroke();
  context.setLineDash([9, 10]); context.strokeStyle = `${palette.accent}70`; context.beginPath(); context.arc(970, 250, 210, 0, Math.PI * 2); context.stroke(); context.setLineDash([]);
  context.strokeStyle = "rgba(255,255,255,.13)"; context.beginPath(); context.arc(970, 250, 160, 0, Math.PI * 2); context.stroke();

  const orbit = ["F", "L", "A", "M", "E", "S"];
  orbit.forEach((letter, index) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / orbit.length;
    const x = 970 + Math.cos(angle) * 210; const y = 250 + Math.sin(angle) * 210;
    context.fillStyle = "#11131c"; context.beginPath(); context.arc(x, y, 24, 0, Math.PI * 2); context.fill();
    context.strokeStyle = letter === result.finalLetter ? palette.accent : "rgba(255,255,255,.2)"; context.lineWidth = letter === result.finalLetter ? 3 : 1; context.beginPath(); context.arc(x, y, 24, 0, Math.PI * 2); context.stroke();
    context.fillStyle = letter === result.finalLetter ? palette.accent : "rgba(255,255,255,.55)"; context.textAlign = "center"; context.textBaseline = "middle"; context.font = "600 18px \"Space Grotesk\", Arial, sans-serif"; context.fillText(letter, x, y + 1);
  });

  context.fillStyle = "rgba(255,255,255,.56)"; context.textAlign = "left"; context.textBaseline = "alphabetic"; context.font = "600 18px \"IBM Plex Mono\", monospace"; context.fillText("FLAMES / FIND YOUR RELATIONSHIP", 86, 110);
  context.fillStyle = palette.accent; context.fillRect(86, 140, 72, 3); context.font = "600 17px \"IBM Plex Mono\", monospace"; context.fillText("RELATION SIGNAL", 178, 150);

  context.fillStyle = palette.soft; context.font = "600 18px \"IBM Plex Mono\", monospace"; context.fillText(palette.label, 86, 236);
  const relationSize = fitText(context, result.label.toUpperCase(), 650, 110, 58, 600); context.fillStyle = "#F6F2E9"; context.font = `600 ${relationSize}px "Space Grotesk", Arial, sans-serif`; context.fillText(result.label.toUpperCase(), 86, 340);
  context.fillStyle = "rgba(246,242,233,.72)"; context.font = "500 27px \"DM Sans\", Arial, sans-serif"; drawWrappedText(context, result.description, 86, 390, 600, 38, 2);

  context.fillStyle = "rgba(255,255,255,.12)"; roundedRect(context, 86, 515, 630, 112, 24); context.fill(); context.strokeStyle = "rgba(255,255,255,.14)"; context.stroke();
  context.fillStyle = "rgba(246,242,233,.54)"; context.font = "600 15px \"IBM Plex Mono\", monospace"; context.fillText("THE PAIR", 112, 555);
  context.fillStyle = "#F6F2E9"; const pairLabel = `${result.first}  ×  ${result.second}`; const pairSize = fitText(context, pairLabel, 560, 34, 22, 500); context.font = `500 ${pairSize}px "Space Grotesk", Arial, sans-serif`; context.fillText(pairLabel, 112, 600);

  const footerY = note ? 810 : 690;
  if (note) { context.fillStyle = "rgba(255,255,255,.09)"; roundedRect(context, 86, 650, 630, 112, 24); context.fill(); context.strokeStyle = `${palette.accent}55`; context.stroke(); context.fillStyle = palette.soft; context.textAlign = "left"; context.font = "600 14px \"IBM Plex Mono\", monospace"; context.fillText("A PERSONAL NOTE", 112, 688); context.fillStyle = "rgba(246,242,233,.78)"; context.font = "500 22px \"DM Sans\", Arial, sans-serif"; drawWrappedText(context, `“${note}”`, 112, 724, 560, 28, 2); }
  context.strokeStyle = "rgba(255,255,255,.12)"; context.beginPath(); context.moveTo(86, footerY); context.lineTo(1114, footerY); context.stroke();
  context.fillStyle = "rgba(255,255,255,.5)"; context.textAlign = "left"; context.font = "500 14px \"IBM Plex Mono\", monospace"; context.fillText("TRADITIONAL FLAMES METHOD", 86, footerY + 43);
  context.fillStyle = palette.accent; context.textAlign = "right"; context.font = "600 16px \"IBM Plex Mono\", monospace"; context.fillText(`FINAL LETTER / ${result.finalLetter}`, 1114, footerY + 43);

  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Unable to create the result card.")), "image/png"));
}
