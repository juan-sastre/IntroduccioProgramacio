const prompt = require('prompt-sync')();


console.log('===== NETLLEVANT =====');
console.log('1. Consultar ordinadors');
console.log('2. Consultar perifèrics');
console.log('3. Consultar serveis tècnics');
console.log('0. Sortir');

let opcio = Number(prompt('Eligeix una opció: '));

do {
    switch (opcio) {
        case 1:
            console.log('Has seleccionat ordinadors.');
            console.log();
            console.log('===== NETLLEVANT =====');
            console.log('1. Consultar ordinadors');
            console.log('2. Consultar perifèrics');
            console.log('3. Consultar serveis tècnics');
            console.log('0. Sortir');
            opcio = Number(prompt('Eligeix una opció: '));
            break;
        case 2:
            console.log('Has seleccionat perifèrics.');
            console.log();
            console.log('===== NETLLEVANT =====');
            console.log('1. Consultar ordinadors');
            console.log('2. Consultar perifèrics');
            console.log('3. Consultar serveis tècnics');
            console.log('0. Sortir');
            opcio = Number(prompt('Eligeix una opció: '));
            break;
        case 3:
            console.log('Has seleccionat serveis tècnics.');
            console.log();
            console.log('===== NETLLEVANT =====');
            console.log('1. Consultar ordinadors');
            console.log('2. Consultar perifèrics');
            console.log('3. Consultar serveis tècnics');
            console.log('0. Sortir');
            opcio = Number(prompt('Eligeix una opció: '));
            break;
        case 0:
            console.log('Gràcies per visitar NETLLEVANT!');
            break;
        default:
            console.log('Opció no vàlida.');
            console.log();
            console.log('===== NETLLEVANT =====');
            console.log('1. Consultar ordinadors');
            console.log('2. Consultar perifèrics');
            console.log('3. Consultar serveis tècnics');
            console.log('0. Sortir');
            opcio = Number(prompt('Eligeix una opció: '));
            break;
    }
} while (opcio !== 0);