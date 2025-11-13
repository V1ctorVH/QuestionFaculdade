// Exercício 1
function ex1() {
    let nome = prompt("Digite seu nome:");
    document.getElementById("saida1").innerText = `Olá, ${nome}! Estou fazendo a prova parcial.`;
}

// Exercício 2
function ex2() {
    let cidade = prompt("Digite o nome da sua cidade:");
    let idade = prompt("Digite sua idade:");
    document.getElementById("saida2").innerText = `Você mora em ${cidade} e tem ${idade} anos.`;
}

// Exercício 3
function ex3() {
    let n1 = Number(document.getElementById("n1").value);
    let n2 = Number(document.getElementById("n2").value);
    let resultado = n1 + n2;
    document.getElementById("saida3").innerText = `A soma de ${n1} + ${n2} é ${resultado}`;
}

// Exercício 4
function ex4() {
    let idade = Number(document.getElementById("idade").value);
    let msg = idade >= 18 ? "Você é maior de idade." : "Você é menor de idade.";
    document.getElementById("saida4").innerText = msg;
}

// Exercício 5
function ex5() {
    let texto = "";
    for (let i = 1; i <= 10; i++) texto += i + " ";
    document.getElementById("saida5").innerText = texto;
}

// Exercício 6
function ex6() {
    let n = Number(document.getElementById("numero").value);
    document.getElementById("saida6").innerText = (n % 2 === 0) ? "O número é par." : "O número é ímpar.";
}

// Exercício 7
function ex7() {
    let num = Number(document.getElementById("tabuada").value);
    let result = "";
    for (let i = 1; i <= 10; i++) result += `${num} x ${i} = ${num * i}\n`;
    document.getElementById("saida7").innerText = result;
}

// Exercício 8
function ex8() {
    let nome = document.getElementById("nome").value;
    document.getElementById("saida8").innerText = `Olá, ${nome}! Seja bem-vindo ao JavaScript!`;
}

// Exercício 9
function ex9() {
    let a = Number(document.getElementById("maior1").value);
    let b = Number(document.getElementById("maior2").value);
    let msg = a > b ? `O maior número é ${a}` : (b > a ? `O maior número é ${b}` : "Os números são iguais.");
    document.getElementById("saida9").innerText = msg;
}

// Exercício 10
function ex10() {
    let cargos = ["Gerente", "Desenvolvedor", "Designer", "Analista de Suporte", "Coordenador"];
    document.getElementById("saida10").innerText = cargos.join("\n");
}
