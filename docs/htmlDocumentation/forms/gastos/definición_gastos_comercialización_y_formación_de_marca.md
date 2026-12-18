Propósito principal
    Página híbrida (guía informativa y formulario) que explica la clasificación y el tratamiento contable de los gastos de comercialización y formación de marca como activos intangibles según el Sistema de Cuentas Nacionales (SCN 2008, 2025). Incluye preguntas de verificación de criterios, diez campos numéricos para reportar montos invertidos por componente, ejemplos prácticos y un espacio para comentarios adicionales.

Tecnologías y Herramientas
    * HTML5: Para la estructura del contenido informativo, bloques fieldset, botones de radio, campos numéricos y área de comentarios.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido del formulario, proteger el envío con el token CSRF y generar la URL de acción dinámicamente.

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/gastos/gastos.css (y un enlace suelto a css/website.css fuera de bloque que ya carga la plantilla base).
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Formularios anidados (HTML inválido): Hay un form (id="brandingForm") que envuelve directamente a otro form (method="POST") y solo existe una etiqueta de cierre /form al final. En HTML no se permite anidar formularios y esto provoca comportamientos impredecibles al enviar los datos.
    * IDs y nombres duplicados en los campos de inversión: Los diez campos numéricos de la Sección II comparten exactamente los mismos atributos id="totalInvestment" y name="total_investment". Al enviar el formulario, el servidor no podrá distinguir a qué componente corresponde cada monto.
    * Etiquetas HTML mal estructuradas: Incluye una etiqueta de cierre /head suelta fuera de bloque al inicio del archivo, una etiqueta de cierre /p sin apertura en el punto 3 de la Sección I, una lista ul dentro de un párrafo p en la Sección III y una etiqueta de cierre /input inválida en el botón de envío.
    * Error de copy-paste en el encabezado y etiquetas: El bloque header muestra el código y título de otro formulario ("JP-304 Rev. - RELACIÓN DE APORTACIONES FEDERALES APROBADAS, RECIBIDAS Y GASTADAS - Orden Ejecutiva 12372"). Además, en el punto 3 de la Sección I, las etiquetas label apuntan a invest_yes e invest_no en lugar de invest3_yes e invest3_no3.
    * Etiqueta CSS fuera de bloque y mezcla de idiomas: La línea que carga css/website.css está fuera de block cssheader (es redundante y Django la ignora), y el botón de envío dice "SUBMIT" en inglés.