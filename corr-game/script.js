// // *==================start besmillah==============================
// let players = {
//    firstName: "Ahmed",
//    energy: 100,
//    inventory: [],
//    currentRoom: "Room 1",
//    isAlive: true
// }
// let rooms = [
//   {
//     name: "Room 1",
//     item: "Rusty Key",
//     energyCost: 15,
//     isLocked: false
//   },
//   {
//     name: "Room 2",
//     item: "Energy Elixir",
//     energyCost: 20,
//     isLocked: true
//   },
//   {
//     name: "Room 3",
//     item: "Crowbar",
//     energyCost: 25,
//     isLocked: true
//   },
//   {
//     name: "Room 4",
//     item: "Shield Crest",
//     energyCost: 30,
//     isLocked: true
//   },
//   {
//     name: "Room 5",
//     item: "Golden Freedom Medal",
//     energyCost: 40,
//     isLocked: true
//   }
// ];
// // !=====================
// function displayRooms(room) {
//     room.forEach(element => {
//         console.log(element.name);
//         console.log(element.energyCost);
//         console.log(element.isLocked);
        
//     });
// }
// displayRooms(rooms)
// function enterRoom(roomName) {
//     let targetRoom = rooms.find(room => room.name === roomName)
//     if (!targetRoom) {
//         console.log(`${roomName} does not exist`);
//         return
//     }
//     if (players.currentRoom === roomName) {
//         console.log(`you already in ${roomName}`);

//     } else {
//         if (targetRoom.isLocked === true) {
//             console.log(`the ${targetRoom.name} is locked`);

//         } else {
//             if (players.energy >= targetRoom.energyCost) {
//                 players.energy -= targetRoom.energyCost;
//                 players.currentRoom = targetRoom.name
//                 console.log(`You are in ${targetRoom.name}`);
//             } else {
//                 console.log(`not enough energy`);
//             }
//         }
//     }
// }
// enterRoom('Room 1')
// console.log(players.energy);
// function  collectItem(){
// console.log("you are in : " + players.currentRoom);
// let rm = rooms.find(element => element.name === players.currentRoom)
// if (rm && rm.item) {
//       players.inventory.push(rm.item)
//       console.log("you just collected the item: "+ rm.item);
//       rm.item = null
      
//     }else{
//         console.log("no item has been found");
//     }
    
    
// }
// console.log(players.currentRoom);
// enterRoom("Room 2")
// console.log(players.currentRoom);
// collectItem()
// console.log(players.inventory);
// enterRoom("Room 1");
// function unlockRoom(roomName) {
//     let room = rooms.find(r => r.name === roomName);
//  if (players.inventory.includes("Rusty Key")) { 
//     room.isLocked = false;
//     console.log("marahba bik");
    
// }
// else{
//     console.log("sir tal3ab");
// }
// }
// unlockRoom("Room 5");
// function removeItem(params) {
//   console.log(players);


//   let index = players.inventory.indexOf(params)
//   console.log(index);
//   if (index != -1) {
//     players.inventory.splice(index, 1);
//     return
//   }else{
//     console.log("not found");
//   }
// }
// removeItem("Rusty Key")
// console.log(players.inventory);
// // 7️⃣ sortRoomsByEnergy()
//  function sortRoomsByEnergy() {
//     rooms.sort((a,b) => a.energyCost - b.energyCost)
//     console.log('rooms Sorted'); 
//     console.log(rooms);
    
//  }
//  sortRoomsByEnergy()
// //  
// for(let index =10; index >=0;){
//     let element = index;
//     console.log(index);
    
// }













// Ques1
for(let index=10; index >=0;index--){

    if(index==0){
        console.log(index);
        console.log("BOOM");
        break;
    }
    if(index%2==0){
        console.log(index);
        console.log("EVEN NUMBER");
    }else{
        console.log(index);
    }

};

// let index=10
// while(index!=0){
//     if(index%2==0){
//         console.log(index);
//         console.log("EVEN NUMBER");
//     }else{
//         console.log(index);
//     };
//     index--;
// }
// console.log(index);
// console.log("BOOM");


//QUES 2
let students = [
   "Ahmed",
   "Sara",
   "Yassine",
   "Imane",
   "Omar"
];
function displayStudents(){
    for(let i=0;i<students.length;i++){
            console.log(students[i]);
        }
}
displayStudents();

//QEUS 2 2
function searchStudentIfExist(name){
    let found=false;
    for(let i=0;i<students.length;i++){
        if(students[i]==name){
            console.log("Student found");
            found=true;
        }
    }
    if (found==false){
            console.log("Student not found");
    }
}

searchStudentIfExist("Imane");
// bonus ques2
let studentscount =students.filter(etem => etem.includes ("a")).length;
console.log (studentscount);


// Q3 + BONUS
let balance = 1000

while(balance>0){
    balance-=100;
    console.log("Remaning balance : " + balance);
    if(balance<300){
        console.log("WARNING LOW BALANCE");
    }
}
console.log("Insufficient funds");

// Ques4
const passwordCorrect = "1234";
let attempts = 3;

while (attempts > 0) {

    let pwd = prompt (`Entrez votre mot de passe (Essais restants : ${attempts}) :`);

    if (pwd === passwordCorrect) {
        alert("Access granted");
        break;
    } else {
        attempts--; 
        alert("Wrong password");
    }
}

if (attempts==0) {
    console.log("Account blocked");
    alert("Account blocked");
}