/* =====================================================================
   UI/DICE-PAWN.JS — Dadu Kubus 3D Realistis & Render/Animasi Pion Klasik
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  // Orientasi rotasi 3D agar sisi 1..6 menghadap tepat ke depan pemain
  const DICE_ROTATIONS = {
    1: { x: 0,    y: 0 },
    2: { x: -90,  y: 0 },
    3: { x: 0,    y: -90 },
    4: { x: 0,    y: 90 },
    5: { x: 90,   y: 0 },
    6: { x: 0,    y: 180 },
  };

  let spinCount = 0;

  CQ.rollDice3D = async () => {
    const cube = CQ.$("#diceCube");
    const shadow = CQ.$("#diceShadow");
    const resultEl = CQ.$("#diceResult");
    const value = 1 + Math.floor(Math.random() * 6);

    CQ.Audio.sfxDiceRoll();
    resultEl.textContent = "Mengocok dadu...";
    cube.classList.add("rolling");
    shadow.classList.add("bouncing");

    // Putaran acak cepat sebelum berhenti di angka final
    for (let i = 0; i < 6; i++) {
      const rx = 180 * i + Math.floor(Math.random() * 360);
      const ry = 210 * i + Math.floor(Math.random() * 360);
      cube.style.transform = `translateY(${i % 2 === 0 ? -18 : -4}px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      await CQ.sleep(75);
    }

    // Mendarat mulus tepat di sisi nilai dadu
    cube.classList.remove("rolling");
    shadow.classList.remove("bouncing");
    spinCount++;
    const base = DICE_ROTATIONS[value];
    const extraX = spinCount * 360;
    const extraY = spinCount * 360;
    cube.style.transform = `translateY(0px) rotateX(${base.x + extraX}deg) rotateY(${base.y + extraY}deg)`;

    await CQ.sleep(620);
    resultEl.innerHTML = `Keluar angka <b style="color:#24448f;font-size:16px">${value}</b>!`;
    return value;
  };

  /**
   * Menempatkan seluruh pion pemain di papan dengan offset rapi bila satu kotak ramai.
   */
  CQ.placePawns = () => {
    const layer = CQ.$("#tokens");
    const total = CQ.state.players.length;

    // Kelompokkan pemain per kotak agar tidak saling menumpuk menutupi
    const byPos = {};
    CQ.state.players.forEach((p, idx) => {
      const key = p.pos;
      if (!byPos[key]) byPos[key] = [];
      byPos[key].push({ p, idx });
    });

    Object.values(byPos).forEach((group) => {
      const count = group.length;
      group.forEach(({ p, idx }, slot) => {
        if (!p.el) {
          const el = document.createElement("div");
          el.className = "pawn";
          el.innerHTML = `
            <span class="pawn-tag">${p.name}</span>
            ${CQ.createPawnSVG(p.color, `board_${idx}`)}
            <span class="pawn-shield" style="display:none">🛡️</span>
          `;
          layer.appendChild(el);
          p.el = el;
        }

        const { left, top } = CQ.squareToPercent(p.pos);

        // Offset rapi bila ada >1 pion di kotak yang sama
        let ox = 0;
        let oy = 0;
        if (count === 2) {
          ox = slot === 0 ? -1.8 : 1.8;
        } else if (count === 3) {
          const offs = [[-2.0, -0.6], [2.0, -0.6], [0, 1.8]];
          [ox, oy] = offs[slot];
        } else if (count >= 4 || total >= 4 && count > 1) {
          const offs = [[-1.9, -1.2], [1.9, -1.2], [-1.9, 1.6], [1.9, 1.6]];
          [ox, oy] = offs[slot % 4];
        }

        p.el.style.left = `${left + ox}%`;
        p.el.style.top = `${top + oy + 2.2}%`;
        p.el.classList.toggle("active-pawn", idx === CQ.state.turn && !CQ.state.finished);

        const shieldEl = p.el.querySelector(".pawn-shield");
        if (shieldEl) shieldEl.style.display = p.shield ? "block" : "none";
      });
    });
  };

  CQ.hopPawn = (player) => {
    if (!player?.el) return;
    player.el.classList.remove("hopping");
    void player.el.offsetWidth;
    player.el.classList.add("hopping");
  };
})(window.CodeQuest);
