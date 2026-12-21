/* =====================================================================
   UI/HUD.JS — Panel Pemain, Banner Giliran, Riwayat & Konfeti Kemenangan
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  CQ.renderPlayersPanel = () => {
    const list = CQ.$("#playersList");
    const bannerDot = CQ.$("#turnDot");
    const bannerText = CQ.$("#turnText");

    if (!CQ.state.players.length) {
      list.innerHTML = `<div style="font-size:13px;color:#5a6c8a;text-align:center;padding:8px">Menunggu pemain...</div>`;
      return;
    }

    list.innerHTML = CQ.state.players
      .map((p, idx) => {
        const isAct = idx === CQ.state.turn && !CQ.state.finished;
        const badges = [
          p.shield ? "🛡️ Perisai" : "",
          p.starsCollected ? `⭐ ${p.starsCollected}` : "",
        ]
          .filter(Boolean)
          .join(" · ");
        return `
          <div class="player-row ${isAct ? "active" : ""}">
            <div class="player-mini-pawn">${CQ.createPawnSVG(p.color, `hud_${idx}`)}</div>
            <div class="player-info">
              <div class="player-name">${p.name}</div>
              <div class="player-status">${badges || `Pion ${p.color.name}`}</div>
            </div>
            <span class="player-pos-badge">${p.pos}</span>
          </div>
        `;
      })
      .join("");

    const cur = CQ.getCurrentPlayer();
    if (cur) {
      bannerDot.style.background = cur.color.main;
      bannerText.textContent = CQ.state.finished
        ? `🏆 ${cur.name} Menang!`
        : `Giliran: ${cur.name}`;
    }
  };

  CQ.addLog = (html, type = "") => {
    const list = CQ.$("#logList");
    if (!list) return;
    const item = document.createElement("div");
    item.className = `log-item ${type ? `log-${type}` : ""}`;
    item.innerHTML = html;
    list.prepend(item);
    // Batasi maksimal 40 entri agar ringan
    while (list.children.length > 40) list.lastChild.remove();
  };

  CQ.clearLog = () => {
    const list = CQ.$("#logList");
    if (list) list.innerHTML = "";
  };

  CQ.updateMusicUI = () => {
    const btn = CQ.$("#musicToggleBtn");
    const icon = CQ.$("#musicIcon");
    const label = CQ.$("#musicLabel");
    const on = CQ.Audio.isMusicOn();
    btn.classList.toggle("music-on", on);
    icon.textContent = on ? "🔊" : "🔇";
    label.textContent = on ? "Musik On" : "Musik Off";
  };

  /* ===== ANIMASI KONFETI SAAT MENANG ===== */
  let confettiAnim = null;

  CQ.launchConfetti = (durationMs = 4500) => {
    const canvas = CQ.$("#confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = (canvas.width = window.innerWidth);
    const h = (canvas.height = window.innerHeight);

    const colors = ["#ffd646", "#ef476f", "#2a85f2", "#06d6a0", "#9b5de5", "#ff9f43"];
    const pieces = Array.from({ length: 130 }, () => ({
      x: Math.random() * w,
      y: -20 - Math.random() * h * 0.4,
      r: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      color: CQ.pickRandom(colors),
    }));

    const endTime = Date.now() + durationMs;
    if (confettiAnim) cancelAnimationFrame(confettiAnim);

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const alive = Date.now() < endTime;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (alive && p.y > h + 20) {
          p.y = -15;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
        ctx.restore();
      });
      if (alive || pieces.some((p) => p.y < h + 20)) {
        confettiAnim = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }
    frame();
  };
})(window.CodeQuest);
