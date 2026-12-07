const form = document.querySelector("#form2");
const nombreProducto = document.querySelector("#producto");
const cantidadProducto = document.querySelector("#cantidad");
const mensaje = document.querySelector("#mensajeInventario");
const lista = document.querySelector("#listaProductos");
const inventario = [];

const actualizarInventario = (nombre, cantidad) => new Promise((resolve, reject) => {
  window.setTimeout(() => {
    if (!nombre.trim() || !Number.isInteger(cantidad) || cantidad < 1) {
      reject(new Error("Escribe un producto y una cantidad entera mayor que cero."));
      return;
    }
    const existente = inventario.find((item) => item.nombre.toLocaleLowerCase() === nombre.trim().toLocaleLowerCase());
    if (existente) {
      existente.cantidad += cantidad;
      resolve({ item: existente, accion: "actualizado" });
    } else {
      const nuevo = { nombre: nombre.trim(), cantidad };
      inventario.push(nuevo);
      resolve({ item: nuevo, accion: "agregado" });
    }
  }, 500);
});

const renderizarInventario = () => {
  lista.replaceChildren();
  inventario.forEach((item) => {
    const fila = document.createElement("li");
    fila.textContent = `${item.nombre}: ${item.cantidad} unidad(es)`;
    lista.append(fila);
  });
};

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  mensaje.textContent = "Consultando inventario…";
  const cantidad = Number(cantidadProducto.value);
  actualizarInventario(nombreProducto.value, cantidad)
    .then(({ item, accion }) => {
      mensaje.textContent = `${item.nombre} ${accion}. Cantidad actual: ${item.cantidad}.`;
      renderizarInventario();
    })
    .catch((error) => { mensaje.textContent = error.message; });
});
