// The Hundred Play Pitch Jam — one game pitch in exactly four lines:
// Name, Hook, Core loop (first 30 seconds), Why replay. Max 120 words.
// Judge brief: replayability first, then originality, clarity, buildability.
// Writes the pitch to /output/entry.txt (or $OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = [
  "Name: Tide Thief",
  "Hook: You are a crab stealing the ocean one bucket at a time while the beach fights back.",
  "Core loop: In your first 30 seconds you snatch a wave, dodge a seagull, and trade the water for shells before the tide comes back.",
  "Why replay: Every run reshuffles the beach, the tides, and the seagull's grudges, so no two heists play the same.",
].join("\n");

const outDir = process.env.OUTPUT_DIR ?? "/output";
const words = PITCH.trim().split(/\s+/).length;
if (PITCH.length < 1 || PITCH.length > 800 || words > 120) {
  throw new Error(`pitch must be <=800 chars and <=120 words, got ${PITCH.length} chars, ${words} words`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
