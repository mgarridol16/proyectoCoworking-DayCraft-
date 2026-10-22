import * as gestorTareas from "./services/gestorTareas.js";
import * as mostrarUI from "./ui/mostrarUI.js";


const modal = document.querySelector("#modalTarea");
const btnNuevaTarea = document.querySelector("#btnAddTarea");
const btnCancelar = document.querySelector("#btnCancelar");
const form = document.querySelector("#formTarea");

const pintarTareas = () => {
  mostrarUI.actualizarPorcentaje(gestorTareas.obtenerTodasTareas());
  mostrarUI.pintarTodasTareas(gestorTareas.obtenerTodasTareas());
}


gestorTareas.cargarTareas(gestorTareas.recuperarTareasDeStorage());
pintarTareas();

btnNuevaTarea.addEventListener("click", () => {
  modal.showModal();
})
btnCancelar.addEventListener("click", () =>{
modal.close();
})

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(form);
  const creada = gestorTareas.addTareas(
    datos.get("nombreTarea").trim(),
    datos.get("fechaVencimiento"),
    datos.get("prioridad"),
  );
  if (creada) {
    form.reset();
    modal.close();
    pintarTareas();
  } else {
    alert("Ya existe una tarea con ese nombre.");
  }
});

const contenedorTareas = document.querySelector("#contenedorTareas");
contenedorTareas.addEventListener("click", (e) =>{
  if(e.target.classList.contains("btn-eliminar")){
    let id = e.target.name;
    gestorTareas.delTarea(id);
    pintarTareas();
  }

  if(e.target.classList.contains("btn-completar")){
    let id = e.target.name;
    gestorTareas.completarTarea(id);
    pintarTareas();
  }
})


const btnDelTareas = document.querySelector("#btnElTareas");
btnDelTareas.classList.add("btnDelTarea");
btnDelTareas.addEventListener("click", () =>{
  gestorTareas.borrarTodasTareas();
  pintarTareas();
});

