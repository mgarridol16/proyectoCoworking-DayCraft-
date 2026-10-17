export class Tarea {
    #idTarea = "";
    #nombre = "";
    #prioridad = "";
    #estado = "";
    #fecha_creaccion = "";
    #fecha_vencimiento = "";
    #diasRestantes = 0;
    #hecha = false;

    static contadorGlobal = 0;

    constructor(nombre, estado, fecha_vencimiento){
        Tarea.contadorGlobal++;
        this.setId = Tarea.contadorGlobal;
        this.setNombre = nombre;
        this.setPrioridad = "baja";
        this.setEstado = estado;
        this.setFecha_creaccion = new Date();
        this.setFecha_vencimiento = fecha_vencimiento;
        this.setHecha = false;
        this.setDiasRestantes = this.getFecha_vencimiento;
    }

    get getId() {
        return this.#idTarea;
    }

    set setId(id){
        this.#idTarea = id;
    }

    get getNombre(){
        return this.#nombre;
    }

    set setNombre(nombre){
        this.#nombre = nombre;
    }

    get getPrioridad(){
        return this.#prioridad;
    }
    set setPrioridad(prioridad){
        let prioridades = ["baja", "media", "alta"];
        if(prioridades.includes(prioridad.toLowerCase())){
            this.#prioridad = prioridad;
        }else{
            this.#prioridad = "baja";
        }
    }

    get getEstado(){
        return this.#estado;
    }

    set setEstado(estado) {
        let estados = ["TODO", "IN PROGRESS", "DONE"];
        if(estados.includes(estado.ToUpperCase())){
            this.#estado = estado.ToUpperCase();
        }else{
            this.#estado = "TODO";
        }
    }

    get getFecha_creaccion(){
        return this.#fecha_creaccion;
    }

    set setFecha_creaccion(fecha){
        this.#fecha_creaccion = fecha;
    }

    get isHecha(){
        return this.#hecha;
    }
    set isHecha(hecha){
        this.#hecha = hecha;
    }

    get getFecha_vencimiento(){
        return this.#fecha_vencimiento;
    }
    set setFecha_vencimiento(fecha){
        this.#fecha_vencimiento = fecha;
    }

    get getDiasRestantes() {
        return this.#diasRestantes;
    }

    set setDiasRestantes(fecha_vencimiento){
        const fechaActual = new Date();
        const fechaLimite = fecha_vencimiento;
        const diferenciaMs = fechaLimite - fechaActual;

        const msPorDia = 1000 * 60 * 60 * 24;
        const diasRestantes = Math.floor(diferenciaMs / msPorDia);
        this.#diasRestantes = diasRestantes;
    }

}
