const prompt = require('prompt-sync')();


const CONTRA = "SMX2026"

while (true) {
    let contra = prompt('Introdueix la contrasenya: ');
    if (contra === CONTRA) {
        console.log('Accés autoritzat!');
        break;
    }   else {
        console.log('Contrasenya incorrecta.');
}
}