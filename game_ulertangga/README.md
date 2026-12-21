# 🎮 CodeQuest — Petualangan Koding

Permainan papan **Ular Tangga + Kartu ala Monopoli** bertema petualangan koding yang dirancang dengan tampilan pastel ceria, dadu kubus 3D realistis, pion klasik, animasi pembuka, kartu peraturan, serta musik latar & efek suara interaktif (Web Audio API).

## 📂 Struktur Folder

```text
game_ulertangga/
├── index.html                  # Halaman utama game
├── README.md                   # Dokumentasi & panduan permainan
├── assets/
│   └── svg/
│       ├── finish-school.svg   # Ilustrasi gedung sekolah FINISH (topi toga & balon)
│       └── start-kids.svg      # Ilustrasi anak-anak MULAI / START
├── css/
│   ├── base.css                # Reset, warna pastel, tipografi & layout utama
│   ├── board.css               # Papan 10x10, ikon kotak & 3 tumpukan kartu bawah
│   ├── pawns-dice.css          # Dadu kubus 3D realistis & pion klasik 3D
│   ├── cards-modal.css         # Splash intro, Kartu Peraturan, Setup & Kartu Game
│   └── animations.css          # Keyframes animasi papan, pion, kartu & latar
└── js/
    ├── main.js                 # Alur utama giliran, aturan & event handler
    ├── core/
    │   ├── utils.js            # Helper koordinat serpentine 1..100 & SVG pion
    │   ├── audio.js            # Musik latar ceria & SFX (Web Audio API)
    │   └── state.js            # State pemain, giliran & dek kartu teracak
    ├── data/
    │   ├── board-config.js     # Konfigurasi 100 kotak, tangga, ular & teks soal
    │   ├── questions.js        # Bank Kartu Pertanyaan (biru) & soal kotak
    │   ├── materi.js           # Bank Kartu Materi (merah) + kuis cepat
    │   ├── bonus.js            # Bank Kartu Bonus (kuning)
    │   └── rules.js            # Isi Kartu Peraturan & cara bermain
    └── ui/
        ├── decorations.js      # Hiasan bunting flags, awan, pohon & alat tulis
        ├── board-renderer.js   # Render grid 10x10, tangga kayu & ular SVG
        ├── dice-pawn.js        # Animasi lempar dadu 3D & pergerakan pion
        ├── hud.js              # Panel pemain, giliran, riwayat & konfeti
        └── modals.js           # Popup peraturan, setup, kartu kuis & menang
```

## ▶️ Cara Menjalankan

1. Buka folder `game_ulertangga`.
2. Klik dua kali file **`index.html`** (langsung jalan di Chrome/Edge/Firefox tanpa perlu server atau internet!).
3. Nikmati animasi pembuka → baca **Kartu Peraturan** → pilih **2–4 pemain** → klik **Mulai Petualangan!**

## 📜 Ringkasan Aturan

- **Bintang (`⭐`)**: Maju **1 langkah** (beruntun jika bertemu bintang lagi!).
- **Kotak `4× ⭐` (kotak 45)**: Langsung maju **4 langkah**!
- **Tangga (`🪜`)**: Naik ke ujung tangga.
- **Ular (`🐍`)**: Turun ke ekor ular.
- **Kartu Pertanyaan (`?` Biru)**: Salah jawab → **mundur 3 langkah**.
- **Kartu Materi (`!` Merah)**: Baca materi + jawab kuis → salah jawab **mundur 2 langkah**.
- **Soal Langsung di Kotak**: Salah jawab → **mundur 2 langkah**.
- **Kartu Bonus (`★` Kuning)**: Hadiah kejutan (maju ekstra, lempar dadu lagi, atau 🛡️ Perisai Anti-Bug).
- **Musik & Suara**: Tombol **Musik On/Off** dan pengatur volume ada di pojok kiri atas.
