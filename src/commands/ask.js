const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Leer el prompt desde el txt
const promptBase = fs.readFileSync('./prompts/furry_prompt.txt', 'utf8');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ask')
    .setDescription('Haz una pregunta a la IA Gemini!')
    .addStringOption(option =>
      option.setName('pregunta')
        .setDescription('Tu pregunta')
        .setRequired(true)
    ),

  async execute(interaction) {
    await interaction.deferReply();

    const pregunta = interaction.options.getString('pregunta');
    const preguntaFinal = `${promptBase}\n\nUsuario pregunta: ${pregunta}`;

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      const result = await model.generateContent(preguntaFinal);
      const respuesta = result.response.text() || "No pude responder...";

      const embed = new EmbedBuilder()
        .setColor('#00FFCC')
        .setTitle('Peri:')
        .setDescription(respuesta.slice(0, 4000))
        .setTimestamp();

      await interaction.editReply({ embeds: [embed] });

    } catch (error) {
      console.error(error);
      await interaction.editReply('❌ Hubo un error, intenta más tarde.');
    }
  }
};
