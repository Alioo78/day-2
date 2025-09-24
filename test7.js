   const prompt=require('prompt-sync')();
   let tb=[];
   for(let i =1 ;i<=10;i++){
    let n=parseInt(prompt(`Entrez un nombre ${i} : `));
    tb.push(n)
   }
   let i=0;
   let somme =0;
   while(i<=tb.length){
    if(tb[i]>=0){
    somme+=tb[i]
   };
    i++
    }
 

   console.log(somme);