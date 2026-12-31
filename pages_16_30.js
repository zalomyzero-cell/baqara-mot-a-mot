// Fichier de données : Sourate Al-Baqarah — Pages 16 à 30 (Versets 2:102 à 2:196)
// À placer dans le même dossier que index.html et inclure avant </body> :
// <script src="pages_16_30.js"></script>

window.MUSHAF_DATA_PART2 = [
  {
    page: 16,
    juz: 1,
    range: "2:102–2:105",
    verses: [
      {
        num: "2:102",
        theme: "rose",
        words: [
          { ar: "وَٱتَّبَعُواْ", fr: "Et ils suivirent" },
          { ar: "مَا", fr: "ce que" },
          { ar: "تَتۡلُواْ", fr: "racontaient" },
          { ar: "ٱلشَّيَٰطِينُ", fr: "les diables" },
          { ar: "عَلَىٰ", fr: "sous" },
          { ar: "مُلۡكِ", fr: "le règne" },
          { ar: "سُلَيۡمَٰنَۖ", fr: "de Sulaiman" }
        ]
      }
    ]
  }
];

if (typeof window.MUSHAF_PAGES !== "undefined") {
  window.MUSHAF_PAGES.push(...window.MUSHAF_DATA_PART2);
}
