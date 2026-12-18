Propósito principal
    Cuestionario interactivo de 9 secciones (26 preguntas) diseñado para recopilar información de empresas sobre la inversión, recursos humanos, resultados, distribución, gestión, colaboraciones y barreras relacionadas con productos de entretenimiento, literatura y arte originales, con el fin de evaluarlos como activos intangibles en las cuentas nacionales.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario dividido en bloques fieldset, campos de texto, numéricos, botones de radio, casillas de verificación y área de comentarios.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido del formulario, además de cargar recursos estáticos.
    * JavaScript (Interno): Controla la lógica condicional para mostrar u ocultar progresivamente las secciones II a IX según las respuestas del usuario y despliega el mensaje de agradecimiento al enviar.

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/gastos/gastos.css (y un enlace suelto a css/website.css fuera de bloque que ya carga la plantilla base).
    * JavaScript: Ningún archivo externo; toda la lógica está en un bloque script interno al final del bloque form_content.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * El formulario no envía datos al servidor y tiene URL de copy-paste: Al igual que los otros cuestionarios de intangibles, hay un form vacío debajo del título (que además apunta por error a la URL 'web_app:Cuestionario-medir-software-bases-de-datos-como-activos-intangibles'), mientras que el formulario real (id="entretenimientoForm") no tiene method, action ni csrf_token. El JavaScript ejecuta event.preventDefault() al hacer submit, mostrando solo el mensaje de agradecimiento en pantalla sin guardar nada en el backend.
    * Bloqueo de validación si el usuario responde "No" en la pregunta 6: Las secciones II a VIII tienen múltiples campos con el atributo required. Al quedar ocultas con display: none, el navegador impedirá enviar el formulario porque intentará validar campos obligatorios invisibles.
    * Error de copy-paste en el encabezado: El bloque header muestra el código y título de otro formulario ("JP-304 Rev. - RELACIÓN DE APORTACIONES FEDERALES APROBADAS, RECIBIDAS Y GASTADAS - Orden Ejecutiva 12372").
    * Etiqueta CSS fuera de bloque: La línea que carga css/website.css está fuera de block cssheader (es redundante y Django la ignora).
    * Detalles menores y mezcla de idiomas: En la pregunta 2 dice "Número EIV" en lugar de "EIN", y la pregunta 6 indica hacer clic en "Enviar", pero el botón está en inglés ("Submit").