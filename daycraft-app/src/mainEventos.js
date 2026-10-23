import * as gestorEventos from "./services/gestorEventos.js";
import * as mostrarUI from "./ui/mostrarUI.js";


const btnNuevoEvento = document.querySelector("#btnAddEvento");
const modalEvento = document.querySelector("#modalEvento");
const formEvento = document.querySelector("#formEvento");
const btnCancelarEvento = document.querySelector("#btnCancelarEvento");
const contenedorEventos = document.querySelector("#contenedorEventos");
const btnDelEventos = document.querySelector("#btnDelTodosEventos");


const pintarEventos = () => {
  mostrarUI.pintarEventos(gestorEventos.obtenerTodosEventos());
}

gestorEventos.cargarEventos(gestorEventos.recuperarEventosDeStorage());
pintarEventos();

btnNuevoEvento.addEventListener("click", () => {
  modalEvento.showModal();
})

btnCancelarEvento.addEventListener("click", () =>{
modalEvento.close();
})

formEvento.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(formEvento);
  const creada = gestorEventos.addEventos(
    datos.get("nombreEvento").trim(),
    datos.get("fechaEvento"),
    datos.get("descripcion")
  );
  if (creada) {
    formEvento.reset();
    modalEvento.close();
    pintarEventos();
  } else {
    alert("Ya existe un evento con ese nombre.");
  }
});



contenedorEventos.addEventListener("click", (e) =>{
  if(e.target.classList.contains("btnDelEvento")){
    const idParaBorrar = Number(e.target.dataset.id);
    gestorEventos.delEvento(idParaBorrar);
    pintarEventos();
  }

  if (e.target.classList.contains("btn-filtro-semana")) {
    const eventosSemana = gestorEventos.obtenerEventosEstaSemana();
    mostrarUI.pintarEventos(eventosSemana);
  }

  if (e.target.classList.contains("btn-filtro-mes")) {
    const eventosMes = gestorEventos.obtenerEventosEsteMes();
    mostrarUI.pintarEventos(eventosMes);
  }

  if (e.target.classList.contains("btn-filtro-todos")) {
    mostrarUI.pintarEventos(gestorEventos.obtenerTodosEventos());
  }
});




btnDelEventos.addEventListener("click", () =>{
  gestorEventos.borrarTodosEventos();
  pintarEventos();
});


