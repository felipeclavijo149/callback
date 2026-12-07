const form = document.querySelector("#form1");
const nombre = document.querySelector("#nombre");
const salida = document.querySelector("#estadoPromesa");
const error = document.querySelector("#errorNombre");
const boton = form.querySelector("button[type='submit']");

const saludarConPromesa = (valor) => new Promise((resolve, reject) => {
  window.setTimeout(() => {
    if (valor.trim()) {
      resolve(`¡Hola, ${valor.trim()}! La promesa se resolvió correctamente.`);
    } else {
      reject(new Error("La promesa se rechazó: escribe un nombre para continuar."));
    }
  }, 900);
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  error.textContent = "";
  salida.textContent = "Pendiente: la promesa está esperando…";
  boton.disabled = true;

  saludarConPromesa(nombre.value)
    .then((mensaje) => { salida.textContent = mensaje; })
    .catch((problema) => { error.textContent = problema.message; salida.textContent = "La promesa terminó con un error."; })
    .finally(() => { boton.disabled = false; });
});
