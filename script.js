const botaoContato = document.getElementById("botao-contato");
const paragrafoContato = document.getElementById("contato");

botaoContato.addEventListener("click", function () {
  paragrafoContato.textContent = "E-mail: hugomoreiradasilva011@gmail.com";
  botaoContato.textContent = "Contato exibido";
});