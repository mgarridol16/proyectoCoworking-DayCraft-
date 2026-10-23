import { Evento } from "../models/Evento.js";
import { eventos } from "../data/eventos.js";

export const esEventoValido = (dato) =>
  dato !== null &&
  typeof dato === "object" &&
  !Array.isArray(dato) &&
  Number.isInteger(dato.id) &&
  dato.id > 0 &&
  typeof dato.nombre === "string" &&
  dato.nombre.trim() !== "" &&
  (dato.fechaEvento === null ||
    (typeof dato.fechaEvento === "string" &&
      new Date(dato.fechaEvento).getTime() ===
        new Date(dato.fechaEvento).getTime())) &&
  typeof dato.descripcion === "string" &&
  dato.descripcion.trim() !== "";

export const subirEventoLocalStorage = () => {
  try {
    localStorage.setItem("eventos", JSON.stringify(eventos));
  } catch (error) {
    console.error("No se pudieron guardar los eventos:", error);
  }
};

export const recuperarEventosDeStorage = () => {
  const texto = localStorage.getItem("eventos");
  if (texto === null) return [];

  try {
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos) || !datos.every(esEventoValido)) {
      return [];
    }

    return datos.map(
      (e) => new Evento(e.id, e.nombre, e.fechaEvento, e.descripcion),
    );
  } catch (error) {
    console.error("Error al recuperar los eventos:", error);
    return [];
  }
};

export const cargarEventos = (nuevas) => {
  eventos.push(...nuevas);
};

export const addEventos = (nombre, fechaEvento, descripcion) => {
  const nombreLimpio = nombre.trim();

  if (nombreLimpio === "") {
    return false;
  }

  if (
    eventos.some((e) => e.nombre.toLowerCase() === nombreLimpio.toLowerCase())
  ) {
    return false;
  }

  eventos.push(
    new Evento(null, nombreLimpio, fechaEvento, descripcion),
  );

  subirEventoLocalStorage();

  return true;
};

export const delEvento = (idEvento) => {
  const i = eventos.findIndex((e) => e.id === parseInt(idEvento));
  if (i === -1) {
    return false;
  }

  eventos.splice(i, 1);
  subirEventoLocalStorage();
  return true;
};

export const updateEvento = (idEvento, nombre, fechaEvento, descripcion) => {
  const idParseado = parseInt(idEvento);
  const evento = eventos.find((e) => e.id === idParseado);
  if (evento === undefined) {
    return false;
  }

  const nombreLimpio = nombre.trim();
  if (nombreLimpio === "" || !descripcion || descripcion.trim() === "") {
    return false;
  }

  const nombreComprobado = nombreLimpio.toLowerCase();
  if (
    eventos.some(
      (e) => e.id !== idParseado && e.nombre.toLowerCase() === nombreComprobado,
    )
  ) {
    return false;
  }

  evento.nombre = nombreLimpio;
  evento.fechaEvento = fechaEvento ? new Date(fechaEvento) : null;
  evento.descripcion = descripcion.trim();
  evento.diasRestantes = evento.calcularDiasRestantes();
  subirEventoLocalStorage();
  return true;
};

export const obtenerTodosEventos = () => {
  return eventos;
};

export const buscarEvento = (idEvento) => {
  return eventos.find((e) => e.id === idEvento) ?? null;
};

export const borrarTodosEventos = () => {
  eventos.length = 0;
  subirEventoLocalStorage();
};

export const obtenerEventosEstaSemana = () => {
  const resultado = [];

  for (const e of eventos) {
    if (e.diasRestantes >= 0 && e.diasRestantes <= 7) {
      resultado.push(e);
    }
  }

  return resultado;
};

export const obtenerEventosEsteMes = () => {
  const hoy = new Date();
  const mesActual = hoy.getMonth();
  const anioActual = hoy.getFullYear();

  const resultado = [];

  for (const e of eventos) {
    const fecha = new Date(e.fechaEvento);

    if (fecha.getMonth() === mesActual && fecha.getFullYear() === anioActual) {
      resultado.push(e);
    }
  }

  return resultado;
};
