function generarNumeros() {
  let numeros = new Set();
  while (numeros.size < 100) {
    let aleatorio = Math.floor(Math.random() * 1000) + 1;
    numeros.add(aleatorio);
  }
  let listaNumeros = Array.from(numeros).sort((a, b) => a - b);
  document.getElementById("resultado").textContent = listaNumeros.join(", ");
}