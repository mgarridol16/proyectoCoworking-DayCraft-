import { Tarea } from "../models/Tarea.js";
import { tareas } from "../data/tareas.js";

export const esTareaValida = (dato) =>
  dato !== null &&
  typeof dato === "object" &&
  !Array.isArray(dato) &&
  Number.isInteger(dato.idTarea) &&
  typeof dato.nombre === "string" &&
  dato.nombre.trim() !== "" &&
  ["baja", "media", "alta"].includes(dato.prioridad) &&
  (dato.fechaVencimiento === null ||
    (typeof dato.fechaVencimiento === "string" &&
      new Date(dato.fechaVencimiento).getTime() ===
        new Date(dato.fechaVencimiento).getTime())) &&
  typeof dato.hecha === "boolean";

export const subirTareasLocalStorage = () => {
  try {
    localStorage.setItem("tareas", JSON.stringify(tareas));
  } catch (error) {
    console.error("No se pudieron guardar las tareas:", error);
  }
};

export const recuperarTareasDeStorage = () => {
  const texto = localStorage.getItem("tareas");
  if (texto === null) return [];

  try {
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos) || !datos.every(esTareaValida)) {
      return [];
    }

    return datos.map(
      (d) =>
        new Tarea(
          d.nombre,
          d.prioridad,
          d.fechaVencimiento,
          d.idTarea,
          d.hecha,
          d.fechaCreacion,
        ),
    );
  } catch (error) {
    console.error("Error al recuperar las tareas:", error);
    return [];
  }
};

export const cargarTareas = (nuevas) => {
  tareas.push(...nuevas);
};

export const addTareas = (nombreTarea, fechaVencimiento, prioridad) => {
  const nombre = nombreTarea.trim();
  if (nombre === "") {
    return false;
  }
  if (tareas.some((t) => t.nombre.toLowerCase() === nombre.toLowerCase())) {
    return false;
  }
  tareas.push(new Tarea(nombre, prioridad, fechaVencimiento));
  subirTareasLocalStorage();
  return true;
};

export const delTarea = (idTarea) => {
  const i = tareas.findIndex((t) => t.idTarea === parseInt(idTarea));
  if (i === -1) {
    return false;
  }

  tareas.splice(i, 1);
  subirTareasLocalStorage();
  return true;
};

export const updateTarea = (idTarea, nombreTarea, fechaVencimiento, prioridad) => {
  const idParseado = parseInt(idTarea);
  const tarea = tareas.find((t) => t.idTarea === idParseado);
  if (tarea === undefined) {
    return false;
  }

  const nombre = nombreTarea.trim();
  if (nombre === "") {
    return false;
  }

  const nombreLimpio = nombre.toLowerCase();
  if (
    tareas.some(
      (t) => t.idTarea !== idParseado && t.nombre.toLowerCase() === nombreLimpio,
    )
  ) {
    return false;
  }

  tarea.nombre = nombre;
  tarea.prioridad = ["baja", "media", "alta"].includes(String(prioridad).toLowerCase())
    ? String(prioridad).toLowerCase()
    : "baja";
  tarea.fechaVencimiento = fechaVencimiento ? new Date(fechaVencimiento) : null;
  tarea.diasRestantes = tarea.calcularDiasRestantes();
  subirTareasLocalStorage();
  return true;
};

export const obtenerTodasTareas = () => {
  return tareas;
};

export const buscarTarea = (idTarea) => {
  return tareas.find((t) => t.idTarea === idTarea) ?? null;
};

export const borrarTodasTareas = () => {
  tareas.length = 0;
  subirTareasLocalStorage();
};

export const completarTarea = (idTareaComple) => {
  let idParseado = parseInt(idTareaComple);
  let tareaEncontrada = tareas.find((t) => t.idTarea === idParseado);
  if (tareaEncontrada) {
    tareaEncontrada.hecha = true;
    subirTareasLocalStorage();
    return true;
  }
  return false;
};
