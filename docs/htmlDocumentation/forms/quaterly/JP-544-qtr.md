Propósito principal
    Formulario oficial trimestral JP-544 ("Información para la Balanza de Pagos de Puerto Rico") que recopila datos financieros en miles de dólares divididos en dos secciones: A. Donaciones recibidas de instituciones privadas del exterior u organizaciones internacionales (hasta 14 renglones) y B. Pagos a personas o firmas en el exterior (gastos de operación de oficinas fuera de Puerto Rico, servicios profesionales, pensiones y otros gastos), junto con notas aclaratorias y los datos de la agencia y persona que prepara el informe.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en dos tablas financieras, selector de trimestre, campos de texto y numéricos.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-544-qtr').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-544-qtr.css
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Error crítico con los campos de trimestre y año fuera del formulario: El selector de trimestre (dropdown_fiscal_year) y el campo de año (bonds_year_left, cuyo nombre quedó por copy-paste del formulario JP-363) están colocados dentro de block header, fuera de la etiqueta form. Al enviar el formulario, estos dos datos nunca llegarán al servidor.
    * Error crítico con la etiqueta form y etiquetas main: El formulario se abre dentro del primer main, cruza hacia un segundo main, y al final del documento se coloca una nueva etiqueta de apertura form en lugar de la etiqueta de cierre /form.
    * Errores de estructura HTML: Existen filas tr anidadas directamente dentro de otras filas tr en ambas tablas (Línea 1 de la Tabla A y Línea 2 de la Tabla B), falta una segunda celda en la Línea 12 de la Tabla B, hay una etiqueta de cierre /div sobrante en la sección de datos de la agencia y el botón de envío usa una etiqueta de cierre /input inválida.
    * Limitaciones de validación y tipos de campo: Todos los campos numéricos carecen de step="0.01" (impidiendo ingresar decimales). En la sección final (Agencia, Preparado por, Título, Teléfono y Fecha) ningún input tiene definido el atributo type (por lo que teléfono y fecha actúan como texto simple sin validación de formato ni selector de calendario).
    * Errores ortográficos y mezcla de idiomas: Aparecen errores como "transportació;" (transportación) y "corto largo plazo" (corto o largo plazo) en las notas al pie, además de errores en nombres/IDs internos (quater_select, servicios_profecionales_c y servicios_profecionales_a). Mezcla el formulario en español con textos en inglés en el encabezado ("Select Trimester", "Year") y el botón "SUBMIT".