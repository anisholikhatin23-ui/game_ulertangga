/* =====================================================================
   UI/MODALS.JS — Kartu Peraturan, Setup Pemain, Kartu Pertanyaan/Materi/Bonus & Menang
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  function openModal(html, cardClass = "") {
    const overlay = CQ.$("#modalOverlay");
    const card = CQ.$("#modalCard");
    card.className = `modal-card ${cardClass}`;
    card.innerHTML = html;
    overlay.classList.add("show");
    overlay.setAttribute("aria-hidden", "false");
    return card;
  }

  function closeModal() {
    const overlay = CQ.$("#modalOverlay");
    overlay.classList.remove("show");
    overlay.setAttribute("aria-hidden", "true");
  }

  CQ.closeModal = closeModal;

  /**
   * 1. KARTU PERATURAN & CARA BERMAIN (muncul pertama kali sebelum game!)
   */
  CQ.showRulesModal = ({ isOpening = false } = {}) => {
    CQ.Audio.sfxCard();
    const rulesHTML = CQ.RULES_LIST.map(
      (r) => `
        <div class="rule-tile ${r.tone}">
          <div class="rule-icon">${r.icon}</div>
          <div>
            <h4>${r.title}</h4>
            <p>${r.text}</p>
          </div>
        </div>
      `
    ).join("");

    const card = openModal(
      `
        <span class="card-badge badge-navy">📜 Kartu Peraturan CodeQuest</span>
        <h2 class="modal-title">Aturan &amp; Cara Bermain</h2>
        <div class="rules-intro">
          Konsep permainan memadukan <b>Ular Tangga</b> klasik dengan <b>Kartu ala Monopoli</b> bertema petualangan koding!
        </div>
        <div class="rules-grid">${rulesHTML}</div>
        <div class="modal-footer">
          ${
            isOpening
              ? `<button type="button" class="btn-primary" id="rulesNextBtn">Lanjut Pilih Pemain →</button>`
              : `<button type="button" class="btn-primary" id="rulesCloseBtn">Mengerti! Kembali ke Game</button>`
          }
        </div>
      `,
      "card-rules"
    );

    if (isOpening) {
      CQ.$("#rulesNextBtn", card).onclick = () => {
        CQ.Audio.sfxClick();
        CQ.showSetupModal();
      };
    } else {
      CQ.$("#rulesCloseBtn", card).onclick = () => {
        CQ.Audio.sfxClick();
        closeModal();
      };
    }
  };

  /**
   * 2. SETUP PEMAIN (pilih 2–4 pemain & isi nama + preview pion 3D klasik)
   */
  CQ.showSetupModal = () => {
    let selectedCount = 2;

    const card = openModal(
      `
        <span class="card-badge badge-yellow">🎮 Persiapan Pemain</span>
        <h2 class="modal-title">Siapa Saja yang Ikut?</h2>
        <div class="setup-group">
          <span class="setup-label">Pilih jumlah pemain:</span>
          <div class="count-pills">
            <button type="button" class="count-pill selected" data-n="2">2 Pemain</button>
            <button type="button" class="count-pill" data-n="3">3 Pemain</button>
            <button type="button" class="count-pill" data-n="4">4 Pemain</button>
          </div>
        </div>
        <div class="setup-group">
          <span class="setup-label">Nama &amp; warna pion klasik:</span>
          <div id="setupInputs" class="player-inputs"></div>
        </div>
        <div class="modal-footer">
          <button type="button" class="btn-secondary" id="backToRulesBtn">← Peraturan</button>
          <button type="button" class="btn-primary" id="startGameBtn">🚀 Mulai Petualangan!</button>
        </div>
      `,
      "card-setup"
    );

    const renderInputs = () => {
      const box = CQ.$("#setupInputs", card);
      const oldValues = CQ.$$("input", box).map((i) => i.value);
      box.innerHTML = Array.from({ length: selectedCount }, (_, i) => {
        const col = CQ.PLAYER_COLORS[i];
        const val = oldValues[i] || `Pemain ${i + 1}`;
        return `
          <div class="player-input-row">
            <div style="width:28px;height:32px;flex-shrink:0">${CQ.createPawnSVG(col, `setup_${i}`)}</div>
            <input type="text" maxlength="16" value="${val}" placeholder="Nama Pemain ${i + 1}">
            <span style="font-size:11px;font-weight:900;color:${col.dark}">${col.name}</span>
          </div>
        `;
      }).join("");
    };

    CQ.$$(".count-pill", card).forEach((btn) => {
      btn.onclick = () => {
        CQ.Audio.sfxClick();
        selectedCount = Number(btn.dataset.n);
        CQ.$$(".count-pill", card).forEach((b) => b.classList.toggle("selected", b === btn));
        renderInputs();
      };
    });

    CQ.$("#backToRulesBtn", card).onclick = () => {
      CQ.Audio.sfxClick();
      CQ.showRulesModal({ isOpening: true });
    };

    CQ.$("#startGameBtn", card).onclick = () => {
      const names = CQ.$$("#setupInputs input", card).map((el) => el.value);
      CQ.Audio.unlock();
      CQ.Audio.sfxCorrect();
      closeModal();
      CQ.startGame(names);
    };

    renderInputs();
  };

  /**
   * 3. KARTU KUIS (Pertanyaan Biru, Soal Langsung, atau Kuis Materi)
   * Mengembalikan Promise<boolean> (true jika benar, false jika salah).
   */
  CQ.showQuizCard = ({ cardClass, badgeClass, badgeText, title, html, penaltyText, options, correct }) => {
    CQ.Audio.sfxCard();
    const letters = ["A", "B", "C", "D"];

    return new Promise((resolve) => {
      const order = CQ.shuffle(options.map((_, i) => i));
      const optsHTML = order
        .map(
          (origIdx, pos) => `
            <button type="button" class="opt-btn" data-idx="${origIdx}">
              <span class="opt-letter">${letters[pos]}</span>
              <span>${options[origIdx]}</span>
            </button>
          `
        )
        .join("");

      const card = openModal(
        `
          <span class="card-badge ${badgeClass}">${badgeText}</span>
          <h2 class="modal-title">${title}</h2>
          <div class="modal-body">
            <div>${html}</div>
            ${penaltyText ? `<div class="modal-penalty-note">⚠️ ${penaltyText}</div>` : ""}
          </div>
          <div class="options-list">${optsHTML}</div>
        `,
        cardClass
      );

      const buttons = CQ.$$(".opt-btn", card);
      buttons.forEach((btn) => {
        btn.onclick = async () => {
          buttons.forEach((b) => (b.disabled = true));
          const chosen = Number(btn.dataset.idx);
          const isCorrect = chosen === correct;

          if (isCorrect) {
            btn.classList.add("correct");
            CQ.Audio.sfxCorrect();
          } else {
            btn.classList.add("wrong");
            CQ.Audio.sfxWrong();
            const rightBtn = buttons.find((b) => Number(b.dataset.idx) === correct);
            if (rightBtn) rightBtn.classList.add("correct");
          }

          await CQ.sleep(1150);
          closeModal();
          resolve(isCorrect);
        };
      });
    });
  };

  /**
   * 4. KARTU INFORMASI (Materi, Bonus, Tantangan, Istirahat)
   */
  CQ.showInfoCard = ({ cardClass, badgeClass, badgeText, title, bigEmoji = "", html, btnText = "Lanjut!" }) => {
    CQ.Audio.sfxCard();
    return new Promise((resolve) => {
      const card = openModal(
        `
          <span class="card-badge ${badgeClass}">${badgeText}</span>
          <h2 class="modal-title">${title}</h2>
          ${bigEmoji ? `<div class="bonus-big-icon">${bigEmoji}</div>` : ""}
          <div class="modal-body">${html}</div>
          <div class="modal-footer">
            <button type="button" class="btn-primary" id="infoOkBtn">${btnText}</button>
          </div>
        `,
        cardClass
      );
      CQ.$("#infoOkBtn", card).onclick = () => {
        CQ.Audio.sfxClick();
        closeModal();
        resolve();
      };
    });
  };

  /**
   * 5. MODAL KEMENANGAN
   */
  CQ.showWinModal = (winner) => {
    CQ.Audio.sfxWin();
    CQ.launchConfetti(5000);
    const card = openModal(
      `
        <div class="win-trophy">🏆</div>
        <span class="card-badge badge-green">FINISH • KOTAK 100</span>
        <h2 class="modal-title">Selamat, ${winner.name}!</h2>
        <div class="modal-body">
          Kamu berhasil mencapai <b>Sekolah FINISH</b> dan menamatkan petualangan koding <b>CodeQuest</b>!<br>
          <div style="margin-top:10px;font-weight:900;color:#24448f">
            ⭐ Bintang terkumpul: ${winner.starsCollected}
          </div>
        </div>
        <div class="modal-footer center">
          <button type="button" class="btn-primary" id="playAgainBtn">🔄 Main Lagi</button>
        </div>
      `,
      "card-win"
    );

    CQ.$("#playAgainBtn", card).onclick = () => {
      CQ.Audio.sfxClick();
      closeModal();
      CQ.showSetupModal();
    };
  };
})(window.CodeQuest);
