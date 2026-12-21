/* =====================================================================
   UI/BOARD-RENDERER.JS — Render Grid 10x10, Tangga Kayu & Ular Bergambar SVG
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  function starIconSVG(size = 38) {
    return `<svg class="mini-star-svg" width="${size}" height="${size}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4 L29.8 16.2 L43.2 18 L33.5 27.3 L35.9 40.6 L24 34.2 L12.1 40.6 L14.5 27.3 L4.8 18 L18.2 16.2 Z"
            fill="#ffd94a" stroke="#b36b00" stroke-width="3" stroke-linejoin="round"/>
      <path d="M24 9 L27.5 16.5 L20 20 Z" fill="#ffffff" opacity="0.5"/>
    </svg>`;
  }

  function cardIconSVG(type, glyph) {
    const pal =
      type === "q"
        ? ["#6ec0ff", "#2a7fd4", "#1b5591", -10]
        : ["#ff8a80", "#dc483f", "#8f2119", 9];
    return `<svg class="mini-card-svg" viewBox="0 0 38 46" style="transform:rotate(${pal[3]}deg)" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="34" height="40" rx="6" fill="rgba(24,48,104,0.22)"/>
      <rect x="2" y="2" width="34" height="40" rx="6" fill="${pal[1]}" stroke="#ffffff" stroke-width="2.5"/>
      <rect x="4" y="4" width="30" height="17" rx="4" fill="${pal[0]}" opacity="0.55"/>
      <rect x="2" y="2" width="34" height="40" rx="6" fill="none" stroke="${pal[2]}" stroke-width="1.2"/>
      <text x="19" y="29" text-anchor="middle" font-family="Trebuchet MS, Arial, sans-serif" font-weight="900" font-size="22" fill="#ffffff">${glyph}</text>
    </svg>`;
  }

  function coffeeIconSVG() {
    return `<svg class="mini-coffee-svg" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 10 Q11 6 14 3" fill="none" stroke="#9aa8bd" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M21 10 Q19 6 22 3" fill="none" stroke="#9aa8bd" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M28 19 H32 A4 4 0 0 1 32 27 H27" fill="none" stroke="#8b5e3c" stroke-width="3" stroke-linecap="round"/>
      <path d="M8 15 H29 L27 31 Q26.5 34 22 34 H15 Q10.5 34 10 31 Z" fill="#fffaf0" stroke="#5c3a21" stroke-width="2.4" stroke-linejoin="round"/>
      <ellipse cx="18.5" cy="15.5" rx="9" ry="2.6" fill="#7c4a21"/>
    </svg>`;
  }

  function buildCellHTML(n) {
    const info = CQ.SPECIAL_CELLS[n];
    const base = `<span class="cell-num">${n}</span>`;

    if (!info) return base;

    switch (info.type) {
      case "start":
        return `
          <img src="assets/svg/start-kids.svg" alt="Mulai">
          <span class="start-banner">MULAI / START</span>
        `;

      case "finish":
        return `${base}<span class="finish-tag">FINISH</span>`;

      case "star":
        return `${base}${starIconSVG(42)}`;

      case "starBonus":
        return `
          ${base}
          ${starIconSVG(26)}
          <span class="cell-text text-compact text-strong">${info.label}</span>
        `;

      case "multiStar":
        return `
          ${base}
          <div class="mini-star-multi" title="4× Bintang: langsung maju 4 langkah!">
            <span>${info.label}</span>
            ${starIconSVG(30)}
          </div>
        `;

      case "qCard":
        return info.label
          ? `${base}${cardIconSVG("q", "?")}<span class="cell-text text-compact text-strong">${info.label}</span>`
          : `${base}${cardIconSVG("q", "?")}`;

      case "mCard":
        return info.label
          ? `${base}${cardIconSVG("m", "!")}<span class="cell-text text-compact text-strong">${info.label}</span>`
          : `${base}${cardIconSVG("m", "!")}`;

      case "inlineQ":
        return `${base}<span class="cell-text">${info.label}</span>`;

      case "rest":
        return `${base}${coffeeIconSVG()}<span class="cell-text text-compact text-strong">${info.label}</span>`;

      case "moveForward":
      case "moveBack":
      case "challenge":
        return `${base}<span class="cell-emoji">${info.emoji}</span><span class="cell-text text-compact text-strong">${info.label}</span>`;

      case "flavor":
        return `${base}${info.emoji ? `<span class="cell-emoji">${info.emoji}</span>` : ""}<span class="cell-text text-compact">${info.label}</span>`;

      default:
        return base;
    }
  }

  function renderLaddersSVG() {
    let svg = `
      <defs>
        <filter id="ldShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#1d2d44" flood-opacity="0.32"/>
        </filter>
        <linearGradient id="woodRail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#c98a4b"/>
          <stop offset="50%" stop-color="#a5642a"/>
          <stop offset="100%" stop-color="#7c4418"/>
        </linearGradient>
      </defs>
    `;

    for (const [fromStr, to] of Object.entries(CQ.LADDERS)) {
      const a = CQ.squareToXY(Number(fromStr));
      const b = CQ.squareToXY(to);
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      const px = (-dy / len) * 19;
      const py = (dx / len) * 19;

      svg += `<g filter="url(#ldShadow)" stroke-linecap="round">`;

      // Anak tangga (rungs) di tengah dulu
      const rungs = Math.max(3, Math.floor(len / 42));
      for (let i = 1; i < rungs; i++) {
        const t = i / rungs;
        const cx = a.x + dx * t;
        const cy = a.y + dy * t;
        svg += `<line x1="${cx + px}" y1="${cy + py}" x2="${cx - px}" y2="${cy - py}" stroke="#4e290c" stroke-width="11"/>`;
        svg += `<line x1="${cx + px}" y1="${cy + py}" x2="${cx - px}" y2="${cy - py}" stroke="#b87638" stroke-width="7"/>`;
        svg += `<line x1="${cx + px}" y1="${cy + py - 1.5}" x2="${cx - px}" y2="${cy - py - 1.5}" stroke="#e3b178" stroke-width="2"/>`;
      }

      // Dua rel kayu samping
      for (const sign of [1, -1]) {
        const x1 = a.x + px * sign;
        const y1 = a.y + py * sign;
        const x2 = b.x + px * sign;
        const y2 = b.y + py * sign;
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4e290c" stroke-width="13"/>`;
        svg += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a96a30" stroke-width="8.5"/>`;
        svg += `<line x1="${x1 - 1.5}" y1="${y1 - 1.5}" x2="${x2 - 1.5}" y2="${y2 - 1.5}" stroke="#e6b880" stroke-width="2.2"/>`;
      }

      svg += `</g>`;
    }

    return svg;
  }

  function renderSnakesSVG() {
    let svg = `
      <defs>
        <linearGradient id="rainbowSnake" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stop-color="#8b5cf6"/>
          <stop offset="45%" stop-color="#c084fc"/>
          <stop offset="68%" stop-color="#f26b5e"/>
          <stop offset="100%" stop-color="#ef4444"/>
        </linearGradient>
        <filter id="snkShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="2" dy="4" stdDeviation="3.2" flood-color="#1d2d44" flood-opacity="0.3"/>
        </filter>
      </defs>
    `;

    CQ.SNAKES.forEach((snk) => {
      const H = CQ.squareToXY(snk.from);
      const T = CQ.squareToXY(snk.to);
      const dx = T.x - H.x;
      const dy = T.y - H.y;
      const len = Math.hypot(dx, dy);
      const nx = -dy / len;
      const ny = dx / len;

      // Hitung titik gelombang ular
      const waves = len > 420 ? 3.2 : len > 200 ? 2.4 : 1.7;
      const amp = len > 420 ? 36 : len > 160 ? 26 : 19;
      const steps = 48;
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const envelope = Math.sin(t * Math.PI);
        const offset = Math.sin(t * Math.PI * waves) * amp * (0.4 + 0.6 * envelope);
        pts.push({
          x: H.x + dx * t + nx * offset,
          y: H.y + dy * t + ny * offset,
        });
      }

      const dAttr = pts.map((p, idx) => `${idx === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      const fillStroke = snk.style === "rainbow" ? "url(#rainbowSnake)" : snk.body;
      const thick = snk.style === "rainbow" ? 26 : 20;

      // Hitung sudut arah kepala ular menghadap menjauhi badan
      const p0 = pts[0];
      const p1 = pts[2];
      const ang = (Math.atan2(p0.y - p1.y, p0.x - p1.x) * 180) / Math.PI;

      svg += `<g filter="url(#snkShadow)" stroke-linecap="round" stroke-linejoin="round">`;
      // Outline gelap
      svg += `<path d="${dAttr}" fill="none" stroke="#2c1d32" stroke-width="${thick + 6}"/>`;
      // Badan ular berwarna
      svg += `<path d="${dAttr}" fill="none" stroke="${fillStroke}" stroke-width="${thick}"/>`;
      // Belang / sisik terang
      svg += `<path d="${dAttr}" fill="none" stroke="${snk.stripe}" stroke-width="${thick * 0.48}" stroke-dasharray="${snk.style === "rainbow" ? "11 17" : "9 15"}" opacity="0.88"/>`;
      // Highlight mengkilap atas badan
      svg += `<path d="${dAttr}" fill="none" stroke="#ffffff" stroke-width="3.5" opacity="0.32"/>`;

      // Kepala Ular Kartun Lucu
      svg += `
        <g transform="translate(${H.x}, ${H.y}) rotate(${ang})">
          <!-- Lidah bercabang merah -->
          <path d="M18 0 L31 -2 M31 -2 L37 -6 M31 -2 L37 2" fill="none" stroke="#e63946" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Bentuk kepala -->
          <ellipse cx="3" cy="0" rx="${snk.style === "rainbow" ? 22 : 17}" ry="${snk.style === "rainbow" ? 17 : 13.5}"
                   fill="${snk.style === "rainbow" ? "#9b5de5" : snk.body}" stroke="#2c1d32" stroke-width="3"/>
          <!-- Pipi / kilau -->
          <ellipse cx="-2" cy="-5" rx="7" ry="4" fill="#fff" opacity="0.28"/>
          <!-- Mata kiri & kanan -->
          <circle cx="8" cy="-6" r="5.2" fill="#fff" stroke="#2c1d32" stroke-width="1.8"/>
          <circle cx="9.6" cy="-5.8" r="2.6" fill="#1b1f3b"/>
          <circle cx="10.4" cy="-6.8" r="1" fill="#fff"/>
          <circle cx="8" cy="6" r="5.2" fill="#fff" stroke="#2c1d32" stroke-width="1.8"/>
          <circle cx="9.6" cy="5.8" r="2.6" fill="#1b1f3b"/>
          <circle cx="10.4" cy="4.8" r="1" fill="#fff"/>
          <!-- Senyum nakal -->
          <path d="M15 -3 Q18 0 15 3" fill="none" stroke="#2c1d32" stroke-width="1.8"/>
        </g>
      `;

      svg += `</g>`;
    });

    return svg;
  }

  CQ.buildBoard = () => {
    const grid = CQ.$("#grid");
    grid.innerHTML = "";

    // Render baris dari atas (r=9 -> 100..91) ke bawah (r=0 -> 1..10)
    for (let rowDom = 0; rowDom < 10; rowDom++) {
      const r = 9 - rowDom;
      for (let colDom = 0; colDom < 10; colDom++) {
        const n = r % 2 === 0 ? r * 10 + colDom + 1 : r * 10 + (9 - colDom) + 1;
        const cell = document.createElement("div");
        const colorCls = CQ.CELL_COLORS[n] || "c-cream";
        const info = CQ.SPECIAL_CELLS[n];

        cell.className = `cell ${colorCls}`;
        if (info?.type === "start") cell.classList.add("cell-start");
        if (info?.type === "finish") cell.classList.add("cell-finish");
        cell.dataset.cell = String(n);
        cell.innerHTML = buildCellHTML(n);
        grid.appendChild(cell);
      }
    }

    // Layer SVG tangga + ular (ular digambar di atas tangga agar kontras jelas)
    const svg = CQ.$("#boardSvg");
    svg.innerHTML = renderLaddersSVG() + renderSnakesSVG();
  };

  CQ.pulseCell = (n) => {
    const el = CQ.$(`.cell[data-cell="${n}"]`);
    if (!el) return;
    el.classList.remove("cell-pulse");
    void el.offsetWidth; // trigger reflow agar animasi ulang
    el.classList.add("cell-pulse");
  };

  CQ.spawnFloatPop = (n, text, cls = "") => {
    const fx = CQ.$("#fxLayer");
    if (!fx) return;
    const { left, top } = CQ.squareToPercent(n);
    const pop = document.createElement("div");
    pop.className = `float-pop ${cls}`;
    pop.style.left = `${left}%`;
    pop.style.top = `${top - 2}%`;
    pop.innerHTML = text;
    fx.appendChild(pop);
    setTimeout(() => pop.remove(), 1300);
  };
})(window.CodeQuest);
