const prompt=require('prompt-sync')();
const n= prompt('Enter a Number : ');
if (isNaN(n)) {
    console.log("Entrée invalide. Veuillez entrer un nombre entier.");
} else {
    if (n <= 1) {
        console.log("Le nombre n'est pas premier.")
    }
    if (n === 2) {
         console.log("Le nombre est premier.");
    }
    if (n % 2 === 0) {
       console.log("Le nombre n'est pas premier.")
    }
    for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) {
        console.log("Le nombre n'est pas premier.")
        }
    }
}