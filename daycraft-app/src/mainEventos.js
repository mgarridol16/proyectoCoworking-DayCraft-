import * as gestorEventos from "./services/gestorEventos.js";
import * as mostrarUI from "./ui/mostrarUI.js";

const btnNuevoEvento = document.querySelector("#btnAddEvento");
const modalEvento = document.querySelector("#modalEvento");
const formEvento = document.querySelector("#formEvento");
const btnCancelarEvento = document.querySelector("#btnCancelarEvento");
const contenedorEventos = document.querySelector("#contenedorEventos");
const btnDelEventos = document.querySelector("#btnDelTodosEventos");

let idEventoEditar = null;

const pintarEventos = () => {
  mostrarUI.pintarEventos(gestorEventos.obtenerTodosEventos());
};

gestorEventos.cargarEventos(gestorEventos.recuperarEventosDeStorage());
pintarEventos();


btnNuevoEvento.addEventListener("click", () => {
  formEvento.reset();
  idEventoEditar = null;
  modalEvento.showModal();
});


btnCancelarEvento.addEventListener("click", () => {
  formEvento.reset();
  idEventoEditar = null;
  modalEvento.close();
});


formEvento.addEventListener("submit", (event) => {
  event.preventDefault();
  const datos = new FormData(formEvento);

  if (idEventoEditar !== null) {

    const editado = gestorEventos.updateEvento(
      idEventoEditar,
      datos.get("nombreEvento").trim(),
      datos.get("fechaEvento"),
      datos.get("descripcion")
    );

    if (editado) {
      formEvento.reset();
      idEventoEditar = null;
      modalEvento.close();
      pintarEventos();
    } else {
      alert("Error al editar o ya existe un evento con ese nombre.");
    }
  } else {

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
  }
});



contenedorEventos.addEventListener("click", (e) => {
  const elemento = e.target;

  const esEliminar = elemento.classList.contains("btnDelEvento");
  const esEditar = elemento.classList.contains("btnEditEvento");

  if (esEliminar) {
    const idParaBorrar = Number(elemento.dataset.id);
    gestorEventos.delEvento(idParaBorrar);
    pintarEventos();
  }

  if (esEditar) {
    const idParaEditar = Number(elemento.dataset.id);
    const evento = gestorEventos.buscarEvento(idParaEditar);

    if (evento) {
      idEventoEditar = evento.id;

      formEvento.nombreEvento.value = evento.nombre;

      if (evento.fechaEvento) {
        formEvento.fechaEvento.valueAsDate = new Date(evento.fechaEvento);
      }

      formEvento.descripcion.value = evento.descripcion;

      modalEvento.showModal();
    }
  }

  if (elemento.classList.contains("btn-filtro-semana")) {
    const eventosSemana = gestorEventos.obtenerEventosEstaSemana();
    mostrarUI.pintarEventos(eventosSemana);
  }

  if (elemento.classList.contains("btn-filtro-mes")) {
    const eventosMes = gestorEventos.obtenerEventosEsteMes();
    mostrarUI.pintarEventos(eventosMes);
  }

  if (elemento.classList.contains("btn-filtro-todos")) {
    mostrarUI.pintarEventos(gestorEventos.obtenerTodosEventos());
  }
});

btnDelEventos.addEventListener("click", () => {
  gestorEventos.borrarTodosEventos();
  pintarEventos();
});
