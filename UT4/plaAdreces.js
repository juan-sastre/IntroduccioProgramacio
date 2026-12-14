const prompt = require('prompt-sync')();

let tercer = 0
let aules = 0
let equips = 0
let cont = 1
let aulaIP = 0
let e = 1

console.log('=== PLA DE ADREÇAMENT · NETLLEVANT ===')

do {
    tercer = Number(prompt('Tercer octet de la xarxa (192.168.X.0): '))
} while (tercer < 0 || tercer > 255)

do {
    aules = Number(prompt('Nombre de aules (1-4): '))
} while (aules < 1 || aules > 4)

do {
    equips = Number(prompt('Equips per aula (1-30): '))
} while (equips < 1 || equips > 30)

console.log('Xarxa: 192.168.5.0/24 · Router: 192.168.5.1');

for (let a = 1; a <= aules; a++) {
    switch (aules) {
        case 1:
            console.log('--- AULA 1 · Xarxes ---');
            aulaIP = aules * 50;
            console.log(`Impressora → 192.168.5.${aulaIP}`);
            aulaIP++
            for (e = 1; e <= equips; e++) {
                console.log(`A1-PC0${cont} → 192.168.5.${aulaIP}`)
                aulaIP++
                cont++
            }
            for (let primer = 1; primer <= equips; primer += 5) {
                let fila = "";
                for (let e = primer; e < primer + 5 && e <= equips; e++) {
                    fila += aules;
                }
                console.log(fila);
            }
            break;
        case 2:
            console.log('--- AULA 2 · Sistemes ---');
            aulaIP = aules * 50;
            console.log(`Impressora → 192.168.5.${aulaIP}`);
            aulaIP++
            for (e = 1; e <= equips; e++) {
                console.log(`A2-PC0${cont} → 192.168.5.${aulaIP}`)
                aulaIP++
                cont++
            }
            for (let primer = 1; primer <= equips; primer += 5) {
                let fila = "";
                for (let e = primer; e < primer + 5 && e <= equips; e++) {
                    fila += aules;
                }
                console.log(fila);
            }
            break;
        case 3:
            console.log('--- AULA 3 · Programació ---');
            aulaIP = aules * 50;
            console.log(`Impressora → 192.168.5.${aulaIP}`);
            aulaIP++
            for (e = 1; e <= equips; e++) {
                console.log(`A3-PC0${cont} → 192.168.5.${aulaIP}`)
                aulaIP++
                cont++
            }
            for (let primer = 1; primer <= equips; primer += 5) {
                let fila = "";
                for (let e = primer; e < primer + 5 && e <= equips; e++) {
                    fila += aules;
                }
                console.log(fila);
            }
            break;
        case 4:
            console.log('--- AULA 4 · Taller ---');
            aulaIP = aules * 50;
            console.log(`Impressora → 192.168.5.${aulaIP}`);
            aulaIP++
            for (e = 1; e <= equips; e++) {
                console.log(`A4-PC0${cont} → 192.168.5.${aulaIP}`)
                aulaIP++
                cont++
            }
            for (let primer = 1; primer <= equips; primer += 5) {
                let fila = "";
                for (let e = primer; e < primer + 5 && e <= equips; e++) {
                    fila += aules;
                }
                console.log(fila);
            }
            break;
    }
}

let numero = e < 10 ? "0" + e : e;
let totalEquips =+ equips
let ocupades = 2 + equips
let lliures = 254 - ocupades

console.log();
console.log('--- RESUM ---');
console.log(`Equips: ${totalEquips}`);
console.log(`Adreces ocupades: ${ocupades}`);
console.log(`Adreces lliures: ${lliures}`);