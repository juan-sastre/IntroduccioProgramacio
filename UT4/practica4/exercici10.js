const prompt = require('prompt-sync')();

let cont = 1;
const CONTRA = "LLEVANT";

while (true) {
    console.log(`Intent ${cont} de 5`);
    let contra = prompt('Introdueix la contrasenya: ');
    if (contra === CONTRA) {
        console.log('Accés autoritzat!')
        break;
    }   else if (cont >= 5) {
        console.log('Accés bloquejat!')
        break;
    }   else {
        console.log('Contrasenya incorrecta.')
        cont++
        console.log()
    }
}