export class Tarea {
  static contadorGlobal = 0;

  idTarea = 0;
  nombre = "";
  prioridad = "baja";
  fechaCreacion = new Date();
  fechaVencimiento = null;
  diasRestantes = 0;
  hecha = false;

  constructor(nombre, prioridad, fechaVencimiento, idTarea = null, hecha = false, fechaCreacion = null) {
    this.idTarea = idTarea ?? ++Tarea.contadorGlobal;
    Tarea.contadorGlobal = Math.max(Tarea.contadorGlobal, this.idTarea);
    this.nombre = nombre;
    this.prioridad = ["baja", "media", "alta"].includes(String(prioridad).toLowerCase()) ? String(prioridad).toLowerCase() : "baja";
    this.fechaVencimiento = fechaVencimiento ? new Date(fechaVencimiento) : null;
    if(fechaCreacion){
      this.fechaCreacion = new Date(fechaCreacion);
    }
    
    this.diasRestantes = this.calcularDiasRestantes();
    this.hecha = hecha;
  }

  calcularDiasRestantes() {
    if (this.fechaVencimiento === null || isNaN(this.fechaVencimiento)){
        return 0;
    }
    return Math.floor((this.fechaVencimiento - new Date()) / 86400000);
  }
}
