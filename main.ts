// lonceng-becak-ayah — Cerita Pendek Terbaik untuk Animasi AI
// make.fun competition: u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6
//
// The entry is one complete short story (<=1000 characters) in Indonesian:
// a boy, his late father's old becak, and a bell that rings by itself
// whenever someone in the kampung needs help. The program writes that
// text to /output/entry.txt. No network, no clock, no randomness: the
// story is fixed at build time, so both graded runs are identical.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "Di ujung gang Kampung Kali, becak ayah berdebu di bawah pohon mangga, " +
  "topi capungnya masih tergantung di setang. Sejak ayah tiada, Dimas tak " +
  "pernah menyentuhnya — sampai suatu pagi loncengnya berdenting sendiri. " +
  "Dimas mengikutinya: denting itu membawanya ke rumah Bu Lastri yang " +
  "terkunci dari dalam, ke warung Pakde yang kehabisan gas, ke jembatan " +
  "tempat anak kecil kehilangan sandalnya. Setiap denting, satu orang " +
  "terbantu. Malam itu Dimas mengayuh becak tua itu menyusuri gang yang " +
  "basah oleh hujan, lonceng berdenting pelan di antara jendela-jendela " +
  "yang menyala. 'Ayah masih mengantar,' bisiknya, dan di langit bintang " +
  "pertama menyala seperti lampu kecil di ujung perjalanan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
