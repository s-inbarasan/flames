// Style reminder: Afterglow Relay — compact instrument-panel metadata, warm action states, and calm editorial language.

export const FLAMES_LETTERS = ["F", "L", "A", "M", "E", "S"] as const;
export type FlamesLetter = (typeof FLAMES_LETTERS)[number];
export type ResultTone = "friends" | "love" | "affection" | "marriage" | "enemies" | "siblings";

export interface EliminationStep {
  removed: FlamesLetter;
  count: number;
  before: FlamesLetter[];
  remaining: FlamesLetter[];
  activeIndex: number;
}

export interface FlamesResult {
  first: string;
  second: string;
  normalizedFirst: string;
  normalizedSecond: string;
  remainingFirst: string[];
  remainingSecond: string[];
  commonLetters: string[];
  remainingCount: number;
  eliminationCount: number;
  steps: EliminationStep[];
  finalLetter: FlamesLetter;
  label: string;
  description: string;
  tone: ResultTone;
}

const RESULT_DETAILS: Record<FlamesLetter, Pick<FlamesResult, "label" | "description" | "tone">> = {
  F: { label: "Friends", description: "A steady spark, easy laughter, and a connection that knows how to keep its shape.", tone: "friends" },
  L: { label: "Love", description: "There is a pull here — the kind that makes an ordinary moment feel like a scene.", tone: "love" },
  A: { label: "Affection", description: "Warmth, curiosity, and a soft spot that keeps finding its way back.", tone: "affection" },
  M: { label: "Marriage", description: "The letters are feeling serious. There is a long-game energy in this pairing.", tone: "marriage" },
  E: { label: "Enemies", description: "A little friction, a lot of chemistry, and absolutely no shortage of plot.", tone: "enemies" },
  S: { label: "Siblings", description: "Familiar mischief, shared instincts, and the comfort of knowing the same rhythm.", tone: "siblings" },
};

export function normalizeName(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z]/g, "").toUpperCase();
}

function cancelCommonLetters(first: string, second: string) {
  const remainingSecond = second.split("");
  const remainingFirst: string[] = [];
  const commonLetters: string[] = [];
  first.split("").forEach((letter) => {
    const matchIndex = remainingSecond.indexOf(letter);
    if (matchIndex >= 0) {
      commonLetters.push(letter);
      remainingSecond.splice(matchIndex, 1);
    } else {
      remainingFirst.push(letter);
    }
  });
  return { remainingFirst, remainingSecond, commonLetters };
}

function buildEliminationSteps(count: number): EliminationStep[] {
  const steps: EliminationStep[] = [];
  let pool: FlamesLetter[] = [...FLAMES_LETTERS];
  let cursor = 0;
  const eliminationCount = Math.max(count, 1);
  while (pool.length > 1) {
    const activeIndex = (cursor + eliminationCount - 1) % pool.length;
    const before = [...pool];
    const removed = pool[activeIndex];
    pool = pool.filter((_, index) => index !== activeIndex);
    steps.push({ removed, count: eliminationCount, before, remaining: [...pool], activeIndex });
    cursor = activeIndex % pool.length;
  }
  return steps;
}

export function calculateFlames(first: string, second: string): FlamesResult {
  const normalizedFirst = normalizeName(first);
  const normalizedSecond = normalizeName(second);
  const { remainingFirst, remainingSecond, commonLetters } = cancelCommonLetters(normalizedFirst, normalizedSecond);
  const remainingCount = remainingFirst.length + remainingSecond.length;
  const eliminationCount = Math.max(remainingCount, 1);
  const steps = buildEliminationSteps(remainingCount);
  const finalLetter = steps.at(-1)?.remaining[0] ?? FLAMES_LETTERS[(eliminationCount - 1) % FLAMES_LETTERS.length];
  return { first, second, normalizedFirst, normalizedSecond, remainingFirst, remainingSecond, commonLetters, remainingCount, eliminationCount, steps, finalLetter, ...RESULT_DETAILS[finalLetter] };
}

export function resultShareText(result: FlamesResult): string {
  const symbol = result.tone === "love" ? "♥" : "✦";
  return `${result.first} ${symbol} ${result.second} — FLAMES says ${result.label.toUpperCase()}.`;
}

