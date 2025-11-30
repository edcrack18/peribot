const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const gifs = require('../../data/actionGifs.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('bonk')
    .setDescription('Bonk someone on the head!')
    .addUserOption(option =>
      option.setName('user')
        .setDescription('Who do you want to bonk?')
        .setRequired(false)
    ),

  async execute(interaction) {
    const target = interaction.options.getUser('user');

    // Pick a random GIF from your curated list
    const list = gifs.bonk;
    const gif = list[Math.floor(Math.random() * list.length)];

    // Choose description text
    let description;

    if (target) {
      if (target.id === interaction.user.id) {
        description = `💚 **${interaction.user.username}** bonks themselves! Go to gem jail!`;
      } else {
        description = `🔨 **${interaction.user.username}** bonks **${target.username}** on the head!`;
      }
    } else {
      description = `🔨 **${interaction.user.username}** swings the bonk hammer… and hits NOTHING!`;
    }

    // Build embed
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setDescription(description)
      .setImage(gif)
      .setFooter({ text: "BONK! Go to gem jail!" })
      .setTimestamp();

    await interaction.reply({ embeds: [embed] });
  }
};
