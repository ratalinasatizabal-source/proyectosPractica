function mostrarPI() {
  let pi = Math.PI.toFixed(2);
  document.getElementById("resPI").innerHTML = 
    "<span class='pi-value'>" + pi + "</span>";
}
mostrarPI();