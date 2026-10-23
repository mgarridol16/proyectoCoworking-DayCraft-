import * as gestorGastos from "./services/gestorGastos.js";
import * as gestorEventos from "./services/gestorEventos.js";
import * as gestorTareas from "./services/gestorTareas.js";
import * as mostrarUI from "./ui/mostrarUI.js";


gestorTareas.cargarTareas(gestorTareas.recuperarTareasDeStorage());
gestorGastos.cargarGastos(gestorGastos.recuperarGastosDeStorage());
gestorEventos.cargarEventos(gestorEventos.recuperarEventosDeStorage());


const tareas = gestorTareas.obtenerTodasTareas();
const gastos = gestorGastos.obtenerTodosGastos();
const eventos = gestorEventos.obtenerTodosEventos();

mostrarUI.pintarResumenGeneral(tareas, gastos, eventos);

