import * as gestorGastos from "./services/gestorGastos.js";
import * as mostrarUI from "./ui/mostrarUI.js";

const btnNuevoGasto = document.querySelector("#btnAddGasto");
const modalGasto = document.querySelector("#modalGasto");
const formGasto = document.querySelector("#formGasto");
const btnCancelarGasto = document.querySelector("#btnCancelarGasto");
const contenedorGastos = document.querySelector("#contenedorGastos");
const btnDelGastos = document.querySelector("#btnEliminarTodosGastos");


const pintarGastos = () => {
  mostrarUI.pintarGastos(gestorGastos.obtenerTodosGastos());
}

gestorGastos.cargarGastos(gestorGastos.recuperarGastosDeStorage());
pintarGastos();

btnNuevoGasto.addEventListener("click", () => {
  modalGasto.showModal();
})

btnCancelarGasto.addEventListener("click", () =>{
modalGasto.close();
})

formGasto.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(formGasto);
  const creada = gestorGastos.addGastos(
    datos.get("nombreGasto").trim(),
    datos.get("fechaGasto"),
    datos.get("concepto"),
    Number(datos.get("cantidad"))
  );
  if (creada) {
    formGasto.reset();
    modalGasto.close();
    pintarGastos();
  } else {
    alert("Ya existe una tarea con ese nombre.");
  }
});



contenedorGastos.addEventListener("click", (e) =>{
  if(e.target.classList.contains("btnDelGasto")){
    const idParaBorrar = Number(e.target.dataset.id);
    gestorGastos.delGasto(idParaBorrar);
    pintarGastos();
  }

  if (e.target.classList.contains("btn-filtro-semana")) {
    const gastosSemana = gestorGastos.obtenerGastosEstaSemana();
    mostrarUI.pintarGastos(gastosSemana);
  }

  if (e.target.classList.contains("btn-filtro-mes")) {
    const gastosMes = gestorGastos.obtenerGastosEsteMes();
    mostrarUI.pintarGastos(gastosMes);
  }

  if (e.target.classList.contains("btn-filtro-todos")) {
    mostrarUI.pintarGastos(gestorGastos.obtenerTodosGastos());
  }
});



btnDelGastos.classList.add("btnEliminarTodosGastos");
btnDelGastos.addEventListener("click", () =>{
  gestorGastos.borrarTodosGastos();
  pintarGastos();
});


