 const prompt=require('prompt-sync')();
   let tb =[];
   for( let i =1 ; i<=3; i++){
    let n=prompt(`Entrez la chaîne : ${i} : `);
    tb.push(n);
   }
   let x=prompt(`Entrez la chaîne à rechercher : `);
   let counter = 0
   let checker= false;
   for(let i = 0;i<=tb.length;i++){
    if(x===tb[i]){
        checker=true;
        counter=i
    }else{
        
    }
   }

   if(checker == true){
    console.log(`La chaîne "${x}" a été trouvée à la position <<${counter}>>.`);
   }else{
    console.log("La chaine pas trouvée .")
   }