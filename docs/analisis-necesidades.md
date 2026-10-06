# Análisis de necesidades

## Usuarios implicados

- Usuario principal: estudiante o usuario individual.
- Profesores de DIW/DWEC: supervisores y evaluadores del proyecto.

---

## N1 - Gestión de tareas

### Problema

El usuario necesita organizar sus tareas pendientes.

### Funcionalidades

- Añadir tareas.
- Editar tareas.
- Eliminar tareas.
- Ver tareas.

### Preguntas abiertas

- ¿Las tareas tienen fecha?
- ¿Se pueden marcar como completadas?
- ¿Tienen prioridad?

### Requisitos

- **RF-N1.1:** El sistema permitirá añadir tareas.
- **RF-N1.2:** El sistema permitirá editar tareas.
- **RF-N1.3:** El sistema permitirá eliminar tareas.
- **RF-N1.4:** El sistema permitirá consultar tareas.

---

## N2 - Registro de eventos o planes

### Problema

El usuario necesita organizar y recordar sus eventos o planes.

### Funcionalidades

- Guardar eventos indicando fecha y descripción.
- Ver los eventos ordenados por fecha.
- Borrar eventos.
- Distinguir eventos próximos y pasados según su fecha.

### Preguntas abiertas

- ¿Los eventos tienen hora además de fecha?
- ¿Se pueden editar los eventos?
- ¿Qué se considera exactamente un evento próximo?

### Requisitos

- RF-N2.1: El sistema permitirá guardar eventos con fecha y descripción.
- RF-N2.2: El sistema permitirá consultar los eventos ordenados por fecha.
- RF-N2.3: El sistema permitirá eliminar eventos.
- RF-N2.4: El sistema permitirá diferenciar eventos próximos y pasados según su fecha.

---

## N3 - Control de gastos personales

### Problema

El usuario necesita registrar sus gastos para llevar un control de su dinero.

### Funcionalidades

- Añadir gastos indicando importe y concepto.
- Ver los gastos registrados y su fecha.
- Borrar gastos.
- Consultar el total gastado en un día, semana o mes.

### Preguntas abiertas

- ¿La fecha del gasto la introduce el usuario o se pone automáticamente?
- ¿Se pueden editar los gastos?
- ¿Cómo se calcula exactamente una semana?
- ¿Cómo se calcula exactamente un mes?
- ¿Qué moneda se utilizará?
- ¿La fecha forma parte de los datos del gasto?
- ¿La fecha se introduce manualmente o se asigna automáticamente?
  
### Requisitos

- RF-N3.1: El sistema permitirá añadir gastos indicando importe y concepto.
- RF-N3.2: El sistema permitirá consultar los gastos registrados.
- RF-N3.3: El sistema permitirá eliminar gastos.
- RF-N3.4: El sistema permitirá consultar el total gastado en un día.
- RF-N3.5: El sistema permitirá consultar el total gastado en una semana.
- RF-N3.6: El sistema permitirá consultar el total gastado en un mes.

---

## N4 - Resumen diario

### Problema

El usuario necesita consultar rápidamente la información importante de su día sin tener que revisar por separado las tareas, eventos y gastos.

### Funcionalidades

- Mostrar un resumen diario con las tareas, eventos y gastos correspondientes al día actual.
- Actualizar el resumen cuando se añada o elimine información.

### Preguntas abiertas

- ¿Se deben mostrar todos los elementos o solo los del día actual?
- ¿Qué información de cada tarea debe aparecer?
- ¿Qué información de cada evento debe aparecer?
- ¿Los gastos aparecen individualmente o solo como total?
- ¿Qué ocurre cuando no hay información para ese día?

### Requisitos

- RF-N4.1: El sistema permitirá consultar un resumen con información de tareas, eventos y gastos.
- RF-N4.2: El sistema mostrará las tareas correspondientes al día actual.
- RF-N4.3: El sistema mostrará los eventos correspondientes al día actual.
- RF-N4.4: El sistema mostrará el total gastado durante el día.
- RF-N4.5: El sistema actualizará el resumen cuando se añada o elimine información.

---

## N5 - Persistencia de los datos

### Problema

El usuario no debe perder sus tareas, eventos y gastos al cerrar el navegador.

### Funcionalidades

- Guardar las tareas.
- Guardar los eventos.
- Guardar los gastos.
- Recuperar los datos cuando el usuario vuelva a abrir la aplicación.

### Preguntas abiertas

- ¿Qué tecnología de almacenamiento debemos utilizar?
- ¿Los datos deben mantenerse después de apagar el ordenador?
- ¿Es suficiente guardar los datos en el mismo navegador y dispositivo?

### Requisitos

- RF-N5.1: El sistema guardará los datos registrados por el usuario.
- RF-N5.2: El sistema recuperará los datos guardados al volver a utilizar la aplicación.
- RF-N5.3: Los datos se conservarán después de cerrar el navegador.
