
const prompt = require('prompt-sync')();
let n = parseInt(prompt("Entrez un entier supérieur ou égal à 2 :"));

if (n < 2) {
  console.log("Veuillez entrer un entier valide supérieur ou égal à 2.");
} else {
  console.log(`Nombres premiers entre 2 et ${n} :`);
  
  for (let i = 2; i <= n; i++) {
    if (estPremier(i)) {
      console.log(i);
    }
  }
}


function estPremier(num) {
  for (let j = 2; j <= Math.sqrt(num); j++) {
    if (num % j === 0) {
      return false;
    }
  }
  return true;
}
