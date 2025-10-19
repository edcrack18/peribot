const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getUserProfile, updateUserProfile } = require('../utils/database');
const { getRarityEmoji, useItem, getItemById } = require('../utils/items');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('inventory')
    .setDescription('View and manage your inventory')
    .addSubcommand(subcommand =>
      subcommand
        .setName('view')
        .setDescription('View your inventory')
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('use')
        .setDescription('Use an item from your inventory')
        .addIntegerOption(option =>
          option.setName('slot')
            .setDescription('The inventory slot number (1-50)')
            .setRequired(true)
            .setMinValue(1)
            .setMaxValue(50)
        )
    )
    .addSubcommand(subcommand =>
      subcommand
        .setName('sell')
        .setDescription('Sell an item for gems')
        .addIntegerOption(option =>
          option.setName('slot')
            .setDescription('The inventory slot number (1-50)')
            .setRequired(true)
            .setMinValue(1)
            .setMaxValue(50)
        )
    ),
  
  async execute(interaction) {
    const subcommand = interaction.options.getSubcommand();
    const user = getUserProfile(interaction.user.id);
    
    switch (subcommand) {
      case 'view':
        await handleView(interaction, user);
        break;
      case 'use':
        await handleUse(interaction, user);
        break;
      case 'sell':
        await handleSell(interaction, user);
        break;
    }
  }
};

async function handleView(interaction, user) {
  if (user.inventory.length === 0) {
    await interaction.reply({
      content: "Your inventory is empty! Use `/rp explore` to find items!",
      ephemeral: true
    });
    return;
  }
  
  const itemCounts = {};
  user.inventory.forEach(item => {
    const key = item.id;
    if (!itemCounts[key]) {
      itemCounts[key] = { item, count: 0 };
    }
    itemCounts[key].count++;
  });
  
  let description = '**Your Items:**\n\n';
  
  Object.values(itemCounts).forEach(({ item, count }) => {
    description += `${getRarityEmoji(item.rarity)} **${item.name}** x${count}\n`;
    description += `└ Value: ${item.value} gems | Rarity: ${item.rarity}\n`;
  });
  
  const embed = new EmbedBuilder()
    .setColor('#FFD700')
    .setTitle(`🎒 ${interaction.user.username}'s Inventory`)
    .setDescription(description)
    .addFields(
      { name: '📦 Capacity', value: `${user.inventory.length}/50`, inline: true },
      { name: '💎 Total Value', value: `${user.inventory.reduce((sum, item) => sum + item.value, 0)} gems`, inline: true }
    )
    .setFooter({ text: 'Use /inventory use <slot> to use an item' })
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleUse(interaction, user) {
  const slot = interaction.options.getInteger('slot') - 1;
  
  if (slot < 0 || slot >= user.inventory.length) {
    await interaction.reply({
      content: "Invalid inventory slot! Use `/inventory view` to see your items.",
      ephemeral: true
    });
    return;
  }
  
  const item = user.inventory[slot];
  const result = useItem(item, user);
  
  if (!result.success) {
    await interaction.reply({
      content: `❌ ${result.message}`,
      ephemeral: true
    });
    return;
  }
  
  user.inventory.splice(slot, 1);
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor('#00FF00')
    .setTitle('✨ Item Used')
    .setDescription(`You used ${getRarityEmoji(item.rarity)} **${item.name}**!\n\n${result.message}`)
    .addFields(
      { name: '❤️ Health', value: `${user.health}/${user.maxHealth}`, inline: true },
      { name: '⚡ Energy', value: `${user.energy}/${user.maxEnergy}`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}

async function handleSell(interaction, user) {
  const slot = interaction.options.getInteger('slot') - 1;
  
  if (slot < 0 || slot >= user.inventory.length) {
    await interaction.reply({
      content: "Invalid inventory slot! Use `/inventory view` to see your items.",
      ephemeral: true
    });
    return;
  }
  
  const item = user.inventory[slot];
  const sellPrice = item.value;
  
  user.gems += sellPrice;
  user.inventory.splice(slot, 1);
  updateUserProfile(user.id, user);
  
  const embed = new EmbedBuilder()
    .setColor('#FFD700')
    .setTitle('💰 Item Sold')
    .setDescription(`You sold ${getRarityEmoji(item.rarity)} **${item.name}** for **${sellPrice}** gems!\n\n"A wise transaction! Gems are always useful!"`)
    .addFields(
      { name: '💎 Your Gems', value: `${user.gems}`, inline: true },
      { name: '🎒 Inventory', value: `${user.inventory.length}/50`, inline: true }
    )
    .setTimestamp();
  
  await interaction.reply({ embeds: [embed] });
}
