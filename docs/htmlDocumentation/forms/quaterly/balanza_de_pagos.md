Propósito principal
    Formulario oficial JP-304 ("Relación de Aportaciones Federales Aprobadas, Recibidas y Gastadas", Orden Ejecutiva 12372) destinado a agencias, corporaciones públicas y municipios de Puerto Rico. Permite reportar trimestralmente las aportaciones federales recibidas de forma directa (Tabla I) y a través de agencias locales (Tabla II), e incluye al final una sección completa con las instrucciones de llenado para cada columna.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en tablas, selectores de meses, campos de texto, numéricos y de teléfono, además de la tabla de instrucciones.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-304').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-304.css
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Error de copy-paste en el título: La etiqueta title dice "JP-304 Encuesta sobre el Valor de la Inversión en Obras de Construcción" (que corresponde al formulario JP-541) en lugar de "Relación de Aportaciones Federales". (En cambio, el bloque header aquí sí coincide por fin con el formulario).
    * Problema de usabilidad con campos obligatorios: Las 5 filas completas de la Tabla I (50 campos) tienen el atributo required. Si una agencia solo tiene 1 o 2 aportaciones que reportar, el navegador no le permitirá enviar el formulario a menos que llene las filas restantes con datos ficticios.
    * Errores graves de estructura HTML: La etiqueta form se abre dentro del primer main y se cierra dentro del segundo main (cruce de etiquetas inválido). Además, utiliza tres etiquetas main en el mismo documento y la última (id="instruction-page") nunca se cierra. También faltan cierres de etiquetas td/th en la columna 10 de la Tabla I y en la columna 8 de las instrucciones, y todos los inputs usan una etiqueta de cierre /input inválida.
    * Mes duplicado y atributos repetidos: En ambos selectores de trimestre aparece la opción "julio" repetida dos veces, y el campo de teléfono tiene el atributo name="tel" declarado dos veces. Además, hay duplicación masiva de IDs (meses, left_box, right_box, table_header, input_box_1, page-number, center_text, left_text, etc.).
    * Errores ortográficos y mezcla de idiomas: En la tabla y las instrucciones aparecen errores como "Departamanto", "Calaloge", "periodods", "aprobaciónde", "Deparatmento" y "Munifipales". Todos los placeholders ("month", "year", "Company Name", "Address", "Liaison Officer", "Title") y el botón de envío ("SUBMIT") están en inglés.