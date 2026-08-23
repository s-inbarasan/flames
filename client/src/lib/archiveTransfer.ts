/**
 * Style reminder: Afterglow Relay keeps data handling quiet and trustworthy—portable, private, and explicit about scope.
 */
import type { HistoryItem } from "@/components/HistoryPanel";

export const ARCHIVE_FORMAT = "flames-afterglow-archive";
export const ARCHIVE_VERSION = 1;

export type ImportedReading = Pick<HistoryItem, "id" | "first" | "second" | "timestamp" | "createdAt" | "note">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toImportedReading(value: unknown): ImportedReading | null {
  if (!isRecord(value) || typeof value.first !== "string" || typeof value.second !== "string") return null;
  const first = value.first.trim();
  const second = value.second.trim();
  if (!first || !second || first.length > 80 || second.length > 80) return null;
  return {
    id: typeof value.id === "string" ? value.id.slice(0, 120) : `import-${first}-${second}`,
    first,
    second,
    timestamp: typeof value.timestamp === "string" ? value.timestamp.slice(0, 40) : "Imported reading",
    createdAt: typeof value.createdAt === "string" && !Number.isNaN(Date.parse(value.createdAt)) ? value.createdAt : new Date().toISOString(),
    note: typeof value.note === "string" ? value.note.slice(0, 160) : "",
  };
}

export function createArchiveExport(readings: HistoryItem[]) {
  return {
    format: ARCHIVE_FORMAT,
    version: ARCHIVE_VERSION,
    exportedAt: new Date().toISOString(),
    readings,
  };
}

export function parseArchiveImport(source: string): ImportedReading[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch {
    throw new Error("This file is not valid JSON.");
  }
  if (!isRecord(parsed) || parsed.format !== ARCHIVE_FORMAT || parsed.version !== ARCHIVE_VERSION) {
    throw new Error("This archive was not created by FLAMES, or it uses an unsupported version.");
  }
  if (!Array.isArray(parsed.readings)) throw new Error("This archive has no readable kept readings.");
  if (parsed.readings.length > 100) throw new Error("This archive is too large to import safely.");
  const readings = parsed.readings.flatMap((reading) => {
    const clean = toImportedReading(reading);
    return clean ? [clean] : [];
  });
  if (!readings.length && parsed.readings.length) throw new Error("No valid readings were found in this archive.");
  return readings;
}
