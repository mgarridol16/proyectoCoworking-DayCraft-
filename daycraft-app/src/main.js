import { Tarea } from './models/Tarea';
import * as gestorTareas from './services/gestorTareas';
import * as mostrarUI from './ui/mostrarUI';

const modal = document.querySelector("#modalTarea");
const btnNuevaTarea = document.querySelector("#btnNuevaTarea");
const btnCancelar = document.querySelector("#btnCancelar");
const form = document.querySelector("#formTarea");

btnNuevaTarea.addEventListener("click", () => {
  modal.showModal();
});

btnCancelar.addEventListener("click", () => {
  modal.closest();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const datos = new FormData(form);
  const tarea = gestorTareas.addTareas(datos.get("nombreTarea").trim(), datos.get("prioridad").trim(), datos.get("fechaVencimiento").trim());
  if(tarea) console.log("Tarea ")
})

