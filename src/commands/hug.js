const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { fetchGif } = require('../utils/tenor');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('hug')
    .setDescription('Give someone a hug!')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to hug')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const gifUrl = await fetchGif('Steven Universe hug');
    
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** hugs themselves! Self-care is important!`;
      } else {
        description = `**${interaction.user.username}** hugs **${target.username}**! 💚`;
      }
    } else {
      description = `**${interaction.user.username}** offers a hug to everyone! Group hug!`;
    }
    
    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setDescription(description)
      .setTimestamp();
    
    if (gifUrl) {
      embed.setImage(gifUrl);
    } else {
      embed.setFooter({ text: '💚 *hugs* 💚' });
    }
    
    await interaction.reply({ embeds: [embed] });
  }
};
