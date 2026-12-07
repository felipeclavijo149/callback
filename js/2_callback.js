const form = document.querySelector("#formCallback");
const precio = document.querySelector("#precio");
const descuento = document.querySelector("#descuento");
const resultado = document.querySelector("#resultadoCallback");
const formatoCOP = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

const calcularConCallback = (valor, porcentaje, callback) => {
  const total = valor - (valor * porcentaje / 100);
  callback(total);
};

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const valor = Number(precio.value);
  const porcentaje = Number(descuento.value);

  if (precio.value === "" || descuento.value === "" || valor < 0 || porcentaje < 0 || porcentaje > 100) {
    resultado.textContent = "Ingresa un precio válido y un descuento entre 0 y 100.";
    return;
  }

  calcularConCallback(valor, porcentaje, (total) => {
    resultado.textContent = `Precio original: ${formatoCOP.format(valor)} · Descuento: ${porcentaje}% · Total: ${formatoCOP.format(total)}`;
  });
});
