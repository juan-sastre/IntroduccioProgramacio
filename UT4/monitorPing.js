const prompt = require('prompt-sync')();

let num;

console.log('=== MONITOR DE CONNEXIÓ · NETLLEVANT ===');

do {
    num = Number(prompt('Quantes mesures vols fer (3-10)? '));
    if (num < 3 || num > 10) {
        console.log('Has de indicar un número entre 3 i 10.')
    }
} while (num < 3 || num > 10)

let cont = 1
let enviat = 0
let perduts = 0
let perdutSeguit = 0

for (let i = 1; i <= num; i++) {
    let ping = Number(prompt(`(Ping de la mesura ${cont} (ms, 0 = perdut): `));
    cont++
    while (ping < 0) {
        console.log('El ping no pot ser negatiu.');
        ping = Number(prompt(`(Ping de la mesura ${i} (ms, 0 = perdut): `));
    }
    if (ping > 0) {
        enviat ++ ; ping
    }
    if (ping === 0) {
        perduts++
        perdutSeguit++
        console.log(perdutSeguit)
        console.log(`Mesura ${i}: PERDUT`)
        continue
    }
    if (perdutSeguit === 2) break;
}

console.log();
console.log('--- RESULTATS ---')
console.log(`Paquets enviats: ${num}`);
console.log(`Paquets rebuts: ${enviat}`);
// console.log(`Paquets enviats: ${enviat}`);
console.log(`Paquets perduts: ${perduts}`);