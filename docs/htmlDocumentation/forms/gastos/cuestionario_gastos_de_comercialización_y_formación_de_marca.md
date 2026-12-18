Propósito principal
    Cuestionario interactivo de 8 secciones (25 preguntas) diseñado para recopilar información de empresas sobre la inversión, gestión, valoración contable, rendimiento y riesgos de los gastos de comercialización y formación de marca, con el fin de evaluar su clasificación como activos intangibles en las cuentas nacionales.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario dividido en bloques fieldset, campos de texto, numéricos, botones de radio, casillas de verificación y área de comentarios.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido del formulario, además de cargar recursos estáticos.
    * JavaScript (Interno): Controla la lógica condicional del cuestionario para mostrar u ocultar progresivamente las secciones II a VIII según las respuestas del usuario, y gestiona el mensaje de agradecimiento al enviar.

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/gastos/gastos.css (y un enlace suelto a css/website.css que ya carga la plantilla base).
    * JavaScript: Ningún archivo externo; toda la lógica está en un bloque script interno al final del bloque form_content.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * El formulario no envía datos al servidor: Hay un form vacío con method="POST" y el action de Django en la introducción, mientras que el formulario real (id="questionnaireIntangibles") no tiene method, action ni csrf_token. Además, el JavaScript ejecuta event.preventDefault() al hacer submit, limitándose a ocultar el formulario y mostrar el mensaje de agradecimiento en pantalla sin guardar nada en el backend.
    * Bloqueo de validación si el usuario responde "No" en la pregunta 6: Las secciones II a VII tienen múltiples campos con el atributo required. Al quedar ocultas con display: none, el navegador impedirá enviar el formulario porque intentará validar campos obligatorios que no son visibles.
    * Error de copy-paste en el encabezado: El bloque header muestra el código y título de otro formulario ("JP-304 Rev. - RELACIÓN DE APORTACIONES FEDERALES APROBADAS, RECIBIDAS Y GASTADAS - Orden Ejecutiva 12372") en lugar de corresponder a gastos de comercialización y formación de marca.
    * Etiqueta CSS fuera de bloque: Hay una línea suelta cargando css/website.css fuera de block cssheader (lo cual Django ignora al extender una plantilla y además es redundante porque base_form.html ya lo incluye).
    * Mezcla de idiomas: El botón de envío dice "Submit" en inglés mientras que todo el cuestionario está en español.