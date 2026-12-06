// lonceng-becak-ayah — Cerita Pendek Terbaik untuk Animasi AI
// make.fun competition: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// The entry is one complete short story (<=1000 characters) in Indonesian:
// a boy, his late father's old becak, and a bell that rings by itself
// whenever someone in the kampung needs help. The program writes that
// text to /output/entry.txt. No network, no clock, no randomness: the
// story is fixed at build time, so both graded runs are identical.

import { mkdirSync, writeFileSync } from "node:fs";

// The story is kept as its five visual scenes, in order, so each beat the
// animator needs is easy to find and revise on its own. Joined with no
// separator, the scenes reproduce the story exactly as written.
const SCENES = [
  // 1 — the becak, untouched since the father died.
  "Di ujung gang Kampung Kali, becak ayah berdebu di bawah pohon mangga, " +
    "topi capungnya masih tergantung di setang. Sejak ayah tiada, Dimas tak " +
    "pernah menyentuhnya — sampai suatu pagi loncengnya berdenting sendiri. ",
  // 2 — the bell leads Dimas to three neighbours in trouble.
  "Dimas mengikutinya: denting itu membawanya ke rumah Bu Lastri yang " +
    "terkunci dari dalam, ke warung Pakde yang kehabisan gas, ke jembatan " +
    "tempat anak kecil kehilangan sandalnya. ",
  // 3 — the pattern: every ring, one person helped.
  "Setiap denting, satu orang terbantu. ",
  // 4 — at night Dimas rides the old becak himself.
  "Malam itu Dimas mengayuh becak tua itu menyusuri gang yang " +
    "basah oleh hujan, lonceng berdenting pelan di antara jendela-jendela " +
    "yang menyala. ",
  // 5 — the closing image: the first star as a small lamp.
  "'Ayah masih mengantar,' bisiknya, dan di langit bintang " +
    "pertama menyala seperti lampu kecil di ujung perjalanan.",
];

const STORY = SCENES.join("");

// The gate accepts only 1–1000 characters; fail loudly at build time
// rather than write an entry the scorer would refuse.
if (STORY.length < 1 || STORY.length > 1000) {
  throw new Error(`story is ${STORY.length} characters, outside 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
