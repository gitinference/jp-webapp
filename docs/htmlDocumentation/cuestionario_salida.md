Propósito principal
    Formulario interactivo para la "Encuesta de Gastos del Visitante" de la Junta de Planificación. Permite a los usuarios clasificar su tipo de viaje (escala, mudanza, regreso, visita) y, dependiendo de su selección, despliega dinámicamente una extensa serie de preguntas demográficas y de gastos de viaje.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica y la extensa recolección de datos a través de `inputs` de tipo texto, número, botones de radio, casillas de verificación (checkboxes) y menús desplegables (`select`).
    * Django Template Language (DTL): Para inyectar dinámicamente las rutas de archivos estáticos (`{% load static %}`).
    * JavaScript (Interno): Para la lógica interactiva del formulario. Se encarga de mostrar u ocultar grandes bloques de preguntas (ej. `moving_to_PR_questions`, `visit_PR_questions`) basándose en la primera selección del usuario, habilitar campos de texto "Otro", y validar edades y acompañantes en tiempo real.

Dependencias (Archivos vinculados)
    * CSS: `css/cuestionario_viajero_spanish.css`
    * JavaScript: `script.js` (Además del extenso código JS incrustado al final del documento).
    * Recursos visuales: `images/JP_poster.jpg`

Notas Adicionales
    * Optimización y Duplicación de Código: El archivo tiene una duplicación masiva. Los bloques de preguntas (desde la pregunta 2 hasta la 23) están copiados y pegados idénticamente cuatro veces dentro de contenedores distintos (`visit_other_questions`, `moving_other_questions`, `return_other_questions`, `visit_PR_questions`). Esto es un anti-patrón (DRY: Don't Repeat Yourself) que infla el tamaño del archivo y hará que el mantenimiento sea una pesadilla (si cambias una pregunta, tienes que cambiarla en 4 lugares). Lo correcto sería tener un solo bloque de preguntas y usar JavaScript para ocultar/mostrar preguntas específicas según el caso, no duplicar todo el bloque.
    * Hay IDs duplicados (ej. `question2`, `question3`, etc. se repiten en cada bloque copiado), lo cual rompe los estándares de HTML y causará problemas si se intentan referenciar con JavaScript o enviar al backend.
    * Se menciona un enlace estático duro `<a href="/cuestionario-del-viajero-english/"...>` para cambiar el idioma.