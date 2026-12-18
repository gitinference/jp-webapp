Propósito principal
    Vista interactiva que recopila y grafica el comportamiento histórico de las importaciones y exportaciones de Puerto Rico por código HTS (Harmonized Tariff Schedule) del United States International Trade Commission. Presenta tres gráficas (datos generales, tasa de crecimiento interanual y crecimiento porcentual interanual) filtrables por frecuencia, código HTS y tipo de comercio, con opción de descarga en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, formulario de filtros y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente los códigos HTS e inyectar las tres gráficas pre-renderizadas desde el servidor (graph, pd_graph y cp_graph).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/resetSession.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Llamadas a funciones inexistentes: Los tres selectores de frecuencia tienen el evento onchange="updateHtsCodeDropdown(); updateDownloadLink();", pero ninguna de esas funciones está definida en el archivo, lo que generará errores en la consola del navegador al cambiar la frecuencia.
    * Error de copy-paste en los botones de descarga CSV: Los botones de la segunda y tercera gráfica llaman a downloadCSV('frequency', ...) en lugar de usar 'frequency_2' y 'frequency_3', por lo que siempre descargarán los datos con la frecuencia seleccionada en la primera gráfica.
    * IDs duplicados: Los atributos id="buttons", id="dropdowns", id="drop_title", id="submit" e id="submit_3" se repiten en las tres secciones del formulario.
    * Mezcla de idiomas: Títulos, etiquetas y opciones como "HTS Data", "HTS Code", "Trade Type", "Imports/Exports", "Yearly/Monthly/Quarterly" y "Submit" están en inglés, mientras que el resto de la página está en español.