const items = {
  common: [
    { id: 'scrap_metal', name: 'Scrap Metal', rarity: 'common', value: 5, effect: null },
    { id: 'broken_wire', name: 'Broken Wire', rarity: 'common', value: 3, effect: null },
    { id: 'old_battery', name: 'Old Battery', rarity: 'common', value: 8, effect: null },
    { id: 'rusty_bolt', name: 'Rusty Bolt', rarity: 'common', value: 4, effect: null }
  ],
  
  uncommon: [
    { id: 'gem_shard', name: 'Gem Shard', rarity: 'uncommon', value: 15, effect: { type: 'heal', amount: 30 } },
    { id: 'energy_cell', name: 'Energy Cell', rarity: 'uncommon', value: 20, effect: { type: 'energy', amount: 40 } },
    { id: 'tech_component', name: 'Tech Component', rarity: 'uncommon', value: 25, effect: null },
    { id: 'crystal_fragment', name: 'Crystal Fragment', rarity: 'uncommon', value: 18, effect: null }
  ],
  
  rare: [
    { id: 'limb_enhancer', name: 'Limb Enhancer', rarity: 'rare', value: 50, effect: { type: 'attack_boost', amount: 5, duration: 3 } },
    { id: 'gem_destabilizer', name: 'Gem Destabilizer', rarity: 'rare', value: 75, effect: { type: 'damage', amount: 50 } },
    { id: 'warp_pad_fragment', name: 'Warp Pad Fragment', rarity: 'rare', value: 60, effect: null },
    { id: 'robonoid_core', name: 'Robonoid Core', rarity: 'rare', value: 80, effect: { type: 'defense_boost', amount: 3, duration: 3 } }
  ],
  
  legendary: [
    { id: 'diamond_essence', name: 'Diamond Essence', rarity: 'legendary', value: 200, effect: { type: 'full_heal', amount: 0 } },
    { id: 'yellow_diamond_tech', name: 'Yellow Diamond Tech', rarity: 'legendary', value: 250, effect: { type: 'level_up', amount: 0 } },
    { id: 'homeworld_beacon', name: 'Homeworld Beacon', rarity: 'legendary', value: 300, effect: null }
  ]
};

function getRandomItem(luck = 1) {
  const roll = Math.random() * 100;
  
  let rarity;
  if (roll < 50) rarity = 'common';
  else if (roll < 80) rarity = 'uncommon';
  else if (roll < 95) rarity = 'rare';
  else rarity = 'legendary';
  
  const itemPool = items[rarity];
  const item = itemPool[Math.floor(Math.random() * itemPool.length)];
  
  return { ...item };
}

function getRarityEmoji(rarity) {
  const emojis = {
    common: '⚪',
    uncommon: '🟢',
    rare: '🔵',
    legendary: '🟡'
  };
  return emojis[rarity] || '⚪';
}

function useItem(item, user) {
  if (!item.effect) {
    return { success: false, message: "This item has no usable effect!" };
  }
  
  const { type, amount } = item.effect;
  
  switch (type) {
    case 'heal':
      const healAmount = Math.min(amount, user.maxHealth - user.health);
      user.health += healAmount;
      return { success: true, message: `Healed ${healAmount} HP!`, user };
      
    case 'energy':
      const energyAmount = Math.min(amount, user.maxEnergy - user.energy);
      user.energy += energyAmount;
      return { success: true, message: `Restored ${energyAmount} energy!`, user };
      
    case 'full_heal':
      user.health = user.maxHealth;
      user.energy = user.maxEnergy;
      return { success: true, message: `Fully restored health and energy!`, user };
      
    case 'attack_boost':
      return { success: true, message: `Attack boosted by ${amount} for ${item.effect.duration} turns!`, boost: { stat: 'attack', amount, duration: item.effect.duration } };
      
    case 'defense_boost':
      return { success: true, message: `Defense boosted by ${amount} for ${item.effect.duration} turns!`, boost: { stat: 'defense', amount, duration: item.effect.duration } };
      
    default:
      return { success: false, message: "Unknown item effect!" };
  }
}

function getItemById(itemId) {
  for (const rarity in items) {
    const item = items[rarity].find(i => i.id === itemId);
    if (item) return { ...item };
  }
  return null;
}

module.exports = {
  getRandomItem,
  getRarityEmoji,
  useItem,
  getItemById,
  items
};
