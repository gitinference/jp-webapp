Propósito principal
    Vista interactiva que grafica la evolución histórica de la nómina por sector industrial en Puerto Rico utilizando datos del Quarterly Census of Employment and Wages (QCEW) bajo el sistema NAICS. Permite filtrar tres gráficas distintas (términos corrientes, crecimiento porcentual y tasa de crecimiento) por frecuencia, categoría y tipo, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica de la página, menú de navegación, formulario con menús desplegables y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones de los filtros e inyectar las tres gráficas pre-renderizadas desde el servidor (nomina, cambio_porcentual y primera_diferencia).
    * JavaScript (Interno): Incluye un script en línea para definir la variable global API_URL y otro al final del documento para intentar actualizar opciones de tiempo según la frecuencia seleccionada.

Dependencias (Archivos vinculados)
    * CSS: css/income_employment.css, css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/resetSession.js, js/header_menu.js
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error en el JavaScript interno: El script al final del archivo busca un elemento con id="naics_time" para llenarlo de opciones, pero ese elemento no existe en el HTML. Esto provocará un error en la consola del navegador al cargar la página o al cambiar la frecuencia.
    * IDs duplicados: Los atributos id="dropdowns", id="drop_title", id="submit" y id="submit_3" se repiten en las tres secciones del formulario. Se recomienda hacerlos únicos o cambiarlos por clases (class) para cumplir con los estándares de HTML.
    * Detalles de texto: Las etiquetas de los filtros mezclan español e inglés (usan "Type:" y opciones como "Yearly", "Quarterly", "Fiscal"), y a los subtítulos de las gráficas les falta la tilde en "Nominas".