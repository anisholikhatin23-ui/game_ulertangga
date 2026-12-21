/* =====================================================================
   DATA/RULES.JS — Isi Kartu Peraturan & Cara Bermain (sebelum mulai)
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.RULES_LIST = [
    {
      icon: "🏫",
      tone: "tone-green",
      title: "Tujuan Permainan",
      text: "Jadilah pemain pertama yang tiba tepat di kotak <b>100 (Sekolah FINISH)</b>!",
    },
    {
      icon: "🎲",
      tone: "tone-blue",
      title: "Cara Bermain",
      text: "Main 2–4 pemain bergantian. Klik <b>Kocok Dadu</b>, dadu 3D berputar dan pion klasik berjalan otomatis.",
    },
    {
      icon: "⭐",
      tone: "tone-yellow",
      title: "Bintang & 4× Bintang",
      text: "Menginjak ⭐ = <b>maju 1 langkah</b> (beruntun jika ketemu bintang lagi!). Kotak <b>4× ⭐</b> = langsung <b>maju 4 langkah!</b>",
    },
    {
      icon: "🪜",
      tone: "tone-green",
      title: "Tangga & Ular",
      text: "Berhenti di dasar <b>tangga</b> = naik cepat! Berhenti di kepala <b>ular</b> = merosot turun. Tetap semangat!",
    },
    {
      icon: "❓",
      tone: "tone-blue",
      title: "Kartu Pertanyaan (Biru)",
      text: "Ambil kartu soal koding. Benar = aman! Jika <b>salah menjawab</b>, konsekuensinya <b>mundur 3 langkah</b>.",
    },
    {
      icon: "❗",
      tone: "tone-red",
      title: "Kartu Materi (Merah)",
      text: "Baca materi koding singkat lalu jawab kuis cepat. Jika <b>salah jawab</b>, <b>mundur 2 langkah</b>.",
    },
    {
      icon: "💻",
      tone: "tone-blue",
      title: "Soal Langsung di Kotak",
      text: "Beberapa kotak memiliki soal koding langsung. Jika <b>salah menjawab</b>, pionmu <b>mundur 2 langkah</b>.",
    },
    {
      icon: "🎁",
      tone: "tone-yellow",
      title: "Kartu Bonus & Tantangan",
      text: "Dapatkan <b>Kartu Bonus</b> di kotak bintang bertanda bonus: bisa maju ekstra, dadu lagi, atau <b>Perisai 🛡️</b>!",
    },
  ];
})(window.CodeQuest);
