let contador= 0;
const botonContador = document.getElementById("contador");
const botonReiniciar = document.getElementById("reiniciar");

botonContador.addEventListener("click", () => {
  contador++;
  botonContador.textContent = contador;
});

botonReiniciar.addEventListener("click", () => {
  contador = 0;
  botonContador.textContent = contador;
});
