// Drops the late excuse where the grader collects it.
// The picket line has since dispersed; the shoes remain at large.
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const alibi = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  cap: 160,
  excuse:
    "Sorry I'm late; my robot vacuum unionized overnight and picketed the hallway with every shoe I own.",
};

function validate(candidate: string, cap: number): string {
  const trimmed = candidate.trim();
  if (!trimmed) throw new Error("excuse must not be empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must stay on one line");
  if ([...trimmed].length > cap) throw new Error(`excuse exceeds ${cap} characters`);
  return trimmed;
}

async function arrive(): Promise<void> {
  const text = validate(alibi.excuse, alibi.cap);
  await mkdir(alibi.outDir, { recursive: true });
  await writeFile(join(alibi.outDir, "entry.txt"), `${text}\n`, "utf8");
}

await arrive();
