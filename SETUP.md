# Peridot Bot Setup Guide

## ✅ Completed Setup Steps

Your Peridot bot is now running! Here's what's been configured:

1. ✅ Node.js and Discord.js installed
2. ✅ Bot token and client ID configured
3. ✅ Slash commands deployed to Discord
4. ✅ Bot is online and ready

## 🤖 Next Steps: Invite the Bot to Your Server

To start using Peridot in your Discord server:

### Step 1: Generate Invite Link
1. Go to https://discord.com/developers/applications
2. Select your application
3. Go to **OAuth2** → **URL Generator**
4. Select these scopes:
   - ✅ `bot`
   - ✅ `applications.commands`
5. Select these bot permissions:
   - ✅ Send Messages
   - ✅ Embed Links
   - ✅ Read Message History
   - ✅ Use Slash Commands
6. Copy the generated URL at the bottom

### Step 2: Invite to Server
1. Paste the URL in your browser
2. Select the server you want to add the bot to
3. Click "Authorize"
4. Complete the CAPTCHA

### Step 3: Test the Bot
Once invited, try these commands in your Discord server:

```
/help              - See all available commands
/profile           - View your stats
/rp attack         - Fight an enemy
/rp explore        - Find items
/inventory view    - Check your items
/leaderboard       - See rankings
```

## 📋 Available Commands

### Roleplaying Actions
- `/rp attack` - Start a new battle or attack the current enemy (costs 20 energy, turn-based)
- `/rp defend` - Block 50% of enemy damage and restore 30 energy during combat
- `/rp explore` - Search for items and resources (costs 15 energy, not available during combat)
- `/rp flee` - Escape from the current battle
- `/rp rest` - Restore 50% health and full energy (ends current battle if any)

### Profile & Stats
- `/profile` - View your roleplaying stats
- `/profile @user` - View another user's stats
- `/leaderboard` - See top players (choose category: level/wins/gems/winrate)

### Inventory Management
- `/inventory view` - See all your items
- `/inventory use <slot>` - Use an item from your inventory
- `/inventory sell <slot>` - Sell an item for gems

### Help
- `/help` - View all commands and gameplay tips

## 🎮 How to Play

1. **Start Your Journey**: Use `/profile` to see your initial stats
2. **Battle Enemies**: Use `/rp attack` to fight corrupted gems in turn-based combat
   - Combat alternates between you and the enemy each turn
   - Choose to attack, defend, or flee on your turn
   - Defeat enemies to gain XP and gems
3. **Explore**: Use `/rp explore` to find valuable items (only when not in combat)
4. **Manage Resources**: 
   - Energy is used for actions (attack costs 20, explore costs 15)
   - Health depletes in combat
   - Use `/rp defend` during battle to reduce damage and restore energy
   - Use `/rp rest` to fully recover (ends any active battle)
5. **Level Up**: Gain XP from battles to increase your stats
6. **Compete**: Check `/leaderboard` to see how you rank!

## 💡 Tips
- Combat is turn-based - you and enemies alternate attacks
- Use `/rp defend` to reduce damage by 50% and restore energy
- Flee from tough battles with `/rp flee` to preserve your health
- You cannot explore while in combat - finish or flee first
- Sell common items for gems to build your wealth
- Use rare items strategically during tough battles
- Level up to face stronger enemies and earn better rewards
- The bot responds with Peridot's personality - expect some attitude!

## 🔧 Troubleshooting

### Bot doesn't respond to commands
- Make sure the bot has "Use Application Commands" permission
- Check that you're using `/` slash commands, not text commands
- Verify the bot is online (green dot in member list)

### Commands not showing up
- Wait a few minutes for Discord to sync the commands
- Try leaving and rejoining the server
- Make sure you selected "applications.commands" scope when inviting

### Bot is offline
- Check the Replit console for error messages
- Ensure DISCORD_BOT_TOKEN is still valid
- Make sure the workflow "Peridot Bot" is running

## 📊 Game Stats Explained

- **Level**: Your overall progression (level up every 100 XP per level)
- **XP**: Experience points earned from battles
- **Health**: Hit points in combat (max increases by 20 per level)
- **Energy**: Required for actions (max increases by 10 per level)
- **Attack**: Damage you deal (increases by 3 per level)
- **Defense**: Damage reduction (increases by 2 per level)
- **Gems**: Currency earned from battles and selling items
- **Wins/Losses**: Your combat record

## 🎒 Item Rarities

- ⚪ **Common**: Basic resources, low value
- 🟢 **Uncommon**: Useful items with effects (healing, energy)
- 🔵 **Rare**: Powerful equipment (stat boosts, high damage)
- 🟡 **Legendary**: Ultimate items (full heal, level up effects)

Enjoy your adventure with Peridot, you clod! 💚
