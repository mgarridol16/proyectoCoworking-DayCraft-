# Decisión metodológica — DayCraft (LifeOS)

Antes de empezar a programar tenemos que decidir cómo nos organizamos. Lo que he ido haciendo es: analizar el proyecto, ver qué criterios nos importan, puntuar las opciones y al final elegir la que más nos encaja.

## Paso 1. Enfoques que tenemos

Las opciones que nos dieron son estas:

| Enfoque | De qué va |
| --- | --- |
| Predictivo | Se planifica todo al principio y se sigue el plan sin cambiar casi nada |
| Scrum | Trabajar por sprints cortos, con roles, reuniones y un backlog priorizado |
| Kanban | Flujo continuo con un tablero de columnas y tarjetas, sin ciclos fijos |
| Scrumban | Una mezcla de Kanban y Scrum, lo mejor de los dos según como se mire |

La verdad es que las metodologías son herramientas, no religiones. No se trata de elegir la que quede mejor en el readme, sino la que funcione para cómo trabajamos nosotros.

## Paso 2. Analizamos nuestro proyecto

Esto lo he sacado del briefing, del análisis de necesidades y de las incertidumbres.

| Pregunta | Respuesta |
| --- | --- |
| ¿Tenemos todos los requisitos definidos? | No del todo. Sabemos que va a tener tareas, eventos, gastos, resumen diario y persistencia, pero quedan preguntas abiertas como si las tareas llevan fecha, si se pueden editar los gastos, etc. |
| ¿Es probable que aparezcan nuevos requisitos? | Sí. Además de las preguntas abiertas, la profe puede decirnos que cambiemos cosas a mitad de curso. |
| ¿El producto se puede dividir en incrementos? | Sí. Se puede ir sacando módulos: primero tareas, luego eventos, luego gastos, luego el resumen y la persistencia. |
| ¿Podemos obtener feedback frecuente? | Sí. Tenemos a los profes siempre ahí y además nosotros mismos somos usuarios, así que podemos probar la app constantemente. |
| ¿Trabajamos en equipo? | No, soy solo yo. |
| ¿Tenemos un plazo definido? | Todavía no, en el briefing pone "de momento no conocido". |
| ¿Cuánto tiempo tenemos disponible? | No lo sabemos bien, pero será lo que quede hasta la fecha de entrega. |
| ¿Existen dependencias importantes? | Pocas entre historias, pero sí con el aula: la parte de persistencia depende de qué nos manden usar en DWEC. |
| ¿Necesitamos mostrar avances periódicamente? | Sí, en revisiones y también en el propio repositorio de GitHub. |
| ¿Esperamos cambios durante el desarrollo? | Sí, casi seguro. En el briefing damos por supuesto que las necesidades no cambian, pero eso es un supuesto, no algo seguro. |

### Qué significa esto para cómo trabajamos

| Situación | Consecuencia |
| --- | --- |
| No tenemos todos los requisitos claros | Necesitamos poder adaptarnos |
| El producto se divide en módulos | Necesitamos partir el trabajo en partes |
| Somos una persona | Necesitamos algo sencillo y que se vea claro qué toca hoy |
| No sabemos el plazo todavía | Necesitamos priorizar y poder cambiar el plan |
| Queremos un MVP que funcione (tareas + persistencia) | Necesitamos priorizar por valor |
| Tenemos feedback fácil con los profes | Necesitamos entregar cosas incrementales para aprovecharlo |
| La persistencia depende de lo que veamos en clase | Conviene un trabajo continuo, no congelar decisiones |

## Paso 3. Criterios de decisión

Estos son los criterios que nos importan de verdad y por qué:

| Criterio | Importancia | Por qué nos importa |
| --- | --- | --- |
| Adaptación a cambios | Alta | Tenemos preguntas abiertas y el alcance puede cambiar según la profe |
| Trabajo en equipo | Media | Soy uno solo, así que hoy no pesa mucho, aunque sí importa la coordinación con los profes |
| Entregas incrementales | Alta | El producto se divide solo en módulos y queremos ir enseñando avance |
| Facilidad de planificación | Media | Con un backlog claro nos basta, no hace falta planificar todo el proyecto ahora |
| Simplicidad | Alta | No podemos permitirnos que la metodología nos quite más tiempo que el código |
| Feedback frecuente | Alta | Los profes están disponibles y nosotros probamos la app a diario |
| Coste organizativo | Media | Cada hora de reuniones es una hora menos de programar |
| Adecuación al tamaño del proyecto | Media | Es una app pequeña, no una plataforma con veinte personas |
| Facilidad para usarla con GitHub | Media | El código está en GitHub y nos viene bien usar Issues y Projects |

Lo de "trabajo en equipo" lo pasé de Alta a Media a última hora, porque puntuarlo como Alto inflaría a Scrum sin motivo al ser proyecto individual.

## Paso 4. Matriz de decisión

Puntuamos del 1 al 5, donde 1 es que encaja mal y 5 que encaja bien. Abajo de cada una pongo por qué.

| Criterio | Importancia | Predictivo | Scrum | Kanban | Híbrido (Scrumban) |
| --- | --- | --- | --- | --- | --- |
| Adaptación a cambios | Alta | 1 | 4 | 5 | 5 |
| Trabajo en equipo | Media | 3 | 2 | 4 | 3 |
| Entregas incrementales | Alta | 2 | 5 | 4 | 5 |
| Facilidad de planificación | Media | 5 | 3 | 3 | 3 |
| Simplicidad | Alta | 3 | 2 | 5 | 3 |
| Feedback frecuente | Alta | 1 | 5 | 4 | 5 |
| Total | | 15 | 21 | 25 | 24 |

Justificación de las puntuaciones:

**Predictivo**
- Adaptación 1: el plan se cierra al principio y cualquier cambio obliga a rehacerlo todo.
- Trabajo en equipo 3: funciona si el trabajo es predecible, pero no aporta coordinación extra.
- Entregas incrementales 2: normalmente la entrega es una sola vez al final.
- Planificación 5: es lo suyo, se lista todo y se ejecuta en orden.
- Simplicidad 3: el concepto es simple, pero luego vienen fases, cronogramas y documentación pesada.
- Feedback 1: el feedback llega al final, cuando ya está todo montado.

**Scrum**
- Adaptación 4: con sprints cortos se puede replantear al final de cada uno.
- Trabajo en equipo 2: roles, daily, review... todo eso montado sobre una persona es teatro.
- Entregas incrementales 5: cada sprint deja un incremento que se puede enseñar.
- Planificación 3: hay que estimar y planificar sprints con un backlog que a veces está vago.
- Simplicidad 2: muchas reglas, artefactos y ceremonias para nuestro caso.
- Feedback 5: hay revisión fija al final de cada sprint.

**Kanban**
- Adaptación 5: flujo continuo, un cambio entra al tablero en el momento.
- Trabajo en equipo 4: el tablero da visibilidad total sin reuniones.
- Entregas incrementales 4: las historias van saliendo una a una cuando están terminadas, aunque no obliga a pensar en incrementos demostrables, eso depende de nuestra disciplina.
- Planificación 3: se prioriza la cola, pero no hay plan a medio plazo.
- Simplicidad 5: un tablero con columnas y tarjetas se entiende en cinco minutos.
- Feedback 4: feedback cada vez que se cierra una historia, sin esperar a ciclos.

**Híbrido (Scrumban)**
- Adaptación 5: igual que Kanban, con puntos de revisión por medio.
- Trabajo en equipo 3: un poco de ceremonia que tampoco hace falta.
- Entregas incrementales 5: historias continuas más revisiones frecuentes.
- Planificación 3: priorizar es fácil, pero planificar a futuro sigue siendo incierto.
- Simplicidad 3: ni tan simple como Kanban ni tan completo como Scrum.
- Feedback 5: combinación de flujo continuo con revisión.

## Paso 5. Lo que me diría un consultor de metodologías

Con lo de arriba le pasé el análisis a la IA haciéndose pasar por consultor de gestión de proyectos y me parece interesante lo que señaló, así que lo dejo por escrito para revisar la decisión:

1. **Algún criterio poco relevante**: "trabajo en equipo" siendo uno solo. Si lo hubiéramos dejado en Alta, Scrum habría subido de forma artificial. Y criterios como "coste organizativo" no llegaron a la matriz final porque en un proyecto tan pequeño quedan englobados en simplicidad.

2. **Puntuaciones discutibles**: Predictivo con 3 en simplicidad se puede defender, pero en la práctica con preguntas abiertas genera mucha documentación extra, y podría ser 2. Kanban con 4 en entregas incrementales, alguien podría decir que debería ser 5, pero lo dejé en 4 porque Kanban no te obliga a pensar en incrementos demostrables. Y Scrum con 2 en trabajo en equipo parece bajo, pero Scrum está pensado para equipos de 3 a 9 personas, para una persona es instrumentalizarlo de más.

3. **Contradicciones**: decimos que no tenemos plazo pero a la vez que necesitamos priorizar, lo cual no está mal pero revela que priorizamos por valor y riesgo, no por fecha. También puntúamos alto las entregas incrementales mientras en el briefing damos por supuesto que las necesidades no cambian, y ese supuesto es justo la parte menos fiable. Y por último, decimos feedback frecuente pero el usuario soy yo y los profes tienen sus horarios, así que el feedback real puede no ser tan frecuente como creemos.

4. **Cosas que no hemos tenido en cuenta**: que la persistencia depende de lo que veamos en DWEC, así que conviene poder retener esa historia hasta tener la información. Que es un proyecto académico y habrá semanas de exámenes donde podremos programar poco, así que la metodología tiene que aguantar una semana mala. Que no hemos definido qué significa que una historia esté "terminada" (que no se rompa al recargar, que persistan los datos...), y sin eso el tablero puede dar una falsa sensación de avance. Y que parte del entregable es documentación, no solo código.

5. **Consecuencias de cada opción**:

| Alternativa | Qué pasaría si la elegimos |
| --- | --- |
| Predictivo | Máxima planificación al principio, pero el primer cambio obliga a rehacer el plan. Riesgo de entregar algo que ya no encaje con lo que pide la profe |
| Scrum | Avances muy visibles, pero las ceremonias recaen todas sobre mí y el sprint fijo choca con las semanas de exámenes |
| Kanban | Flexibilidad total y no hay reuniones que roben tiempo, pero si no nos revisamos podemos acabar haciendo lo primero que toque sin rumbo |
| Scrumban | Kanban más una revisión ligera para no perder el rumbo, aunque añade una pieza más que mantener |

## Paso 6. La decisión

### Elegimos Kanban, con una revisión semanal por nuestro cuenta

O sea, Kanban puro pero con un pequeño hábito de Scrumban: pararnos 15 o 20 minutos a la semana a ver cómo vamos. Nada de ceremonias de Scrum.

### Por qué

1. **Soy una persona**. Scrum está pensado para equipos, y el rol de Scrum Master o Product Owner sobre uno mismo no tiene sentido. Kanban solo pide un tablero y no empezar mil cosas a la vez.
2. **No tenemos plazo ni todos los requisitos claros**. El predictive se muere con la primera pregunta que resuelva la profe. Con Kanban puedo cambiar prioridades el mismo día.
3. **El producto se divide en tarjetas solas**. Las 18 historias de usuario del repositorio son tarjetas perfectas para un tablero de Por hacer, En curso, Probando y Hecho.
4. **Es lo más sencillo**. Un GitHub Projects o incluso post-its en la pared se entiende en minutos y no me quita tiempo de programar.
5. **Encaja con GitHub**. Las Issues se mueven por columnas y se pueden vincular a commits, así queda claro el avance sin documentación extra.
6. **Priorizo por valor y riesgo**. Empiezo por lo que da más valor y menos dependencias: persistencia y tareas como MVP. Y al final lo que depende de dudas, como los totales de gastos y el resumen diario.

### Reglas con las que voy a trabajar

| Regla | Motivo |
| --- | --- |
| Tener como mucho dos tarjetas en "En curso" | Para no empezar cinco cosas y no terminar ninguna |
| Revisar cada semana qué está hecho y qué me bloquea | Es lo que sustituye a las ceremonias de Scrum sin coste |
| La documentación también va en el tablero | Porque parte del entregable es documental |
| Si la profe pide algo nuevo, es una tarjeta nueva, no un parche | Para aprovechar la ventaja principal, que es la adaptación |
| Una historia solo va a "Hecho" si se ve bien, no se rompe al recargar y los datos persisten al cerrar el navegador | Para no engañarme con el avance |

### Las otras, ¿por qué no?

- **Predictivo**: con preguntas abiertas y sin plazo ni tecnología de persistencia definida, no tiene sentido.
- **Scrum**: demasiadas ceremonias para una persona y los sprints fijos no encajan con las semanas de clase.
- **Scrumban**: queda como plan B. Si veo que el tablero se me va de las manos o pierdo el rumbo, añado la revisión y una retrospectiva corta sin cambiar de metodología.

En resumen: proyecto pequeño, requisitos abiertos, una persona y sin plazo cerrado. Gana la metodología que menos estorbe y que mejor absorba los cambios, que en nuestro caso es Kanban con revisión semanal.
