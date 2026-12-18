Propósito principal
    Formulario oficial trimestral JP-364 ("Transacciones con el Exterior para la Balanza de Pagos de Puerto Rico") dirigido a entidades con inversiones o transacciones financieras en la isla. Recopila datos divididos en dos tablas: la primera registra el balance pendiente a valor par en bonos y pagarés emitidos por el Gobierno del E.L.A., municipios y corporaciones públicas (junto con el agente corredor), y la segunda registra hipotecas, préstamos comerciales/hipotecarios, reservas y dividendos acumulados sobre pólizas de seguros, cerrando con la sección de firma y persona autorizada.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario basada en dos tablas financieras, selectores de trimestre, campos numéricos, de texto y sección de firma.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:JP-364-qtr').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/balanza_de_pagos/JP-364-qtr.css
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Error crítico con la etiqueta form y etiquetas main: El formulario se abre dentro del primer main, cruza hacia un segundo main, y al final del documento se coloca una nueva etiqueta de apertura form en lugar de la etiqueta de cierre /form.
    * Errores de sintaxis y estructura HTML: Existen filas tr anidadas directamente dentro de otras filas tr en ambas tablas (línea 1 de la primera tabla y línea 2 de la segunda). Además, falta un espacio entre atributos en los tres selectores de trimestre (id="quater_select"name="..."), los campos de año tienen el atributo required duplicado, el campo de teléfono tiene name="phone" duplicado y carece de type="tel", y los campos de la sección de firma junto con el botón de envío usan etiquetas de cierre /input inválidas.
    * IDs duplicados: Los atributos id="quater_select" e id="year" se repiten tres veces a lo largo de las tablas.
    * Limitaciones en campos financieros y validación: Todos los campos numéricos carecen de step="0.01" (impidiendo decimales) y todas las filas principales de la primera tabla tienen required (obligando a llenar con ceros y texto ficticio las agencias que no apliquen), mientras que los selectores de trimestre no son obligatorios.
    * Errores ortográficos y mezcla de idiomas: Aparecen errores como "Quaterly" (Quarterly), "Gobierno Municipales" (Gobiernos), "Financiamineto" (Financiamiento) y "especifíque" (sin tilde). Mezcla el formulario en español con textos en inglés en el encabezado ("Quaterly"), los selectores de trimestre ("Select Trimester", "Year") y el botón "SUBMIT".