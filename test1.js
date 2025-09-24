const prompt=require('prompt-sync')();
const n= prompt('Enter a Number : ');
let i=1;
while(i<=10){
console.log(n,' x ',i,' = ',n*i);
i++;
}