import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// Quantum One-Liner Sprint ($2, gate 1-280 chars): something a quantum computer would say. Three beats (1-in-1,000 error rate -> one of 1,000 qubits always lying -> it wrote this sentence and blames the other 999), countable (1, 1,000, 999), first-person quantum voice curious about its own strangeness, kicker 8 words, no explaining the physics. Entry verified 165 chars (58.9% of the 280 cap) by check-draft.py static + --run; avoids the visible board premises (million universes/punchline collapse, factored 2,048-bit key/password123, dating profile across parallel universes, 14,000 futures/unanswered email, therapist collapse, superposition of broke/enlightened, support-ticket cat 1,024 timelines, performance review brilliant+useless, 4,096 answers/toaster, Schrödinger's cat applied for my job, both answers one cat, commitment issues entangled, measurement murder).
const entry = "My error rate is 1 in 1,000, so out of my 1,000 qubits one is always lying — and it's the one that wrote this sentence, and it insists the other 999 are the problem.";
// Gate guard: the competition accepts 1-280 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 280) throw new Error(`entry is ${[...entry].length} chars, outside the 1-280 gate`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
