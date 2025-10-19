const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', '..', 'data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadUserData() {
  try {
    if (fs.existsSync(USERS_FILE)) {
      const data = fs.readFileSync(USERS_FILE, 'utf8');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading user data:', error);
  }
  return {};
}

function saveUserData(data) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error saving user data:', error);
  }
}

function getUserProfile(userId) {
  const users = loadUserData();
  if (!users[userId]) {
    users[userId] = {
      id: userId,
      level: 1,
      xp: 0,
      health: 100,
      maxHealth: 100,
      energy: 100,
      maxEnergy: 100,
      attack: 10,
      defense: 5,
      inventory: [],
      gems: 0,
      wins: 0,
      losses: 0,
      createdAt: Date.now(),
      lastActive: Date.now()
    };
    saveUserData(users);
  }
  return users[userId];
}

function updateUserProfile(userId, updates) {
  const users = loadUserData();
  if (!users[userId]) {
    users[userId] = getUserProfile(userId);
  }
  users[userId] = { ...users[userId], ...updates, lastActive: Date.now() };
  saveUserData(users);
  return users[userId];
}

function getAllUsers() {
  return loadUserData();
}

module.exports = {
  loadUserData,
  saveUserData,
  getUserProfile,
  updateUserProfile,
  getAllUsers
};
