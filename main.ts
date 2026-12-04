import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `7-DAY DESK-BREAK PLAN — 5 min a day, no equipment, at your desk. Move slowly, never force a stretch; stop if anything hurts. Every day ends the same: look 20 ft away 20s, then breathe in 4, out 6, 3x.
MON 10:30 Neck: roll shoulders back 10x; ear to shoulder, hold 15s each side; chin tucks 8x, hold 3s.
TUE 11:00 Back: seated twist, hold 15s each side; arms overhead, reach up 10s; hands on hips, lean back 5s.
WED 10:30 Wrists: arm out, pull fingers back, hold 10s each hand; make fists, open wide 10x; shake hands 10s.
THU 15:00 Legs: stand and march in place 20 steps; calf raises 10x, hold 2s at top; sit, straighten each leg, hold 5s.
FRI 11:00 Chest: hands clasped behind back, lift gently, hold 10s; squeeze shoulder blades 10x, hold 3s; arms wide 10s.
SAT 10:00 Hips: ankle on knee, lean forward, hold 15s each side; stand, hip circles 5x each way.
SUN 15:00 Reset: arms up, full stretch 10s; slow neck rolls 5x each way; sit tall, feet flat, shoulders down.`;

mkdirSync("/output", { recursive: true });
if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry must be 1-1000 chars, got ${ENTRY.length}`);
}
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
