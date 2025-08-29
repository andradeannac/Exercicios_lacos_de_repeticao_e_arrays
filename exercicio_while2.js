/*Uma empresa desenvolveu uma pesquisa interna para conhecer os colaboradores da área de Desenvolvimento e precisam de um sistema para analisar os dados. Escreva um algoritmo, que leia via teclado as seguintes informações de cada colaborador: Idade (Número inteiro), Identidade de Gênero (Número Inteiro), Pessoa Desenvolvedora (Número Inteiro)*/

const leia = require("readline-sync");

console.log("PESQUISA DE COLABORADORES")

let age;
let gender;
let stack;
let question;
let new_collaborator = true;

while(new_collaborator === true){
    age = leia.questionInt("Idade: ");
    gender = leia.questionInt("Identidade de genero\n1 - Mulher Cis\n2 - Homem Cis\n3 - Nao Binario\n4 - Mulher Trans\n5 - Homem Trans\n6 - Outros\n: ");
    stack = leia.questionInt("Pessoa desenvolvedora\n1 - Backend\n2 - Frontend\n3 - Mobile\n4 - FullStack\n:");
    question = leia.question("Deseja cadastrar um novo colaborador?\nY - sim\nN - nao ");
    if(question.toUpperCase() === "N"){
        new_collaborator = false;
    }
}
