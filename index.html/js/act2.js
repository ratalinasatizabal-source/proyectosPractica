function precioConIVA(precio, iva = 19) {
      return precio + (precio * (iva / 100));
    }
    function calcular() {
      let precio = parseFloat(document.getElementById("precio").value);
      let iva = parseFloat(document.getElementById("iva").value);

      if (isNaN(precio)) {
        document.getElementById("resultado").textContent = "Ingresa un precio válido.";
        return;z
      }
      let total = isNaN(iva) ? precioConIVA(precio) : precioConIVA(precio, iva);

      document.getElementById("resultado").textContent = 
        "Precio final con IVA: $" + total.toFixed(2);
    }