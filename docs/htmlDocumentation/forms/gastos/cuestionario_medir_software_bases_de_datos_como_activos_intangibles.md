Propósito principal
    Cuestionario interactivo de 9 secciones (25 preguntas) diseñado para recopilar información de empresas sobre la inversión, recursos humanos, uso, gestión, seguridad, colaboración y desafíos relacionados con software y bases de datos, con el fin de evaluar su clasificación como activos intangibles en las cuentas nacionales.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario dividido en bloques fieldset, campos de texto, numéricos, botones de radio, casillas de verificación y área de comentarios.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido del formulario, además de cargar recursos estáticos.
    * JavaScript (Interno): Controla la lógica condicional para mostrar u ocultar secciones según las respuestas del usuario y despliega el mensaje de agradecimiento al enviar.

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/gastos/gastos.css (y un enlace suelto a css/website.css fuera de bloque que ya carga la plantilla base).
    * JavaScript: Ningún archivo externo; toda la lógica está en un bloque script interno al final del bloque form_content.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * El formulario no envía datos al servidor: Al igual que el cuestionario de comercialización, hay un form vacío con method="POST" y el action de Django debajo del título, mientras que el formulario real (id="intangibleForm") no tiene method, action ni csrf_token. Además, el JavaScript ejecuta event.preventDefault() al hacer submit, ocultando el formulario y mostrando el mensaje de agradecimiento sin enviar nada al backend.
    * Errores de lógica condicional y validación: A diferencia del cuestionario anterior, las secciones II a IX no están ocultas al cargar la página. Además, la pregunta 7 (¿La empresa ha invertido?) está dentro de la Sección II; si el usuario marca "No", el script oculta la propia Sección II (desapareciendo la pregunta que acaba de contestar) junto con las secciones III a VII. Como esas secciones ocultas contienen campos con el atributo required, el navegador bloqueará el envío del formulario.
    * Error de copy-paste en el encabezado: El bloque header muestra el código y título de otro formulario ("JP-304 Rev. - RELACIÓN DE APORTACIONES FEDERALES APROBADAS, RECIBIDAS Y GASTADAS - Orden Ejecutiva 12372") en lugar de corresponder a software y bases de datos.
    * Etiquetas label desajustadas: En la pregunta 8, la etiqueta del campo totalInvestment tiene for="ciiuCode" por error de copy-paste, y en la pregunta 11 tiene for="total_employees" mientras que el input usa id="totalEmployees".
    * Etiqueta CSS fuera de bloque y mezcla de idiomas: La línea que carga css/website.css está fuera de block cssheader (es redundante y Django la ignora), y el botón de envío dice "Submit" en inglés.