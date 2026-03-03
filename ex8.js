let num1 = 10;
let num2 = 5;
let operacao = "+"; 

let resultado;

if (operacao === "+") {
    resultado = num1 + num2;
    console.log("Resultado da Soma: " + resultado);
} else if (operacao === "-") {
    resultado = num1 - num2;
    console.log("Resultado da Subtração: " + resultado);
} else if (operacao === "*") {
    resultado = num1 * num2;
    console.log("Resultado da Multiplicação: " + resultado);
} else if (operacao === "/") {

    if (num2 !== 0) {
        resultado = num1 / num2;
        console.log("Resultado da Divisão: " + resultado);
    } else {
        console.log("Erro: Não é possível dividir por zero.");
    }
} else {
    console.log("Operação inválida! Use +, -, * ou /.");
}