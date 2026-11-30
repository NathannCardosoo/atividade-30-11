const quadrado1 = document.querySelector("#quadrado1")
const quadrado2 = document.querySelector("#quadrado2")
const botao = document.querySelector("#trocar")
let invertido = false;
function trocarCores(){
    if(invertido === false ){
        quadrado1.style.backgroundColor = "blue"
        quadrado2.style.backgroundColor = "yellow"
        invertido = true;
    }else{
        quadrado1.style.backgroundColor = "yellow"
        quadrado2.style.backgroundColor = "blue"
        invertido = false;
    }
}
 botao.addEventListener("click", trocarCores)