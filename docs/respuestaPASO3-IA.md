# Análisis de necesidades

## N1 — Gestión de tareas pendientes

### 1. Problema que intenta resolver

El usuario necesita organizar las tareas que tiene pendientes para poder consultarlas y mantener un control sobre lo que tiene que hacer.

El briefing indica que uno de los objetivos de la aplicación es gestionar tareas y que el usuario debe poder añadir, listar, modificar y eliminar tareas.

### 2. Funcionalidades que debería ofrecer

Según la información proporcionada:

- Añadir una tarea.
- Ver/listar las tareas.
- Editar una tarea.
- Eliminar una tarea.
- Mantener las tareas almacenadas cuando se cierre el navegador.

> La última funcionalidad se relaciona directamente con N5, por lo que no es necesario considerarla una funcionalidad exclusiva de N1.

### 3. Usuarios implicados

- **Usuario principal:** estudiante o usuario individual que utiliza la aplicación.
- **Profesores de DIW/DWEC:** actúan como supervisores y evaluadores del proyecto, no como usuarios funcionales de la aplicación según el briefing.

### 4. Ambigüedades / información que falta

- ¿Qué información tiene una tarea además de su contenido/descripción?
- ¿Una tarea tiene fecha?
- ¿Una tarea puede tener prioridad?
- ¿Una tarea puede marcarse como completada?
- Si se edita una tarea, ¿se puede modificar toda su información?
- ¿Cómo se ordenan las tareas?
- ¿Se muestran primero las pendientes o todas?
- ¿Qué ocurre si el usuario intenta crear una tarea vacía?

Estas cuestiones deberían quedar como **preguntas abiertas al cliente/profesor** antes de convertirlas en requisitos definitivos.

### 5. Posibles requisitos funcionales

- **RF-N1.1:** El sistema deberá permitir al usuario añadir tareas.
- **RF-N1.2:** El sistema deberá permitir al usuario consultar las tareas existentes.
- **RF-N1.3:** El sistema deberá permitir al usuario editar una tarea existente.
- **RF-N1.4:** El sistema deberá permitir al usuario eliminar una tarea existente.

No se añade, por ejemplo, un requisito para marcar tareas como completadas porque eso no aparece definido en el briefing.

### 6. Requisitos no funcionales

- La gestión de tareas debe poder realizarse desde el navegador.
- La interfaz debería permitir realizar estas operaciones de forma comprensible para el usuario.

No se pueden concretar aspectos como tiempos máximos de respuesta, compatibilidad exacta con navegadores o accesibilidad porque no están definidos en el briefing.


---

## N2 — Registro de eventos o planes

### 1. Problema que intenta resolver

El usuario necesita recordar y organizar planes o eventos próximos, pudiendo consultar también aquellos que ya han pasado.

Esto responde a la necesidad indicada en el briefing de:

> "recordar planes o eventos".

### 2. Funcionalidades que debería ofrecer

Según las necesidades proporcionadas:

- Guardar un evento indicando:
  - Fecha.
  - Descripción.
- Mostrar una lista de eventos.
- Ordenar los eventos por fecha.
- Eliminar eventos.
- Mantener los eventos guardados al cerrar el navegador.
- Distinguir eventos próximos de eventos pasados según su fecha.

### 3. Usuarios implicados

- **Usuario principal:** estudiante o usuario individual.
- **Profesores de DIW/DWEC:** supervisores y evaluadores del proyecto.

### 4. Ambigüedades / información que falta

- ¿Un evento necesita únicamente fecha y descripción?
- ¿La fecha incluye hora?
- ¿Puede un evento durar varias horas o varios días?
- ¿Qué significa exactamente "próximo"?
  - ¿Cualquier evento cuya fecha sea posterior al día actual?
  - ¿Solo eventos de los próximos X días?
- ¿Los eventos del día actual se consideran próximos?
- ¿Cómo se distinguen visualmente los eventos pasados?
- ¿Se puede editar un evento?
- En las necesidades aparece borrar, pero no aparece editar. ¿Debe poder editarse?
- ¿Qué ocurre si se introduce una fecha anterior a la actual al crear un evento?

Estas son **preguntas abiertas**, no decisiones que debamos tomar nosotros.

### 5. Posibles requisitos funcionales

- **RF-N2.1:** El sistema deberá permitir al usuario registrar un evento indicando una fecha y una descripción.
- **RF-N2.2:** El sistema deberá mostrar los eventos registrados.
- **RF-N2.3:** El sistema deberá ordenar los eventos por fecha.
- **RF-N2.4:** El sistema deberá permitir eliminar eventos.
- **RF-N2.5:** El sistema deberá diferenciar los eventos próximos de los eventos pasados según su fecha.

La persistencia queda principalmente cubierta por N5.

### 6. Requisitos no funcionales

- La información de los eventos deberá poder consultarse desde el navegador.
- La aplicación deberá presentar de forma comprensible la diferencia entre eventos próximos y pasados.

No se puede determinar todavía un diseño concreto ni una forma concreta de diferenciarlos.


---

## N3 — Control de gastos personales

### 1. Problema que intenta resolver

El usuario necesita registrar y consultar pequeños gastos personales para poder llevar un control de su dinero y favorecer el ahorro.

Esto está directamente relacionado con el problema identificado en el briefing:

> "Registrar gastos de manera ordenada para ahorrar".

### 2. Funcionalidades que debería ofrecer

Según las necesidades:

- Añadir un gasto.
- Indicar el importe.
- Indicar el concepto.
- Registrar la fecha del gasto.
- Mostrar una lista de gastos.
- Eliminar gastos.
- Consultar el gasto total de:
  - Un día.
  - Una semana.
  - Un mes.
- Mantener los gastos guardados aunque se cierre el navegador.

### 3. Usuarios implicados

- **Usuario principal:** estudiante o usuario individual.
- **Profesores de DIW/DWEC:** supervisores y evaluadores del proyecto.

### 4. Ambigüedades / información que falta

- ¿La fecha del gasto la introduce el usuario o se utiliza automáticamente la fecha actual?
- ¿Se puede editar un gasto?
- ¿El importe puede tener decimales?
- ¿Qué moneda se utilizará?
- ¿Cómo se calcula exactamente "semana"?
  - ¿De lunes a domingo?
  - ¿Los últimos siete días?
- ¿Cómo se calcula "mes"?
  - ¿Mes natural?
  - ¿Últimos 30 días?
- ¿Qué ocurre si se introduce un importe negativo o cero?
- ¿Se pueden registrar gastos futuros?
- ¿Se pueden añadir categorías de gasto?

Esta última cuestión no está contemplada actualmente, por lo que no debería incluirse como requisito sin consultarlo.

### 5. Posibles requisitos funcionales

- **RF-N3.1:** El sistema deberá permitir registrar un gasto indicando su importe y concepto.
- **RF-N3.2:** El sistema deberá asociar una fecha a cada gasto.
- **RF-N3.3:** El sistema deberá mostrar los gastos registrados.
- **RF-N3.4:** El sistema deberá permitir eliminar un gasto.
- **RF-N3.5:** El sistema deberá permitir consultar el total de gastos de un día.
- **RF-N3.6:** El sistema deberá permitir consultar el total de gastos de una semana.
- **RF-N3.7:** El sistema deberá permitir consultar el total de gastos de un mes.

### 6. Requisitos no funcionales

- Los importes deberán mostrarse de forma clara.
- Los cálculos de los totales deberán ser correctos.
- Los datos de los gastos deberán mantenerse almacenados según lo establecido en N5.

No se establece todavía un formato concreto de moneda si el briefing no lo especifica.


---

## N4 — Mostrar todo en un resumen diario

### 1. Problema que intenta resolver

El usuario necesita consultar rápidamente el estado de su día sin tener que revisar por separado las tareas, eventos y gastos.

La finalidad es reunir la información relevante de las diferentes partes de la aplicación en un único resumen.

### 2. Funcionalidades que debería ofrecer

Según lo definido:

- Mostrar conjuntamente:
  - Tareas.
  - Eventos.
  - Gastos.
- Actualizar automáticamente el resumen cuando se añada o elimine un elemento.
- Mostrar las tareas del día actual.
- Mostrar los eventos pendientes del día actual.
- Mostrar el total gastado durante el día.
- Mantener los datos necesarios para el resumen aunque se cierre el navegador.

### 3. Usuarios implicados

- **Usuario principal:** estudiante o usuario individual.

Los profesores supervisan el proyecto, pero no se indica que utilicen este resumen como usuarios.

### 4. Ambigüedades / información que falta

- ¿Qué significa exactamente "ver todas las tareas, eventos y gastos juntos"?
- ¿Se muestran todos los elementos o solamente los correspondientes al día actual?
- ¿Las tareas deben mostrar algún dato concreto?
- ¿Los eventos deben mostrar hora además de fecha si finalmente se permite introducirla?
- ¿Los gastos deben aparecer individualmente o solamente como total?
- ¿Qué significa exactamente "eventos pendientes del día actual"?
- ¿Una tarea sin fecha aparece en el resumen diario?
- ¿Cómo se organiza visualmente el resumen?
- ¿Qué ocurre si no hay tareas, eventos o gastos para ese día?

Son cuestiones que habría que consultar.

### 5. Posibles requisitos funcionales

- **RF-N4.1:** El sistema deberá mostrar en un resumen información relacionada con tareas, eventos y gastos.
- **RF-N4.2:** El sistema deberá mostrar las tareas correspondientes al día actual.
- **RF-N4.3:** El sistema deberá mostrar los eventos correspondientes al día actual.
- **RF-N4.4:** El sistema deberá mostrar el total de gastos correspondiente al día actual.
- **RF-N4.5:** El resumen deberá actualizarse cuando el usuario añada o elimine información relevante.

La expresión "se actualiza solo" se interpreta como que no debería ser necesario recargar manualmente la página, pero esto podría confirmarse con el profesor/cliente.

### 6. Requisitos no funcionales

- El resumen debería ser fácilmente comprensible.
- La actualización del resumen debería realizarse de forma suficientemente rápida para que el usuario perciba los cambios como inmediatos.

El tiempo exacto de actualización queda por definir.


---

## N5 — Persistencia de los datos

Esta necesidad es diferente a las anteriores porque no representa una función concreta de gestión, sino una característica transversal de la aplicación.

### 1. Problema que intenta resolver

Evitar que el usuario pierda las tareas, eventos y gastos cuando cierre el navegador.

Esto aparece expresamente tanto en el briefing como en las necesidades N1, N2, N3 y N4.

### 2. Funcionalidades que debería ofrecer

La aplicación deberá conservar los datos registrados de:

- Tareas.
- Eventos.
- Gastos.
- Información necesaria para el resumen.

Cuando el usuario vuelva a abrir la aplicación, los datos deberían seguir disponibles.

### 3. Usuarios implicados

- **Usuario principal:** estudiante o usuario individual.

No se contempla acceso de varios usuarios.

### 4. Ambigüedades / información que falta

- ¿Dónde deben almacenarse los datos?

El briefing únicamente dice que:

> "Los datos deben quedarse guardados aunque se cierre el navegador."

No especifica la tecnología de almacenamiento.

Además:

- ¿Deben mantenerse los datos después de apagar el ordenador?
- ¿Deben mantenerse si se borra la información del navegador?
- ¿Debe existir algún mecanismo para exportar/importar los datos?
- ¿Los datos deben estar disponibles desde otro dispositivo?

La última cuestión parece tener una orientación inicial en el briefing: se supone que el usuario no necesita acceder desde varios dispositivos, pero no debemos convertir eso en una decisión adicional.

### 5. Posibles requisitos funcionales

- **RF-N5.1:** El sistema deberá guardar los datos registrados por el usuario.
- **RF-N5.2:** El sistema deberá recuperar los datos guardados al volver a utilizar la aplicación.
- **RF-N5.3:** Los datos deberán conservarse después de cerrar el navegador.

### 6. Requisitos no funcionales

- **RNF-N5.1:** La persistencia deberá funcionar sin necesidad de que el usuario introduzca nuevamente los datos después de cerrar y volver a abrir el navegador.

No se puede afirmar todavía si se utilizará `localStorage`, IndexedDB, una base de datos u otra tecnología, porque el briefing no lo determina.


---

# Relación entre las necesidades

Existe una relación entre las diferentes necesidades:

```text
                    ┌─────────────────────┐
                    │       LifeOS        │
                    │      / DayCraft     │
                    └──────────┬──────────┘
                               │
          ┌────────────────────┼────────────────────┐
          │                    │                    │
          ▼                    ▼                    ▼
        N1                    N2                   N3
      Tareas                Eventos              Gastos
          │                    │                    │
          └────────────────────┼────────────────────┘
                               │
                               ▼
                         N4 - Resumen
                               │
                               │
                               ▼
                     N5 - Persistencia


N1, N2 y N3 son las principales áreas de gestión de información.
N4 utiliza información procedente de esas tres áreas para mostrar un resumen.
N5 es transversal y afecta a los datos de N1, N2, N3 y, por tanto, también al funcionamiento de N4.
Preguntas abiertas para el cliente/profesor
Tareas
1. ¿Las tareas tienen fecha?
2. ¿Las tareas pueden marcarse como completadas?
3. ¿Las tareas tienen prioridad?
4. ¿Se pueden editar todos sus datos?
Eventos
5. ¿Un evento tiene solamente fecha o también hora?
6. ¿Qué se considera exactamente un evento "próximo"?
7. ¿Los eventos pueden editarse?
Gastos
8. ¿La fecha del gasto la introduce el usuario o se asigna automáticamente?
9. ¿Qué se considera una semana a efectos del cálculo?
10. ¿Qué se considera un mes?
11. ¿Qué moneda/formato deben utilizar los importes?
12. ¿Se pueden editar los gastos?
Resumen
13. ¿El resumen muestra todos los elementos o únicamente los relacionados con el día actual?
14. ¿Qué información concreta debe aparecer de cada tarea, evento y gasto?
15. ¿Cómo debe comportarse el resumen cuando no hay información?
Persistencia
16. ¿Qué tecnología de almacenamiento debemos utilizar?
17. ¿Es suficiente que los datos permanezcan en el navegador del mismo dispositivo?
Observación sobre el briefing
Existe una pequeña diferencia entre el briefing y las necesidades definidas.
En los criterios de éxito se indica:
"el usuario puede añadir, eliminar y modificar tareas, eventos y gastos."

Sin embargo, en N2 y N3 se ha definido explícitamente borrar, pero no editar eventos ni gastos.
Por tanto, no se debe asumir todavía que los eventos y gastos se pueden editar. Es recomendable aclararlo con el profesor/cliente antes de convertirlo en un requisito definitivo.
Tampoco se deberían añadir funcionalidades como login, categorías, prioridades, notificaciones, estadísticas avanzadas o presupuestos, ya que no están definidas en el briefing o algunas de ellas quedan fuera del alcance.
