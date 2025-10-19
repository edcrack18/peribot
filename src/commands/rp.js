const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserProfile, updateUserProfile } = require('../utils/database');
const { getRandomResponse, getPeridotReaction } = require('../utils/peridot');
const { calculateDamage, applyDamage, useEnergy, restoreEnergy, checkLevelUp, getRandomEnemy } = require('../utils/combat');
const { getRandomItem, getRarityEmoji } = require('../utils/items');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('rp')
    .setDescription('Perform a roleplaying action')
    .addSubcommand(subcommand =>
      subcommand
        .setName('attack')
        .setDescription('Attack a random enemy')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('defend')
        .setDescription('Take a defensive stance and restore energy')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('explore')
        .setDescription('Explore the area for items and resources')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('rest')
        .setDescription('Rest to restore health and energy')
    ),
  
  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const user = getUserProfile(interaction.user.id);
    
    if (user.health <= 0) {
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
  
  const enemy = getRandomEnemy(user.level);
  
  const playerAttack = calculateDamage(user, enemy);
  enemy.health -= playerAttack.damage;
  
  let resultMessage = `⚔️ **Combat Initiated!**\n\n`;
  resultMessage += `You encountered a **${enemy.name}** (Lvl ${enemy.level})!\n\n`;
  
  if (playerAttack.isCritical) {
    resultMessage += `${getPeridotReaction('critical_hit')}\n`;
  }
  
  resultMessage += `💥 You dealt **${playerAttack.damage}** damage!\n`;
  
  let victory = false;
  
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
  } else {
    const enemyAttack = calculateDamage(enemy, user);
    user.health = Math.max(0, user.health - enemyAttack.damage);
    
    resultMessage += `\n🗡️ The ${enemy.name} counterattacks!\n`;
    resultMessage += `💢 You took **${enemyAttack.damage}** damage!\n`;
    
    if (user.health <= 0) {
      user.losses += 1;
      resultMessage += `\n💀 **Defeated!** ${getRandomResponse('defeat')}\n`;
      resultMessage += `Use \`/rp rest\` to recover!`;
    } else if (user.health < user.maxHealth * 0.3) {
      resultMessage += `\n${getRandomResponse('lowHealth')}`;
    }
  }
  
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor(victory ? '#00FF00' : '#FF0000')
    .setTitle(victory ? '⚔️ Victory!' : '⚔️ Combat')
    .setDescription(resultMessage)
    .addFields(
      { name: '❤️ Your Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Your Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setFooter({ text: 'Use /rp to continue your adventure!' })
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleDefend(interaction, user) {
  const energyRestore = 30;
  user.energy = Math.min(user.maxEnergy, user.energy + energyRestore);
  
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor('#0099FF')
    .setTitle('🛡️ Defensive Stance')
    .setDescription(`${getRandomResponse('greetings')}\n\nYou take a defensive position and catch your breath.\n\n⚡ Restored **${energyRestore}** energy!`)
    .addFields(
      { name: '❤️ Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleExplore(interaction, user) {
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
  const healthRestore = Math.floor(user.maxHealth * 0.5);
  const energyRestore = user.maxEnergy;
  
  user.health = Math.min(user.maxHealth, user.health + healthRestore);
  user.energy = energyRestore;
  
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor('#00FF00')
    .setTitle('💤 Resting')
    .setDescription(`You take a break and recover your strength.\n\n❤️ Restored **${healthRestore}** health!\n⚡ Fully restored energy!\n\n"Fine, I suppose even I need maintenance sometimes..."`)
    .addFields(
      { name: '❤️ Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}
