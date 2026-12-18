Propósito principal
    Versión con herencia de plantilla del formulario oficial trimestral bilingüe (español/inglés) IP-210 ("Minería - Mining") para el cálculo del Ingreso Neto. Recopila datos generales de la empresa (contacto, seguro social, forma legal, corporaciones extranjeras controladas, función del negocio, sucursales y fecha de cierre contable) y el Estado de Ingresos y Gastos dividido en cuatro secciones (A. Ingresos, B. Gastos, C. Ganancia o pérdida neta y D. IVU retenido), cerrando con la sección de firma.

Tecnologías y Herramientas
    * HTML5: Para la estructura del encabezado tabular, preguntas generales y estado financiero organizado con contenedores div.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:IP-210-qtr').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/ingreso_neto/IP-210-qtr.css
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Duplicación respecto al archivo anterior: Es el mismo formulario IP-210 trimestral documentado justo antes, con la única diferencia de que esta versión sí aplica herencia de plantillas extendiendo forms/base/base_form.html en lugar de escribir el documento HTML completo desde cero. Conviene verificar cuál de los dos archivos está activo en views.py y eliminar el duplicado.
    * Errores de copy-paste en la Sección A (Ingresos) y nombres de campos: Mantiene los mismos fallos: el ítem 4 dice "4. Ganancia o pérdida de capital - Rent of land and building" (name="income_rent_land_12"), el ítem 6 duplica el total con traducción errónea ("6. Total de ingresos - Other income", name="total_incomes_12") justo antes del ítem 7, y todos los campos financieros conservan los sufijos _12 o _2012.
    * Errores críticos de cierre de etiquetas: Al final del formulario se coloca una nueva etiqueta de apertura form en lugar de la etiqueta de cierre /form. Falta el cierre /div del contenedor section_divider_3, hay una etiqueta de cierre /label huérfana junto al título "A. Ingresos - Income", y varios inputs usan etiquetas de cierre /input inválidas.
    * Duplicación masiva de IDs y error de sintaxis: Se repiten los atributos id="text-box-1-2", id="radio-1", id="radio-2", id="radio-3", id="label", id="title", id="title-inputs" e id="signature". En el selector de trimestre falta un espacio entre atributos (id="quater_select"name="...").
    * Limitaciones de validación y campos numéricos: Todos los campos de montos son type="number" sin step="0.01" (impidiendo ingresar decimales) y tienen required en todas las partidas, obligando a llenar con ceros cualquier renglón que no aplique. En contraste, el selector de trimestre y los botones de radio (preguntas 2, 3 y 6) no tienen required.
    * Errores ortográficos: Persisten "quaterly" (quarterly), "Goverment" (Government), "sucursuales" (sucursales), "Interese" (Intereses en el ítem A.2), "Cooperativa / Cooperativa" (debería ser Cooperative en inglés) y "quater_select" en el ID.