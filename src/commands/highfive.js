const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { fetchGif } = require('../utils/tenor');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('highfive')
    .setDescription('Give someone a high five!')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to high five')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const gifUrl = await fetchGif('Steven Universe high five');
    
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** high fives themselves! A little awkward, but we support it!`;
      } else {
        description = `**${interaction.user.username}** gives **${target.username}** a high five! ✋`;
      }
    } else {
      description = `**${interaction.user.username}** puts their hand up for a high five! Don't leave them hanging!`;
    }
    
    const embed = new EmbedBuilder()
      .setColor('#4ECDC4')
      .setDescription(description)
      .setTimestamp();
    
    if (gifUrl) {
      embed.setImage(gifUrl);
    } else {
      embed.setFooter({ text: '✋ High five! ✋' });
    }
    
    await interaction.reply({ embeds: [embed] });
  }
};
