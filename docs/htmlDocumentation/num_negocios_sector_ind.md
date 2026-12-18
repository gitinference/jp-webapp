Propósito principal
    Vista interactiva que grafica la evolución histórica de la cantidad de establecimientos por sector industrial en Puerto Rico utilizando datos del Quarterly Census of Employment and Wages (QCEW). Permite filtrar la gráfica por frecuencia y categoría, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, formulario de filtros y contenedor de la gráfica.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las categorías e inyectar la gráfica pre-renderizada desde el servidor.
    * JavaScript (Interno): Define la variable global API_URL e incluye un bloque de script al final del documento para manipular menús desplegables.

Dependencias (Archivos vinculados)
    * CSS: css/income_employment.css, css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/resetSession.js, js/header_menu.js
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error en el JavaScript interno: Al igual que en otras vistas QCEW, el script al final busca un elemento con id="naics_time" que no existe en el HTML, lo que genera un error en la consola al cargar la página o cambiar la frecuencia.
    * Posible error de copy-paste en la descarga CSV: El botón "Descargar CSV" apunta a la ruta 'files/qcew/nomina', a pesar de que esta vista corresponde al número de establecimientos/negocios.
    * IDs duplicados y etiquetas desajustadas: El atributo id="drop_title" se repite en ambos label, y el segundo apunta a for="column" mientras que el select tiene id="columns".
    * Mezcla de idiomas: Las opciones de frecuencia (Yearly, Quarterly, Fiscal) y el botón Submit están en inglés, mientras que el resto de la interfaz está en español.