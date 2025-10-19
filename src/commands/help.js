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
          value: '`/rp attack` - Attack a random enemy\n' +
                 '`/rp defend` - Restore energy defensively\n' +
                 '`/rp explore` - Search for items\n' +
                 '`/rp rest` - Restore health and energy',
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
          value: '• Combat costs 20 energy, exploring costs 15\n' +
                 '• Rest when your health is low\n' +
                 '• Sell common items for gems\n' +
                 '• Use items strategically in tough fights\n' +
                 '• Level up to face stronger enemies!',
          inline: false
        }
      )
      .setFooter({ text: 'Now get to work, clod!' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
