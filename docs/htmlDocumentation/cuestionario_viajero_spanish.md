Propósito principal
    Versión estructurada y consolidada del formulario de la "Encuesta de Gastos del Visitante". A diferencia de versiones anteriores, este archivo parece ser un intento de reorganizar las preguntas en bloques específicos (Visitante, Residente, Mudanza, Escala) dependiendo de la selección del usuario en la primera pregunta.

Tecnologías y Herramientas
    * HTML5: Uso extenso de elementos de formulario (`select`, `radio`, `checkbox`, `number`) organizados en bloques (`div`) para recopilar la información.
    * Django Template Language (DTL): Para cargar dinámicamente los recursos estáticos como las imágenes y la hoja de estilos mediante `{% load static %}`.
    * JavaScript (Interno): Posee dos bloques de código para el manejo de la primera pregunta. Uno (comentado) intentaba manejar visitantes, residentes y mudanzas a PR/fuera de PR. El segundo (activo) maneja las categorías "visit_other", "visited_other", "moving_other" y "layover", ocultando o mostrando los bloques de preguntas correspondientes. También incluye validación de edad, manejo de dependencias de inputs ("Otro") y menús desplegables condicionales.

Dependencias (Archivos vinculados)
    * CSS: `css/cuestionario_viajero_spanish.css`
    * JavaScript: `script.js` (Además de la gran cantidad de código JS incrustado).
    * Recursos visuales: `images/JP_poster.jpg`

Notas Adicionales
    * Este archivo tiene un bloque de comentarios HTML al principio detallando opciones "Los que salen" y "Los que llegan", lo que sugiere que se estaba trabajando en estructurar las lógicas del cuestionario.
    * Problema crítico de código duplicado: Al igual que en la primera versión que vimos en español, todo el bloque de preguntas (de la 2 a la 23) está copiado y pegado idénticamente en cuatro contenedores distintos (`visitorQuestions`, `residentQuestions`, `movingOutPR`, `visit_other_questions`). Esto no solo infla innecesariamente el archivo, sino que crea múltiples IDs duplicados (ej. hay cuatro elementos con `id="question2"`), lo cual es inválido en HTML y puede causar que los scripts de JavaScript fallen al intentar leer o validar los datos de los formularios.
    * Hay bloques de código JavaScript comentados que reflejan intentos anteriores de organizar la lógica de la Pregunta 1.