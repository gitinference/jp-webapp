Propósito principal
    Formulario oficial trimestral bilingüe (español/inglés) IP-230 ("Construcción - Construction") para el cálculo del Ingreso Neto en la industria de la construcción. Recopila datos generales de la empresa (contacto, seguro social, forma legal, corporaciones extranjeras controladas, función principal y fecha de cierre contable) y el Estado de Ingresos y Gastos dividido en nueve secciones (A. Ingresos de proyecto, B. Costos directos e indirectos, C. Beneficio bruto, D. Otros ingresos, E. Total ingreso bruto, F. Gastos administrativos y generales, G. Ganancia o pérdida neta, H. IVU retenido e I. Inventario de materiales), cerrando con la sección de firma.

Tecnologías y Herramientas
    * HTML5: Para la estructura completa del documento, encabezado tabular, preguntas generales y estado financiero organizado con contenedores div.
    * Django Template Language (DTL): Para cargar las hojas de estilo, favicons y el logo mediante static, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:IP-230-qtr').

Dependencias (Archivos vinculados)
    * CSS: css/forms/ingreso_neto/IP-230-qtr.css, css/website.css
    * JavaScript: Ninguno.
    * Recursos visuales: Set de favicons multiplataforma e images/JP_poster.jpg.

Notas Adicionales
    * No extiende la plantilla base: Define todo el documento HTML desde cero en lugar de heredar de forms/base/base_form.html y omite la etiqueta meta viewport en el head.
    * Errores críticos de cierre de etiquetas: Al final del formulario se coloca una nueva etiqueta de apertura form en lugar de la etiqueta de cierre /form. Además, falta el cierre /div del contenedor section_divider_3, y al final de las secciones C y E se abre otro div en lugar de cerrar el anterior, dejando contenedores anidados sin cerrar. Varios inputs también usan etiquetas de cierre /input inválidas.
    * Duplicación en Inventario de Materiales y nombres heredados: En la Sección I (Inventario de materiales), las opciones c y d repiten exactamente las etiquetas de a y b ("A principio de año" y "A fin de año"), probablemente heredadas de un formato anual comparativo de dos años. Además, los campos financieros conservan el sufijo _12 de una versión anterior.
    * Duplicación masiva de IDs y error de sintaxis: Se repiten los atributos id="text-box-1-2", id="radio-1", id="radio-2", id="label", id="title", id="title-inputs", id="item_title_230" e id="signature". En el selector de trimestre falta un espacio entre atributos (id="quater_select"name="...").
    * Limitaciones de validación y campos numéricos: Todos los campos de montos son type="number" sin step="0.01" (impidiendo ingresar decimales) y tienen required en todas las partidas, obligando a llenar con ceros cualquier renglón que no aplique. En cambio, el selector de trimestre y los botones de radio (preguntas 2 y 3) no tienen required.
    * Errores ortográficos: Aparecen "quaterly" (quarterly), "Goverment" (Government), "Cooperativa / Cooperativa" (debería ser Cooperative en inglés), "Bad_debts" con guion bajo en la etiqueta visible del ítem F.5 y "quater_select" en el ID.