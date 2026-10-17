# DayCraft

![Logo de DayCraft](./logo-daycraft.png)

**Miguel Garrido León**

Este es mi proyecto para 2º DAW, de las asignatura Proyecto Intermodular en colaboracion con DIW y DWEC. Se llama DayCraft y es una aplicación web sencilla que sirve para organizar tareas, eventos y pequeños gastos personales.

Con DayCraft puedes:

- Apuntar cosas que tienes que hacer.
- Guardar fechas y planes para que no se te pasen.
- Tener un registro de pequeños gastos diarios.
- Verlo todo de un vistazo y que se quede guardado aunque cierres el navegador.

## Documentación

Dentro de la carpeta `docs` tienes:

- Briefing del proyecto.
- Análisis de viabilidad.
- Matriz de incertidumbres.
- Prompt para la revisión con IA.
- Decisión metodológica (Kanban con revisión semanal).
- Planificación de la primera tanda de trabajo (Sprint 1).

## Cómo organizo el trabajo con Git

Trabajo con Kanban (ver `docs/decision-metodologica.md`) y un tablero en GitHub Projects con las columnas Backlog, ToDo, In progress, Review y Done.

### Ramas

Una rama por historia de usuario, siguiendo siempre el mismo patrón:

```
feature/US-01-crear-tarea
feature/US-04-ver-tareas
```

### Ramas del proyecto

- `main` — versión estable. Solo lo que funciona y está probado.
- `develop` — donde va todo lo que estoy construyendo.
- `feature/US-XX-...` — una rama por historia de usuario. Se crea desde develop y al terminar se fusiona de vuelta.

### Flujo para cada historia

```bash
# 1. Actualizar develop y crear la rama de la historia
git checkout develop
git pull
git checkout -b feature/US-01-crear-tarea

# 2. Programar, con commits pequeños y mensajes claros
git add .
git commit -m "HU-01: formulario de crear tarea"
git commit -m "HU-01: validar datos del formulario"
git commit -m "HU-01: mostrar tarea en el listado"

# 3. Subir la rama
git push -u origin feature/US-01-crear-tarea

# 4. Fusionar en develop
git checkout develop
git merge feature/US-01-crear-tarea
git push origin develop
```

Al final del sprint, si todas las historias están en Done y probadas, se fusiona `develop` en `main` y se etiqueta la versión (por ejemplo `v0.1-sprint1`).

### Convenciones

- Los mensajes de commit empiezan por el identificador de la historia (`HU-01: ...`), así se vincula el trabajo con el tablero.
- En los issues del proyecto puedo escribir `#1` para referirme a otro issue y GitHub crea el enlace solo.
- Documentación del proyecto (README, docs): directamente en develop, sin rama de feature.
- Código de una historia: siempre en su rama feature, nunca directamente en develop o main.

---

