const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserProfile } = require('../utils/database');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('profile')
    .setDescription('View your roleplaying profile and stats')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('View another user\'s profile')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const targetUser = interaction.options.getUser('user') || interaction.user;
    const profile = getUserProfile(targetUser.id);
    
    const xpNeeded = profile.level * 100;
    const xpProgress = (profile.xp / xpNeeded * 100).toFixed(1);
    
    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle(`${targetUser.username}'s Profile`)
      .setThumbnail(targetUser.displayAvatarURL())
      .addFields(
        { name: '⭐ Level', value: `${profile.level}`, inline: true },
        { name: '✨ XP', value: `${profile.xp}/${xpNeeded} (${xpProgress}%)`, inline: true },
        { name: '💎 Gems', value: `${profile.gems}`, inline: true },
        { name: '❤️ Health', value: `${profile.health}/${profile.maxHealth}`, inline: true },
        { name: '⚡ Energy', value: `${profile.energy}/${profile.maxEnergy}`, inline: true },
        { name: '📊 Stats', value: `ATK: ${profile.attack} | DEF: ${profile.defense}`, inline: true },
        { name: '🏆 Record', value: `Wins: ${profile.wins} | Losses: ${profile.losses}`, inline: false },
        { name: '🎒 Inventory', value: `${profile.inventory.length} items`, inline: true }
      )
      .setFooter({ text: 'Keep roleplaying to level up!' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
