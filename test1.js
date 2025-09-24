   const prompt=require('prompt-sync')();
   let tb =[];
   for( let i =1 ; i<=5; i++){
    let n=parseInt(prompt(`Entrez un nombre ${i} : `));
    tb.push(n);
   }
   console.log(tb.reverse())
