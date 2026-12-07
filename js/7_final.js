const form = document.querySelector("#formRegistro");
const nombre = document.querySelector("#nombre");
const documento = document.querySelector("#documento");
const correo = document.querySelector("#correo");
const programa = document.querySelector("#programa");
const observaciones = document.querySelector("#observaciones");
const estado = document.querySelector("#estadoSistema");
const tbody = document.querySelector("#tablaAprendices");
const contador = document.querySelector("#contador");
const btnLimpiar = document.querySelector("#btnLimpiarTodo");
const KEY = "laboratorioAprendicesV1";
let aprendices = cargarAprendices();

function cargarAprendices() {
  try {
    const guardados = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(guardados) ? guardados : [];
  } catch {
    return [];
  }
}

function guardarAprendices() {
  try {
    localStorage.setItem(KEY, JSON.stringify(aprendices));
    return true;
  } catch {
    estado.textContent = "No se pudo guardar en este navegador. Revisa el almacenamiento local.";
    return false;
  }
}

function renderizarAprendices() {
  tbody.replaceChildren();
  aprendices.forEach((aprendiz) => {
    const fila = document.createElement("tr");
    [aprendiz.documento, aprendiz.nombre, aprendiz.correo, aprendiz.programa, aprendiz.modalidad].forEach((valor) => {
      const celda = document.createElement("td");
      celda.textContent = valor;
      fila.append(celda);
    });
    const accion = document.createElement("td");
    const boton = document.createElement("button");
    boton.type = "button";
    boton.dataset.eliminar = aprendiz.documento;
    boton.textContent = "Eliminar";
    accion.append(boton);
    fila.append(accion);
    tbody.append(fila);
  });
  contador.textContent = String(aprendices.length);
}

function validar() {
  const errores = {
    nombre: nombre.value.trim() ? "" : "Escribe el nombre completo.",
    documento: documento.value.trim() ? "" : "Escribe el documento.",
    correo: correo.validity.valid && correo.value.trim() ? "" : "Escribe un correo válido.",
    programa: programa.value ? "" : "Selecciona un programa.",
  };
  document.querySelector("#errorNombre").textContent = errores.nombre;
  document.querySelector("#errorDocumento").textContent = errores.documento;
  document.querySelector("#errorCorreo").textContent = errores.correo;
  document.querySelector("#errorPrograma").textContent = errores.programa;
  const primerError = Object.keys(errores).find((campo) => errores[campo]);
  if (primerError) document.querySelector(`#${primerError}`).focus();
  return !primerError;
}

const registrarConPromesa = (nuevo) => new Promise((resolve, reject) => {
  window.setTimeout(() => {
    const doc = nuevo.documento.toLocaleLowerCase();
    const mail = nuevo.correo.toLocaleLowerCase();
    const duplicado = aprendices.some((item) => item.documento.toLocaleLowerCase() === doc || item.correo.toLocaleLowerCase() === mail);
    if (duplicado) {
      reject(new Error("Ya existe un aprendiz con ese documento o correo."));
    } else {
      resolve(nuevo);
    }
  }, 450);
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  estado.className = "message";
  if (!validar()) {
    estado.textContent = "Revisa los campos señalados.";
    return;
  }

  const nuevo = {
    nombre: nombre.value.trim(),
    documento: documento.value.trim(),
    correo: correo.value.trim(),
    programa: programa.value,
    modalidad: form.querySelector("input[name='modalidad']:checked").value,
    observaciones: observaciones.value.trim(),
  };
  const botonGuardar = document.querySelector("#btnGuardar");
  botonGuardar.disabled = true;
  estado.textContent = "Validando inscripción…";

  registrarConPromesa(nuevo)
    .then((aprendiz) => {
      aprendices.push(aprendiz);
      if (guardarAprendices()) {
        renderizarAprendices();
        estado.textContent = `Inscripción guardada para ${aprendiz.nombre}.`;
        form.reset();
      } else {
        aprendices.pop();
      }
    })
    .catch((error) => { estado.textContent = error.message; })
    .finally(() => { botonGuardar.disabled = false; });
});

tbody.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-eliminar]");
  if (!boton) return;
  const documentoEliminar = boton.dataset.eliminar;
  aprendices = aprendices.filter((item) => item.documento !== documentoEliminar);
  guardarAprendices();
  renderizarAprendices();
  estado.textContent = "Registro eliminado.";
});

btnLimpiar.addEventListener("click", () => {
  if (!aprendices.length) {
    estado.textContent = "No hay registros para borrar.";
    return;
  }
  if (!window.confirm("¿Borrar todos los registros guardados en este navegador?")) return;
  aprendices = [];
  guardarAprendices();
  renderizarAprendices();
  estado.textContent = "Se borraron todos los registros locales.";
});

renderizarAprendices();
