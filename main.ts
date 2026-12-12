// One line: a Yelp-style review spoken by a single pack of instant
// noodles about the person who keeps boiling it at 2am instead of
// going to bed. At most 199 characters, one line, non-empty.

import * as files from "node:fs";
import * as paths from "node:path";

const review =
  "★★☆☆☆ Third packet this week, boiled at 2 a.m. in yesterday's unwashed mug while the essay due at nine sits untouched — five stars for my seasoning, one for the management.";

const shapeRules: Array<[string, boolean]> = [
  ["line must hold some text", review.trim().length > 0],
  ["line must stay within 199 characters", review.length <= 199],
  ["line must stay on one line", !review.includes("\n")],
];

for (const [complaint, passed] of shapeRules) {
  if (!passed) {
    throw new Error(`Noodle review failed its shape check: ${complaint}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
files.mkdirSync(outDir, { recursive: true });
files.writeFileSync(paths.join(outDir, "entry.txt"), review, { encoding: "utf8" });
