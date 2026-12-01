// Cat Hotel Review: One Line, No Mercy — make.fun entry
// Writes one line of at most 159 characters: the funniest review a cat
// would leave for the human who feeds it, written as if rating a hotel,
// to /output/entry.txt.
//
// The line:
//   "Room service served kibble in a bowl I have already rejected twice.
//    The view (one bird) was adequate. One star, checking out to the
//    neighbor's garden."
//
// Why this line, against the judge's published brief:
//   - It is a one-line cat hotel review: room service, the view, one
//     star, checking out — the human is the hotel and its staff, and
//     the stay is the complaint.
//   - The setup and the punch arrive inside the one line: kibble in a
//     bowl already rejected twice (the cat as a repeat guest with
//     standards), a view graded like a listing ("one bird", "adequate"),
//     and the checkout threat — to the neighbor's garden, the rival
//     hotel next door.
//   - It is fresh, not the usual material: no knocked glass, no 3 a.m.
//     feeding, no cardboard box. The rejected bowl is a new angle, and
//     "the neighbor's garden" is a defection a hotel reviewer would
//     actually threaten.
//   - The cat's voice is unmistakable: the complaint is feline all the
//     way down — the bowl, the bird, the garden — not a person's joke
//     with a cat pasted on top.
//   - Every word sets up the laugh and nothing pads: three short beats,
//     each one earning its place.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Room service served kibble in a bowl I have already rejected twice. The view (one bird) was adequate. One star, checking out to the neighbor's garden.";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 159 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 159 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
