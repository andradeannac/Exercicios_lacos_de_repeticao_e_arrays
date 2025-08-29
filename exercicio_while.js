//Escreva um algoritmo, que leia a idade de várias pessoas (números inteiros), via teclado e mostre na tela o total de pessoas cuja idade seja menor que 21 anos e o total de pessoas cuja idade, seja maior que 50 anos. A leitura dos dados deve ser finalizada ao digitar uma idade negativa

const leia = require("readline-sync");

let age = 1;
let under_21 = 0;
let greater_than_50 = 0;


while (age > 0){
    age = leia.questionInt("Digite uma idade: ")
    if(age <= 21){
        under_21 += 1;
    }
    else if(age >= 50){
        greater_than_50 += 1;
    }
}

console.log(`A quantidade de pessoas menores de 21 anos e igual a: ${under_21}`);
console.log(`A quantidade de pessoas maiores de 50 anos e igual a: ${greater_than_50}`);