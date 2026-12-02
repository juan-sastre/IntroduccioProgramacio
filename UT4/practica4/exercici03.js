const prompt = require('prompt-sync')();

let i = 1;
let pos = 0;
let neg = 0;
let zero = 0;

for (i = 1; i <= 10; i++) {
    let num = prompt('Introdueix un número: ');

    if (num > 0) {
        pos++
    }   else if (num < 0) {
        neg++
    }   else {
        zero++
    }
}
console.log(pos);
console.log(neg);
console.log(zero);