const prompt = require('prompt-sync')();

let i = 0

for (let i = 0; i <= 50; i++) {
    if (i % 5 === 0) continue; {
        console.log(i)
    }
}