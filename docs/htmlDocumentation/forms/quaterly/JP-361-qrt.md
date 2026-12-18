Propósito principal
    Formulario oficial trimestral JP-361 ("Transactions in Puerto Rico of External Insurance Companies") en inglés, dirigido a compañías de seguros externas que operan en Puerto Rico. Recopila datos financieros divididos en dos partes: Parte I (Ingresos y Gastos, incluyendo primas devengadas, intereses, rentas, beneficios pagados, salarios y comisiones) y Parte II (Otros renglones, como hipotecas residenciales, activos a corto plazo, reservas de pólizas y dividendos acumulados), además de la sección de identificación y firma de quien completa el cuestionario.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en tablas financieras, selectores de trimestre, campos numéricos, de texto, fecha y teléfono.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-361-qrt').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-361-qrt.css
    * JavaScript: Ninguno.
    * Recursos visuales: Logo del Gobierno de Puerto Rico cargado desde una URL externa de Webflow (assets-global.website-files.com) en lugar de usar un archivo local con static.

Notas Adicionales
    * Errores de estructura HTML (etiquetas mal cerradas): En la cabecera de la Parte II, la etiqueta th se cierra antes de la etiqueta de cierre /select del selector de trimestre (dropdown_fiscal_year_2). En la fila "C. Other:", la etiqueta strong se abre dos veces sin cerrarse. Además, los campos de la sección de firma y el botón de envío usan una etiqueta de cierre /input inválida.
    * Limitaciones en los campos financieros: Todos los campos de montos son type="number" pero carecen del atributo step="0.01" (o step="any"), lo que impide ingresar decimales/centavos. Asimismo, todos tienen el atributo required, obligando al usuario a llenar con ceros cualquier renglón que no aplique a su compañía.
    * Selectores sin validación: Los selectores de trimestre (dropdown_fiscal_year_1 y dropdown_fiscal_year_2) no tienen el atributo required, permitiendo enviar el formulario sin elegir el trimestre.
    * IDs duplicados y detalles menores: Se repiten id="center_dropdown" e id="center-item" en las tablas, y el título de la pestaña tiene un error ortográfico ("quaterly" en lugar de "quarterly").