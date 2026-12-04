import { mkdirSync, writeFileSync } from "node:fs";

const DUA_LENTERA = `Dua Lentera
Setiap malam, Nek Sari menyalakan lentera di jendela dan berbisik, 'Pulanglah, Nak.' Sudah tujuh tahun sejak perahu anaknya hilang ditelan badai. Suatu malam, angin memadamkan lentera itu. Dalam gelap, Nek Sari menangis — sampai cahaya kecil menari di luar jendela: kunang-kunang, satu, dua, lalu ratusan, membentuk jalan cahaya menuju pantai. Ia mengikutinya dengan tongkatnya. Di ujung jalan, di pasir basah, terdampar sebuah perahu kecil — dan di dalamnya seorang pemuda tertidur, basah kuyup, memeluk lentera yang sama persis dengan miliknya. Pemuda itu membuka mata dan berbisik, 'Bu... aku mengikuti cahayamu pulang.' Sejak malam itu, dua lentera menyala di jendela Nek Sari — satu untuk yang pulang, satu untuk yang masih di jalan.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DUA_LENTERA, "utf8");
