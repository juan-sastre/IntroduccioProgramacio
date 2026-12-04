const prompt = require('prompt-sync')();

let edat = Number(prompt('Escriu la teva edat: '));

do {
    if (edat < 16 || edat > 100) {
    console.log('Edat incorrecta. Torna-ho a provar.')
    edat = Number(prompt('Escriu la teva edat: '));
}   else {
    console.log('Edat registrada correctament!');
    return;
}
} while (edat < 16 || edat > 100);