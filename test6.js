const prompt=require('prompt-sync')();
let base = 2
let exposant = 3
let resultat = prompt("Entrez un nombre : ");

let i = 0
while (i < exposant) {
  resultat = resultat * base
  i++
}

console.log(resultat)
