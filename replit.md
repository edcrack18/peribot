# Peridot Discord Bot

## Overview
A Discord bot themed after Peridot from Steven Universe with command-based roleplaying functionality. Users can battle enemies, explore for items, manage inventory, and compete on leaderboards - all while interacting with Peridot's characteristic personality.

## Recent Changes
- **October 19, 2025**: Initial project setup
  - Created Discord bot with slash commands
  - Implemented roleplaying system with attack, defend, explore, flee, and rest commands
  - Built user profile system with levels, stats, and inventory
  - Added persistent turn-based combat system with state management
  - Combat alternates between player and enemy each turn
  - Players can attack, defend (50% damage reduction), or flee during battle
  - Exploration blocked during combat for proper game flow
  - Created item system with multiple rarities and effects
  - Implemented leaderboard system

## Project Architecture

### Structure
```
/
├── index.js                 # Main bot entry point
├── deploy-commands.js       # Slash command registration
├── package.json            # Node.js dependencies
├── src/
│   ├── commands/           # Slash command handlers
│   │   ├── profile.js      # View user stats
│   │   ├── rp.js           # Roleplaying actions
│   │   ├── inventory.js    # Inventory management
│   │   ├── leaderboard.js  # Rankings
│   │   └── help.js         # Command help
│   └── utils/              # Utility modules
│       ├── database.js     # JSON-based user data storage
│       ├── peridot.js      # Character personality responses
│       ├── combat.js       # Battle mechanics
│       └── items.js        # Item system
└── data/
    └── users.json          # User profiles (auto-generated)
```

### Key Features
- **Roleplaying Commands**: Attack enemies, defend, explore, flee, and rest
- **User Profiles**: Track level, XP, health, energy, attack, defense, inventory, and gems
- **Turn-Based Combat System**: Persistent battles that alternate between player and enemy turns
- **Combat Actions**: Attack (deal damage), Defend (reduce damage + restore energy), Flee (escape)
- **Item System**: 4 rarity tiers (common, uncommon, rare, legendary) with various effects
- **Leaderboards**: Rank by level, wins, gems, or win rate
- **Peridot Personality**: Authentic character responses and reactions

### Dependencies
- discord.js - Discord API wrapper
- Node.js 20

## Setup Instructions

### Required Secrets
1. **DISCORD_BOT_TOKEN** - Your Discord bot token from the Discord Developer Portal
2. **DISCORD_CLIENT_ID** - Your Discord application's client ID

### First-time Setup
1. Create a Discord bot at https://discord.dev/applications
2. Enable these intents in the bot settings:
   - Server Members Intent
   - Message Content Intent
3. Add bot token and client ID as secrets
4. Run `node deploy-commands.js` to register slash commands
5. Run `node index.js` to start the bot
6. Invite bot to your server with appropriate permissions (bot, applications.commands)

## Commands

### Roleplaying
- `/rp attack` - Fight a random enemy (costs 20 energy)
- `/rp defend` - Restore 30 energy
- `/rp explore` - Find items (costs 15 energy)
- `/rp rest` - Restore 50% health and full energy

### Profile & Stats
- `/profile [@user]` - View stats and progress
- `/leaderboard [category]` - Rankings by level/wins/gems/winrate

### Inventory
- `/inventory view` - See your items
- `/inventory use <slot>` - Use an item
- `/inventory sell <slot>` - Sell for gems

### Help
- `/help` - View all commands and tips

## Game Mechanics

### Stats
- **Level**: Overall progress, increases stats on level up
- **XP**: Experience points (100 * level to level up)
- **Health**: Hit points in combat (max increases by 20 per level)
- **Energy**: Required for actions (max increases by 10 per level)
- **Attack**: Damage dealt (increases by 3 per level)
- **Defense**: Damage reduction (increases by 2 per level)
- **Gems**: Currency for trading

### Combat
- Players attack enemies based on their level
- Damage = (Attack - Enemy Defense * 0.5) with variance
- 15% critical hit chance (2x damage)
- Enemies counterattack if they survive
- Victory rewards XP and gems

### Items
- **Common**: Basic resources (scrap metal, wires)
- **Uncommon**: Useful items (gem shards, energy cells)
- **Rare**: Powerful equipment (limb enhancers, destabilizers)
- **Legendary**: Ultimate items (diamond essence, homeworld tech)

## User Preferences
None specified yet.

## Notes
- User data stored in JSON format in `/data/users.json`
- Bot maintains Peridot's character with authentic dialogue
- Designed for multiplayer interaction with leaderboards
