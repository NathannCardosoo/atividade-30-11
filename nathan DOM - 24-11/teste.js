const campoNome = document.getElementById("Nome");
const campoBotao = document.getElementById("Enviar");
const mensagem = document.getElementById("Mensagem");
const limpar = document.getElementById("Limpar");

function mostrarMensagem(){
    const nome = campoNome.value;

    if(nome === ""){
        mensagem.textContent = "Nome obrigatório!";
        mensagem.style.color = "red";
    }else {
        mensagem.textContent = "Bem vindo(a), " + nome + "!";
        mensagem.style.color = "green";
    }
}

function limparNome(){
    campoNome.value = "";
    mensagem.textContent = "";
}

campoBotao.addEventListener("click", mostrarMensagem);
limpar.addEventListener("click", limparNome);
