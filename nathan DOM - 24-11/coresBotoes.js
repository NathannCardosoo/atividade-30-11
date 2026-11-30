let btnVermelho = document.getElementById("vermelho");
let btnVerde = document.getElementById("verde");

function clicarVermelho() {
    if (btnVermelho.style.backgroundColor === "white") {
        btnVermelho.style.backgroundColor = "red";
        btnVermelho.style.color = "white";
    } else {
        btnVermelho.style.backgroundColor = "white";
        btnVermelho.style.color = "red";
    }
}

function clicarVerde() {
    if (btnVerde.style.backgroundColor === "white") {
        btnVerde.style.backgroundColor = "green";
        btnVerde.style.color = "white";
    } else {
        btnVerde.style.backgroundColor = "white";
        btnVerde.style.color = "green";
    }
}

btnVermelho.addEventListener("click", clicarVermelho);
btnVerde.addEventListener("click", clicarVerde);
