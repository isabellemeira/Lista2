const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Digite o saldo da sua conta bancária: ", (resposta) => {
    
    let saldo = parseFloat(resposta);

    if (isNaN(saldo)) {
        console.log("Por favor, insira um valor numérico válido.");
    } 
    else if (saldo >= 0) {
        console.log("Seu saldo é POSITIVO. Valor: R$ " + saldo.toFixed(2));
    } else {
        console.log("Seu saldo é NEGATIVO. Valor: R$ " + saldo.toFixed(2));
    }

    rl.close();
});