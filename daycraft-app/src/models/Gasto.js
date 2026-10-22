export class Gasto {
  static contadorGlobal = 0;

  id = 0;
  nombre = "";
  fechaGasto = new Date();
  concepto = "";
  cantidad = 0;

  constructor(id = null, nombre, fechaGasto = null, concepto, cantidad = 0) {
    this.id = id ?? ++Gasto.contadorGlobal;
    Gasto.contadorGlobal = Math.max(Gasto.contadorGlobal, this.id);
    this.nombre = nombre;
    this.fechaGasto = fechaGasto ? new Date(fechaGasto) : null;
    this.concepto = concepto;
    this.cantidad = Number(cantidad);


  }
}
