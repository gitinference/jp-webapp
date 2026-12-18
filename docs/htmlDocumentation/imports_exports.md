Propósito principal
    Vista interactiva que monitorea y analiza las transacciones comerciales (importaciones y exportaciones) entre Puerto Rico y otros países. Presenta dos gráficas independientes que permiten filtrar los datos por frecuencia, período, año y código HTS, además de descargar los reportes en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, secciones informativas, instrucciones, formulario de filtros y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar los códigos HTS e inyectar las gráficas pre-renderizadas desde el servidor (imports y exports).
    * Plotly.js: Librería externa de visualización de datos cargada en la cabecera para renderizar las gráficas interactivas.
    * JavaScript (Interno): Controla la actualización dinámica de los menús desplegables de período y año según la frecuencia elegida, define la variable global API_URL e intenta actualizar enlaces de descarga y anclas de navegación al enviar el formulario.

Dependencias (Archivos vinculados)
    * CSS: css/imports_and_exports.css, css/website.css
    * JavaScript: js/exportcsv.js, js/header_menu.js, además de la librería externa plotly-latest.min.js y varios bloques de script internos.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Errores de JavaScript por elementos inexistentes: Las funciones updateDownloadLink() y updateDownloadLink2() buscan botones con id="download_button" e id="download_button_2" que no existen en el HTML (los botones actuales usan id="submit_3"). Además, al final del script se busca un formulario con id="export-form", pero ambas gráficas están dentro de id="import-form". Todo esto generará errores en la consola del navegador.
    * IDs duplicados: Los atributos id="buttons", id="dropdowns", id="drop_title" e id="submit_3" se repiten múltiples veces a lo largo del formulario.
    * Años fijos en código: El JavaScript genera las listas de años calculando desde 2024 hacia atrás (2024 - i), lo que significa que no se actualizará automáticamente para años más recientes.
    * Error ortográfico: En las instrucciones aparece la palabra "frecuancia" en lugar de "frecuencia".