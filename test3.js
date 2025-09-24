   const prompt=require('prompt-sync')();
   let input = prompt("Entrez un nombre (positif < 100, ou 0 pour terminer):");
    let sum = 0;
    let max = 0;

    let i=0;
    while (i<=input) {
       

        if (input === 0) {
            break;
        }

        if (input > 0 && input < 100) {
            sum += i;
            if (input > max) {
                max = input;
            }
        }
        i++
    }

    console.log("La somme des nombres valides est : " + sum);
    console.log("Le maximum des nombres valides est : " + max);