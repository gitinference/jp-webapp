Propósito principal
    Formulario oficial trimestral JP-362 ("Transacciones con el Exterior para la Balanza de Pagos de Puerto Rico", en miles de dólares) dirigido a empresas públicas. Recopila datos financieros divididos en dos tablas: Deudas en el Exterior (largo y corto plazo, incluyendo el nombre del acreedor) y Activos en el Exterior (largo y corto plazo), además de la sección de identificación y firma de quien completa el cuestionario.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en tablas financieras, selector de trimestre, campos numéricos, de texto, fecha y teléfono.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-362-qtr').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-362-qtr.css
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Error crítico con las etiquetas form: Se abre un form dentro de block header que nunca se cierra, se abre un segundo form dentro de block form_content (cruzando dos etiquetas main), y al final del documento se coloca una tercera etiqueta de apertura form en lugar de la etiqueta de cierre /form. Esto rompe la estructura del formulario y puede impedir que los campos del encabezado (year_1 y dropdown_fiscal_year_1) se envíen junto con el resto de los datos.
    * Errores de estructura HTML en tablas y etiquetas: Existen filas tr anidadas directamente dentro de otras filas tr en las líneas 1 y 10, dos etiquetas main en el mismo documento, una etiqueta strong abierta dos veces sin cerrarse en la fila "De Corto Plazo, Total", y etiquetas de cierre /input inválidas en la sección de firma y el botón de envío.
    * Limitaciones en campos financieros y validación: Todos los campos de montos son type="number" sin el atributo step="0.01", lo que impide ingresar decimales. Además, casi todas las filas tienen el atributo required, obligando a llenar con ceros cualquier renglón que no aplique, mientras que el selector de trimestre (dropdown_fiscal_year_1) no es obligatorio.
    * IDs duplicados: El atributo id="table_title" se repite en cuatro celdas distintas de las tablas.
    * Errores ortográficos y mezcla de idiomas: En la interfaz aparecen errores como "quaterly" (quarterly), "Deudas en el Exterios" (Exterior) y "se obtienen información" (se obtiene), además de errores en los nombres de los campos (promossory, accouts). Mezcla el formulario en español con textos en inglés en el selector de trimestre, la sección de firma ("Name of person filling the questionnaire", "Position", "Date", "Phone Number") y el botón "SUBMIT".