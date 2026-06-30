let developers = [
    {
        firstName: "Imane",
        age: 24,
        country: "Morocco",
        skills: ["html", "css", "javascript"],
        isEmployed: true,
        salary: 4000
    },
    {
        firstName: "Youssef",
        age: 28,
        country: "Morocco",
        skills: ["javascript", "react", "node.js"],
        isEmployed: true,
        salary: 6500
    },
    {
        firstName: "Sara",
        age: 22,
        country: "Tunisia",
        skills: ["html", "css", "bootstrap"],
        isEmployed: false,
        salary: 0
    },
    {
        firstName: "Ahmed",
        age: 30,
        country: "Egypt",
        skills: ["python", "django", "postgresql"],
        isEmployed: true,
        salary: 7500
    },
    {
        firstName: "Fatima",
        age: 26,
        country: "Algeria",
        skills: ["java", "spring", "mysql"],
        isEmployed: true,
        salary: 7000
    },
    {
        firstName: "Omar",
        age: 35,
        country: "Jordan",
        skills: ["c#", ".net", "azure"],
        isEmployed: true,
        salary: 9000
    },
    {
        firstName: "Leila",
        age: 27,
        country: "Morocco",
        skills: ["vue.js", "javascript", "css"],
        isEmployed: false,
        salary: 0
    }
];
// Ques3
function showAdultDevelopers(){
    console.log(developers.filter(element => element.age > 18));    
};
showAdultDevelopers()
// 

// STEP 1 — player object
let  player = {
  firstName: "Ahmed",
  energy: 100,
  inventory: [],
  currentRoom: "Room 1",
  isAlive: true
};

// STEP 2 — rooms array
let rooms = [
  { name: "Room 1", item: "Laser Pistol", energyCost: 10, isLocked: false },
  { name: "Room 2", item: "oxygen-tank", energyCost: 20, isLocked: false },
  { name: "Room 3", item: "gold key", energyCost: 35, isLocked: true },
  { name: "Room 4", item: "compass", energyCost: 15, isLocked: false },
  { name: "Room 5", item: "treasure", energyCost: 50, isLocked: true }
];

// 1️⃣ displayRooms()
function displayRooms() {
  rooms.forEach(room => {
    console.log(` Room: ${room.name} Energy Cost: ${room.energyCost} Locked: ${room.isLocked ? "true" : "false"}`);
  });
}
displayRooms();


function enterRoom(roomName) {
  // us find()
  let targetRoom = rooms.find(room => room.name === roomName);

  if (targetRoom.isLocked) {
    console.log(`Accès refusé :${roomName} est verrouillée Déverrouillez-la d'abord`);
    return;
  }

// 
  if (player.energy < targetRoom.energyCost) {
    console.log("Not enough energy");
    return;
  }
// 
  player.energy -= targetRoom.energyCost;
  player.currentRoom = targetRoom.name;
  console.log(`Success: Moved to ${player.currentRoom}. Energy left: ${player.energy}`);
};
enterRoom("Room 2");
