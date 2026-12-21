// Noodle Upgrade Line
//
// One-line entry for the make.fun bounty "One Packet, One Genius
// Upgrade": rescue a packet of instant noodles in a single sentence
// of at most 180 characters.
//
// The whole trick of instant noodles is that the packet is not the
// meal -- it is the starting point. The seasoning sachet brings salt
// and not much else, so the upgrade has to supply what a powder
// cannot: fat, heat, acid, and something with actual texture.
//
// Peanut butter is the workhorse here. A spoonful melts into the hot
// cooking water and turns thin, salty broth into a sauce that clings
// to the strands instead of pooling at the bottom of the bowl. Chili
// crisp adds heat, but more importantly it adds crunch -- fried bits
// floating in a glossy sauce give every bite a second texture. Lime
// is the correction: peanut and chili oil together can go heavy and
// flat, and a squeeze of acid lifts the whole bowl back up. Then the
// jammy egg, with a yolk that is set at the edges and soft in the
// middle, sits on top like it was planned all along.
//
// The adjectives at the end are not decoration. Glossy, spicy, nutty,
// rich is the checklist of what each ingredient was hired to do, in
// the order your mouth notices them. Nothing here needs a special
// shopping trip, a second pan, or more time than the noodles take to
// soften -- which is the real test of a genius upgrade. If it takes
// longer than the packet, it is just cooking.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARACTERS = 180;

const ENTRY =
  "Stir in a spoon of peanut butter, chili crisp, and a squeeze of lime, then crown it with a jammy egg so every springy strand turns glossy, spicy, nutty, and rich.";

/**
 * Check the entry against the bounty rules before writing anything.
 * Returns a list of problems; an empty list means the line is clean.
 *
 * Failing loudly matters more than it looks: an automated checker
 * will reject a stray newline or a double space just as happily as
 * an overlong line, and it would be a shame to lose a good bowl of
 * noodles to invisible whitespace.
 */
function validate(line: string): string[] {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("entry is empty");
  }
  if (line.length > MAX_CHARACTERS) {
    problems.push(
      `entry is ${line.length} characters, over the ${MAX_CHARACTERS} limit`,
    );
  }
  if (/[\r\n]/.test(line)) {
    problems.push("entry must be a single line, but contains a line break");
  }
  if (line !== line.trim()) {
    problems.push("entry has leading or trailing whitespace");
  }
  if (line.includes("\t")) {
    problems.push("entry contains a tab character");
  }
  if (line.includes("  ")) {
    problems.push("entry contains a double space");
  }
  // Printable ASCII only: smart quotes and em dashes are lovely in
  // prose, but they invite encoding surprises in a plain-text entry.
  if (!/^[\x20-\x7E]+$/.test(line)) {
    problems.push("entry contains characters outside printable ASCII");
  }

  return problems;
}

function main(): void {
  const problems = validate(ENTRY);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`invalid entry: ${problem}`);
    }
    process.exit(1);
  }

  // Treat an empty MAKEFUN_OUTPUT_DIR the same as an unset one, so a
  // blank environment variable cannot silently redirect the output
  // into whatever directory the script happens to be launched from.
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  const outputDir = configured ? configured : "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY + "\n", "utf8");

  console.log(`wrote ${outputPath}`);
  console.log(`${ENTRY.length}/${MAX_CHARACTERS} characters, single line`);
  console.log(ENTRY);
}

main();
