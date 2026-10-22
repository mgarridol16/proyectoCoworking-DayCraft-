import { Gasto } from "../models/Gasto.js";
import { gastos } from "../data/gastos.js";


export const esGastoValido = (dato) =>
  dato !== null &&
  typeof dato === "object" &&
  !Array.isArray(dato) &&
  Number.isInteger(dato.id) &&
  dato.id > 0 &&
  typeof dato.nombre === "string" &&
  dato.nombre.trim() !== "" &&
  (dato.fechaGasto === null ||
    (typeof dato.fechaGasto === "string" &&
      !Number.isNaN(new Date(dato.fechaGasto).getTime())) ||
    dato.fechaGasto instanceof Date) &&
  typeof dato.concepto === "string" &&
  dato.concepto.trim() !== "" &&
  typeof dato.cantidad === "number" &&
  Number.isFinite(dato.cantidad) &&
  dato.cantidad > 0;


export const subirGastosLocalStorage = () => {
  try {
    localStorage.setItem("gastos", JSON.stringify(gastos));
  } catch (error) {
    console.error("No se pudieron guardar los gastos:", error);
  }
};

export const recuperarGastosDeStorage = () => {
  const texto = localStorage.getItem("gastos");
  if (texto === null) return [];

  try {
    const datos = JSON.parse(texto);
    if (!Array.isArray(datos) || !datos.every(esGastoValido)) {
      return [];
    }


    return datos.map((g) =>
        new Gasto(
        g.id,
        g.nombre,
        g.fechaGasto,
        g.concepto,
        g.cantidad
        ));

  } catch (error) {
    console.error("Error al recuperar los gastos:", error);
    return [];
  }
};

export const cargarGastos = (nuevas) => {
  gastos.push(...nuevas);
};

export const addGastos = (nombre, fechaGasto, concepto, cantidad) => {
    const nombreLimpio = nombre.trim();

  if (nombreLimpio === "") {
    return false;
  }

  if (gastos.some((g) => g.nombre.toLowerCase() === nombreLimpio.toLowerCase())) {
    return false;
  }

  gastos.push(new Gasto(null, nombreLimpio, fechaGasto, concepto, Number(cantidad)));

  subirGastosLocalStorage();

  return true;
};

export const delGasto = (idGasto) => {
  const i = gastos.findIndex((g) => g.id === parseInt(idGasto));
  if (i === -1) {
    return false;
  }

  gastos.splice(i, 1);
  subirGastosLocalStorage();
  return true;
};

export const obtenerTodosGastos = () => {
  return gastos;
};

export const buscarGasto = (idGasto) => {
  return gastos.find((g) => g.id === idGasto) ?? null;
};

export const borrarTodosGastos = () => {
  gastos.length = 0;
  subirGastosLocalStorage();
};

export const obtenerGastosEstaSemana = () => {
  const hoy = new Date();
  const hace7Dias = new Date();

  hace7Dias.setDate(hoy.getDate() - 7);


  const resultado = [];

  for (const g of gastos) {
    const fecha = new Date(g.fechaGasto);

    if (fecha >= hace7Dias) {
      resultado.push(g);
    }
  }

  return resultado;
};

export const obtenerGastosEsteMes = () => {
  const hoy = new Date();
  const mesActual = hoy.getMonth();
  const anioActual = hoy.getFullYear();

  const resultado = [];

  for (const g of gastos) {
    const fecha = new Date(g.fechaGasto);

    if (fecha.getMonth() === mesActual && fecha.getFullYear() === anioActual) {
      resultado.push(g);
    }
  }

  return resultado;
};
