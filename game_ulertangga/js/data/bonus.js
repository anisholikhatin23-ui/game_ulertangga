/* =====================================================================
   DATA/BONUS.JS — Bank Kartu Bonus (Kuning ★)
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.BONUS = [
    {
      t: "Roket Koding!",
      e: "🚀",
      desc: "Optimasi kodemu super cepat! Maju <b>3 langkah</b> tambahan.",
      effect: { move: 3 },
    },
    {
      t: "Booster Semangat!",
      e: "⚡",
      desc: "Algoritmamu rapi! Maju <b>2 langkah</b> tambahan.",
      effect: { move: 2 },
    },
    {
      t: "Kopi Koding Hangat",
      e: "☕",
      desc: "Fokus makin tajam! Maju <b>1 langkah</b> lagi.",
      effect: { move: 1 },
    },
    {
      t: "Bonus Dadu Ekstra!",
      e: "🎲",
      desc: "Hoki banget! Kamu boleh <b>kocok dadu 1 kali lagi</b> setelah ini!",
      effect: { extraTurn: true },
    },
    {
      t: "Perisai Anti-Bug!",
      e: "🛡️",
      desc: "Kamu kebal dari <b>1 kali hukuman mundur</b> (salah jawab atau kotak mundur).",
      effect: { shield: true },
    },
    {
      t: "Bintang Keberuntungan!",
      e: "🌟",
      desc: "Kamu menemukan jalan pintas! Maju <b>2 langkah</b> dan tetap semangat!",
      effect: { move: 2 },
    },
  ];
})(window.CodeQuest);
