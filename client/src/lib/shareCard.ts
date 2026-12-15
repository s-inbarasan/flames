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

function drawMarriageRing(context: CanvasRenderingContext2D, x: number, y: number, accent: string, soft: string) {
  context.save();
  context.translate(x, y);
  context.strokeStyle = accent; context.lineWidth = 10; context.shadowColor = `${accent}aa`; context.shadowBlur = 22;
  context.beginPath(); context.ellipse(0, 18, 38, 34, 0, 0, Math.PI * 2); context.stroke();
  context.shadowBlur = 0; context.fillStyle = soft; context.beginPath(); context.moveTo(0, -44); context.lineTo(24, -22); context.lineTo(0, 2); context.lineTo(-24, -22); context.closePath(); context.fill();
  context.strokeStyle = accent; context.lineWidth = 3; context.stroke(); context.strokeStyle = "rgba(255,255,255,.72)"; context.lineWidth = 2; context.beginPath(); context.moveTo(-24, -22); context.lineTo(24, -22); context.moveTo(0, -44); context.lineTo(0, 2); context.stroke();
  context.restore();
}

function drawRelationMotif(context: CanvasRenderingContext2D, tone: ResultTone, x: number, y: number, accent: string, soft: string) {
  if (tone === "marriage") { drawMarriageRing(context, x, y, accent, soft); return; }
  context.save(); context.translate(x, y); context.strokeStyle = accent; context.fillStyle = soft; context.lineCap = "round"; context.lineJoin = "round";
  if (tone === "friends") { context.lineWidth = 7; context.beginPath(); context.arc(-15, 0, 17, 0, Math.PI * 2); context.stroke(); context.beginPath(); context.arc(15, 0, 17, 0, Math.PI * 2); context.stroke(); context.strokeStyle = soft; context.lineWidth = 5; context.beginPath(); context.moveTo(-5, 0); context.lineTo(5, 0); context.stroke(); }
  if (tone === "love") { context.beginPath(); context.moveTo(0, 30); context.bezierCurveTo(-50, 0, -34, -38, 0, -9); context.bezierCurveTo(34, -38, 50, 0, 0, 30); context.closePath(); context.fill(); context.strokeStyle = accent; context.lineWidth = 4; context.stroke(); }
  if (tone === "affection") { context.lineWidth = 3; for (let index = 0; index < 6; index += 1) { context.save(); context.rotate((Math.PI * 2 * index) / 6); context.beginPath(); context.ellipse(0, -17, 8, 21, 0, 0, Math.PI * 2); context.fillStyle = `${accent}33`; context.fill(); context.stroke(); context.restore(); } context.fillStyle = soft; context.beginPath(); context.arc(0, 0, 7, 0, Math.PI * 2); context.fill(); }
  if (tone === "enemies") { context.lineWidth = 8; context.strokeStyle = accent; context.beginPath(); context.moveTo(-27, -28); context.lineTo(27, 28); context.moveTo(27, -28); context.lineTo(-27, 28); context.stroke(); context.strokeStyle = soft; context.lineWidth = 3; context.beginPath(); context.moveTo(-25, -26); context.lineTo(25, 24); context.moveTo(25, -26); context.lineTo(-25, 24); context.stroke(); }
  if (tone === "siblings") { context.lineWidth = 4; context.beginPath(); context.arc(-15, -12, 10, 0, Math.PI * 2); context.arc(15, -12, 10, 0, Math.PI * 2); context.stroke(); context.beginPath(); context.moveTo(-15, 0); context.lineTo(0, 20); context.lineTo(15, 0); context.stroke(); context.strokeStyle = soft; context.beginPath(); context.moveTo(-23, 24); context.lineTo(23, 24); context.stroke(); }
  context.restore();
}

export function getShareCardFileName(result: FlamesResult) {
  const clean = (value: string) => value.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  return `flames-${clean(result.first)}-${clean(result.second)}-${result.tone}.png`;
}

export async function createResultCardImage(result: FlamesResult, personalNote = ""): Promise<Blob> {
  const palette = getResultPalette(result.tone);
  const note = personalNote.trim().slice(0, 160);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is unavailable in this browser.");

  const canvasHeight = canvas.height;
  const gradient = context.createLinearGradient(0, 0, 1080, canvasHeight);
  gradient.addColorStop(0, palette.deep);
  gradient.addColorStop(.45, "#12151f");
  gradient.addColorStop(1, "#080b12");
  context.fillStyle = gradient; context.fillRect(0, 0, 1080, canvasHeight);

  const bloom = context.createRadialGradient(855, 310, 0, 855, 310, 520);
  bloom.addColorStop(0, `${palette.accent}88`); bloom.addColorStop(.27, `${palette.glow}3d`); bloom.addColorStop(1, "transparent");
  context.fillStyle = bloom; context.fillRect(0, 0, 1080, canvasHeight);
  const warmGlow = context.createRadialGradient(120, canvasHeight - 90, 0, 120, canvasHeight - 90, 520);
  warmGlow.addColorStop(0, `${palette.glow}54`); warmGlow.addColorStop(1, "transparent");
  context.fillStyle = warmGlow; context.fillRect(0, 0, 1080, canvasHeight);

  context.strokeStyle = "rgba(255,255,255,.13)"; context.lineWidth = 2; roundedRect(context, 34, 34, 1012, canvasHeight - 68, 42); context.stroke();
  context.strokeStyle = `${palette.accent}38`; context.lineWidth = 1; roundedRect(context, 54, 54, 972, canvasHeight - 108, 30); context.stroke();

  context.setLineDash([8, 11]); context.strokeStyle = `${palette.accent}78`; context.lineWidth = 2; context.beginPath(); context.arc(810, 365, 222, 0, Math.PI * 2); context.stroke(); context.setLineDash([]);
  context.strokeStyle = "rgba(255,255,255,.15)"; context.lineWidth = 1; context.beginPath(); context.arc(810, 365, 166, 0, Math.PI * 2); context.stroke();
  ["F", "L", "A", "M", "E", "S"].forEach((letter, index) => {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / 6;
    const x = 810 + Math.cos(angle) * 222; const y = 365 + Math.sin(angle) * 222;
    context.fillStyle = "#10141e"; context.beginPath(); context.arc(x, y, 25, 0, Math.PI * 2); context.fill();
    context.strokeStyle = letter === result.finalLetter ? palette.accent : "rgba(255,255,255,.2)"; context.lineWidth = letter === result.finalLetter ? 3 : 1; context.beginPath(); context.arc(x, y, 25, 0, Math.PI * 2); context.stroke();
    context.fillStyle = letter === result.finalLetter ? palette.accent : "rgba(255,255,255,.55)"; context.textAlign = "center"; context.textBaseline = "middle"; context.font = "600 18px \"Space Grotesk\", Arial, sans-serif"; context.fillText(letter, x, y + 1);
  });
  drawRelationMotif(context, result.tone, 810, 365, palette.accent, palette.soft);

  context.fillStyle = "rgba(255,255,255,.56)"; context.textAlign = "left"; context.textBaseline = "alphabetic"; context.font = "600 18px \"IBM Plex Mono\", monospace"; context.fillText("FLAMES / VIBE CHECK", 82, 122);
  context.fillStyle = palette.accent; context.fillRect(82, 152, 78, 3); context.font = "600 15px \"IBM Plex Mono\", monospace"; context.fillText("STORY READY / 9:16", 180, 161);

  context.strokeStyle = `${palette.accent}a8`; context.lineWidth = 2; context.beginPath(); context.moveTo(106, 255); context.lineTo(498, 255); context.stroke();
  [[88, result.first.charAt(0)], [516, result.second.charAt(0)]].forEach(([x, label]) => { context.fillStyle = "#11141e"; context.beginPath(); context.arc(Number(x), 255, 23, 0, Math.PI * 2); context.fill(); context.strokeStyle = palette.accent; context.lineWidth = 2; context.beginPath(); context.arc(Number(x), 255, 23, 0, Math.PI * 2); context.stroke(); context.fillStyle = palette.accent; context.textAlign = "center"; context.textBaseline = "middle"; context.font = "600 17px \"Space Grotesk\", Arial, sans-serif"; context.fillText(String(label), Number(x), 256); });
  context.fillStyle = "rgba(246,242,233,.42)"; context.textAlign = "center"; context.font = "600 10px \"IBM Plex Mono\", monospace"; context.fillText("NAME RELAY", 302, 281);

  context.fillStyle = palette.soft; context.textAlign = "left"; context.textBaseline = "alphabetic"; context.font = "600 18px \"IBM Plex Mono\", monospace"; context.fillText(palette.label, 82, 700);
  const relationSize = fitText(context, result.label.toUpperCase(), 820, 126, 62, 600); context.fillStyle = "#F6F2E9"; context.font = `600 ${relationSize}px \"Space Grotesk\", Arial, sans-serif`; context.fillText(result.label.toUpperCase(), 82, 820);
  context.fillStyle = "rgba(246,242,233,.74)"; context.font = "500 29px \"DM Sans\", Arial, sans-serif"; drawWrappedText(context, result.description, 82, 880, 780, 42, 3);

  context.fillStyle = "rgba(4,6,11,.34)"; roundedRect(context, 82, 1040, 916, 132, 26); context.fill(); context.strokeStyle = `${palette.soft}52`; context.lineWidth = 1; context.stroke(); context.fillStyle = palette.accent; context.fillRect(82, 1065, 3, 82);
  context.fillStyle = "rgba(246,242,233,.54)"; context.font = "600 15px \"IBM Plex Mono\", monospace"; context.fillText("THE PAIR", 116, 1080);
  context.fillStyle = "#F6F2E9"; const pairLabel = `${result.first}  ×  ${result.second}`; const pairSize = fitText(context, pairLabel, 820, 42, 24, 500); context.font = `500 ${pairSize}px \"Space Grotesk\", Arial, sans-serif`; context.fillText(pairLabel, 116, 1134);

  if (note) { context.fillStyle = "rgba(4,6,11,.28)"; roundedRect(context, 82, 1220, 916, 168, 26); context.fill(); context.strokeStyle = `${palette.accent}65`; context.lineWidth = 1; context.stroke(); context.fillStyle = palette.soft; context.textAlign = "left"; context.font = "600 14px \"IBM Plex Mono\", monospace"; context.fillText("A NOTE FOR YOU", 116, 1260); context.fillStyle = "rgba(246,242,233,.8)"; context.font = "500 25px \"DM Sans\", Arial, sans-serif"; drawWrappedText(context, `“${note}”`, 116, 1305, 820, 34, 3); }
  const footerY = note ? 1518 : 1405;
  context.strokeStyle = "rgba(255,255,255,.12)"; context.beginPath(); context.moveTo(82, footerY); context.lineTo(998, footerY); context.stroke();
  context.fillStyle = "rgba(255,255,255,.5)"; context.textAlign = "left"; context.font = "500 14px \"IBM Plex Mono\", monospace"; context.fillText("OLD-SCHOOL FLAMES", 82, footerY + 42);
  context.fillStyle = palette.accent; context.textAlign = "right"; context.font = "600 16px \"IBM Plex Mono\", monospace"; context.fillText(`FINAL LETTER / ${result.finalLetter}`, 998, footerY + 42);
  context.fillStyle = "rgba(255,255,255,.4)"; context.textAlign = "center"; context.font = "500 13px \"IBM Plex Mono\", monospace"; context.fillText("made to share · stays on your device", 540, 1814);

  return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("Unable to create the result card.")), "image/png"));
}
