Propósito principal
    Cuestionario de 8 secciones diseñado para recopilar información de empresas sobre sus actividades de Investigación y Desarrollo (I+D) como activos intangibles, incluyendo gastos desglosados, fuentes de financiamiento, recursos humanos, patentes, gestión contable, colaboraciones y barreras de inversión.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario mediante listas ordenadas (ol), campos de texto, botones de radio, casillas de verificación y un área de comentarios.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido del formulario, proteger el envío con el token CSRF y generar la URL de acción.

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/gastos/gastos.css (y un enlace suelto a css/website.css fuera de bloque que ya carga la plantilla base).
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Error crítico de copy-paste en el título y la ruta de envío: La etiqueta title dice "IP-230 Construcción quaterly" (con error ortográfico) y el formulario apunta a action="{% url 'web_app:IP-230-qtr' %}". Al enviarlo, los datos de este cuestionario de I+D se estarán mandando a la vista de construcción trimestral, lo que provocará fallos o guardado incorrecto en el servidor.
    * Error de copy-paste en el encabezado: El bloque header muestra el código y título de otro formulario ("JP-304 Rev. - RELACIÓN DE APORTACIONES FEDERALES APROBADAS, RECIBIDAS Y GASTADAS - Orden Ejecutiva 12372").
    * Errores de numeración en las preguntas: La Sección III termina en la pregunta 11, pero la Sección IV salta directamente a start="13" (omitiendo la 12) y llega hasta la 15; luego la Sección V vuelve a empezar en start="14", duplicando los números 14 y 15.
    * Etiquetas HTML fuera de bloque y mal cerradas: Incluye un enlace a css/website.css y una etiqueta de cierre /head sueltos fuera de los bloques de Django al inicio del archivo, además de una etiqueta de cierre /input inválida en el botón de envío.
    * Validación y accesibilidad limitadas: Carece de atributos required, usa type="text" en campos que deberían ser numéricos (año, montos y cantidades de empleados) y no utiliza etiquetas label asociadas a los inputs. Tampoco existe lógica JavaScript para finalizar el cuestionario si se responde "No" en la pregunta 5 ni para limitar a 3 opciones la pregunta 19.
    * Estilos en línea y mezcla de idiomas: Utiliza atributos style en línea para anchos de campos y el botón de envío dice "SUBMIT" en inglés.