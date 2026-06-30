
// STEP 1 — PLAYER OBJECT
let  player = {
  firstName: "Ahmed",
  energy: 100,
  inventory: [],
  currentRoom: "Room 1",
  isAlive: true
};

// STEP 2 — ROOMS ARRAY
let rooms = [
  { name: "Room 1", item: "Laser Pistol", energyCost: 10, isLocked: false },
  { name: "Room 2", item: "oxygen-tank", energyCost: 20, isLocked: false },
  { name: "Room 3", item: "gold key", energyCost: 35, isLocked: true },
  { name: "Room 4", item: "compass", energyCost: 15, isLocked: false },
  { name: "Room 5", item: "treasure", energyCost: 50, isLocked: true }
];

// 1 displayRooms()
function displayRooms() {
  rooms.forEach(room => {
    console.log(` Room: ${room.name} Energy Cost: ${room.energyCost} Locked: ${room.isLocked ? "Yes" : "No"}`);
  });
}
displayRooms();


function enterRoom(roomName) {
  // Find the room using find()
  let targetRoom = rooms.find(room => room.name === roomName);

  if (targetRoom.isLocked) {
    console.log(`Accès refusé :${roomName} est verrouillée Déverrouillez-la d'abord`);
    return;
  }
  console.log(enterRoom ("Room 3"));
  

  // Check if player has enough energy
  if (player.energy < targetRoom.energyCost) {
    console.log("Not enough energy");
    return;
  }

  // Deduct energy and move player
  player.energy -= targetRoom.energyCost;
  player.currentRoom = targetRoom.name;
  console.log(`Success: Moved to ${player.currentRoom}. Energy left: ${player.energy}`);
};
enterRoom("Room 2");
// ajoute item
function collectItem(room) {
  // Ajouter l'objet à l'inventaire en utilisant push()
  player.inventory.push(room.item);
  console.log(`Objet ramassé : [${room.item}]`);

};
collectItem("");
// 4 unlockRoom()
function unlockRoom(roomName, requiredKey) {
  // Check if the required key exists in inventory using includes()
  if (player.inventory.includes(requiredKey)) {
  let targetRoom = rooms.find(room => room.name === roomName);
  if (targetRoom && targetRoom.isLocked) {
      targetRoom.isLocked = false;
      console.log(` Success! You used the [${requiredKey}] to unlock ${roomName}.`);
    } else {
      console.log(`${roomName} is already unlocked or doesn't exist.`);
    }
  } else {
    console.log(`Action Failed: You need a [${requiredKey}] in your inventory to unlock this.`);
  }
};
unlockRoom("")
// 5 removeItem()
function removeItem(itemName) {
  let index = player.inventory.indexOf(itemName);
  
  if (index !== -1) {
    // Remove exactly one item using splice()
    player.inventory.splice(index, 1);
    console.log(`Removed [${itemName}] from inventory.`);
  } else {
    console.log(`Item [${itemName}] not found in inventory.`);
  }
};
removeItem("itemName")

// 6 
// showInventory()
function showInventory() {
  console.log(` ${player.firstName} Inventory `);
  if (player.inventory.length === 0) {
    console.log("(Inventory is empty)");
    return;
  }
  player.inventory.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
  });
};
showInventory()