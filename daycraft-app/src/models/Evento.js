export class Evento {
  static contadorGlobal = 0;

  id = 0;
  nombre = "";
  fechaEvento = new Date();
  descripcion = "";
  diasRestantes = 0;

  constructor(id = null, nombre, fechaEvento = null, descripcion) {
    this.id = id ?? ++Evento.contadorGlobal;
    Evento.contadorGlobal = Math.max(Evento.contadorGlobal, this.id);
    this.nombre = nombre;
    this.fechaEvento = fechaEvento ? new Date(fechaEvento) : null;
    this.descripcion = descripcion;
    this.diasRestantes = this.calcularDiasRestantes();


  }

  calcularDiasRestantes() {
    if (this.fechaEvento === null || isNaN(this.fechaEvento)){
        return 0;
    }
    return Math.floor((this.fechaEvento - new Date()) / 86400000);
  }
}
