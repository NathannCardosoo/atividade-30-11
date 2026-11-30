let mensagem = document.getElementById("mensagem");
let botao = document.getElementById("alternar");

function alternarMensagem() {
    if (mensagem.style.filter === "blur(5px)") {
        mensagem.style.filter = "blur(0px)";
        botao.textContent = "Esconder";
    } else {
        mensagem.style.filter = "blur(5px)";
        botao.textContent = "Mostrar";
    }
}

botao.addEventListener("click", alternarMensagem);
