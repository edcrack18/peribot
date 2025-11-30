const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const gifs = require('../../data/actionGifs.js'); // IMPORTANT FIX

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

    // Select from your curated list
    const list = gifs.hug;
    const gif = list[Math.floor(Math.random() * list.length)];

    // Description logic
    let description;
    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** hugs themselves! Self-care is important! 💚`;
      } else {
        description = `**${interaction.user.username}** gives **${target.username}** a warm hug! 💚`;
      }
    } else {
      description = `**${interaction.user.username}** offers a big group hug to everyone! 💚`;
    }

    // Embed
    const embed = new EmbedBuilder()
      .setColor('#00FF00')
      .setDescription(description)
      .setImage(gif)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
