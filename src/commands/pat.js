const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { fetchGif } = require('../utils/tenor');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('pat')
    .setDescription('Pat someone on the head!')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('The user to pat')
        .setRequired(false)
    ),
  
  async execute(interaction) {
    const target = interaction.options.getUser('user');
    const gifUrl = await fetchGif('anime headpat');
    
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** pats their own head! You're doing great!`;
      } else {
        description = `**${interaction.user.username}** gently pats **${target.username}** on the head! *pat pat* 🤗`;
      }
    } else {
      description = `**${interaction.user.username}** offers headpats to everyone! Who wants one?`;
    }
    
    const embed = new EmbedBuilder()
      .setColor('#FFB6C1')
      .setDescription(description)
      .setTimestamp();
    
    if (gifUrl) {
      embed.setImage(gifUrl);
    } else {
      embed.setFooter({ text: '*pat pat* 🤗' });
    }
    
    await interaction.reply({ embeds: [embed] });
  }
};
