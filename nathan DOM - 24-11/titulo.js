let titulo = document.getElementById("titulo");
let botao = document.getElementById("botao");

function alterarTitulo() {
    titulo.textContent = "Estou aprendendo DOM!";
}

botao.addEventListener("click", alterarTitulo);