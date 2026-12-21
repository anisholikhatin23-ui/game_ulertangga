/* =====================================================================
   DATA/MATERI.JS — Bank Kartu Materi (Merah !)
   Pemain membaca materi singkat lalu menjawab kuis cepat.
   Salah kuis materi: MUNDUR 2 LANGKAH.
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.MATERI = [
    {
      t: "Variabel & Tipe Data",
      txt: "<b>Variabel</b> adalah wadah untuk menyimpan informasi di dalam memori komputer. Contoh di Python: <code>nama = \"Budi\"</code> dan <code>umur = 12</code>. Nilainya bisa diubah kapan saja!",
      q: "Pada kode <code>skor = 100</code>, bagian manakah yang disebut <b>nama variabel</b>?",
      o: ["<code>skor</code>", "<code>100</code>", "<code>=</code>", "<code>Python</code>"],
      a: 0,
    },
    {
      t: "Algoritma & Flowchart",
      txt: "<b>Algoritma</b> adalah urutan langkah logis untuk menyelesaikan masalah. <b>Flowchart</b> menggambarkannya dengan simbol: Oval = Mulai/Selesai, Jajar Genjang = Input/Output, Persegi Panjang = Proses, Belah Ketupat = Keputusan.",
      q: "Bentuk simbol apakah yang digunakan untuk <b>keputusan (Ya/Tidak)</b> di flowchart?",
      o: ["Belah ketupat", "Oval", "Persegi panjang", "Segitiga"],
      a: 0,
    },
    {
      t: "Percabangan (if / else)",
      txt: "Dengan <b>percabangan</b>, program bisa memilih jalur berbeda. Kode di dalam <code>if</code> dijalankan hanya jika syaratnya bernilai <code>True</code>. Jika <code>False</code>, maka blok <code>else</code> yang dijalankan.",
      q: "Kapan kode di dalam blok <code>if</code> akan dijalankan?",
      o: ["Saat syaratnya bernilai True", "Selalu dijalankan setiap saat", "Saat syaratnya bernilai False", "Hanya saat program error"],
      a: 0,
    },
    {
      t: "Perulangan (Loop)",
      txt: "<b>Loop</b> membuat komputer mengulang tugas tanpa menulis kode berkali-kali. Contoh: <code>for i in range(4):</code> akan mengulang sebanyak 4 kali dengan nilai <code>i = 0, 1, 2, 3</code>.",
      q: "Berapa kali kode di dalam <code>for i in range(5):</code> dijalankan?",
      o: ["5 kali", "4 kali", "6 kali", "1 kali"],
      a: 0,
    },
    {
      t: "Fungsi (Function)",
      txt: "<b>Fungsi</b> adalah blok kode yang diberi nama agar mudah dipakai berulang kali (lebih rapi & efisien!). Di Python, fungsi dibuat dengan kata kunci <code>def</code>.",
      q: "Kata kunci Python untuk mendefinisikan/membuat fungsi baru adalah...",
      o: ["<code>def</code>", "<code>func</code>", "<code>make</code>", "<code>new</code>"],
      a: 0,
    },
    {
      t: "List / Array",
      txt: "<b>List</b> menyimpan banyak data dalam satu variabel, contohnya: <code>warna = [\"merah\", \"biru\", \"hijau\"]</code>. Ingat: penomoran indeks <b>selalu mulai dari 0</b>!",
      q: "Dari list <code>warna = [\"merah\", \"biru\", \"hijau\"]</code>, isi dari <code>warna[0]</code> adalah...",
      o: ["\"merah\"", "\"biru\"", "\"hijau\"", "Error"],
      a: 0,
    },
    {
      t: "Debugging",
      txt: "Semua programmer pasti pernah bertemu <b>bug</b> (kesalahan kode). <b>Debugging</b> adalah seni mencari penyebab error dengan membaca pesan error, mengecek alur logika, lalu memperbaikinya!",
      q: "Aktivitas mencari dan memperbaiki bug dalam program disebut...",
      o: ["Debugging", "Typing", "Saving", "Deleting"],
      a: 0,
    },
    {
      t: "Operator Aritmatika & Logika",
      txt: "Operator aritmatika: <code>+ - * / % **</code>. Tanda <code>%</code> (modulo) mengambil <b>sisa pembagian</b>. Sedangkan operator logika (<code>and</code>, <code>or</code>, <code>not</code>) menggabungkan nilai boolean.",
      q: "Berapa hasil dari operasi modulo <code>11 % 4</code>?",
      o: ["3", "2", "1", "4"],
      a: 0,
    },
    {
      t: "Komentar Kode",
      txt: "<b>Komentar</b> adalah catatan untuk manusia yang diabaikan komputer saat program dijalankan. Di Python pakai <code>#</code>, di HTML pakai <code>&lt;!-- ... --&gt;</code>, dan di CSS/JS pakai <code>/* ... */</code>.",
      q: "Mengapa programmer menulis komentar di dalam kode?",
      o: ["Agar kode mudah dibaca &amp; dipahami", "Agar komputer berjalan 2x lebih cepat", "Untuk menghapus error otomatis", "Untuk mengganti warna layar"],
      a: 0,
    },
  ];
})(window.CodeQuest);
