const form = document.querySelector("#formCallback2");
const tarea = document.querySelector("#tarea");
const prioridad = document.querySelector("#prioridad");
const resultado = document.querySelector("#resultadoCallback2");

const procesarTarea = (descripcion, nivel, callback) => {
  const etiqueta = nivel === "alta" ? "PRIORIDAD ALTA" : "Prioridad normal";
  callback(`${etiqueta}: ${descripcion}`);
};

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const descripcion = tarea.value.trim();
  if (!descripcion) {
    resultado.textContent = "Escribe una tarea antes de procesarla.";
    tarea.focus();
    return;
  }
  procesarTarea(descripcion, prioridad.value, (mensaje) => {
    resultado.textContent = `Tarea recibida. ${mensaje}`;
  });
});
