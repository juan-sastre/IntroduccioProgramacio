const prompt = require('prompt-sync')();

let nom = 0
let suma = 0
let mit = 0

let nota = Number(prompt('Introdueix una nota (-1 per acabar): '));

if (nota < 0) {
        console.log('No sha introduït cap nota: no es pot calcular la mitjana.');
        return
    }

while (nota > 0) {
    nom++
    suma += nota
    mit = suma / nom
    nota = Number(prompt('Introdueix una nota (-1 per acabar): '));
}
console.log();
console.log(`Nombre de notes: ${nom}`);
console.log(`Suma total: ${suma}`);
console.log(`Mitjana: ${mit}`);