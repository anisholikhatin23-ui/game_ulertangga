/* =====================================================================
   CORE/UTILS.JS — Helper koordinat serpentine 1..100, shuffle, sleep, DOM
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.$ = (sel, root = document) => root.querySelector(sel);
  CQ.$$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  CQ.sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  CQ.shuffle = (arr) => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };

  CQ.pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /**
   * Mengonversi nomor kotak (1..100) menjadi baris (0=bawah..9=atas) & kolom (0=kiri..9=kanan)
   * mengikuti pola Ular Tangga (serpentine / boustrophedon).
   */
  CQ.squareToRC = (n) => {
    const clamped = Math.max(1, Math.min(100, n));
    const r = Math.floor((clamped - 1) / 10);
    const mod = (clamped - 1) % 10;
    const c = r % 2 === 0 ? mod : 9 - mod;
    return { r, c };
  };

  /**
   * Mengonversi nomor kotak ke koordinat tengah SVG (viewBox 0 0 1000 1000).
   */
  CQ.squareToXY = (n) => {
    const { r, c } = CQ.squareToRC(n);
    return {
      x: c * 100 + 50,
      y: (9 - r) * 100 + 50,
    };
  };

  /**
   * Mengonversi nomor kotak ke persentase posisi CSS di dalam papan.
   */
  CQ.squareToPercent = (n) => {
    const { r, c } = CQ.squareToRC(n);
    return {
      left: c * 10 + 5,
      top: (9 - r) * 10 + 5,
    };
  };

  /**
   * Membangun SVG pion ular tangga klasik 3D dalam warna tertentu.
   */
  CQ.createPawnSVG = (colorObj, uid = "p") => {
    const gradId = `pawnGrad_${uid}`;
    const shineId = `pawnShine_${uid}`;
    return `
      <svg viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stop-color="${colorObj.light}"/>
            <stop offset="55%" stop-color="${colorObj.main}"/>
            <stop offset="100%" stop-color="${colorObj.dark}"/>
          </linearGradient>
          <radialGradient id="${shineId}" cx="35%" cy="30%" r="60%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
            <stop offset="45%" stop-color="#ffffff" stop-opacity="0.15"/>
            <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Bayangan dasar -->
        <ellipse cx="20" cy="44.5" rx="13.5" ry="3.2" fill="rgba(0,0,0,0.28)"/>
        <g class="pawn-body-anim">
          <!-- Alas lebar pion klasik -->
          <path d="M7 42 C7 36.5, 11.5 34.5, 20 34.5 C28.5 34.5, 33 36.5, 33 42 C33 44.5, 27 45.8, 20 45.8 C13 45.8, 7 44.5, 7 42 Z"
                fill="url(#${gradId})" stroke="${colorObj.stroke}" stroke-width="1.8"/>
          <!-- Badan kerucut melengkung -->
          <path d="M10.5 37 Q15 26 15.8 18.5 L24.2 18.5 Q25 26 29.5 37 Q20 39.5 10.5 37 Z"
                fill="url(#${gradId})" stroke="${colorObj.stroke}" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Cincin kerah pion -->
          <ellipse cx="20" cy="18.2" rx="7.2" ry="2.6"
                   fill="${colorObj.light}" stroke="${colorObj.stroke}" stroke-width="1.6"/>
          <!-- Kepala bulat klasik -->
          <circle cx="20" cy="10.2" r="7.8"
                  fill="url(#${gradId})" stroke="${colorObj.stroke}" stroke-width="1.8"/>
          <!-- Kilau glossy -->
          <circle cx="20" cy="10.2" r="7.2" fill="url(#${shineId})"/>
          <path d="M15.5 23 Q14.5 29 13 34" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
        </g>
      </svg>
    `;
  };
})(window.CodeQuest);
