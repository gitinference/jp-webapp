Propósito principal
    Formulario oficial trimestral bilingüe (español/inglés) IP-220 ("Utilidades - Utilities") para el cálculo del Ingreso Neto, dirigido a firmas privadas o públicas de servicios básicos (energía eléctrica, acueductos, gas, radio/TV, manejo de basura e incineración). Recopila datos generales de la empresa (contacto, seguro social, forma legal, corporaciones extranjeras controladas, función del negocio, sucursales y fecha de cierre contable) y el Estado de Ingresos y Gastos dividido en cuatro secciones (A. Ingresos, B. Gastos, C. Ganancia o pérdida neta y D. IVU retenido), junto con notas aclaratorias y la sección de firma.

Tecnologías y Herramientas
    * HTML5: Para la estructura completa del documento, encabezado tabular, preguntas generales y estado financiero organizado con contenedores div.
    * Django Template Language (DTL): Para cargar las hojas de estilo, favicons y el logo mediante static, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:IP-220').

Dependencias (Archivos vinculados)
    * CSS: css/forms/ingreso_neto/IP-210-qtr.css (reutiliza la hoja de estilos del formulario IP-210), css/website.css
    * JavaScript: Ninguno.
    * Recursos visuales: Set de favicons multiplataforma e images/JP_poster.jpg.

Notas Adicionales
    * No extiende la plantilla base: Define todo el documento HTML desde cero en lugar de heredar de forms/base/base_form.html y omite la etiqueta meta viewport en el head.
    * Posible error de ruta en el action: Aunque esta es la versión trimestral (contiene el selector de trimestre y el texto "quaterly"), el atributo action apunta a 'web_app:IP-220' en lugar de una ruta trimestral (como IP-220-qtr), por lo que conviene verificarlo en urls.py.
    * Errores críticos de cierre de etiquetas: Al final del formulario se coloca una nueva etiqueta de apertura form en lugar de la etiqueta de cierre /form. Falta el cierre /div del contenedor section_divider_3, hay una etiqueta de cierre /label huérfana junto al título "A. Ingresos - Income", y varios inputs usan etiquetas de cierre /input inválidas.
    * Inconsistencia en nombres de campos: En la Sección A, el ítem 4 ("Ganancia o pérdida de capital") tiene asignado name="dividends_12" por error de copy-paste. Además, todos los campos financieros conservan los sufijos _12 o _2012 heredados de una versión anterior.
    * Duplicación masiva de IDs y error de sintaxis: Se repiten los atributos id="text-box-1-2", id="radio-1" (usado tanto en la pregunta 2 como en las subopciones de la pregunta 6), id="radio-2", id="radio-3", id="label", id="title", id="title-inputs" e id="signature". En el selector de trimestre falta un espacio entre atributos (id="quater_select"name="...").
    * Limitaciones de validación y campos numéricos: Todos los campos de montos son type="number" sin step="0.01" (impidiendo ingresar decimales) y tienen required en todas las partidas, obligando a llenar con ceros cualquier renglón que no aplique. En cambio, el selector de trimestre y los botones de radio (preguntas 2, 3 y 6) no tienen required.
    * Errores ortográficos: Aparecen "quaterly" (quarterly), "Goverment" (Government), "sucursuales" (sucursales), "suminstrada" (suministrada), "Cooperativa / Cooperativa" (debería ser Cooperative en inglés), además de "quater_select" y "buttom_information" en los atributos.