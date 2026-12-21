/* =====================================================================
   DATA/QUESTIONS.JS — Bank Kartu Pertanyaan (Biru) & Soal Langsung Kotak
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  /*
   * Soal yang muncul LANGSUNG di kotak papan (sesuai teks pada gambar!).
   * Konsekuensi salah jawab: MUNDUR 2 LANGKAH.
   */
  CQ.INLINE_QUESTIONS = {
    algoritma: {
      q: "Apa itu algoritma?",
      o: ["Langkah-langkah terurut menyelesaikan masalah", "Jenis bahasa pemrograman", "Nama perangkat keras komputer", "Kesalahan saat program berjalan"],
      a: 0,
    },
    flowchart_awal: {
      q: "Simbol awal/akhir (Mulai & Selesai) pada flowchart berbentuk...",
      o: ["Oval (Terminator)", "Persegi panjang", "Belah ketupat", "Jajar genjang"],
      a: 0,
    },
    variabel: {
      q: "Apa itu variabel dalam pemrograman?",
      o: ["Wadah/tempat untuk menyimpan data", "Tombol untuk menutup program", "Tanda baca komentar kode", "Jenis kabel jaringan"],
      a: 0,
    },
    modulo: {
      q: "Berapa hasil dari <code>10 % 3</code> di Python?",
      o: ["1 (sisa bagi)", "3", "0", "3.33"],
      a: 0,
    },
    print: {
      q: "Fungsi untuk mencetak teks ke layar di Python adalah...",
      o: ["<code>print()</code>", "<code>echo()</code>", "<code>show()</code>", "<code>write()</code>"],
      a: 0,
    },
    flowchart_if: {
      q: "Simbol keputusan (decision / ya-tidak) pada flowchart berbentuk...",
      o: ["Belah ketupat (Diamond)", "Oval", "Lingkaran", "Panah"],
      a: 0,
    },
    input: {
      q: "Fungsi untuk membaca masukan (input) dari pengguna di Python adalah...",
      o: ["<code>input()</code>", "<code>print()</code>", "<code>read()</code>", "<code>scan()</code>"],
      a: 0,
    },
    eq: {
      q: "Apa hasil dari ekspresi <code>5 == 5</code>?",
      o: ["<code>True</code>", "<code>False</code>", "<code>5</code>", "Error"],
      a: 0,
    },
    if: {
      q: "Kata kunci <code>if</code> digunakan untuk apa?",
      o: ["Pengambilan keputusan / percabangan", "Membuat fungsi baru", "Mengulang kode tanpa batas", "Menghapus isi list"],
      a: 0,
    },
    loop: {
      q: "Manakah yang termasuk perintah perulangan (loop) di Python?",
      o: ["<code>for</code> atau <code>while</code>", "<code>if</code> atau <code>else</code>", "<code>def</code> atau <code>return</code>", "<code>print</code> atau <code>input</code>"],
      a: 0,
    },
    bug: {
      q: "Kesalahan atau error pada kode program sering disebut...",
      o: ["Bug", "Loop", "Array", "Class"],
      a: 0,
    },
    range: {
      q: "<code>range(3)</code> di Python menghasilkan urutan angka...",
      o: ["0, 1, 2", "1, 2, 3", "0, 1, 2, 3", "3, 2, 1"],
      a: 0,
    },
    bool_and: {
      q: "Apa hasil dari <code>True and False</code>?",
      o: ["<code>False</code>", "<code>True</code>", "<code>None</code>", "Error"],
      a: 0,
    },
    index0: {
      q: "Indeks awal pada array/list di Python dimulai dari angka...",
      o: ["0", "1", "-1", "2"],
      a: 0,
    },
    def: {
      q: "Kata kunci <code>def</code> di Python digunakan untuk apa?",
      o: ["Membuat fungsi (function)", "Menghapus data", "Membuat komentar", "Mengimpor modul"],
      a: 0,
    },
    precedence: {
      q: "Berapa hasil dari <code>2 + 3 * 4</code>?",
      o: ["14", "20", "24", "9"],
      a: 0,
    },
    len: {
      q: "Apa kegunaan fungsi <code>len()</code> di Python?",
      o: ["Menghitung panjang/jumlah elemen", "Membulatkan bilangan desimal", "Mengubah teks menjadi angka", "Mengurutkan data"],
      a: 0,
    },
    boolean: {
      q: "Apa itu tipe data boolean?",
      o: ["Tipe data yang hanya bernilai True atau False", "Tipe data untuk kalimat panjang", "Tipe data angka desimal", "Tipe data tanggal dan waktu"],
      a: 0,
    },
    komentar: {
      q: "Simbol <code>#</code> di Python digunakan untuk apa?",
      o: ["Menulis komentar pada kode", "Melakukan perkalian", "Membuat perulangan", "Menandai akhir file"],
      a: 0,
    },
  };

  /*
   * Bank Kartu Pertanyaan (Dek Biru — ?).
   * Konsekuensi salah jawab: MUNDUR 3 LANGKAH.
   */
  CQ.QUESTIONS = [
    { q: "Operator untuk membandingkan <b>tidak sama dengan</b> di Python adalah?", o: ["<code>!=</code>", "<code>==</code>", "<code>&lt;&gt;&gt;</code>", "<code>=&gt;</code>"], a: 0 },
    { q: "Tipe data dari <code>\"Halo Dunia\"</code> adalah...", o: ["str (string)", "int", "float", "bool"], a: 0 },
    { q: "Tipe data dari angka <code>42</code> adalah...", o: ["int (integer)", "str", "bool", "list"], a: 0 },
    { q: "Tipe data dari angka <code>3.14</code> adalah...", o: ["float", "int", "str", "char"], a: 0 },
    { q: "Apa hasil dari <code>True or False</code>?", o: ["<code>True</code>", "<code>False</code>", "Error", "<code>None</code>"], a: 0 },
    { q: "Apa hasil dari <code>not True</code>?", o: ["<code>False</code>", "<code>True</code>", "<code>0</code>", "Error"], a: 0 },
    { q: "Proses mencari dan memperbaiki kesalahan (bug) disebut?", o: ["Debugging", "Compiling", "Formatting", "Looping"], a: 0 },
    { q: "Simbol <b>persegi panjang</b> pada flowchart melambangkan...", o: ["Proses / langkah kerja", "Mulai atau selesai", "Keputusan ya/tidak", "Input/output"], a: 0 },
    { q: "Simbol <b>jajar genjang</b> pada flowchart melambangkan...", o: ["Input / Output data", "Mulai / Selesai", "Percabangan", "Penghubung"], a: 0 },
    { q: "Manakah nama variabel yang <b>valid</b> di Python?", o: ["<code>skor_pemain</code>", "<code>2skor</code>", "<code>skor pemain</code>", "<code>skor-pemain</code>"], a: 0 },
    { q: "Apa output dari <code>len(\"Halo\")</code>?", o: ["4", "3", "5", "Error"], a: 0 },
    { q: "Dalam HTML, tag untuk membuat paragraf adalah...", o: ["<code>&lt;p&gt;</code>", "<code>&lt;h1&gt;</code>", "<code>&lt;div&gt;</code>", "<code>&lt;img&gt;</code>"], a: 0 },
    { q: "CSS digunakan terutama untuk...", o: ["Mengatur tampilan &amp; warna halaman web", "Menyimpan database pengguna", "Menghitung algoritma AI", "Membuat file audio"], a: 0 },
    { q: "Perintah <code>else</code> pada <code>if-else</code> dijalankan saat...", o: ["Kondisi <code>if</code> bernilai False", "Kondisi <code>if</code> bernilai True", "Program baru dimulai", "Program selesai"], a: 0 },
    { q: "Struktur data Python yang ditulis dengan kurung siku <code>[ ]</code> adalah...", o: ["List", "Dictionary", "Boolean", "Integer"], a: 0 },
    { q: "Apa hasil dari <code>\"Code\" + \"Quest\"</code>?", o: ["<code>\"CodeQuest\"</code>", "<code>\"Code Quest\"</code>", "Error", "<code>10</code>"], a: 0 },
    { q: "Apa hasil dari <code>2 ** 3</code> di Python?", o: ["8 (pangkat)", "6", "5", "9"], a: 0 },
    { q: "Perintah untuk keluar lebih cepat dari perulangan (loop) adalah...", o: ["<code>break</code>", "<code>stop</code>", "<code>exit</code>", "<code>end</code>"], a: 0 },
    { q: "Pada <code>buah = [\"apel\", \"jeruk\", \"mangga\"]</code>, <code>buah[1]</code> adalah...", o: ["\"jeruk\"", "\"apel\"", "\"mangga\"", "Error"], a: 0 },
    { q: "Apa fungsi <code>return</code> di dalam fungsi Python?", o: ["Mengembalikan nilai hasil fungsi", "Mencetak warna teks", "Menghapus fungsi", "Mengulang fungsi"], a: 0 },
  ];
})(window.CodeQuest);
