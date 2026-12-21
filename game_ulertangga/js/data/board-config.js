/* =====================================================================
   DATA/BOARD-CONFIG.JS — Peta lengkap 100 kotak persis gambar CodeQuest
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  /*
   * TANGGA KAYU (naik!)
   * Semua titik awal & akhir unik, tidak bertabrakan dengan kepala/ekor ular.
   */
  CQ.LADDERS = {
    3: 22,   // Tangga kiri bawah (miring naik kiri)
    15: 48,  // Tangga diagonal besar tengah
    50: 69,  // Tangga kanan tengah
    61: 82,  // Tangga kiri atas (dekat sekolah FINISH)
    65: 85,  // Tangga tengah atas
  };

  /*
   * ULAR (turun!)
   * Dilengkapi palet warna & corak persis seperti di gambar.
   */
  CQ.SNAKES = [
    { from: 23, to: 18, body: "#5cb85c", stripe: "#c8f09c", style: "green" },
    { from: 29, to: 9,  body: "#f29d4b", stripe: "#ffe29a", style: "orange" },
    { from: 58, to: 41, body: "#4aa84f", stripe: "#b9e88c", style: "green" },
    { from: 70, to: 51, body: "#f4b441", stripe: "#fff1a6", style: "gold" },
    { from: 92, to: 88, body: "#e8634f", stripe: "#fff3e0", style: "coral" },
    { from: 98, to: 46, body: "#9b5de5", stripe: "#f7c7dc", style: "rainbow" }, // Ular raksasa ungu-merah di tengah!
  ];

  /* Lookup cepat kepala ular */
  CQ.SNAKE_MAP = Object.fromEntries(CQ.SNAKES.map((s) => [s.from, s]));

  /* Warna pastel kotak papan (mengikuti nuansa gambar) */
  CQ.CELL_COLORS = {
    // Baris 1 (1–10)
    1: "c-cream", 2: "c-blue", 3: "c-orange", 4: "c-yellow", 5: "c-blue",
    6: "c-yellow", 7: "c-yellow", 8: "c-orange", 9: "c-blue", 10: "c-coral",
    // Baris 2 (11–20)
    11: "c-yellow", 12: "c-green", 13: "c-coral", 14: "c-blue", 15: "c-yellow",
    16: "c-blue", 17: "c-yellow", 18: "c-coral", 19: "c-yellow", 20: "c-yellow",
    // Baris 3 (21–30)
    21: "c-cream", 22: "c-blue", 23: "c-cream", 24: "c-yellow", 25: "c-coral",
    26: "c-blue", 27: "c-cream", 28: "c-orange", 29: "c-yellow", 30: "c-orange",
    // Baris 4 (31–40)
    31: "c-blue", 32: "c-orange", 33: "c-cream", 34: "c-cream", 35: "c-blue",
    36: "c-yellow", 37: "c-cream", 38: "c-yellow", 39: "c-cream", 40: "c-coral",
    // Baris 5 (41–50)
    41: "c-blue", 42: "c-yellow", 43: "c-cream", 44: "c-coral", 45: "c-orange",
    46: "c-cream", 47: "c-green", 48: "c-cream", 49: "c-yellow", 50: "c-yellow",
    // Baris 6 (51–60)
    51: "c-green", 52: "c-yellow", 53: "c-orange", 54: "c-coral", 55: "c-cream",
    56: "c-yellow", 57: "c-orange", 58: "c-coral", 59: "c-cream", 60: "c-yellow",
    // Baris 7 (61–70)
    61: "c-blue", 62: "c-green", 63: "c-yellow", 64: "c-coral", 65: "c-coral",
    66: "c-blue", 67: "c-green", 68: "c-cream", 69: "c-yellow", 70: "c-coral",
    // Baris 8 (71–80)
    71: "c-yellow", 72: "c-green", 73: "c-blue", 74: "c-orange", 75: "c-cream",
    76: "c-yellow", 77: "c-cream", 78: "c-cream", 79: "c-coral", 80: "c-blue",
    // Baris 9 (81–90)
    81: "c-green", 82: "c-yellow", 83: "c-cream", 84: "c-blue", 85: "c-blue",
    86: "c-orange", 87: "c-yellow", 88: "c-orange", 89: "c-coral", 90: "c-cream",
    // Baris 10 (91–100)
    91: "c-blue", 92: "c-blue", 93: "c-coral", 94: "c-blue", 95: "c-orange",
    96: "c-cream", 97: "c-blue", 98: "c-orange", 99: "c-cream", 100: "c-yellow",
  };

  /*
   * KONFIGURASI KHUSUS TIAP KOTAK (persis seperti ilustrasi papan CodeQuest!)
   * Jenis tipe:
   * - star          : ⭐ maju 1 langkah (beruntun bila menginjak bintang berikutnya!)
   * - starBonus     : ⭐ maju 1 langkah + ambil Kartu Bonus (kuning)
   * - multiStar     : 4× ⭐ langsung maju 4 langkah!
   * - qCard         : ❓ Kartu Pertanyaan (biru) — salah mundur 3 langkah
   * - mCard         : ❗ Kartu Materi (merah) — baca materi + kuis, salah mundur 2 langkah
   * - inlineQ       : Pertanyaan langsung di kotak — salah mundur 2 langkah
   * - moveForward   : Maju otomatis
   * - moveBack      : Mundur otomatis
   * - challenge     : Tantangan seru fisik/interaktif
   * - rest          : Istirahat / tarik napas dulu (aman)
   * - flavor        : Teks semangat di dekat ular
   */
  CQ.SPECIAL_CELLS = {
    1:  { type: "start" },
    4:  { type: "star" },
    6:  { type: "inlineQ", label: "Apa itu algoritma?", qKey: "algoritma" },
    8:  { type: "mCard" },
    10: { type: "mCard" },
    11: { type: "mCard" },
    12: { type: "rest", emoji: "☕", label: "Istirahat Dulu" },
    13: { type: "inlineQ", label: "Simbol awal flowchart?", qKey: "flowchart_awal" },
    14: { type: "star" },
    16: { type: "qCard" },
    17: { type: "starBonus", label: "AMBIL KARTU BONUS!" },
    19: { type: "inlineQ", label: "Apa itu variabel?", qKey: "variabel" },
    20: { type: "star" },
    21: { type: "mCard", label: "AMBIL KARTU MATERI!" },
    24: { type: "moveForward", amount: 2, emoji: "↪", label: "Maju 2 Langkah!" },
    25: { type: "qCard" },
    27: { type: "challenge", emoji: "👣", label: "TANTANGAN: Lompat di tempat!" },
    28: { type: "inlineQ", label: "10 % 3 = ?", qKey: "modulo" },
    31: { type: "mCard" },
    33: { type: "inlineQ", label: "Cetak teks di Python?", qKey: "print" },
    34: { type: "inlineQ", label: "Simbol keputusan?", qKey: "flowchart_if" },
    35: { type: "qCard", label: "AMBIL KARTU PERTANYAAN" },
    36: { type: "inlineQ", label: "Input di Python?", qKey: "input" },
    37: { type: "qCard" },
    38: { type: "star" },
    40: { type: "mCard" },
    42: { type: "moveBack", amount: 2, emoji: "⚠️", label: "Mundur 2 Langkah!" },
    44: { type: "qCard" },
    45: { type: "multiStar", amount: 4, label: "4×" },
    46: { type: "mCard" },
    47: { type: "inlineQ", label: "5 == 5 ?", qKey: "eq" },
    48: { type: "mCard" },
    50: { type: "star" },
    54: { type: "qCard" },
    55: { type: "inlineQ", label: "if untuk apa?", qKey: "if" },
    56: { type: "inlineQ", label: "Sebutkan 1 perulangan!", qKey: "loop" },
    57: { type: "star" },
    62: { type: "inlineQ", label: "Error disebut?", qKey: "bug" },
    63: { type: "flavor", label: "Turun lagi, tetap semangat!" },
    64: { type: "flavor", label: "Maaf ya... tetap semangat!" },
    66: { type: "qCard" },
    67: { type: "inlineQ", label: "range(3) = ?", qKey: "range" },
    68: { type: "inlineQ", label: "True and False = ?", qKey: "bool_and" },
    71: { type: "star" },
    72: { type: "starBonus", label: "AMBIL KARTU BONUS!" },
    73: { type: "qCard" },
    74: { type: "star" },
    77: { type: "qCard" },
    78: { type: "inlineQ", label: "Indeks awal array?", qKey: "index0" },
    79: { type: "mCard" },
    80: { type: "rest", emoji: "☕", label: "Tarik napas dulu!" },
    82: { type: "star" },
    83: { type: "inlineQ", label: "def untuk apa?", qKey: "def" },
    84: { type: "qCard" },
    86: { type: "star" },
    87: { type: "inlineQ", label: "2 + 3 * 4 = ?", qKey: "precedence" },
    89: { type: "mCard" },
    90: { type: "inlineQ", label: "Fungsi len()?", qKey: "len" },
    91: { type: "qCard", label: "AMBIL KARTU PERTANYAAN" },
    93: { type: "mCard" },
    94: { type: "inlineQ", label: "Apa itu boolean?", qKey: "boolean" },
    96: { type: "inlineQ", label: "# untuk apa?", qKey: "komentar" },
    97: { type: "qCard" },
    99: { type: "flavor", emoji: "🏁", label: "1 langkah ke sekolah!" },
    100: { type: "finish" },
  };
})(window.CodeQuest);
