Actúa como analista de requisitos de una aplicación web llamada LifeOS.

LifeOS es una aplicación de planificación personal que permite a una persona gestionar sus tareas y objetivos, organizar sus prioridades y consultar su progreso.

Este es el briefing del proyecto:

# Briefing

| Apartado              | Pregunta que debemos responder         | Nuestra respuesta                                                                                                                                                |
| --------------------- | -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nombre del proyecto   | ¿Cómo denominamos la solución?         | DayCraft                                                                                                                                                         |
| Contexto              | ¿En qué situación surge el proyecto?   | Un estudiante de 2º DAW que quiere tener su día a día mejor organizado y controlar tareas, eventos y gastos importantes para él                                  |
| Problema/necesidad    | ¿Qué problema queremos solucionar?     | Registrar gastos de manera ordenada para ahorrar, gestionar el tiempo y organizar tareas, recordar planes o eventos y llevar un pequeño registro personal diario |
| Oportunidad           | ¿Qué oportunidad hemos detectado?      | Ayudar a ahorrar dinero, aprovechar mejor el tiempo y facilitar la organización diaria                                                                           |
| Cliente/promotor      | ¿Quién solicita o impulsa el proyecto? | Usuario principal: el propio estudiante o usuario que lo necesite. Promotores/supervisores: los profesores de DIW y DWEC, que actúan como guía y evaluadores     |
| Usuarios              | ¿Quién utilizará la aplicación?        | Cualquier estudiante o usuario individual interesado en organizar su día a día                                                                                   |
| Stakeholders          | ¿Quién puede verse afectado o influir? | Usuarios (estudiantes), profesores de DIW/DWEC, familiares si usan el proyecto como referencia                                                                   |
| Objetivo general      | ¿Qué queremos conseguir?               | Desarrollar una aplicación web para la gestión sencilla de finanzas básicas, tareas y eventos personales de un usuario                                           |
| Objetivos específicos | ¿Qué resultados concretos buscamos?    | Permitir al usuario añadir, listar y quitar tareas; registrar y listar eventos o planes próximos; registrar, listar y eliminar pequeños gastos; mostrar un resumen básico del estado diario; guardar los datos incluso si se cierra el navegador. |
  | Alcance | ¿Qué incluye el proyecto? | El proyecto incluye la creación de una aplicación web sencilla donde el usuario podrá gestionar sus tareas, recordar planes o eventos, registrar pequeños gastos y consultar información básica. Los datos deben quedarse guardados aunque se cierre el navegador. |
  | Fuera de alcance | ¿Qué NO vamos a desarrollar? | No se va a hacer login, ni funciones avanzadas de finanzas, ni trabajar con cuentas de varios usuarios. Tampoco se hará nada con notificaciones ni cosas para móviles más allá de que se vea bien en diferentes tamaños de pantalla (DE MOMENTO, A NO SER QUE DIGAN ALGO DIFERENTE LA PROFESORA) |
  | Entregables | ¿Qué tendremos que entregar? | Código fuente completo; documentación técnica y de usuario; briefing y análisis de viabilidad; analisis de incertidumbres y prompt de auditoría IA. |
  | Restricciones | ¿Qué condiciones nos limitan? | Uso de tecnologías dictadas por el profesor (JavaScript vanilla, etc); tiempo de entrega limitado a la fecha que diga la profe; nivel de conocimientos acorde a nosotros de 2º DAW. |
  | Supuestos | ¿Qué estamos dando por cierto? | El usuario utiliza un navegador en un dispositivo moderno; el usuario no requiere acceder desde varios dispositivos; las necesidades clave no cambian durante el desarrollo. |
  | Recursos | ¿Qué personas, tecnología y presupuesto tenemos? | Un estudiante, ordenador personal propio, conexión a internet y materiales que nos den los profes en el aula virtual |
  | Plazo | ¿Cuándo debe estar terminado? | De momento no conocido |
  | Criterios de éxito | ¿Cómo sabremos que el proyecto ha funcionado? | La app cumple los requisitos mínimos del guion de la práctica; el usuario puede acceder desde el navegador; los datos se guardan; el usuario puede añadir, eliminar y modificar tareas, eventos y gastos. |


Estas son las necesidades que hemos identificado:

N1 → Gestion de tareas pendientes
N2 → Registro de eventos o planes
N3 → Control de gastos personales
N4 → Mostrar todo en un resumen diario
N5 → Los datos se guardan aunque se cierre el navegador

N1
├── Añadir tareas
├── Editar tarea
├── Eliminar tarea pendiente
└── Ver tareas

N2
├── Guardar evento con fecha y descripcion
├── Ver lista de eventos ordenados por fecha
├── Borrar eventos
├── Guardar eventos aunque se cierre el navegador
├── Distinguir eventos proximos o pasados por fecha

N3
├── añadir gasto indicando el importe y el concepto
├── Ver una lista de los gastos realizados y su fecha
├── Borrar gasto
├── Ver total gasto un dia, mes o semana
├── los gastos se guardan aunque se cierre el navegador

N4
├── ver todas las tareas, eventos y gastos juntos
├── el resumen se actualiza solo al añadir o eliminar algun elemento
├── Ver tareas o eventos pendientes del dia actual
├── Ver total gasto del dia
├── el resumen se guarda aunque se cierre el navegador


Ayúdanos a analizarlas.

Para cada necesidad:

1. Identifica qué problema del usuario intenta resolver.
2. Propón las funcionalidades que debería ofrecer la aplicación.
3. Identifica posibles usuarios implicados.
4. Detecta ambigüedades o información que falta.
5. Indica posibles requisitos funcionales.
6. Indica posibles requisitos no funcionales cuando sean relevantes.

No inventes información que no aparezca en el briefing.
No decidas por nosotros.
Si una cuestión requiere información del cliente o del usuario, indícala como pregunta abierta.

Todavía NO redactes historias de usuario.
