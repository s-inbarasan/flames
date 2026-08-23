import assert from "node:assert/strict";
import { ARCHIVE_FORMAT, ARCHIVE_VERSION, createArchiveExport, parseArchiveImport } from "../client/src/lib/archiveTransfer.ts";

const readings = [{
  id: "kept-001",
  first: "Maya",
  second: "Noah",
  label: "Marriage",
  letter: "M",
  timestamp: "Aug 23",
  tone: "marriage",
  description: "A long-game energy.",
  remainingCount: 6,
  commonCount: 1,
  note: "Keep this one.",
}];

const exported = createArchiveExport(readings);
assert.equal(exported.format, ARCHIVE_FORMAT);
assert.equal(exported.version, ARCHIVE_VERSION);
assert.deepEqual(parseArchiveImport(JSON.stringify(exported)), [{ id: "kept-001", first: "Maya", second: "Noah", timestamp: "Aug 23", note: "Keep this one." }]);
assert.deepEqual(parseArchiveImport(JSON.stringify({ format: ARCHIVE_FORMAT, version: ARCHIVE_VERSION, readings: [] })), []);
assert.throws(() => parseArchiveImport("not-json"), /valid JSON/);
assert.throws(() => parseArchiveImport(JSON.stringify({ format: "unknown", version: 1, readings: [] })), /not created by FLAMES/);

console.log("Archive transfer validation passed.");
