const prompt = require('prompt-sync')();

let cont = 0
let impo = 0
let opcio = 0
let codi = 0
let nom = ''
let preu = 0
let quan = 0
let descom = 0

do {
    console.log('=== CAIXA · NETLLEVANT ===')
    console.log('1. Afegir producte')
    console.log('2. Veure el tiquet')
    console.log('3. Buidar el tiquet')
    console.log('0. Cobrar i sortir')
    opcio = Number(prompt('Eligeix una opció: '))

    switch (opcio) {
        case 1:
            console.log();
            console.log('--- CATÀLEG ---');
            console.log('1. Ratolí · 15 €')
            console.log('2. Teclat · 25 €')
            console.log('3. Auriculars · 40 €')
            console.log('4. Cable HDMI · 8 €')
            console.log('5. Memòria USB · 12 €')

             codi = Number(prompt('Codi del producte: '))
            while (codi < 1 || codi > 5) {
                console.log('Codi no vàlid.')
                codi = Number(prompt('Codi del producte: '))
            }

            switch (codi) {
                case 1: nom = "Ratolí"; preu = 15; break;
                case 2: nom = "Teclat"; preu = 25; break;
                case 3: nom = "Auriculars"; preu = 40; break;
                case 4: nom = "Cable HDMI"; preu = 8; break;
                case 5: nom = "Memòria USB"; preu = 12; break;
            }

            quan = Number(prompt('Quantitat: '))
            while (quan < 1) {
                console.log('La quantitat ha de ser 1 o més.')
                quan = Number(prompt('Quantitat: '))
            }
            cont += quan
            impo += preu * quan
            console.log(`Afegit: ${quan} x ${nom} = ${impo} €.`)
            console.log();
            break;
        case 2:
            console.log(`Tiquet: ${cont} articles · ${impo} €`);
            console.log();
            break;
        case 3:
            impo = 0
            cont = 0
            console.log('Tiquet buidat.');
            console.log();
            break;
        case 0:
            break;
        default:
            console.log('Opció no vàlida.');
            console.log();
            break;
    }
} while (opcio > 0)

if (cont = 0) {
    console.log('No hi ha cap producte al tiquet. Fins aviat!')
}   else if (impo >= 100) {
    descom = - 10
}   else if (impo >= 50 && impo < 100) {
    descom = - 5
}

let total = impo + descom

let importTotal = Number(prompt('Escriu el import: '));
let insu = total - importTotal

console.log();
console.log('--- COBRAMENT ---');
console.log(`Articles: ${cont}`);
console.log(`Import: ${impo}`);
console.log(`Descompte: ${descom}`);
console.log(`TOTAL A PAGAR: ${total}`);
console.log(`Import lliurat pel client: ${importTotal}`);

while (importTotal < total) {
    console.log(`(Import insuficient. Falten ${insu} €.`)
    importTotal = Number(prompt('Escriu el import: '));
    importTotal = importTotal + total
    console.log(`Import lliurat pel client: ${importTotal}`);
}

let canvi = importTotal - total

console.log(`Canvi: ${canvi}`)
console.log(`Gràcies per la compra!`);