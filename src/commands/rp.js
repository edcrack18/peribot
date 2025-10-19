const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserProfile, updateUserProfile } = require('../utils/database');
const { getRandomResponse, getPeridotReaction } = require('../utils/peridot');
const { calculateDamage, checkLevelUp, getRandomEnemy } = require('../utils/combat');
const { getRandomItem, getRarityEmoji } = require('../utils/items');
const { startBattle, getBattle, updateBattle, endBattle, hasBattle } = require('../utils/combat-state');

const cooldowns = new Map();

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rp')
    .setDescription('Perform a roleplaying action')
    .addSubcommand(subcommand =>
      subcommand
        .setName('attack')
        .setDescription('Attack the enemy or start a new battle')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('defend')
        .setDescription('Take a defensive stance to reduce damage and restore energy')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('explore')
        .setDescription('Explore the area for items and resources (must not be in combat)')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('rest')
        .setDescription('Rest to restore health and energy (ends current battle)')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('flee')
        .setDescription('Flee from the current battle')
    ),
  
  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const user = getUserProfile(interaction.user.id);
    
    if (user.health <= 0 && subcommand !== 'rest') {
      await interaction.reply({
        content: `${getPeridotReaction('greetings')} You're poofed! Use \`/rp rest\` to recover!`,
        ephemeral: true
      });
      return;
    }
    
    switch (subcommand) {
      case 'attack':
        await handleAttack(interaction, user);
        break;
      case 'defend':
        await handleDefend(interaction, user);
        break;
      case 'explore':
        await handleExplore(interaction, user);
        break;
      case 'rest':
        await handleRest(interaction, user);
        break;
      case 'flee':
        await handleFlee(interaction, user);
        break;
    }
  }
};

async function handleAttack(interaction, user) {
  const energyCost = 20;
  
  if (user.energy < energyCost) {
    await interaction.reply({
      content: getPeridotReaction('no_energy'),
      ephemeral: true
    });
    return;
  }
  
  user.energy -= energyCost;
  
  let battle = getBattle(user.id);
  let isNewBattle = false;
  
  if (!battle) {
    const enemy = getRandomEnemy(user.level);
    startBattle(user.id, enemy);
    battle = getBattle(user.id);
    isNewBattle = true;
  }
  
  const enemy = battle.enemy;
  
  const playerAttack = calculateDamage(user, enemy);
  enemy.health -= playerAttack.damage;
  
  let resultMessage = '';
  
  if (isNewBattle) {
    resultMessage += `⚔️ **Combat Initiated!**\n\n`;
    resultMessage += `You encountered a **${enemy.name}** (Lvl ${enemy.level})!\n`;
    resultMessage += `Enemy Health: ${enemy.health + playerAttack.damage}/${enemy.health + playerAttack.damage}\n\n`;
  }
  
  resultMessage += `**Your Turn:**\n`;
  
  if (playerAttack.isCritical) {
    resultMessage += `${getPeridotReaction('critical_hit')}\n`;
  }
  
  resultMessage += `💥 You dealt **${playerAttack.damage}** damage!\n`;
  resultMessage += `Enemy Health: ${Math.max(0, enemy.health)}/${enemy.health + playerAttack.damage}\n`;
  
  let victory = false;
  let defeat = false;
  
  if (enemy.health <= 0) {
    victory = true;
    resultMessage += `\n🎉 **Victory!** ${getRandomResponse('victory')}\n\n`;
    
    user.xp += enemy.xpReward;
    user.gems += enemy.gemsReward;
    user.wins += 1;
    
    resultMessage += `**Rewards:**\n`;
    resultMessage += `✨ +${enemy.xpReward} XP\n`;
    resultMessage += `💎 +${enemy.gemsReward} Gems\n`;
    
    if (checkLevelUp(user)) {
      resultMessage += `\n🌟 **LEVEL UP!** ${getRandomResponse('levelUp')}\n`;
      resultMessage += `You are now level ${user.level}!\n`;
      resultMessage += `Stats increased: +20 HP, +10 Energy, +3 ATK, +2 DEF`;
    }
    
    endBattle(user.id);
  } else {
    const enemyAttack = calculateDamage(enemy, user);
    user.health = Math.max(0, user.health - enemyAttack.damage);
    
    resultMessage += `\n**Enemy Turn:**\n`;
    resultMessage += `🗡️ The ${enemy.name} counterattacks!\n`;
    resultMessage += `💢 You took **${enemyAttack.damage}** damage!\n`;
    
    if (user.health <= 0) {
      defeat = true;
      user.losses += 1;
      resultMessage += `\n💀 **Defeated!** ${getRandomResponse('defeat')}\n`;
      resultMessage += `Use \`/rp rest\` to recover!`;
      endBattle(user.id);
    } else {
      resultMessage += `\n💡 **Choose your next action:** Use \`/rp attack\`, \`/rp defend\`, or \`/rp flee\``;
      
      if (user.health < user.maxHealth * 0.3) {
        resultMessage += `\n⚠️ ${getRandomResponse('lowHealth')}`;
      }
      
      battle.turn += 1;
      updateBattle(user.id, { enemy, turn: battle.turn });
    }
  }
  
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor(victory ? '#00FF00' : defeat ? '#FF0000' : '#FFA500')
    .setTitle(victory ? '⚔️ Victory!' : defeat ? '💀 Defeat' : `⚔️ Combat - Turn ${battle.turn}`)
    .setDescription(resultMessage)
    .addFields(
      { name: '❤️ Your Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Your Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setFooter({ text: victory || defeat ? 'Battle ended' : 'Combat continues...' })
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleDefend(interaction, user) {
  const battle = getBattle(user.id);
  
  if (!battle) {
    await interaction.reply({
      content: "You're not in combat! Use `/rp attack` to start a battle, or `/rp explore` to find items.",
      ephemeral: true
    });
    return;
  }
  
  const energyRestore = 30;
  user.energy = Math.min(user.maxEnergy, user.energy + energyRestore);
  
  const enemy = battle.enemy;
  
  let resultMessage = `**Your Turn:**\n`;
  resultMessage += `🛡️ You take a defensive stance!\n`;
  resultMessage += `⚡ Restored **${energyRestore}** energy!\n`;
  
  const enemyAttack = calculateDamage(enemy, user);
  const reducedDamage = Math.floor(enemyAttack.damage * 0.5);
  user.health = Math.max(0, user.health - reducedDamage);
  
  resultMessage += `\n**Enemy Turn:**\n`;
  resultMessage += `🗡️ The ${enemy.name} attacks!\n`;
  resultMessage += `🛡️ Your defense absorbed half the damage!\n`;
  resultMessage += `💢 You took **${reducedDamage}** damage (reduced from ${enemyAttack.damage})!\n`;
  
  let defeat = false;
  
  if (user.health <= 0) {
    defeat = true;
    user.losses += 1;
    resultMessage += `\n💀 **Defeated!** ${getRandomResponse('defeat')}\n`;
    resultMessage += `Use \`/rp rest\` to recover!`;
    endBattle(user.id);
  } else {
    resultMessage += `\n💡 **Choose your next action:** Use \`/rp attack\`, \`/rp defend\`, or \`/rp flee\``;
    battle.turn += 1;
    updateBattle(user.id, { turn: battle.turn });
  }
  
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor(defeat ? '#FF0000' : '#0099FF')
    .setTitle(defeat ? '💀 Defeat' : `🛡️ Defend - Turn ${battle.turn}`)
    .setDescription(resultMessage)
    .addFields(
      { name: '❤️ Your Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Your Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true },
      { name: '👹 Enemy Health', value: `${enemy.health}`, inline: true }
    )
    .setFooter({ text: defeat ? 'Battle ended' : 'Combat continues...' })
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleExplore(interaction, user) {
  const cooldownKey = `explore-${user.id}`;
  const cooldownTime = 60000;
  
  if (cooldowns.has(cooldownKey)) {
    const expirationTime = cooldowns.get(cooldownKey);
    const timeLeft = Math.ceil((expirationTime - Date.now()) / 1000);
    
    await interaction.reply({
      content: `Patience, clod! You can explore again in **${timeLeft}** seconds. Even I need time to recalibrate my scanners!`,
      ephemeral: true
    });
    return;
  }
  
  if (hasBattle(user.id)) {
    await interaction.reply({
      content: "You can't explore while in combat! Use `/rp flee` to escape first, or finish the battle.",
      ephemeral: true
    });
    return;
  }
  
  const energyCost = 15;
  
  if (user.energy < energyCost) {
    await interaction.reply({
      content: getPeridotReaction('no_energy'),
      ephemeral: true
    });
    return;
  }
  
  user.energy -= energyCost;
  
  const item = getRandomItem();
  
  if (user.inventory.length >= 50) {
    await interaction.reply({
      content: getPeridotReaction('inventory_full'),
      ephemeral: true
    });
    return;
  }
  
  user.inventory.push(item);
  updateUserProfile(user.id, user);
  
  cooldowns.set(cooldownKey, Date.now() + cooldownTime);
  setTimeout(() => cooldowns.delete(cooldownKey), cooldownTime);
  
  let message = `${getRandomResponse('exploration')}\n\n`;
  message += `🔍 You discovered: ${getRarityEmoji(item.rarity)} **${item.name}**\n`;
  message += `Rarity: ${item.rarity.toUpperCase()}\n`;
  message += `Value: ${item.value} gems\n`;
  
  if (item.effect) {
    message += `Effect: ${item.effect.type}\n`;
  }
  
  if (item.rarity === 'legendary') {
    message += `\n${getPeridotReaction('item_rare')}`;
  } else {
    message += `\n${getRandomResponse('itemFound')}`;
  }
  
  const embed = new EmbedBuilder()
    .setColor('#FFD700')
    .setTitle('🗺️ Exploration')
    .setDescription(message)
    .addFields(
      { name: '🎒 Inventory', value: `${user.inventory.length}/50 items`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleRest(interaction, user) {
  const cooldownKey = `rest-${user.id}`;
  const cooldownTime = 60000;
  
  if (cooldowns.has(cooldownKey)) {
    const expirationTime = cooldowns.get(cooldownKey);
    const timeLeft = Math.ceil((expirationTime - Date.now()) / 1000);
    
    await interaction.reply({
      content: `Hold on, clod! You just rested. You can rest again in **${timeLeft}** seconds. My systems require proper cooldown periods!`,
      ephemeral: true
    });
    return;
  }
  
  const battle = getBattle(user.id);
  
  let message = '';
  
  if (battle) {
    message += `⚠️ You fled from the ${battle.enemy.name}!\n\n`;
    endBattle(user.id);
  }
  
  const healthRestore = Math.floor(user.maxHealth * 0.5);
  const energyRestore = user.maxEnergy;
  
  user.health = Math.min(user.maxHealth, user.health + healthRestore);
  user.energy = energyRestore;
  
  updateUserProfile(user.id, user);
  
  cooldowns.set(cooldownKey, Date.now() + cooldownTime);
  setTimeout(() => cooldowns.delete(cooldownKey), cooldownTime);
  
  message += `You take a break and recover your strength.\n\n`;
  message += `❤️ Restored **${healthRestore}** health!\n`;
  message += `⚡ Fully restored energy!\n\n`;
  message += `"Fine, I suppose even I need maintenance sometimes..."`;
  
  const embed = new EmbedBuilder()
    .setColor('#00FF00')
    .setTitle('💤 Resting')
    .setDescription(message)
    .addFields(
      { name: '❤️ Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleFlee(interaction, user) {
  const battle = getBattle(user.id);
  
  if (!battle) {
    await interaction.reply({
      content: "You're not in combat! There's nothing to flee from.",
      ephemeral: true
    });
    return;
  }
  
  endBattle(user.id);
  
  const embed = new EmbedBuilder()
    .setColor('#FFAA00')
    .setTitle('🏃 Fled from Battle')
    .setDescription(`You successfully escaped from the ${battle.enemy.name}!\n\n"Strategic retreat! A wise choice for preserving one's form!"`)
    .addFields(
      { name: '❤️ Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}
