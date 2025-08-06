// alert("hello world");
// console.log("hello, javaScript!");

// let greeting = "hello world";
// const name = "Onihunwa Augustine";
// function greet(user) {
//     return `hello, ${user}!`;
    
// }
// console.log(greet(name));

let rate1 = 10;
let base1 = 4;
let game1 = rate1 + base1;

console.log(game1);


function add (rate, base) {
let game = rate + base;
return game;
}
console.log("sum is " + add(3,4)); 

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(`${i} is even`);
    }
}

// let i = 1; i <= 10; i++ {
//     if (i % 2 === 0) {
//         console.log(`${i} is even`);
//     }
// }

// let i = 1;
// while (i <= 15) {
//     if (i % 2 === 1) {
//         console.log(`${i} is odd`);
//     }
//     i++;
// }

for (let i = 0; i <= 20; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(`${i}fizzbuzz`);
  }
}
