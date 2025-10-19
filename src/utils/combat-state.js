const activeBattles = new Map();

function startBattle(userId, enemy) {
  activeBattles.set(userId, {
    enemy: { ...enemy },
    turn: 1,
    playerMoves: [],
    startTime: Date.now()
  });
}

function getBattle(userId) {
  return activeBattles.get(userId);
}

function updateBattle(userId, updates) {
  const battle = activeBattles.get(userId);
  if (battle) {
    activeBattles.set(userId, { ...battle, ...updates });
  }
}

function endBattle(userId) {
  activeBattles.delete(userId);
}

function hasBattle(userId) {
  return activeBattles.has(userId);
}

function clearInactiveBattles() {
  const now = Date.now();
  const timeout = 10 * 60 * 1000;
  
  for (const [userId, battle] of activeBattles.entries()) {
    if (now - battle.startTime > timeout) {
      activeBattles.delete(userId);
    }
  }
}

setInterval(clearInactiveBattles, 5 * 60 * 1000);

module.exports = {
  startBattle,
  getBattle,
  updateBattle,
  endBattle,
  hasBattle
};
