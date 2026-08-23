import { calculateFlames } from "../client/src/lib/flames.ts";

const names = ["Ava", "Liam", "Maya", "Noah", "Aisha", "Ethan", "Olivia", "Lucas", "Emma", "Mason", "Iris", "Theo", "Nina", "Arjun", "Sofia", "Henry", "Zoe", "Jack", "Mila", "Owen", "Elena", "Caleb", "Riya", "Aiden", "Layla", "Kai", "Amara", "Leo", "Priya", "Sam", "Jules", "Dylan", "Ruby", "Milo", "Anya", "Hugo", "Ivy", "Finn", "Nora", "Max"];
const found = new Map();
for (const first of names) {
  for (const second of names) {
    if (first === second) continue;
    const result = calculateFlames(first, second);
    if (!found.has(result.tone)) found.set(result.tone, `${first} + ${second} = ${result.label}`);
  }
}
for (const tone of ["friends", "love", "affection", "marriage", "enemies", "siblings"]) console.log(`${tone}: ${found.get(tone) ?? "not found"}`);
