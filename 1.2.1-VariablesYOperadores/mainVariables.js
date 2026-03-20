let numero = 10;

console.log(numero);

numero = 20;
console.log(numero);

const pi = 3.1416;

console.log(pi);

// Operadores de comparacion

console.log(10 == 10); // true

console.log(10 === 10); // true

console.log(10 == "10"); // true

console.log(10 === "10"); // false 

console.log(20 != 15); // true es diferente

console.log(20 !== 15);

console.log(30 > 24); // true

console.log(30 < 24); // false

console.log(30 >= 30); // true

console.log(35 <= 38); // true

let cardPoints = 1000;
let esDeudor = true;
let esCliente =true; 

// && es el operador AND, se cumple si ambas condiciones son verdaderas
// || es el operador OR, se cumple si al menos una de las condiciones es verdadera
if ((cardPoints > 500 && !esDeudor) || esCliente){
    console.log("Puedes tener una tarjeta");
} else {
    console.log("Lo siento, no puedes tener una tarjeta")
}
