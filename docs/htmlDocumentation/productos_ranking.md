Propósito principal
    Vista que categoriza y muestra el comportamiento más reciente de los precios de los productos importados y exportados en Puerto Rico utilizando datos del Harmonized Tariff Schedule (HTS). Presenta cuatro gráficas (los precios más altos y más bajos tanto de importaciones como de exportaciones) y un botón para descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, contenedores de gráficas y botón de descarga.
    * Django Template Language (DTL): Para cargar recursos estáticos e inyectar las cuatro gráficas pre-renderizadas desde el servidor (graph_import_top, graph_import_bottom, graph_export_top y graph_export_bottom).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * ID duplicado y mal nombrado: El contenedor de la segunda gráfica (graph_import_bottom) tiene asignado id="graph_export_bottom", lo cual no solo es incorrecto para esa gráfica, sino que duplica el ID del cuarto contenedor.
    * Error tipográfico en la descripción: Las palabras "producto" y "utilizando" aparecen pegadas ("productoutilizando").
    * Mezcla de idiomas: El título de la pestaña y el encabezado principal están en inglés ("Product Price Ranking") mientras que el resto de la página está en español.