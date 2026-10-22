const app = document.querySelector("#app");
const contenedorTareas = document.querySelector("#contenedorTareas");

export const pintarTodasTareas = (tareas) => {
contenedorTareas.innerHTML = "";

  for(const t of tareas){
    const car = document.createElement("div");

    car.classList.add("card");

    const card_wrapper = document.createElement("div");
    card_wrapper.classList.add("card-wrapper");

    const title_wrapper = document.createElement("div");
    title_wrapper.classList.add("title-wrapper");

    const h4 = document.createElement("h4");
    h4.innerText=t.nombre;

    const span = document.createElement("span");
    span.innerText = t.prioridad.toUpperCase();

    const spanHecha = document.createElement("span");
    if(t.hecha){
        spanHecha.innerHTML = "Hecha"
    }else{
        spanHecha.innerHTML = "Pendiente"
    }

    if(t.hecha){
      spanHecha.classList.add("alert-pill", "alert-l");
    }else{
      spanHecha.classList.add("alert-pill", "alert-h");
    }


    if (t.prioridad.toLowerCase() === "baja") {
      span.classList.add("alert-pill", "alert-l");
    } else if (t.prioridad.toLowerCase() === "media") {
      span.classList.add("alert-pill", "alert-m");
    } else if (t.prioridad.toLowerCase() === "alta") {
      span.classList.add("alert-pill", "alert-h");
    }

    title_wrapper.appendChild(h4);
    title_wrapper.append(spanHecha, span);

    card_wrapper.appendChild(title_wrapper);



    const idTarea = document.createElement("p");
    idTarea.innerText = "ID tarea: " + t.idTarea;

    const nombre = document.createElement("p");
    nombre.innerText = "Nombre: " + t.nombre;

    const prioridad = document.createElement("p");
    prioridad.innerText = "Prioridad: " + t.prioridad;

    const fechaVencimiento = document.createElement("p");
    let fechaParseada = t.fechaVencimiento.toLocaleDateString('es-ES')
    fechaVencimiento.innerText = "Fecha vencimiento : " + fechaParseada;

    const diasRes = document.createElement("p");
    diasRes.innerText="Dias restantes: " + t.diasRestantes;

    card_wrapper.append(idTarea, nombre, prioridad, fechaVencimiento, diasRes);

    const btnsTarjetas = document.createElement("div");
    btnsTarjetas.classList.add("btnsTarjetas");

    const buttonEliminar = document.createElement("button");
    buttonEliminar.innerText = "Eliminar Tarea";
    buttonEliminar.classList.add("btn-eliminar");
    buttonEliminar.name=t.idTarea;

    const buttonCompletar = document.createElement("button");
    buttonCompletar.innerText = "Completar";
    buttonCompletar.classList.add("btn-completar");
    buttonCompletar.name = t.idTarea;

    btnsTarjetas.append(buttonEliminar, buttonCompletar);
    card_wrapper.appendChild(btnsTarjetas);

    car.appendChild(card_wrapper);
    contenedorTareas.appendChild(car);

  }

}

const contenedorBarra = document.querySelector("#progress-bar");
export const actualizarPorcentaje = (tareas) => {
  contenedorBarra.innerHTML = "";

  const totalTareas = tareas.length;
  let totalHechas = 0

  tareas.forEach((t) => {
    if(t.hecha) totalHechas++;
  });

  const porcentajeTareas = totalTareas === 0 ? 0 : (totalHechas * 100) / totalTareas;

  const titulo = document.createElement("h2");
  titulo.innerText = `${Math.round(porcentajeTareas)}% de tareas completadas`;

  const bar = document.createElement("div");
  bar.classList.add("bar");

  const barFill = document.createElement("div");
  barFill.classList.add("bar-fill");
  barFill.style.width = `${ Math.round(porcentajeTareas)}%`;

  bar.appendChild(barFill);
  contenedorBarra.append(titulo, bar);
}
