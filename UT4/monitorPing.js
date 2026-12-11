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
let minim = Infinity
let maxim = 0
let mitja = 0
let suma = 0
let ping = 0
let hash;
let quali;

for (let i = 1; i <= num; i++) {
    suma = suma += ping
    ping = Number(prompt(`(Ping de la mesura ${cont} (ms, 0 = perdut): `));
    cont++
    while (ping < 0) {
        console.log('El ping no pot ser negatiu.');
        ping = Number(prompt(`(Ping de la mesura ${i} (ms, 0 = perdut): `));
    }
    if (ping > 0) {
        console.log(`Mesura ${i}: ${hash} ${ping} ms`)
        enviat ++ ; ping
    }

    hash = "";
    for (let j = 10; j <= ping; j += 10) {
        hash += "#";
    }

    if (perdutSeguit === 2) break;

    if (ping === 0) {
        perduts++
        perdutSeguit++
        console.log(`Mesura ${i}: PERDUT`)
        continue
    }
    if (ping === 0) {
        quali = "SENSE CONNEXIÓ"
    }   else if (mitja < 50) {
        quali = "BONA"
    }   else if (mitja <= 150) {
        quali = "ACCEPTABLE"
    }   else if (mitja > 150) {
        quali = "DOLENTA"
    }

    if (enviat === 1 || ping < minim) minim = ping;
    if (enviat === 1 || ping > maxim) maxim = ping;

    mitja = suma / enviat

}

console.log();
console.log('--- RESULTATS ---')
console.log(`Paquets enviats: ${num}`);
console.log(`Paquets rebuts: ${enviat}`);
console.log(`Paquets perduts: ${perduts}`);
console.log(`Ping mínim: ${minim} ms`)
console.log(`Ping màxim: ${maxim} ms`)
console.log(`Ping mitja: ${mitja} ms`)
console.log(`Qualitat: ${quali}`)