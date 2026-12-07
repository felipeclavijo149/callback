const ciudad = document.querySelector("#ciudad");
const boton = document.querySelector("#btnConfirmar");
const estado = document.querySelector("#estadoPedido");

const confirmarEnvio = (destino) => new Promise((resolve, reject) => {
  window.setTimeout(() => {
    if (!destino) {
      reject(new Error("Selecciona una ciudad antes de confirmar el envío."));
      return;
    }
    const nombreCiudad = ciudad.options[ciudad.selectedIndex].text;
    resolve(`Envío confirmado para ${nombreCiudad}. ¡Tu solicitud quedó lista!`);
  }, 800);
});

boton.addEventListener("click", () => {
  estado.textContent = "Verificando cobertura…";
  boton.disabled = true;
  confirmarEnvio(ciudad.value)
    .then((mensaje) => { estado.textContent = mensaje; })
    .catch((error) => { estado.textContent = error.message; })
    .finally(() => { boton.disabled = false; });
});
