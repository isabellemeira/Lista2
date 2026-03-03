const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o número do mês (1 a 12): ', (resposta) => {
    let mes = parseInt(resposta);

    switch (mes) {
        case 12:
        case 1:
        case 2:
            console.log("Estação: Verão");
            break;
        case 3:
        case 4:
        case 5:
            console.log("Estação: Outono");
            break;
        case 6:
        case 7:
        case 8:
            console.log("Estação: Inverno");
            break;
        case 9:
        case 10:
        case 11:
            console.log("Estação: Primavera");
            break;
        default:
            console.log("Mês inválido! Digite de 1 a 12.");
            break;
    }

    rl.close();
});