const contenedorTareas = document.querySelector("#contenedorTareas");

export const pintarTodasTareas = (tareas) => {
  if (!contenedorTareas) return;
  contenedorTareas.innerHTML = "";

  for (const t of tareas) {
    const car = document.createElement("div");
    car.classList.add("card");

    const card_wrapper = document.createElement("div");
    card_wrapper.classList.add("card-wrapper");

    const title_wrapper = document.createElement("div");
    title_wrapper.classList.add("title-wrapper");

    const h4 = document.createElement("h4");
    h4.innerText = t.nombre;

    const span = document.createElement("span");
    span.innerText = t.prioridad.toUpperCase();

    const spanHecha = document.createElement("span");
    if (t.hecha) {
      spanHecha.innerText = "Hecha";
      spanHecha.classList.add("alert-pill", "alert-l");
    } else {
      spanHecha.innerText = "Pendiente";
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
    let fechaObj = t.fechaVencimiento ? new Date(t.fechaVencimiento) : null;
    let fechaParseada = fechaObj ? fechaObj.toLocaleDateString("es-ES") : "Sin fecha";
    fechaVencimiento.innerText = "Fecha vencimiento : " + fechaParseada;

    const diasRes = document.createElement("p");
    diasRes.innerText = "Dias restantes: " + t.diasRestantes;

    card_wrapper.append(idTarea, nombre, prioridad, fechaVencimiento, diasRes);

    const btnsTarjetas = document.createElement("div");
    btnsTarjetas.classList.add("btnsTarjetas");

    const buttonEditar = document.createElement("button");
    buttonEditar.innerHTML = `<i class="fa-solid fa-pen-to-square"></i> Editar`;
    buttonEditar.classList.add("btn-editar");
    buttonEditar.name = t.idTarea;

    const buttonEliminar = document.createElement("button");
    buttonEliminar.innerHTML = `<i class="fa-solid fa-trash"></i> Eliminar`;
    buttonEliminar.classList.add("btn-eliminar");
    buttonEliminar.name = t.idTarea;

    const buttonCompletar = document.createElement("button");
    buttonCompletar.innerText = "Completar";
    buttonCompletar.classList.add("btn-completar");
    buttonCompletar.name = t.idTarea;

    btnsTarjetas.append(buttonEditar, buttonEliminar, buttonCompletar);
    card_wrapper.appendChild(btnsTarjetas);

    car.appendChild(card_wrapper);
    contenedorTareas.appendChild(car);
  }
};

const contenedorBarra = document.querySelector("#progress-bar");

export const actualizarPorcentaje = (tareas) => {
  if (!contenedorBarra) return;
  contenedorBarra.innerHTML = "";

  const totalTareas = tareas.length;
  let totalHechas = 0;

  tareas.forEach((t) => {
    if (t.hecha) totalHechas++;
  });

  const porcentajeTareas =
    totalTareas === 0 ? 0 : (totalHechas * 100) / totalTareas;

  const titulo = document.createElement("h2");
  titulo.innerText = `${Math.round(porcentajeTareas)}% de tareas completadas`;

  const bar = document.createElement("div");
  bar.classList.add("bar");

  const barFill = document.createElement("div");
  barFill.classList.add("bar-fill");
  barFill.style.width = `${Math.round(porcentajeTareas)}%`;

  bar.appendChild(barFill);
  contenedorBarra.append(titulo, bar);
};

const contenedorGastos = document.querySelector("#contenedorGastos");

export const pintarGastos = (gastos) => {
  let totalEuros = 0;
  if (gastos && gastos.length > 0) {
    for (const g of gastos) {
      totalEuros += Number(g.cantidad);
    }
  }
  
  const elementoTotal = document.querySelector("#totalGastosMostrados");
    elementoTotal.innerText = `Total mostrado: ${totalEuros} €`;


  if (!contenedorGastos) return;
  contenedorGastos.innerHTML = "";

  if (!gastos || gastos.length === 0) {
    return;
  }

  const contenedorBtnsMostrar = document.createElement("div");
  contenedorBtnsMostrar.classList.add("contenedorBtnsMostrar");
  const button1 = document.createElement("button");
  button1.innerText = "Gastos de esta semana";
  button1.classList.add("btn-filtro-semana");
  const button2 = document.createElement("button");
  button2.innerText = "Gastos de este mes";
  button2.classList.add("btn-filtro-mes");
  const button3 = document.createElement("button");
  button3.innerText = "Todos los gastos";
  button3.classList.add("btn-filtro-todos");

  contenedorBtnsMostrar.append(button1, button2, button3);
  contenedorGastos.append(contenedorBtnsMostrar);

  const tablaGastos = document.createElement("table");
  tablaGastos.classList.add("tablaGastos");
  tablaGastos.id = "tablaGastos";

  const thead = document.createElement("thead");
  const tr = document.createElement("tr");

  const nombre = document.createElement("th");
  nombre.innerText = "Nombre";
  const fechaGasto = document.createElement("th");
  fechaGasto.innerText = "Fecha Gasto";
  const concepto = document.createElement("th");
  concepto.innerText = "Concepto";
  const cantidad = document.createElement("th");
  cantidad.innerText = "Cantidad";
  const editar = document.createElement("th");
  editar.innerText = "Editar";
  const eliminar = document.createElement("th");
  eliminar.innerText = "Eliminar";

  tr.append(nombre, fechaGasto, concepto, cantidad, editar, eliminar);
  thead.appendChild(tr);

  const tbody = document.createElement("tbody");

  for (const g of gastos) {
    const tr = document.createElement("tr");

    const nombre = document.createElement("td");
    nombre.innerText = g.nombre;

    const fechaGasto = document.createElement("td");
    const fechaObj = g.fechaGasto ? new Date(g.fechaGasto) : null;
    fechaGasto.innerText = fechaObj ? fechaObj.toLocaleDateString("es-ES") : "";

    const concepto = document.createElement("td");
    concepto.innerText = g.concepto;

    const cantidad = document.createElement("td");
    cantidad.innerText = `${g.cantidad} €`;

    const editar = document.createElement("td");
    editar.innerHTML = `<button class="btnEditGasto" data-id="${g.id}"><i class="fa-solid fa-pen-to-square"></i> Editar</button>`;

    const eliminar = document.createElement("td");
    eliminar.innerHTML = `<button class="btnDelGasto" data-id="${g.id}"><i class="fa-solid fa-trash"></i> Eliminar</button>`;

    tr.append(nombre, fechaGasto, concepto, cantidad, editar, eliminar);
    tbody.appendChild(tr);
  }

  tablaGastos.append(thead, tbody);
  contenedorGastos.appendChild(tablaGastos);
};

const contenedorEventos = document.querySelector("#contenedorEventos");

export const pintarEventos = (eventos) => {
  if (!contenedorEventos) return;
  contenedorEventos.innerHTML = "";

  if (!eventos || eventos.length === 0) {
    return;
  }

  const contenedorBtnsMostrar = document.createElement("div");
  contenedorBtnsMostrar.classList.add("contenedorBtnsMostrar");
  const button1 = document.createElement("button");
  button1.innerText = "Eventos de esta semana";
  button1.classList.add("btn-filtro-semana");
  const button2 = document.createElement("button");
  button2.innerText = "Eventos de este mes";
  button2.classList.add("btn-filtro-mes");
  const button3 = document.createElement("button");
  button3.innerText = "Todos los eventos";
  button3.classList.add("btn-filtro-todos");

  contenedorBtnsMostrar.append(button1, button2, button3);
  contenedorEventos.append(contenedorBtnsMostrar);

  for (const e of eventos) {
    const car = document.createElement("div");
    car.classList.add("card");

    const card_wrapper = document.createElement("div");
    card_wrapper.classList.add("card-wrapper");

    const title_wrapper = document.createElement("div");
    title_wrapper.classList.add("title-wrapper");

    const h4 = document.createElement("h4");
    h4.innerText = e.nombre;

    const span = document.createElement("span");
    const dias = e.diasRestantes;
    span.innerText = ` ${dias} días`;
    span.classList.add("alert-pill", "alert-h");

    title_wrapper.appendChild(h4);
    title_wrapper.appendChild(span);

    card_wrapper.appendChild(title_wrapper);

    const nombre = document.createElement("p");
    nombre.innerText = "Nombre: " + e.nombre;

    const fechaEvento = document.createElement("p");
    const fechaObj = e.fechaEvento ? new Date(e.fechaEvento) : null;
    fechaEvento.innerText =
      "Fecha evento: " + (fechaObj ? fechaObj.toLocaleDateString("es-ES") : "Sin fecha");

    const descripcion = document.createElement("p");
    descripcion.innerText = "Descripción : " + e.descripcion;

    const diasRes = document.createElement("p");
    diasRes.innerText = "Dias restantes: " + e.diasRestantes;

    card_wrapper.append(nombre, fechaEvento, descripcion, diasRes);

    const btnsTarjetas = document.createElement("div");
    btnsTarjetas.classList.add("btnsTarjetasEventos");
    btnsTarjetas.innerHTML = `
      <button class="btnDelEvento" data-id="${e.id}"><i class="fa-solid fa-trash"></i> Eliminar</button>
      <button class="btnEditEvento" data-id="${e.id}"><i class="fa-solid fa-pen-to-square"></i> Editar</button>
    `;

    card_wrapper.appendChild(btnsTarjetas);
    car.appendChild(card_wrapper);
    contenedorEventos.appendChild(car);
  }
};

const contenedorResumen = document.querySelector("#contenedorResumen");

export const pintarResumenGeneral = (tareas, gastos, eventos) => {
  if (!contenedorResumen) return;
  contenedorResumen.innerHTML = "";

  // 1. TARJETA RESUMEN TAREAS
  const cardTareas = document.createElement("div");
  cardTareas.classList.add("card", "card-resumen");

  let completadas = 0;
  for (const t of tareas) {
    if (t.hecha) completadas++;
  }
  const porcentajeTareas = tareas.length === 0 ? 0 : Math.round((completadas * 100) / tareas.length);

  cardTareas.innerHTML = `
    <div class="card-wrapper">
      <div class="title-wrapper">
        <h4><i class="fa-solid fa-tags"></i> Tareas</h4>
      </div>
      <div class="resumen-dato-principal">${porcentajeTareas}%</div>
      <div class="mini-bar">
        <div class="mini-bar-fill" style="width: ${porcentajeTareas}%"></div>
      </div>
      <p class="resumen-subtexto">Pendientes: <span>${tareas.length - completadas}</span> de ${tareas.length}</p>
    </div>
  `;

  // 2. TARJETA RESUMEN GASTOS
  const cardGastos = document.createElement("div");
  cardGastos.classList.add("card", "card-resumen");

  let totalEuros = 0;
  for (const g of gastos) {
    totalEuros += Number(g.cantidad);
  }

  cardGastos.innerHTML = `
    <div class="card-wrapper">
      <div class="title-wrapper">
        <h4><i class="fa-solid fa-euro"></i> Gastos</h4>
      </div>
      <div class="resumen-dato-principal">${totalEuros} €</div>
      <p class="resumen-subtexto">Total de registros: <span>${gastos.length}</span></p>
    </div>
  `;

  // 3. TARJETA RESUMEN EVENTOS
  const cardEventos = document.createElement("div");
  cardEventos.classList.add("card", "card-resumen");

  let proximosEventosHTML = "";
  let contador = 0;
  for (const e of eventos) {
    if (e.diasRestantes >= 0 && contador < 3) {
      proximosEventosHTML += `
        <div class="item-evento-resumen">
          <span class="nombre-evento">${e.nombre}</span>
          <span class="alert-pill alert-h">${e.diasRestantes} días</span>
        </div>`;
      contador++;
    }
  }

  if (contador === 0) {
    proximosEventosHTML = "<p class='resumen-subtexto'>Sin eventos próximos</p>";
  }

  cardEventos.innerHTML = `
    <div class="card-wrapper">
      <div class="title-wrapper">
        <h4><i class="fa-solid fa-calendar"></i> Próximos Eventos</h4>
      </div>
      <div class="lista-eventos-resumen">
        ${proximosEventosHTML}
      </div>
    </div>
  `;

  contenedorResumen.append(cardTareas, cardGastos, cardEventos);
};
