Propósito principal
    Versión en inglés del formulario interactivo para la "Encuesta de Gastos del Visitante" (Visitor Spending Survey). Recopila información detallada sobre los datos demográficos de los visitantes, motivos de viaje, preferencias de alojamiento y distribución de gastos en Puerto Rico.

Tecnologías y Herramientas
    * HTML5: Estructura el formulario utilizando diversos elementos de entrada (`input` type text, number, radio, checkbox) y menús desplegables (`select`) para la captura de datos.
    * Django Template Language (DTL): Utiliza la etiqueta `{% load static %}` para enlazar correctamente los archivos de estilo (CSS) y las imágenes.
    * JavaScript (Interno): Incluye lógica para habilitar/deshabilitar el botón de envío según las respuestas iniciales, validar la edad de los encuestados, gestionar la visibilidad de preguntas secundarias (como desplegar menús de estados/países si se selecciona "Otro País") y asegurar que no se repitan valores en las preguntas de clasificación por prioridad.

Dependencias (Archivos vinculados)
    * CSS: `css/cuestionario_viajero_spanish.css` (Nota: reutiliza la hoja de estilos de la versión en español).
    * JavaScript: `script.js` (Además del bloque `<script>` incrustado en el HTML).
    * Recursos visuales: `images/JP_poster.jpg`.

Notas Adicionales
    * Hay comentarios de los desarrolladores al inicio del archivo indicando tareas pendientes (ej. ordenar alfabéticamente, añadir "agroculturismo", combinar 11 y 18, eliminar la 24).
    * A diferencia de la versión en español que duplicaba todo el formulario cuatro veces, esta versión tiene un solo flujo principal, aunque parece haber una discrepancia entre la selección inicial del caso (Visitante, Residente, Escala) y cómo se muestran u ocultan las preguntas subsiguientes, ya que la lógica en el script para ocultar/mostrar bloques grandes de preguntas parece estar incompleta o ausente comparado con la versión en español.
    * Hay un texto "VERIFICA DOC" suelto entre las preguntas 10 y 11 que probablemente debería ser borrado antes de pasar a producción.
    * El script hace referencia a un ID `"question27"` en los comentarios, pero esa pregunta no existe en el HTML (llega hasta la 24).