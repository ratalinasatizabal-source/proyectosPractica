function invertirTexto() {
  let texto = document.getElementById("texto").value;
  
  // Invertir texto
  let invertido = texto.split("").reverse().join("");

  // Mostrar resultado
  document.getElementById("resultado").textContent = "Texto invertido: " + invertido;
}
