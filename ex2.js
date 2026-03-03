let temperatura = 18;

let classificacao = "";

if (temperatura <= 15) {
    classificacao = "Frio";
} else if (temperatura > 30) {
    classificacao = "Quente";
} else {
    classificacao = "Agradável";
}

console.log("Temperatura digitada: " + temperatura + "°C");
console.log("Classificação: " + classificacao);