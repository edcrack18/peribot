const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const { getAllUsers } = require('../utils/database');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('leaderboard')
    .setDescription('View the top roleplayers')
    .addStringOption(option =>
      option.setName('category')
        .setDescription('Choose a leaderboard category')
        .setRequired(false)
        .addChoices(
          { name: 'Level', value: 'level' },
          { name: 'Wins', value: 'wins' },
          { name: 'Gems', value: 'gems' },
          { name: 'Win Rate', value: 'winrate' }
        )
    ),
  
  async execute(interaction) {
    const category = interaction.options.getString('category') || 'level';
    const allUsers = getAllUsers();
    
    const userArray = Object.values(allUsers);
    
    if (userArray.length === 0) {
      await interaction.reply({
        content: "No users have started roleplaying yet! Be the first with `/rp`!",
        ephemeral: true
      });
      return;
    }
    
    let sortedUsers;
    let title;
    let description;
    
    switch (category) {
      case 'level':
        sortedUsers = userArray.sort((a, b) => b.level - a.level || b.xp - a.xp);
        title = '⭐ Level Leaderboard';
        description = 'Top roleplayers by level:\n\n';
        break;
      case 'wins':
        sortedUsers = userArray.sort((a, b) => b.wins - a.wins);
        title = '🏆 Victory Leaderboard';
        description = 'Most victorious roleplayers:\n\n';
        break;
      case 'gems':
        sortedUsers = userArray.sort((a, b) => b.gems - a.gems);
        title = '💎 Wealth Leaderboard';
        description = 'Richest roleplayers:\n\n';
        break;
      case 'winrate':
        sortedUsers = userArray
          .filter(u => u.wins + u.losses > 0)
          .sort((a, b) => {
            const rateA = a.wins / (a.wins + a.losses);
            const rateB = b.wins / (b.wins + b.losses);
            return rateB - rateA;
          });
        title = '📊 Win Rate Leaderboard';
        description = 'Best win rates (min 1 battle):\n\n';
        break;
    }
    
    const topTen = sortedUsers.slice(0, 10);
    
    for (let i = 0; i < topTen.length; i++) {
      const user = topTen[i];
      const medal = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`;
      
      try {
        const discordUser = await interaction.client.users.fetch(user.id);
        const username = discordUser.username;
        
        let stat;
        switch (category) {
          case 'level':
            stat = `Lvl ${user.level} (${user.xp} XP)`;
            break;
          case 'wins':
            stat = `${user.wins} wins`;
            break;
          case 'gems':
            stat = `${user.gems} gems`;
            break;
          case 'winrate':
            const winRate = ((user.wins / (user.wins + user.losses)) * 100).toFixed(1);
            stat = `${winRate}% (${user.wins}W/${user.losses}L)`;
            break;
        }
        
        description += `${medal} **${username}** - ${stat}\n`;
      } catch (error) {
        description += `${medal} Unknown User - ${category}\n`;
      }
    }
    
    const embed = new EmbedBuilder()
      .setColor('#FFD700')
      .setTitle(title)
      .setDescription(description)
      .setFooter({ text: 'Keep roleplaying to climb the ranks!' })
      .setTimestamp();
    
    await interaction.reply({ embeds: [embed] });
  }
};
