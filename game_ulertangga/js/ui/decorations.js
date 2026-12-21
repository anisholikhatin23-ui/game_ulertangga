/* =====================================================================
   UI/DECORATIONS.JS — Seluruh hiasan persis gambar referensi CodeQuest
   (Bunting flags, awan, pohon, dadu, kalender, buku, pensil, krayon,
    penggaris, kaca pembesar, penggaris segitiga, bola dunia, not musik, bintang)
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.renderDecorations = () => {
    const host = CQ.$("#bgDecorations");
    if (!host) return;

    host.innerHTML = `
      <!-- Bunting Flags Kiri Atas -->
      <svg style="top:-4px; left:-6px; width:275px; opacity:0.96" viewBox="0 0 270 120">
        <path d="M0 14 Q120 75 268 18" fill="none" stroke="#2c3e50" stroke-width="3.5"/>
        <polygon points="18,22 48,32 28,70" fill="#ff6b6b" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="62,36 92,43 74,82" fill="#ffd93d" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="106,45 138,48 122,87" fill="#6bcb77" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="150,47 182,42 170,80" fill="#4d96ff" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="194,39 224,31 216,68" fill="#ff9f43" stroke="#24448f" stroke-width="2.5"/>
      </svg>

      <!-- Bunting Flags Kanan Atas -->
      <svg style="top:-4px; right:-6px; width:275px; opacity:0.96; transform:scaleX(-1)" viewBox="0 0 270 120">
        <path d="M0 14 Q120 75 268 18" fill="none" stroke="#2c3e50" stroke-width="3.5"/>
        <polygon points="18,22 48,32 28,70" fill="#4d96ff" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="62,36 92,43 74,82" fill="#ff6b6b" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="106,45 138,48 122,87" fill="#ffd93d" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="150,47 182,42 170,80" fill="#ff9f43" stroke="#24448f" stroke-width="2.5"/>
        <polygon points="194,39 224,31 216,68" fill="#6bcb77" stroke="#24448f" stroke-width="2.5"/>
      </svg>

      <!-- Awan Melayang -->
      <svg class="anim-drift" style="top:6%; left:18%; width:115px; opacity:0.9" viewBox="0 0 120 60">
        <path d="M25 46 H94 A17 17 0 0 0 92 14 A22 22 0 0 0 50 10 A18 18 0 0 0 22 24 A13 13 0 0 0 25 46 Z" fill="#fff" stroke="#cce9ff" stroke-width="2.5"/>
      </svg>
      <svg class="anim-drift" style="top:5%; right:21%; width:108px; opacity:0.88; animation-delay:-3s" viewBox="0 0 120 60">
        <path d="M25 46 H94 A17 17 0 0 0 92 14 A22 22 0 0 0 50 10 A18 18 0 0 0 22 24 A13 13 0 0 0 25 46 Z" fill="#fff" stroke="#cce9ff" stroke-width="2.5"/>
      </svg>

      <!-- Pepohonan Kanan Atas -->
      <svg style="top:5%; right:11%; width:138px; opacity:0.82" viewBox="0 0 180 120">
        <rect x="34" y="64" width="12" height="50" fill="#8d5524" stroke="#4e2e12" stroke-width="2.5"/>
        <circle cx="40" cy="48" r="26" fill="#63c77a" stroke="#2d6a4f" stroke-width="2.5"/>
        <rect x="86" y="54" width="14" height="60" fill="#8d5524" stroke="#4e2e12" stroke-width="2.5"/>
        <circle cx="93" cy="36" r="30" fill="#76d687" stroke="#2d6a4f" stroke-width="2.5"/>
        <rect x="138" y="68" width="12" height="46" fill="#8d5524" stroke="#4e2e12" stroke-width="2.5"/>
        <circle cx="144" cy="52" r="24" fill="#52b788" stroke="#2d6a4f" stroke-width="2.5"/>
      </svg>

      <!-- Dadu Mini Kiri Atas -->
      <svg class="anim-sway" style="top:17%; left:1.5%; width:56px; opacity:0.92" viewBox="0 0 64 64">
        <g transform="rotate(-14 32 32)">
          <rect x="6" y="6" width="52" height="52" rx="12" fill="#fff" stroke="#24448f" stroke-width="3.5"/>
          <circle cx="22" cy="22" r="5" fill="#24448f"/>
          <circle cx="42" cy="42" r="5" fill="#24448f"/>
          <circle cx="32" cy="32" r="5" fill="#e63946"/>
        </g>
      </svg>

      <!-- Kalender Kanan Atas -->
      <svg class="anim-sway" style="top:19%; right:1.2%; width:58px; opacity:0.92; animation-delay:-2s" viewBox="0 0 68 68">
        <g transform="rotate(11 34 34)">
          <rect x="8" y="14" width="52" height="46" rx="8" fill="#fff" stroke="#24448f" stroke-width="3"/>
          <rect x="8" y="14" width="52" height="14" rx="5" fill="#ef476f" stroke="#24448f" stroke-width="3"/>
          <rect x="18" y="6" width="7" height="14" rx="3" fill="#ffd94a" stroke="#24448f" stroke-width="2.2"/>
          <rect x="43" y="6" width="7" height="14" rx="3" fill="#ffd94a" stroke="#24448f" stroke-width="2.2"/>
          <circle cx="22" cy="38" r="3" fill="#94a3b8"/><circle cx="34" cy="38" r="3" fill="#94a3b8"/><circle cx="46" cy="38" r="3" fill="#ef476f"/>
          <circle cx="22" cy="49" r="3" fill="#94a3b8"/><circle cx="34" cy="49" r="3" fill="#94a3b8"/><circle cx="46" cy="49" r="3" fill="#94a3b8"/>
        </g>
      </svg>

      <!-- Buku Terbuka Kiri Tengah -->
      <svg class="anim-twinkle" style="top:42%; left:0.8%; width:66px; opacity:0.88" viewBox="0 0 80 60">
        <g transform="rotate(-15 40 30)">
          <path d="M8 14 Q24 8 40 16 Q56 8 72 14 L72 48 Q56 42 40 50 Q24 42 8 48 Z" fill="#fff" stroke="#24448f" stroke-width="2.8"/>
          <line x1="40" y1="16" x2="40" y2="50" stroke="#24448f" stroke-width="2.6"/>
          <line x1="15" y1="24" x2="34" y2="23" stroke="#94a3b8" stroke-width="2"/>
          <line x1="15" y1="32" x2="34" y2="31" stroke="#94a3b8" stroke-width="2"/>
          <line x1="46" y1="23" x2="65" y2="24" stroke="#94a3b8" stroke-width="2"/>
          <line x1="46" y1="31" x2="65" y2="32" stroke="#94a3b8" stroke-width="2"/>
        </g>
      </svg>

      <!-- Krayon Merah Kiri -->
      <svg class="anim-sway" style="top:58%; left:1.2%; width:48px; opacity:0.9" viewBox="0 0 56 84">
        <g transform="rotate(-24 28 42)">
          <rect x="18" y="18" width="20" height="54" rx="3" fill="#ff6b6b" stroke="#2c3e50" stroke-width="2.8"/>
          <polygon points="18,18 38,18 28,2" fill="#ff6b6b" stroke="#2c3e50" stroke-width="2.8"/>
          <rect x="18" y="34" width="20" height="20" fill="#ff9ea0" stroke="#2c3e50" stroke-width="2"/>
        </g>
      </svg>

      <!-- Penggaris Biru Kiri -->
      <svg style="bottom:20%; left:1.2%; width:44px; opacity:0.88" viewBox="0 0 40 96">
        <g transform="rotate(-30 20 48)">
          <rect x="8" y="6" width="24" height="84" rx="4" fill="#90cdf4" stroke="#24448f" stroke-width="2.8"/>
          <line x1="8" y1="20" x2="18" y2="20" stroke="#24448f" stroke-width="2.3"/>
          <line x1="8" y1="36" x2="16" y2="36" stroke="#24448f" stroke-width="2.3"/>
          <line x1="8" y1="52" x2="18" y2="52" stroke="#24448f" stroke-width="2.3"/>
          <line x1="8" y1="68" x2="16" y2="68" stroke="#24448f" stroke-width="2.3"/>
        </g>
      </svg>

      <!-- Buku Oranye Kiri Bawah -->
      <svg style="bottom:1%; left:0.8%; width:92px; opacity:0.9" viewBox="0 0 110 100">
        <g transform="rotate(-14 55 50)">
          <rect x="14" y="12" width="76" height="78" rx="8" fill="#f27a4d" stroke="#5c2410" stroke-width="3.5"/>
          <rect x="24" y="12" width="8" height="78" fill="#cf572c"/>
          <rect x="42" y="28" width="36" height="10" rx="4" fill="#fff"/>
        </g>
      </svg>

      <!-- Krayon Biru Kiri Bawah -->
      <svg style="bottom:1%; left:8%; width:44px; opacity:0.88" viewBox="0 0 56 80">
        <g transform="rotate(24 28 40)">
          <rect x="18" y="18" width="20" height="48" rx="3" fill="#4d96ff" stroke="#1e3a6d" stroke-width="2.5"/>
          <polygon points="18,18 38,18 28,2" fill="#4d96ff" stroke="#1e3a6d" stroke-width="2.5"/>
          <rect x="18" y="32" width="20" height="20" fill="#90cdf4" stroke="#1e3a6d" stroke-width="1.8"/>
        </g>
      </svg>

      <!-- Pensil Kuning Kanan -->
      <svg class="anim-sway" style="top:42%; right:0.8%; width:54px; opacity:0.9" viewBox="0 0 64 112">
        <g transform="rotate(20 32 56)">
          <rect x="20" y="18" width="24" height="62" rx="3" fill="#ffd93d" stroke="#2c3e50" stroke-width="2.8"/>
          <rect x="20" y="10" width="24" height="12" rx="4" fill="#ff758f" stroke="#2c3e50" stroke-width="2.8"/>
          <polygon points="20,80 44,80 32,102" fill="#f5cba7" stroke="#2c3e50" stroke-width="2.8"/>
          <polygon points="27,93 37,93 32,102" fill="#2c3e50"/>
        </g>
      </svg>

      <!-- Kaca Pembesar Kanan -->
      <svg style="top:58%; right:1.2%; width:54px; opacity:0.88" viewBox="0 0 68 68">
        <circle cx="28" cy="26" r="16" fill="#d8f1ff" stroke="#24448f" stroke-width="4"/>
        <line x1="40" y1="38" x2="58" y2="56" stroke="#8d5524" stroke-width="7" stroke-linecap="round"/>
      </svg>

      <!-- Penggaris Segitiga Kanan Bawah -->
      <svg class="anim-sway" style="bottom:18%; right:1%; width:64px; opacity:0.88; animation-delay:-1.5s" viewBox="0 0 80 80">
        <polygon points="10,70 70,70 10,10" fill="#ffd93d" stroke="#2c3e50" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="22,58 46,58 22,34" fill="#e7f6dc" stroke="#2c3e50" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>

      <!-- Bola Dunia (Globe) Kanan Bawah -->
      <svg style="bottom:0.8%; right:1%; width:92px; opacity:0.9" viewBox="0 0 100 104">
        <path d="M50 82 V94 M32 94 H68" stroke="#5c3a21" stroke-width="6" stroke-linecap="round"/>
        <path d="M22 44 A28 28 0 0 0 78 44" fill="none" stroke="#8d5524" stroke-width="5"/>
        <circle cx="50" cy="40" r="28" fill="#68b5e8" stroke="#24448f" stroke-width="3.5"/>
        <path d="M35 28 Q48 22 58 34 Q64 46 50 56 Q34 50 35 28 Z" fill="#6bcb77"/>
        <path d="M58 18 Q68 20 70 30 Q62 32 58 18 Z" fill="#6bcb77"/>
      </svg>
    `;
  };
})(window.CodeQuest);
