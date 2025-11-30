const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const gifs = require('../../data/actionGifs.js'); // update path if needed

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

    // Get gif list from actionGifs.js
    const list = gifs.pat;
    const gif = list[Math.floor(Math.random() * list.length)];

    let description;

    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** pats their own head! Self-comfort levels rising 💚`;
      } else {
        description = `**${interaction.user.username}** gently pats **${target.username}** on the head! *pat pat* 🤗`;
      }
    } else {
      description = `**${interaction.user.username}** offers headpats to everyone! Line up, organics!`;
    }

    const embed = new EmbedBuilder()
      .setColor('#FFB6C1')
      .setDescription(description)
      .setImage(gif)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
