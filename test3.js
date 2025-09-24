 const prompt=require('prompt-sync')();
   let tb =[];
   for( let i =1 ; i<=8; i++){
    let n=parseInt(prompt(`Entrez nombre ${i} : `));
    tb.push(n);
   }
   let x=parseInt(prompt(`Entrez un nombre : `));
   let counter = 0
   let checker= false;
   for(let i = 0;i<=tb.length;i++){
    if(x==tb[i]){
        checker=true;
        counter=i
    }else{
        
    }
   }

   if(checker == true){
    console.log("Found it and it's location is :" , counter);
   }else{
    console.log("Number Not Found :( ")
   }