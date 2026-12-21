/* =====================================================================
   MAIN.JS — Orchestrator Alur Permainan CodeQuest
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  /* ===== PERGERAKAN PION ===== */
  async function stepForward(player, steps, { silentStar = false } = {}) {
    for (let i = 0; i < steps && player.pos < 100; i++) {
      player.pos++;
      CQ.hopPawn(player);
      CQ.placePawns();
      CQ.renderPlayersPanel();
      if (!silentStar) CQ.Audio.sfxStep(i);
      await CQ.sleep(245);
    }
    CQ.pulseCell(player.pos);
  }

  async function stepBackward(player, steps, reasonText) {
    if (player.shield) {
      player.shield = false;
      CQ.placePawns();
      CQ.renderPlayersPanel();
      CQ.spawnFloatPop(player.pos, "🛡️ KEBAL!", "pop-bonus");
      CQ.addLog(`🛡️ <b>${player.name}</b> memakai Perisai Anti-Bug! Bebas mundur.`, "b");
      await CQ.showInfoCard({
        cardClass: "card-bonus",
        badgeClass: "badge-yellow",
        badgeText: "Perisai Aktif!",
        title: "Selamat dari Hukuman!",
        bigEmoji: "🛡️",
        html: `Perisai Anti-Bug milik <b>${player.name}</b> melindungimu dari hukuman: <i>${reasonText}</i>.`,
        btnText: "Lega Banget!",
      });
      return;
    }

    const target = Math.max(1, player.pos - steps);
    CQ.spawnFloatPop(player.pos, `← Mundur ${steps}`, "pop-snake");
    CQ.addLog(`⬅️ <b>${player.name}</b> mundur <b>${steps} langkah</b> (${reasonText}).`, "snake");

    while (player.pos > target) {
      player.pos--;
      CQ.Audio.sfxBack();
      CQ.placePawns();
      CQ.renderPlayersPanel();
      await CQ.sleep(220);
    }
    CQ.pulseCell(player.pos);
  }

  /* ===== RESOLUSI KOTAK (BINTANG, TANGGA, ULAR, KARTU, SOAL) ===== */
  async function resolveCell(player, depth = 0) {
    if (depth > 8 || player.pos >= 100) return;

    const info = CQ.SPECIAL_CELLS[player.pos];

    // 1. Cek Bintang 4× (langsung maju 4 langkah!)
    if (info?.type === "multiStar") {
      CQ.Audio.sfxStar();
      player.starsCollected += info.amount;
      CQ.spawnFloatPop(player.pos, `4× ⭐ Maju ${info.amount}!`, "pop-star");
      CQ.addLog(`🌟 <b>${player.name}</b> menginjak kotak <b>4× ⭐</b>! Maju ${info.amount} langkah!`, "star");
      await CQ.sleep(320);
      await stepForward(player, info.amount, { silentStar: false });
      return resolveCell(player, depth + 1);
    }

    // 2. Cek Bintang satuan / Bintang beruntun (+ bonus bila ada tanda Ambil Kartu Bonus)
    if (info?.type === "star" || info?.type === "starBonus") {
      let triggeredBonus = info.type === "starBonus";
      let starsInChain = 0;

      while (player.pos < 100) {
        const curInfo = CQ.SPECIAL_CELLS[player.pos];
        if (curInfo?.type !== "star" && curInfo?.type !== "starBonus") break;
        if (curInfo.type === "starBonus") triggeredBonus = true;
        starsInChain++;
        player.starsCollected++;
        CQ.Audio.sfxStar();
        CQ.spawnFloatPop(player.pos, "⭐ +1", "pop-star");
        await CQ.sleep(260);
        await stepForward(player, 1, { silentStar: true });
      }

      CQ.addLog(
        `⭐ <b>${player.name}</b> menginjak ${starsInChain} bintang → maju <b>${starsInChain} langkah</b>!`,
        "star"
      );

      // Bila melewati / mendarat di kotak AMBIL KARTU BONUS!, tarik Kartu Bonus (kuning)!
      if (triggeredBonus && player.pos < 100) {
        await triggerBonusCard(player);
      }

      return resolveCell(player, depth + 1);
    }

    // 3. Cek Tangga (Naik!)
    if (CQ.LADDERS[player.pos]) {
      const dest = CQ.LADDERS[player.pos];
      CQ.Audio.sfxLadder();
      CQ.spawnFloatPop(player.pos, `🪜 Naik ke ${dest}!`, "pop-ladder");
      CQ.addLog(`🪜 <b>${player.name}</b> naik tangga dari ${player.pos} ke <b>${dest}</b>!`, "ladder");
      await CQ.sleep(350);
      player.pos = dest;
      CQ.placePawns();
      CQ.renderPlayersPanel();
      CQ.pulseCell(dest);
      await CQ.sleep(600);
      return;
    }

    // 4. Cek Ular (Turun!)
    const snake = CQ.SNAKE_MAP[player.pos];
    if (snake) {
      CQ.Audio.sfxSnake();
      CQ.spawnFloatPop(player.pos, `🐍 Turun ke ${snake.to}`, "pop-snake");
      CQ.addLog(`🐍 <b>${player.name}</b> digigit ular! Turun dari ${snake.from} ke <b>${snake.to}</b>.`, "snake");
      await CQ.sleep(380);
      player.pos = snake.to;
      CQ.placePawns();
      CQ.renderPlayersPanel();
      CQ.pulseCell(snake.to);
      await CQ.sleep(600);
      return;
    }

    if (!info) return;

    // 5. Kartu Pertanyaan (Biru ? — salah mundur 3 langkah)
    if (info.type === "qCard") {
      const q = CQ.drawQuestionCard();
      const ok = await CQ.showQuizCard({
        cardClass: "card-q",
        badgeClass: "badge-blue",
        badgeText: "❓ Kartu Pertanyaan",
        title: `Pertanyaan untuk ${player.name}`,
        html: q.q,
        penaltyText: "Salah menjawab: mundur 3 langkah!",
        options: q.o,
        correct: q.a,
      });

      if (ok) {
        CQ.addLog(`✅ <b>${player.name}</b> menjawab benar Kartu Pertanyaan!`, "q");
      } else {
        CQ.addLog(`❌ <b>${player.name}</b> salah di Kartu Pertanyaan.`, "q");
        await stepBackward(player, 3, "salah di Kartu Pertanyaan");
      }
      return;
    }

    // 6. Kartu Materi (Merah ! — baca materi + kuis, salah mundur 2 langkah)
    if (info.type === "mCard") {
      const m = CQ.drawMateriCard();
      await CQ.showInfoCard({
        cardClass: "card-materi",
        badgeClass: "badge-red",
        badgeText: "❗ Kartu Materi",
        title: m.t,
        html: m.txt,
        btnText: "Siap Kuis Cepat! →",
      });

      const ok = await CQ.showQuizCard({
        cardClass: "card-materi",
        badgeClass: "badge-red",
        badgeText: `❗ Kuis Materi: ${m.t}`,
        title: `Uji Pemahaman — ${player.name}`,
        html: m.q,
        penaltyText: "Salah kuis materi: mundur 2 langkah!",
        options: m.o,
        correct: m.a,
      });

      if (ok) {
        CQ.addLog(`✅ <b>${player.name}</b> menguasai materi <b>${m.t}</b>!`, "m");
      } else {
        CQ.addLog(`❌ <b>${player.name}</b> belum tepat pada kuis materi ${m.t}.`, "m");
        await stepBackward(player, 2, `salah kuis materi ${m.t}`);
      }
      return;
    }

    // 7. Soal Langsung di Kotak Papan (salah mundur 2 langkah!)
    if (info.type === "inlineQ") {
      const q = CQ.INLINE_QUESTIONS[info.qKey];
      if (!q) return;
      const ok = await CQ.showQuizCard({
        cardClass: "card-inline",
        badgeClass: "badge-blue",
        badgeText: `💻 Soal Kotak ${player.pos}`,
        title: `Tantangan Kode — ${player.name}`,
        html: q.q,
        penaltyText: "Salah menjawab soal kotak: mundur 2 langkah!",
        options: q.o,
        correct: q.a,
      });

      if (ok) {
        CQ.addLog(`✅ <b>${player.name}</b> menjawab benar soal kotak ${player.pos}!`, "q");
      } else {
        CQ.addLog(`❌ <b>${player.name}</b> salah menjawab soal kotak ${player.pos}.`, "q");
        await stepBackward(player, 2, `salah soal kotak ${player.pos}`);
      }
      return;
    }

    // 8. Maju / Mundur Otomatis
    if (info.type === "moveForward") {
      CQ.Audio.sfxStar();
      CQ.spawnFloatPop(player.pos, `Maju +${info.amount}!`, "pop-ladder");
      CQ.addLog(`↪ <b>${player.name}</b> beruntung! Maju ${info.amount} langkah.`, "ladder");
      await CQ.sleep(320);
      await stepForward(player, info.amount);
      return resolveCell(player, depth + 1);
    }

    if (info.type === "moveBack") {
      await stepBackward(player, info.amount, `kotak peringatan ${player.pos}`);
      return;
    }

    // 9. Tantangan Fisik/Seru
    if (info.type === "challenge") {
      CQ.addLog(`👣 <b>${player.name}</b> mendapat tantangan: ${info.label}`, "b");
      await CQ.showInfoCard({
        cardClass: "card-action",
        badgeClass: "badge-purple",
        badgeText: "👣 Tantangan Seru!",
        title: `Giliran ${player.name}`,
        bigEmoji: "🦘",
        html: `<b>${info.label}</b><br>Ayo lakukan 3× lompatan semangat bersama teman-teman!`,
        btnText: "Sudah Selesai! Lanjut",
      });
      return;
    }

    // 10. Istirahat / Flavor
    if (info.type === "rest") {
      CQ.addLog(`☕ <b>${player.name}</b> beristirahat sejenak di kotak ${player.pos}.`);
      CQ.spawnFloatPop(player.pos, "☕ Istirahat!", "");
      return;
    }

    if (info.type === "flavor") {
      CQ.addLog(`✨ <b>${player.name}</b> di kotak ${player.pos}: ${info.label}`);
    }
  }

  async function triggerBonusCard(player) {
    const b = CQ.drawBonusCard();
    await CQ.showInfoCard({
      cardClass: "card-bonus",
      badgeClass: "badge-yellow",
      badgeText: "⭐ Kartu Bonus",
      title: b.t,
      bigEmoji: b.e,
      html: b.desc,
      btnText: "Ambil Hadiah!",
    });

    if (b.effect.move) {
      CQ.addLog(`🎁 <b>${player.name}</b> dapat Kartu Bonus: ${b.t} (maju ${b.effect.move})!`, "b");
      await stepForward(player, b.effect.move);
    }
    if (b.effect.shield) {
      player.shield = true;
      CQ.placePawns();
      CQ.renderPlayersPanel();
      CQ.addLog(`🛡️ <b>${player.name}</b> mendapat <b>Perisai Anti-Bug</b>!`, "b");
    }
    if (b.effect.extraTurn) {
      player.extraTurn = true;
      CQ.addLog(`🎲 <b>${player.name}</b> dapat bonus <b>lempar dadu lagi</b>!`, "b");
    }
  }

  /* ===== GILIRAN PEMAIN ===== */
  async function takeTurn() {
    if (CQ.state.busy || CQ.state.finished || !CQ.state.started) return;
    CQ.state.busy = true;
    CQ.$("#rollBtn").disabled = true;
    CQ.Audio.unlock();

    const player = CQ.getCurrentPlayer();
    const roll = await CQ.rollDice3D();
    CQ.addLog(`🎲 <b>${player.name}</b> melempar dadu: <b>${roll}</b>.`);

    if (player.pos + roll <= 100) {
      await stepForward(player, roll);
      await resolveCell(player);
    } else {
      const need = 100 - player.pos;
      CQ.spawnFloatPop(player.pos, `Butuh ${need}!`, "");
      CQ.addLog(`🏁 <b>${player.name}</b> butuh angka pas <b>${need}</b> untuk sampai FINISH.`);
    }

    // Cek Kemenangan tepat di 100!
    if (player.pos >= 100) {
      CQ.state.finished = true;
      CQ.state.busy = false;
      CQ.placePawns();
      CQ.renderPlayersPanel();
      CQ.addLog(`🏆 <b>${player.name}</b> sampai di Sekolah FINISH dan MENANG!`, "star");
      CQ.showWinModal(player);
      return;
    }

    // Extra Turn atau ganti giliran
    if (player.extraTurn) {
      player.extraTurn = false;
      CQ.addLog(`✨ Giliran tambahan untuk <b>${player.name}</b>!`, "b");
    } else {
      CQ.state.turn = (CQ.state.turn + 1) % CQ.state.players.length;
    }

    CQ.placePawns();
    CQ.renderPlayersPanel();
    CQ.state.busy = false;
    CQ.$("#rollBtn").disabled = false;
  }

  /* ===== MULAI & RESET GAME ===== */
  CQ.startGame = (names) => {
    CQ.$("#tokens").innerHTML = "";
    CQ.clearLog();
    CQ.initPlayers(names);
    CQ.placePawns();
    CQ.renderPlayersPanel();
    CQ.$("#rollBtn").disabled = false;
    CQ.$("#diceResult").textContent = "Giliran pertama, ayo kocok dadu!";
    CQ.addLog("🎉 Permainan <b>CodeQuest</b> dimulai! Selamat berpetualang!", "star");

    // Mulai musik latar ceria otomatis (bisa dimatikan kapan saja)
    if (!CQ.Audio.isMusicOn()) {
      CQ.Audio.startMusic();
      CQ.updateMusicUI();
    }
  };

  /* ===== BIND EVENT LISTENER ===== */
  function bindEvents() {
    CQ.$("#rollBtn").onclick = takeTurn;

    CQ.$("#rulesBtn").onclick = () => {
      CQ.Audio.unlock();
      CQ.showRulesModal({ isOpening: false });
    };

    CQ.$("#restartBtn").onclick = () => {
      CQ.Audio.unlock();
      CQ.Audio.sfxClick();
      CQ.showSetupModal();
    };

    CQ.$("#musicToggleBtn").onclick = () => {
      CQ.Audio.toggleMusic();
      CQ.updateMusicUI();
    };

    CQ.$("#volumeSlider").oninput = (e) => {
      CQ.Audio.setVolume(e.target.value);
    };

    // Preview 3 Tumpukan Kartu di bawah papan
    CQ.$("#deckQuestion").onclick = () => {
      const q = CQ.pickRandom(CQ.QUESTIONS);
      CQ.showInfoCard({
        cardClass: "card-q",
        badgeClass: "badge-blue",
        badgeText: "Preview • Kartu Pertanyaan",
        title: "Contoh Soal Koding",
        html: `${q.q}<br><br><span style="font-size:12.5px;color:#15518e"><b>Aturan:</b> Jika salah menjawab saat bermain, pion <b>mundur 3 langkah</b>.</span>`,
        btnText: "Tutup Preview",
      });
    };

    CQ.$("#deckBonus").onclick = () => {
      const b = CQ.pickRandom(CQ.BONUS);
      CQ.showInfoCard({
        cardClass: "card-bonus",
        badgeClass: "badge-yellow",
        badgeText: "Preview • Kartu Bonus",
        title: b.t,
        bigEmoji: b.e,
        html: `${b.desc}<br><br><span style="font-size:12.5px;color:#8c5300"><b>Aturan:</b> Didapat saat mendarat di kotak bintang bertanda bonus!</span>`,
        btnText: "Tutup Preview",
      });
    };

    CQ.$("#deckMateri").onclick = () => {
      const m = CQ.pickRandom(CQ.MATERI);
      CQ.showInfoCard({
        cardClass: "card-materi",
        badgeClass: "badge-red",
        badgeText: "Preview • Kartu Materi",
        title: m.t,
        html: `${m.txt}<br><br><span style="font-size:12.5px;color:#9c241b"><b>Aturan:</b> Setelah membaca materi akan muncul kuis cepat. Salah = <b>mundur 2 langkah</b>.</span>`,
        btnText: "Tutup Preview",
      });
    };
  }

  /* ===== ANIMASI PEMBUKA (SPLASH -> KARTU PERATURAN) ===== */
  function runSplashIntro() {
    const splash = CQ.$("#splashScreen");
    let finished = false;

    const proceed = () => {
      if (finished) return;
      finished = true;
      splash.classList.add("hide");
      setTimeout(() => {
        splash.style.display = "none";
        CQ.showRulesModal({ isOpening: true });
      }, 480);
    };

    CQ.$("#skipSplashBtn").onclick = () => {
      CQ.Audio.unlock();
      CQ.Audio.sfxClick();
      proceed();
    };

    setTimeout(proceed, 2900);
  }

  /* ===== INISIALISASI ===== */
  window.addEventListener("DOMContentLoaded", () => {
    CQ.renderDecorations();
    CQ.buildBoard();
    CQ.updateMusicUI();
    bindEvents();
    runSplashIntro();
  });
})(window.CodeQuest);
