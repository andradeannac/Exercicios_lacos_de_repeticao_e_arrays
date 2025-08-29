//Escreva um algoritmo, que leia 10 números inteiros via teclado e mostre na tela quantos números são pares e quantos número são ímpares.

const leia = require("readline-sync");

let number;
let contador;
let pair = [];
let odd = [];

for (contador = 1; contador < 11; contador++){
    number = leia.questionInt("Digite um numero: ");
    if (number % 2 == 0){
        pair.push(number);
    }
    else{
        odd.push(number);
    }
}

console.log(`Total de numeros pares ${pair.length}. Os numeros são ${pair}`)

console.log(`Total de numeros impares ${odd.length}. Os numeros são ${odd}`)