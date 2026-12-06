// --- Exercício 5: Botão de contato ---
const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

botaoContato.addEventListener("click", function () {
  paragrafoContato.textContent = "E-mail: hugomoreiradasilva011@gmail.com";
  botaoContato.textContent = "Contato exibido";
});

// --- Exercício 6: Calculadora de média ---
const botaoCalcular = document.getElementById("botao-calcular");
const paragrafoResultado = document.getElementById("resultado");

botaoCalcular.addEventListener("click", function () {
  const nota1 = Number(document.getElementById("nota1").value);
  const nota2 = Number(document.getElementById("nota2").value);
  const media = (nota1 + nota2) / 2;

  if (media >= 6) {
    paragrafoResultado.textContent = "Sua média é " + media + " - Aprovado";
  } else {
    paragrafoResultado.textContent = "Sua média é " + media + " - Reprovado";
  }
});