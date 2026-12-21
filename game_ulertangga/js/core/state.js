/* =====================================================================
   CORE/STATE.JS — State manajemen pemain, giliran, dek kartu teracak
   ===================================================================== */

window.CodeQuest = window.CodeQuest || {};

(function (CQ) {
  // Palet 4 warna pion klasik yang kontras & cerah
  CQ.PLAYER_COLORS = [
    { name: "Merah",  main: "#ef476f", light: "#ff8fa8", dark: "#b51d42", stroke: "#690c22" },
    { name: "Biru",   main: "#2a85f2", light: "#7cc2ff", dark: "#1752a3", stroke: "#0c2d5e" },
    { name: "Hijau",  main: "#20c96f", light: "#7af2b0", dark: "#128045", stroke: "#084725" },
    { name: "Kuning", main: "#ffc928", light: "#fff099", dark: "#c98b00", stroke: "#6b4700" },
  ];

  CQ.state = {
    players: [],
    turn: 0,
    busy: false,
    started: false,
    finished: false,
    qDeck: [],
    mDeck: [],
    bDeck: [],
  };

  CQ.resetDecks = () => {
    CQ.state.qDeck = CQ.shuffle(CQ.QUESTIONS || []);
    CQ.state.mDeck = CQ.shuffle(CQ.MATERI || []);
    CQ.state.bDeck = CQ.shuffle(CQ.BONUS || []);
  };

  CQ.drawQuestionCard = () => {
    if (!CQ.state.qDeck.length) CQ.state.qDeck = CQ.shuffle(CQ.QUESTIONS);
    return CQ.state.qDeck.pop();
  };

  CQ.drawMateriCard = () => {
    if (!CQ.state.mDeck.length) CQ.state.mDeck = CQ.shuffle(CQ.MATERI);
    return CQ.state.mDeck.pop();
  };

  CQ.drawBonusCard = () => {
    if (!CQ.state.bDeck.length) CQ.state.bDeck = CQ.shuffle(CQ.BONUS);
    return CQ.state.bDeck.pop();
  };

  CQ.getCurrentPlayer = () => CQ.state.players[CQ.state.turn] || null;

  CQ.initPlayers = (names) => {
    CQ.state.players = names.map((rawName, idx) => ({
      id: idx,
      name: (rawName || "").trim() || `Pemain ${idx + 1}`,
      color: CQ.PLAYER_COLORS[idx % CQ.PLAYER_COLORS.length],
      pos: 1,
      shield: false,
      extraTurn: false,
      starsCollected: 0,
      el: null,
    }));
    CQ.state.turn = 0;
    CQ.state.busy = false;
    CQ.state.started = true;
    CQ.state.finished = false;
    CQ.resetDecks();
  };
})(window.CodeQuest);
