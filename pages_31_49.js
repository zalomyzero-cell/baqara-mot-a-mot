// Fichier de données : Sourate Al-Baqarah — Pages 31 à 49 (Versets 2:197 à 2:286)
// À placer dans le même dossier que index.html et inclure avant </body> :
// <script src="pages_31_49.js"></script>

window.MUSHAF_DATA_PART3 = [
  {
    page: 42,
    juz: 3,
    range: "2:255–2:257",
    verses: [
      {
        num: "2:255",
        theme: "mint",
        words: [
          { ar: "اللهُ", fr: "Allah" },
          { ar: "لَآ", fr: "point" },
          { ar: "إِلَٰهَ", fr: "de divinité" },
          { ar: "إِلَّا", fr: "excepté" },
          { ar: "هُوَ", fr: "Lui" },
          { ar: "ٱلۡحَيُّ", fr: "le Vivant" },
          { ar: "ٱلۡقَيُّومُۚ", fr: "le Subsistant par Lui-même" }
        ]
      }
    ]
  },
  {
    page: 49,
    juz: 3,
    range: "2:283–2:286",
    verses: [
      {
        num: "2:286",
        theme: "sky",
        words: [
          { ar: "لَا", fr: "N'impose pas" },
          { ar: "يُكَلِّفُ", fr: "charge" },
          { ar: "اللهُ", fr: "Allah" },
          { ar: "نَفۡسًا", fr: "à une âme" },
          { ar: "إِلَّا", fr: "sauf" },
          { ar: "وُسۡعَهَاۚ", fr: "sa capacité" }
        ]
      }
    ]
  }
];

if (typeof window.MUSHAF_PAGES !== "undefined") {
  window.MUSHAF_PAGES.push(...window.MUSHAF_DATA_PART3);
}
