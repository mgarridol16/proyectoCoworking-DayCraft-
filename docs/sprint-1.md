# Primera tanda de trabajo (Sprint 1) — DayCraft

Ya tenemos las 18 historias de usuario en `historias.md` y ya hemos elegido metodología (Kanban con revisión semanal, ver `decision-metodologica.md`). Ahora toca afrontar la primera tanda de trabajo: priorizar, estimar y montar el tablero en GitHub Projects.

Como soy una sola persona, el enunciado lo adapto: no hay equipo ni sprints fijos, pero sí hay que priorizar, estimar, descomponer y definir cuándo una historia está terminada. Todo eso se mantiene.

---

## Fase 1. Los roles (y quién los lleva)

Scrum define tres roles, y aunque no usemos Scrum, los tres trabajos existen en cualquier metodología:

| Rol | En qué consiste | Quién lo hace en DayCraft |
| --- | --- | --- |
| Product Owner | Representa al usuario, ordena el backlog, decide qué aporta más valor y qué va primero | Yo, poniéndome el sombrero del usuario |
| Scrum Master | Se asegura de que se siga el método, detecta bloqueos y facilita las reuniones | Yo, en la revisión semanal |
| Developers | Deciden cómo hacer el trabajo, en qué trozos dividirlo y cuánto pueden asumir | Yo, programando |

Soy una persona, así que hago los tres, pero intento no confundirlos: cuando priorizo el backlog estoy siendo PO y pienso en valor para el usuario; cuando programo soy Developer y pienso en técnica. Mezclarlos a la vez es lo que hace que se priorice "porque mola" o que se haga lo fácil en vez de lo valioso.

La pregunta clave del enunciado: ¿quién decide cuántas historias entran? En Scrum lo deciden los Developers (el PO prioriza, pero no impone cuánto cabe). Aquí igual: el PO ordena por valor, el Developer calcula con honestidad cuántas horas reales tiene y de ahí sale lo que cabe.

---

## Fase 2. El backlog priorizado

Parto de las 18 historias de `historias.md`. Para ordenarlas me pregunto lo que dice el enunciado:

- ¿Qué necesita primero el usuario? → Poder apuntar cosas que tiene que hacer.
- ¿Qué funcionalidad aporta más valor? → Tareas, que es el núcleo; luego que no se pierdan los datos.
- ¿Hay dependencias? → Sí. El resumen diario (HU-13, HU-14) necesita que ya existan tareas, eventos y gastos. Los totales de gastos (HU-12) necesitan que se puedan registrar gastos.
- ¿Qué nos permite tener antes un producto usable? → Tareas + persistencia. Con eso ya se puede usar la app para algo real.
- ¿Qué forma parte del MVP? → N1 (tareas) y N5 (persistencia). Eventos, gastos y resumen pueden esperar.

Orden resultante:

1. HU-01 Crear tarea
2. HU-04 Ver tareas
3. HU-02 Editar tarea
4. HU-03 Eliminar tarea
5. HU-15 Guardar tareas
6. HU-05 Guardar eventos
7. HU-06 Ver eventos
8. HU-07 Borrar eventos
9. HU-08 Próximos y pasados
10. HU-09 Añadir gasto
11. HU-10 Ver gastos
12. HU-11 Borrar gasto
13. HU-12 Totales día/semana/mes
14. HU-13 Resumen diario
15. HU-14 Actualizar resumen
16. HU-16 Guardar eventos
17. HU-17 Guardar gastos
18. HU-18 Recuperar datos al abrir

Las de persistencia van un poco por libre según convenga: HU-15 entra ya porque quiero que las tareas se guarden desde el principio; HU-16, HU-17 y HU-18 pueden esperar a que existan sus módulos.

---

## Fase 3. El objetivo de esta tanda

No empiezo cogiendo historias al azar. Me fijo un objetivo:

> **Objetivo: que un usuario pueda gestionar sus tareas básicas y que no las pierda al cerrar el navegador.**

Con eso en mente, las historias que entran son:

| Historia | Entra | Por qué |
| --- | --- | --- |
| HU-01 Crear tarea | Sí | Es la base de todo |
| HU-04 Ver tareas | Sí | Sin ver las tareas, crearlas no sirve de nada |
| HU-02 Editar tarea | Sí | Parte de la gestión básica |
| HU-03 Eliminar tarea | Sí | Parte de la gestión básica |
| HU-15 Guardar tareas | Sí | Cumple la promesa de "no perder los datos" |
| El resto | No | Eventos y gastos necesitan que el patrón de tareas ya funcione |

---

## Fase 4. El sprint backlog: historias descompuestas

Cada historia la descompongo en tareas concretas y le pongo horas. Los story points van en la historia, las horas van en las tareas.

### HU-01 — Crear tarea (3 SP)

| Tarea | Estimación |
| --- | --- |
| Diseñar el formulario (HTML + CSS) | 1 h |
| Crear el objeto/tipo Tarea | 1 h |
| Implementar captura y validación de datos | 2 h |
| Añadir la tarea a la lista en pantalla | 1 h |
| Probar con los criterios de aceptación | 1 h |
| **Total** | **6 h** |

### HU-04 — Ver tareas (2 SP)

| Tarea | Estimación |
| --- | --- |
| Pintar la lista de tareas desde el array de datos | 1 h |
| Manejar el caso de "no hay tareas todavía" | 0,5 h |
| Probar con distintas cantidades de tareas | 0,5 h |
| **Total** | **2 h** |

### HU-02 — Editar tarea (3 SP)

| Tarea | Estimación |
| --- | --- |
| Botón de editar y cargar los datos en el formulario | 1,5 h |
| Guardar los cambios sobre la tarea original | 1 h |
| Probar que los cambios se mantienen | 0,5 h |
| **Total** | **3 h** |

### HU-03 — Eliminar tarea (2 SP)

| Tarea | Estimación |
| --- | --- |
| Botón de eliminar con confirmación previa | 1 h |
| Quitar la tarea de la lista sin tocar las demás | 0,5 h |
| Probar | 0,5 h |
| **Total** | **2 h** |

### HU-15 — Guardar tareas (3 SP)

| Tarea | Estimación |
| --- | --- |
| Investigar cómo usar localStorage (lo vemos en DWEC) | 1 h |
| Guardar cada vez que se añade, edita o elimina | 1 h |
| Cargar los datos al abrir la aplicación | 0,5 h |
| Probar cerrando y abriendo el navegador | 0,5 h |
| **Total** | **3 h** |

**Suma total estimada: 16 horas.**

### ¿Cuánto cabe de verdad?

Tengo unas 10 h a la semana, pero no todas son de código: reuniones, imprevistos, dudas, revisiones. Cogiendo un 80% como dice el enunciado, tengo unas **8 horas efectivas**.

16 horas no caben. Aquí es donde un Scrum diría "sprint de una semana" y habría que cortar. Como trabajo con Kanban, no es tan grave: el trabajo que no cabe simplemente se queda en el Backlog y entra en la siguiente tanda. Pero para llevar la cuenta y poder comparar sprints, uso tandas de una semana igualmente (lunes a domingo).

Entonces, decido:

- **Entran en esta tanda:** HU-01 (6h) + HU-04 (2h) = 8 h → **5 SP**
- **Quedan para la siguiente:** HU-02, HU-03, HU-15

Suena a poco, pero es preferible a arrastrar media historia sin terminar. Y al final de la tanda sabré mi velocidad real, que es lo que de verdad importa para planificar la siguiente.

Sobre estimar con Planning Poker: al ser una persona no tengo con quién comparar estimaciones, así que las justifico yo mismo escribiendo en el issue por qué doy esos puntos (complejidad, novedad técnica, dependencias). Lo de novedad es importante: HU-15 es 3 SP no por línea de código sino porque localStorage es nuevo para mí.

---

## Fase 5. Definition of Done

¿Cuándo puedo decir que una historia está terminada? Mi definición:

Una historia está **Done** cuando:

1. Cumple todos sus criterios de aceptación.
2. Está implementada y se ve en la aplicación.
3. Está probada manualmente paso a paso, incluido cerrar y volver a abrir el navegador para verificar que no se pierden datos.
4. No existen errores conocidos que impidan usarla.
5. El código está integrado en el repositorio de GitHub.
6. La documentación asociada está actualizada si hace falta.

Como soy una persona, cambio "revisada por otro miembro del equipo" por "probada manualmente siguiendo los criterios de aceptación uno a uno". No es lo mismo, pero es lo honesto: no me puedo revisar a mí mismo como haría un compañero.

Y ojo: Done no significa "he terminado de programar". Significa que funciona entera, sin errores conocidos y con el código subido.

---

## Fase 6. Cómo monto el tablero en GitHub Projects

### Paso 1. Crear el proyecto

1. Me voy a mi repo en GitHub: `mgarridol16/proyectoCoworking-DayCraft-`.
2. Pestaña **Projects** (arriba del todo).
3. **New project** → elijo la plantilla **Board** (es la de kanban, con columnas).
4. Le pongo nombre: `DayCraft - Tablero`.

### Paso 2. Crear las columnas

Creo estas columnas:

- **Backlog** — todas las historias sin priorizar.
- **To Do** — historias ya priorizadas, definidas y con sus subtareas.
- **In Progress** — lo que estoy haciendo ahora mismo. Límite: **máximo 2 cosas a la vez**.
- **Review** — terminadas de programar, pendientes de probar contra los criterios de aceptación.
- **Done** — historias que cumplen la Definition of Done.

Si la plantilla ya trae columnas con otros nombres (Todo, In progress, Done), las renombro o las borro y creo las mías.

### Paso 3. Crear los issues

Por cada historia:

1. **Issues → New issue**.
2. Título: `HU-01 — Crear tarea (3 SP)`.
3. En el cuerpo pego: la historia de usuario, sus criterios de aceptación y la tabla de subtareas con horas.
4. Guardo y lo añado al tablero: en el issue, botón **Projects** (arriba a la derecha) → selecciono `DayCraft - Tablero` → columna **Backlog**.

### Paso 4. Etiquetas

Creo etiquetas para organizarme:

- Una por épica: `tareas`, `eventos`, `gastos`, `resumen`, `persistencia`.
- Una por tanda: `tanda-1` (para las que entran ahora).

### Paso 5. Priorizar y arrancar

1. Paso las 18 historias al **Backlog**.
2. Muevo a **To Do** las 5 primeras priorizadas (HU-01, HU-04, HU-02, HU-03, HU-15), y a las dos que entran en esta tanda (HU-01 y HU-04) les pongo la etiqueta `tanda-1`.
3. Cuando empiece a trabajar en HU-01, la paso a **In Progress**.
4. Cuando la tenga implementada, la paso a **Review** y la pruebo contra sus criterios de aceptación.
5. Si cumple la Definition of Done, a **Done**.

### Paso 6. Cerrar la tanda

Al final de la semana:

- Cuento los SP de las historias que están en **Done**. Eso es mi **velocidad**.
- Comparo: planifiqué 5 SP, ¿alcanzé 5 SP?
- Lo apunto en `sprint-1.md` y sirve para planificar la siguiente tanda con un dato real y no con la intuición de hoy.

---

## Resumen de la tanda 1

| Concepto | Valor |
| --- | --- |
| Objetivo | Gestión básica de tareas + persistencia |
| Historias planificadas | HU-01, HU-04 |
| Story Points planificados | 5 SP |
| Horas estimadas | 8 h |
| Capacidad efectiva | ~8 h (10h × 80%) |
| Historias en el backlog esperando | HU-02, HU-03, HU-15 y las demás |
| Velocidad real | Se rellena al terminar la tanda |
