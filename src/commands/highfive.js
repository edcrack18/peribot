const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const gifs = require('../../data/actionGifs.js');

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

    const list = gifs.highfive;
    const gif = list[Math.floor(Math.random() * list.length)];

    let description;

    if (target) {
      if (target.id === interaction.user.id) {
        description = `**${interaction.user.username}** high-fives themselves! A little awkward, but valid ✋😔`;
      } else {
        description = `**${interaction.user.username}** gives **${target.username}** a high five! ✋💥`;
      }
    } else {
      description = `**${interaction.user.username}** puts their hand up for a high five! Somebody slap it! ✋`;
    }

    const embed = new EmbedBuilder()
      .setColor('#4ECDC4')
      .setDescription(description)
      .setImage(gif)
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
