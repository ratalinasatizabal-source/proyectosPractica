function generarNumero() {
  let min = parseInt(document.getElementById("min").value) || 1;
  let max = parseInt(document.getElementById("max").value) || 100;

  if (min > max) {
    document.getElementById("resultado").textContent = "⚠️ El mínimo no puede ser mayor que el máximo";
    return;
  }

  let aleatorio = Math.floor(Math.random() * (max - min + 1)) + min;

  document.getElementById("resultado").textContent = 
    `Número generado: ${aleatorio}`;
}