const readline = require("readline-sync");

let numbers = [23, 5, 17, 42, 8, 91, 30, 64, 12, 77];

let searchNumber = readline.questionInt("Digite o numero que deseja pesquisar: ");

let position = numbers.indexOf(searchNumber);

if (position !== -1) {
    console.log(`O numero ${searchNumber} esta na posicao: ${position}`);
} else {
    console.log("Numero nao encontrado!");
}