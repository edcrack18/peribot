const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { fetchGif } = require('../utils/tenor');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bonk')
    .setDescription('Bonk someone on the head!')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to bonk')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const gifUrl = await fetchGif('anime bonk');
    
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** bonks themselves! Go to gem jail!`;
      } else {
        description = `**${interaction.user.username}** bonks **${target.username}** on the head! 🔨`;
      }
    } else {
      description = `**${interaction.user.username}** bonks the air! Someone needs a target!`;
    }
    
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setDescription(description)
      .setFooter({ text: 'BONK! Go to gem jail!' })
      .setTimestamp();
    
    if (gifUrl) {
      embed.setImage(gifUrl);
    }
    
    await interaction.reply({ embeds: [embed] });
  }
};
