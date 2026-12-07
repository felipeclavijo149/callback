const form = document.querySelector("#formFlecha");
const input = document.querySelector("#nombre");
const salida = document.querySelector("#errorNombre");

const saludar = (nombre) => `¡Hola, ${nombre}! Bienvenido al ejercicio.`;

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const nombre = input.value.trim();
  salida.className = "error";

  if (!nombre) {
    salida.textContent = "Escribe tu nombre para continuar.";
    input.focus();
    return;
  }

  salida.className = "success";
  salida.textContent = saludar(nombre);
});

input.addEventListener("input", () => {
  salida.textContent = "";
  salida.className = "error";
});
