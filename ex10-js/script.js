let cars = ["mercedess","volswagen","toyota"];
console.log(cars);
console.log(cars.length);
console.log(cars[0]);
console.log(cars[2]);
/*#############################################################*/
let flights =["AMS","BXL","CDG"];
flights.push("TLS");
console.log(flights);
console.log(flights.pop());
console.log(flights);
//  
let drinks = ["juice","water","tea"];
drinks.unshift("gazeuses");
console.log(drinks);
drinks.shift("gazeuses");
console.log(drinks);
// 
let airplane = ["B737","B747","A320","ATR72","A380"];
console.log(airplane);
airplane.splice(0,1,("A350"));
console.log(airplane);

// 
let shop = [5,2,3,4,1];
console.log(shop);
shop.sort();
console.log(shop);
shop.reverse();
console.log(shop);
// ! EX6 incldes() indexof()
let fruits = ["banana","avocado","orange","apple"];
fruits.includes("banana");
console.log(fruits.includes("banana"));
fruits.indexOf("avocado");
console.log(fruits.indexOf("avocado"));
// ?EX7 forEach()
let number = [3500,3800,280,500,220];
number.forEach((name, index) => {
    console.log(name);
    console.log(index);
});
// ?EX 08 map()
let numbers1 = [10,20,30,40,50]
console.log(numbers1);

let numbers2 = numbers1.map(function(nummer){
    return nummer* 2;
})
console.log(numbers2);
// ?EX09 filter
let num1 = [2,3,65,98,67];
let num2= num1.filter(function(number){
    return number > 10;    
})
console.log(num2);
// ?EX1O find()
let numero1 = [1,4,6,12,15];
let numero2 = numero1.find(function(nbr){
    return nbr > 10
})
console.log(numero2);

























