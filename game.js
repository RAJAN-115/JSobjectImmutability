// This tells the browser to be stricter about catching common coding errors.
'use strict';

// 1. MATCH_SETTINGS: Core rules of the game.
// These are set once and must NEVER change. We'll freeze them.
const MATCH_SETTINGS = {
  MAP: 'Erangel',
  MATCH_TYPE: 'Squads',
  PLAYER_LIMIT: 100,
};

Object.freeze(MATCH_SETTINGS);

console.log('Are the match settings frozen?', Object.isFrozen(MATCH_SETTINGS));
console.log(`Attempting to change the map from '${MATCH_SETTINGS.MAP}'...`);

try {
  MATCH_SETTINGS.MAP = 'Miramar'; // ❌ This will fail and throw an error.
} catch (e) {
  console.error('Error Caught:', e.message);
}

console.log(`The map is STILL: ${MATCH_SETTINGS.MAP}`);

// ---

// 2. playerStatus: The player's current condition.
// The structure is fixed, but the values inside must change. We'll seal it.
const playerStatus = {
  health: 100,
  isReloading: false,
  currentWeapon: 'M416',
};

Object.seal(playerStatus);

console.log('\nIs the player status sealed?', Object.isSealed(playerStatus));

// ✅ This is allowed because we are updating an existing property.
playerStatus.health -= 30;
console.log(`Player takes damage! Health is now: ${playerStatus.health}`);

// ❌ This will fail because we can't add new properties to a sealed object.
console.log("Attempting to add 'armorLevel' property...");
try {
  playerStatus.armorLevel = 3;
} catch (e) {
  console.error('Error Caught:', e.message);
}
console.log('Player status remains:', playerStatus);

// ---

// 3. A temporary loot item created with const.
function pickUpLoot(player) {
  // The 'loot' variable can't be reassigned, but the object's properties can be changed.
  const loot = { item: 'Med Kit', isEquipped: false };

  // ✅ This is allowed because we are changing a property inside the object.
  loot.isEquipped = true;
  console.log(`\nPicked up and equipped a ${loot.item}.`);

  // ❌ This line would cause an error because you can't reassign a const.
  // loot = { item: 'First Aid Kit', isEquipped: false };
}

pickUpLoot(playerStatus);
