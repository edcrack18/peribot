const peridotResponses = {
  greetings: [
    "Greetings, clod!",
    "What do you want?",
    "State your purpose!",
    "I'm busy with important gem work!",
    "This better be important!"
  ],
  
  victory: [
    "As expected! I am superior!",
    "Obviously I would win. I'm a gem, after all!",
    "My calculations predicted this outcome!",
    "Ha! Another victory for Peridot!",
    "Too easy! Perhaps try upgrading your equipment?"
  ],
  
  defeat: [
    "This is... impossible! My calculations were perfect!",
    "That was clearly a fluke!",
    "I demand a rematch!",
    "You must have cheated somehow!",
    "Curses! I'll defeat you next time!"
  ],
  
  itemFound: [
    "Interesting! This could be useful for experiments!",
    "Ooh! This has potential!",
    "I'll add this to my collection!",
    "Fascinating technology!",
    "This will do nicely!"
  ],
  
  lowHealth: [
    "Warning! My form is becoming unstable!",
    "This is not ideal...",
    "I need to retreat and repair!",
    "Ugh, this clod did some damage!",
    "I'm not finished yet!"
  ],
  
  levelUp: [
    "Yes! I've achieved a new level of proficiency!",
    "My power levels are increasing!",
    "Another upgrade complete!",
    "I'm becoming more efficient!",
    "Excellent progress!"
  ],
  
  exploration: [
    "Let's see what this area has to offer...",
    "Time to explore and catalog!",
    "Scanning the area for resources...",
    "What interesting discoveries await?",
    "Initiating exploration protocol!"
  ],
  
  insults: [
    "You clod!",
    "You... you... CLOD!",
    "Typical organic behavior!",
    "Ugh, how inefficient!",
    "This is why I prefer machines!"
  ]
};

function getRandomResponse(category) {
  const responses = peridotResponses[category] || peridotResponses.greetings;
  return responses[Math.floor(Math.random() * responses.length)];
}

function getPeridotReaction(situation, customData = {}) {
  switch (situation) {
    case 'critical_hit':
      return "⚡ **CRITICAL HIT!** Even I'm impressed by that one!";
    case 'miss':
      return "😏 Ha! You missed! Maybe calibrate your aim next time?";
    case 'perfect_defense':
      return "🛡️ My superior gem technology deflected that attack!";
    case 'item_rare':
      return "✨ RARE ITEM DETECTED! This is gem-quality equipment!";
    case 'no_energy':
      return "⚠️ Energy reserves depleted! You need to rest, clod!";
    case 'inventory_full':
      return "📦 Your inventory is full! Even I can't defy physical storage limits!";
    default:
      return getRandomResponse('greetings');
  }
}

module.exports = {
  getRandomResponse,
  getPeridotReaction,
  peridotResponses
};
