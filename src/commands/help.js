const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getRandomResponse } = require('../utils/peridot');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Learn how to use the Peridot bot'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setTitle('🤖 Peridot Bot Commands')
      .setDescription(`${getRandomResponse('greetings')}\n\nHere are my functions, organized for maximum efficiency!`)
      .addFields(
        {
          name: '⚔️ Roleplaying Commands',
          value: '`/rp attack` - Start battle or attack enemy (turn-based)\n' +
                 '`/rp defend` - Block damage & restore energy in combat\n' +
                 '`/rp explore` - Search for items (not in combat)\n' +
                 '`/rp flee` - Escape from current battle\n' +
                 '`/rp rest` - Restore health and energy (ends battle)',
          inline: false
        },
        {
          name: '👤 Profile & Stats',
          value: '`/profile` - View your stats\n' +
                 '`/profile @user` - View another user\'s stats\n' +
                 '`/leaderboard` - See top players',
          inline: false
        },
        {
          name: '🎒 Inventory Management',
          value: '`/inventory view` - See your items\n' +
                 '`/inventory use <slot>` - Use an item\n' +
                 '`/inventory sell <slot>` - Sell an item',
          inline: false
        },
        {
          name: '📊 Stats Explained',
          value: '**Level** - Your overall progress\n' +
                 '**XP** - Experience points for leveling\n' +
                 '**Health** - Your hit points in combat\n' +
                 '**Energy** - Required for actions\n' +
                 '**Attack/Defense** - Combat effectiveness\n' +
                 '**Gems** - Currency for trading',
          inline: false
        },
        {
          name: '💡 Tips',
          value: '• Combat is turn-based - you and enemy alternate\n' +
                 '• Attack costs 20 energy, explore costs 15\n' +
                 '• Defend reduces damage by 50% and restores energy\n' +
                 '• Flee if a battle is too tough\n' +
                 '• Can\'t explore during combat\n' +
                 '• Level up to face stronger enemies!',
          inline: false
        }
      )
      .setFooter({ text: 'Now get to work, clod!' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
