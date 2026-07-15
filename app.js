
const numeroContador = document.getElementById("numero-contador");
const btnSumar = document.getElementById("btn-sumar");
const btnRestar = document.getElementById("btn-restar");


let conteo = 0;

function actualizarPantalla() {
    numeroContador.textContent = conteo;

    if (conteo === 10) {
        numeroContador.classList.add("limite-alcanzado");
    } else {
        numeroContador.classList.remove("limite-alcanzado");
    }
}

btnSumar.addEventListener("click", () => {
    conteo++;
    actualizarPantalla(); 
});

btnRestar.addEventListener("click", () => {
    conteo--;
    actualizarPantalla(); 
});
