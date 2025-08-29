//Escreva um algoritmo, que leia números inteiros via teclado, até que o número zero seja digitado. Ao final, mostre na tela a soma de todos os números digitados, que sejam positivos.

const leia = require("readline-sync");

let number;
let soma = 0;

do{
    number = leia.questionInt("Digite um numero: ");
    if(number > 0){
        soma += number;
    }
}while (number != 0);


console.log(soma);

