const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const { loadUserData, saveUserData } = require('./src/utils/database');

require('dotenv').config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
  ],
});

client.commands = new Collection();

const commandsPath = path.join(__dirname, 'src', 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
  const filePath = path.join(commandsPath, file);
  const command = require(filePath);

  if ('data' in command && 'execute' in command) {
    client.commands.set(command.data.name, command);
  }
}

// ▶️ FIX: Replace "ready" with "clientReady" to avoid the future deprecation
client.once('clientReady', () => {
  console.log(`✅ Peridot bot is online! Logged in as ${client.user.tag}`);
  console.log(`🤖 Serving ${client.guilds.cache.size} server(s)`);

  const statuses = [
    "with gem technology",
    "in the Kindergarten",
    "analyzing Earth's Wi-Fi",
    "installing limb enhancers",
    "fixing a warp pad",
    "studying organic life"
  ];

  let i = 0;

  client.user.setPresence({
    activities: [{ name: statuses[0], type: 4 }],
    status: 'online',
  });

  setInterval(() => {
    i = (i + 1) % statuses.length;
    const status = statuses[i];
    client.user.setPresence({
      activities: [{ name: status, type: 4 }],
      status: 'online',
    });
  }, 20000);
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const command = client.commands.get(interaction.commandName);

  if (!command) return;

  try {
    await command.execute(interaction);
  } catch (error) {
    console.error('Error executing command:', error);
    const errorMessage = '⚠️ Clod! There was an error executing this command!';

    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: errorMessage, ephemeral: true });
    } else {
      await interaction.reply({ content: errorMessage, ephemeral: true });
    }
  }
});

const token = process.env.DISCORD_BOT_TOKEN;

if (!token) {
  console.error('❌ ERROR: DISCORD_BOT_TOKEN is not set in environment variables!');
  console.error('Please add your Discord bot token as a secret named DISCORD_BOT_TOKEN');
  process.exit(1);
}

client.login(token);
