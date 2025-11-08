
//--------------Exercice 1--------------
var x = 5
let y = 10
const z = 15


// Réassignation
x = 20;     //  Fonctionne : var permet la réassignation
y = 25;     //  Fonctionne : let permet aussi la réassignation
//z = 30;     //  Erreur : const ne permet pas la réassignation

//--------------Exercice 2 Scope --------------


function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }
  console.log(a);
 // console.log(b); // Pourquoi erreur ? : a est déclaré avec var, donc accessible en dehors du bloc if, tandis que b est déclaré avec let, donc limité au bloc if.
}
testScope();

//--------------Exercice 3 --------------
//fnction classique : hoiste , son ropre this
function sayHello(name) {
  return `Bonjour ${name}`;
}
//fonction fléchée : n'est pas hoiste ,inherits this
const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Fatimazahra")); 
console.log(sayHelloArrow("Fatimazahra"));  


//--------------Exercice 4 --------------
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
//person.sayHelloArrow();

//--------------Imort/xport----
import message, { PI, carre } from "./mathUtils.js";
message(); // 📘 Module mathUtils chargé !
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));

//--------------Exercice 5 --------------
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);

//--------------Exercice 6 --------------
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
//.reduce() takes all the elements in an array and reduces them to a single value (In this as into sum).
//goes through your array step by step,
//taking two things each time:
//The accumulator (the current total/result so far)
//The current value (the element it’s on now)
console.log(nums.reduce((sum, n) => sum + n, 0));

//--------------Exercice 7 --------------
console.log(nums.find(n => n > 3));
console.log(nums.some(n => n < 0));
console.log(nums.every(n => n > 0));

//--------------Exercice 8 --------------
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);

//--------------Exercice 9 --------------
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));

//--------------Exercice 10 --------------
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();

//--------------Exercice 11 --------------
const name1 = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name1}, il est ${hour}h`);

//--------------Exercice 12 --------------
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];//spread 
console.log(arr2);

function sum(...numbers) { //rest:rassemble les arguments en un tableau
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

//--------------Exercice 13 --------------
const settings = { theme: null };//nullish coalescing operator (??)
console.log(settings.theme ?? "light"); // light

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined
