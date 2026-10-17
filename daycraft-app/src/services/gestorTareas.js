import { Tarea } from '../models/Tarea';
import { tareas } from '../data/tareas';

export const esTareaValida = (dato) => {
  return (
    dato !== null &&
    dato !== null &&
    typeof dato === "object" &&
    !Array.isArray(dato) &&
    Number.isInteger(dato.idTarea) &&
    typeof dato.nombre === "string" &&
    dato.nombre.trim() !== "" &&
    typeof dato.prioridad === "string" &&
    dato.prioridad.trim() !== "" &&
    typeof dato.estado === "string" &&
    dato.estado.trim() !== "" &&
    dato.fecha_creaccion instanceof Date &&
    !isNaN(dato.fecha_creaccion) &&
    dato.fecha_vencimiento instanceof Date &&
    !isNaN(dato.fecha_vencimiento) &&
    Number.isInteger(dato.diasRestantes) &&
    typeof dato.hecha === "boolean" &&
    dato.hecha.trim() !== ""
  );
};

export const recuperarTareasDeStorage = () => {
  const texto = localStorage.getItem("tareas");

  if (texto === null) {
    return [];
  }

  try {
    const datos = JSON.parse(texto);

    if (!Array.isArray(datos) || !datos.every(esTareaValida)) {
      throw new Error("Los datos almacenados no son validos");
    }

    return datos.map(
      (dato) =>
        new Tarea(
          dato.id,
          dato.nombre,
          dato.prioridad,
          dato.estado,
          dato.fecha_creaccion,
          dato.fecha_vencimiento,
          dato.diasRestantes,
          dato.hecha,
        ),
    );
  } catch (error) {
    console.error("Error al recuperar las tareas: ", error);
    return [];
  }
};

export const subirTareasLocalStorage = (tareas) => {
  const texto = JSON.stringify(tareas);

  localStorage.setItem("tareas", texto);
};


export const addTareas = (nombreTarea, prioridad, fecha_vencimiento) => {
  for (let t of tareas) {
    if (t.nombreTarea == nombreTarea) {
      console.log("Ya existe una tarea con ese nombre");
      return false;
    }
  }
  tareas.push(new Tarea(nombreTarea, prioridad, fecha_vencimiento));
  subirTareasLocalStorage(tareas);
  return true;
};

export const delTarea = (nombreTarea) => {
  for (let t of tareas) {
    if (t.getNombre() == nombreTarea) {
      tareas.pop(t);
      subirTareasLocalStorage(tareas);
      return true;
    }
  }
  return false;
};

export const obtenerTodasTareas = () => {
  const tareas = [...tareas];
  return tareas ?? null;
};

export const buscarTarea = (nombreTarea) => {
  let tarea = null;
  for (let t of tareas) {
    if (t.getNombre() == nombreTarea) {
      tarea = t;
    }
  }
  return tarea;
};

export const buscarTareasPorPrioridad = (prioridad) => {
  const tareasPorPrioridad = [];
  for (let t of tareas) {
    if (t.getPrioridad() == prioridad) {
      tareasPorPrioridad.push(t);
    }
  }
  return tareasPorPrioridad;
};

export const obtenerTareasRealizadas = () => {
  const tareasRealizadas = [];
  for (let t of tareas) {
    if (t.isHecha()) {
      tareasRealizadas.push(t);
    }
  }
  return tareasRealizadas;
};

export const obtenerTareasPorHacer = () => {
  const tareasPorHacer = [];
  for (let t of tareas) {
    if (!t.isHecha()) {
      tareasPorHacer.push(t);
    }
  }
  return tareasPorHacer;
};

