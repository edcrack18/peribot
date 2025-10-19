const { getPeridotReaction } = require('./peridot');

function calculateDamage(attacker, defender) {
  const baseDamage = attacker.attack;
  const defense = defender.defense;
  const variance = Math.random() * 0.3 + 0.85;
  
  const critChance = 0.15;
  const isCritical = Math.random() < critChance;
  
  let damage = Math.max(1, Math.floor((baseDamage - defense * 0.5) * variance));
  
  if (isCritical) {
    damage = Math.floor(damage * 2);
  }
  
  return {
    damage,
    isCritical,
    blocked: damage < baseDamage * 0.3
  };
}

function applyDamage(user, damage) {
  user.health = Math.max(0, user.health - damage);
  return user.health;
}

function heal(user, amount) {
  const healAmount = Math.min(amount, user.maxHealth - user.health);
  user.health = Math.min(user.maxHealth, user.health + healAmount);
  return healAmount;
}

function useEnergy(user, amount) {
  if (user.energy < amount) {
    return false;
  }
  user.energy -= amount;
  return true;
}

function restoreEnergy(user, amount) {
  user.energy = Math.min(user.maxEnergy, user.energy + amount);
  return user.energy;
}

function calculateXPGain(enemyLevel, playerLevel) {
  const baseXP = 20;
  const levelDiff = enemyLevel - playerLevel;
  const multiplier = 1 + (levelDiff * 0.1);
  return Math.max(10, Math.floor(baseXP * multiplier));
}

function checkLevelUp(user) {
  const xpNeeded = user.level * 100;
  
  if (user.xp >= xpNeeded) {
    user.xp -= xpNeeded;
    user.level += 1;
    user.maxHealth += 20;
    user.health = user.maxHealth;
    user.maxEnergy += 10;
    user.energy = user.maxEnergy;
    user.attack += 3;
    user.defense += 2;
    return true;
  }
  
  return false;
}

function getEnemies() {
  return [
    { name: "Wild Corrupted Gem", level: 1, health: 50, attack: 8, defense: 3, xpReward: 25, gemsReward: 10 },
    { name: "Rogue Robonoid", level: 2, health: 70, attack: 12, defense: 4, xpReward: 35, gemsReward: 15 },
    { name: "Cluster Prototype", level: 3, health: 100, attack: 15, defense: 6, xpReward: 50, gemsReward: 25 },
    { name: "Corrupted Quartz", level: 4, health: 120, attack: 18, defense: 8, xpReward: 70, gemsReward: 35 },
    { name: "Gem Mutant", level: 5, health: 150, attack: 22, defense: 10, xpReward: 100, gemsReward: 50 },
    { name: "Fusion Experiment", level: 6, health: 200, attack: 28, defense: 12, xpReward: 150, gemsReward: 75 }
  ];
}

function getRandomEnemy(playerLevel) {
  const enemies = getEnemies();
  const validEnemies = enemies.filter(e => e.level >= playerLevel - 1 && e.level <= playerLevel + 2);
  
  if (validEnemies.length === 0) {
    return enemies[Math.min(playerLevel - 1, enemies.length - 1)];
  }
  
  return validEnemies[Math.floor(Math.random() * validEnemies.length)];
}

module.exports = {
  calculateDamage,
  applyDamage,
  heal,
  useEnergy,
  restoreEnergy,
  calculateXPGain,
  checkLevelUp,
  getRandomEnemy,
  getEnemies
};
