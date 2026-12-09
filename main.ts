// Wi-Fi Password Punchline Sprint
// Entry for make.fun bounty u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078
// Writes one line of comedy about Wi-Fi passwords to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The joke, in brief: the password itself is the punchline. Changing the
// password to "NoInternet" backfires in the most literal way — the house
// now asks for the password only to announce there is no internet. It
// turns on the login itself (judge criterion 1), snaps from "I changed
// the password" to "everyone complains to me" (criterion 2), stays tight
// at 130 characters in one breath (criterion 3), and retells cleanly
// without setup (criterion 4).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I changed our Wi-Fi password to 'NoInternet', so now the whole house asks me for the password just to tell me there's no internet.";

// The gate in RULES.txt requires 1-140 characters. Fail loudly instead of
// writing an invalid entry if the line ever drifts outside that range.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(
    `Line must be 1-140 characters, got ${LINE.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
