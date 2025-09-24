   const prompt=require('prompt-sync')();
let lignes = prompt("Entrez le nombre de lignes :");
let nombre = parseInt(lignes);
let count = 0;
let num = 2;

while (count < nombre) {
    let premier = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            premier = false;
            break;
        }
    }
    if (premier) {
        let ligne = "";
        for (let j = 0; j < num; j++) {
            ligne += "*";
        }
        console.log(ligne);
        count++;
    }
    num++;
}
