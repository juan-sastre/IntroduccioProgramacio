const prompt = require('prompt-sync')();

let num;

do {
    console.log('=== MONITOR DE CONNEXIÓ · NETLLEVANT ===');
    num = Number(prompt('Quantes mesures vols fer (3-10)? '));
    if (num < 3 || num > 10) {
        console.log('Has de indicar un número entre 3 i 10.')
    }
} while (num < 3 || num > 10)

let cont = 1
let i = 1

for (i; i <= num; i++) {
    let ping = Number(prompt(`(Ping de la mesura ${cont} (ms, 0 = perdut): `));
    cont++
    while (ping < 0) {
        console.log('El ping no pot ser negatiu.');
        ping = 1;
        i--;
        cont--;
    }
}

  