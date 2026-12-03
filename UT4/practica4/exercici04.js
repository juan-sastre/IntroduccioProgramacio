const prompt = require('prompt-sync')();

let i = 1
let suma = 0

let num = Number(prompt('Escriu un número positiu: '));
console.log();

while (i <= num) {
    suma += i
    i++
}

console.log(`La suma dels números de l'1 al ${num} és: ${suma}`);