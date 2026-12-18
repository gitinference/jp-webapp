Propósito principal
    Formulario oficial trimestral JP-363 ("Investment in Securities of the Central Government, Municipios, Public Corporations and Other Agencies") en inglés. Recopila los balances pendientes a valor par (en miles de dólares) de inversiones en bonos y pagarés emitidos por el Gobierno Central, municipios, corporaciones públicas y otras agencias de Puerto Rico, junto con el nombre del agente o corredor, instrucciones al pie y la sección de firma de quien completa el cuestionario.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en una tabla financiera, selectores de trimestre, campos numéricos, de texto, fecha y teléfono.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-363').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-363-qtr.css
    * JavaScript: Ninguno.
    * Recursos visuales: Logo del Gobierno de Puerto Rico cargado desde una URL externa de Webflow (assets-global.website-files.com) en lugar de usar un archivo local con static.

Notas Adicionales
    * Error de copy-paste en el título y posible ruta incorrecta: La etiqueta title dice "JP-363 Transactions in Puerto Rico of External Insurance Companies Quaterly" (mezclando el nombre del formulario JP-361). Además, aunque esta es la versión trimestral (carga JP-363-qtr.css y tiene selectores de trimestre), el atributo action apunta a 'web_app:JP-363' en lugar de una ruta trimestral (como JP-363-qtr), por lo que conviene verificarlo en urls.py.
    * Duplicación masiva de IDs: Los atributos id="table-header", id="quater_select", id="year", id="invest-column" e id="input-box" se repiten decenas de veces en toda la tabla.
    * Errores de sintaxis y semántica HTML: Todas las celdas de datos del cuerpo de la tabla usan etiquetas th en lugar de td. En los dos selectores de trimestre falta un espacio entre atributos (id="quater_select"name="..."), y los campos de la sección de firma junto con el botón de envío usan etiquetas de cierre /input inválidas.
    * Limitaciones en campos financieros y validación: Los campos de montos son type="number" sin step="0.01" (impidiendo decimales) y tienen required en casi todas las filas, obligando al usuario a llenar con ceros las agencias donde no tenga inversiones. En cambio, los selectores de trimestre no tienen required.
    * Errores ortográficos: Aparecen "Quaterly" (Quarterly), "SERVIVING" (SERVING) en el encabezado de la cuarta columna y "quater_select" en el ID.