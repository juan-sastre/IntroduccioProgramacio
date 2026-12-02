const prompt = require('prompt-sync')();

let i = 1;

let num = prompt('Introdueix un número positiu: ');

for (i = 1; i <= 10; i++) {
    console.log(num * i);
}