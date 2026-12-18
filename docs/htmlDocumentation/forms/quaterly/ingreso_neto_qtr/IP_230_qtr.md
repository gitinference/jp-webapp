Propósito principal
    Versión con herencia de plantilla del formulario oficial trimestral bilingüe (español/inglés) IP-230 ("Construcción - Construction") para el cálculo del Ingreso Neto en la industria de la construcción. Recopila datos generales de la empresa (contacto, seguro social, forma legal, corporaciones extranjeras controladas, función principal y fecha de cierre contable) y el Estado de Ingresos y Gastos dividido en nueve secciones (A. Ingresos de proyecto, B. Costos directos e indirectos, C. Beneficio bruto, D. Otros ingresos, E. Total ingreso bruto, F. Gastos administrativos y generales, G. Ganancia o pérdida neta, H. IVU retenido e I. Inventario de materiales), cerrando con la sección de firma.

Tecnologías y Herramientas
    * HTML5: Para la estructura del encabezado tabular, preguntas generales y estado financiero organizado con contenedores div.
    * Django Template Language (DTL): Extiende la plantilla base forms/base/base_form.html para heredar la estructura general, inyectar el título, el CSS específico, el encabezado y el contenido, proteger el envío con el token CSRF y generar dinámicamente la URL de acción ('web_app:IP-230-qtr').

Dependencias (Archivos vinculados)
    * Plantilla base: forms/base/base_form.html
    * CSS: css/forms/ingreso_neto/IP-230-qtr.css (y un enlace suelto a css/website.css fuera de bloque que ya carga la plantilla base).
    * JavaScript: Ninguno.
    * Recursos visuales: images/JP_poster.jpg

Notas Adicionales
    * Duplicación respecto al archivo anterior: Es el mismo formulario IP-230 trimestral documentado justo antes, con la diferencia de que esta versión extiende forms/base/base_form.html en lugar de definir el documento HTML completo desde cero. Conviene verificar cuál de los dos archivos está activo en views.py y eliminar el duplicado.
    * Etiquetas HTML fuera de bloque: Al inicio del archivo quedaron sueltos un enlace a css/website.css y una etiqueta de cierre /head fuera de block cssheader (Django los ignora al extender una plantilla y website.css ya viene en base_form.html).
    * Errores críticos de cierre de etiquetas: Mantiene los mismos fallos que la versión anterior: al final del formulario se coloca una nueva etiqueta de apertura form en lugar de /form, falta el cierre /div del contenedor section_divider_3, al final de las secciones C y E se abre otro div en lugar de cerrar el anterior, y varios inputs usan etiquetas de cierre /input inválidas.
    * Duplicación en Inventario de Materiales y nombres heredados: En la Sección I (Inventario de materiales), las opciones c y d repiten exactamente las etiquetas de a y b ("A principio de año" y "A fin de año"), y los campos financieros conservan el sufijo _12 de una versión anterior.
    * Duplicación masiva de IDs y error de sintaxis: Se repiten los atributos id="text-box-1-2", id="radio-1", id="radio-2", id="label", id="title", id="title-inputs", id="item_title_230" e id="signature". En el selector de trimestre falta un espacio entre atributos (id="quater_select"name="...").
    * Limitaciones de validación y campos numéricos: Todos los campos de montos son type="number" sin step="0.01" (impidiendo ingresar decimales) y tienen required en todas las partidas, obligando a llenar con ceros cualquier renglón que no aplique. En cambio, el selector de trimestre y los botones de radio (preguntas 2 y 3) no tienen required.
    * Errores ortográficos: Persisten "quaterly" (quarterly), "Goverment" (Government), "Cooperativa / Cooperativa" (debería ser Cooperative en inglés), "Bad_debts" con guion bajo en el ítem F.5 y "quater_select" en el ID.