const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { fetchGif } = require('../utils/tenor');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('punch')
    .setDescription('Punch someone (playfully!)')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to punch')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const gifUrl = await fetchGif('Steven Universe punch');
    
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** punches themselves! That's... concerning.`;
      } else {
        description = `**${interaction.user.username}** punches **${target.username}**! 👊`;
      }
    } else {
      description = `**${interaction.user.username}** throws a punch into the air! Watch out!`;
    }
    
    const embed = new EmbedBuilder()
      .setColor('#FF6B6B')
      .setDescription(description)
      .setTimestamp();
    
    if (gifUrl) {
      embed.setImage(gifUrl);
    } else {
      embed.setFooter({ text: '👊 POW! 👊' });
    }
    
    await interaction.reply({ embeds: [embed] });
  }
};
