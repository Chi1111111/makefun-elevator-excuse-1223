// Elevator excuse entry: validates the one-line limit, then writes the
// elevator's first-person excuse to entry.txt in the output directory.
(async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");

  const entry =
    "I'm not stuck; I'm hiding between 6 and 7 until Gary from accounting stops pressing every button just to narrate his sourdough starter's weekend.";
  const maxChars = 160;

  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (entry.length === 0 || entry.length > maxChars) {
    throw new Error(`Entry must be 1-${maxChars} characters; got ${entry.length}.`);
  }

  const candidates = [
    process.env.MAKEFUN_OUTPUT_DIR,
    "/output",
    path.join(process.cwd(), "output"),
  ].filter(Boolean);

  let outputDir = null;
  let lastError = null;
  for (const candidate of candidates) {
    try {
      fs.mkdirSync(candidate, { recursive: true });
      fs.accessSync(candidate, fs.constants.W_OK);
      outputDir = candidate;
      break;
    } catch (error) {
      lastError = error;
    }
  }
  if (!outputDir) {
    throw lastError || new Error("No writable output directory found.");
  }

  const outputPath = path.join(outputDir, "entry.txt");
  fs.writeFileSync(outputPath, entry + "\n", "utf8");
  console.log(`Characters: ${entry.length}/${maxChars}`);
  console.log(entry);
  console.log(`Wrote: ${outputPath}`);
})();
