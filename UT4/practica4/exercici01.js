const prompt = require('prompt-sync')();

let i = 1;

let num = prompt('Introdueix un número positiu: ');

for (i = num; i >= 0; i--) {
    console.log(i);
}

console.log("La classe comença ara!")