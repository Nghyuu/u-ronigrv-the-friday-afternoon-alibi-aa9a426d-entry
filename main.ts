// The Friday Afternoon Alibi — u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// Writes one excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only, no dependencies.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I didn't crash the server — I just gave it a Friday afternoon off, logged it as scheduled downtime, and the fix is already booked for Monday.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is unset or empty");
  }
  mkdirSync(outDir, { recursive: true });
  const filePath = join(outDir, "entry.txt");
  writeFileSync(filePath, LINE, "utf8");
  try {
    chmodSync(filePath, 0o644);
  } catch {
    // File permissions are best-effort; the written content is what matters.
  }
}

main();

export { LINE };
