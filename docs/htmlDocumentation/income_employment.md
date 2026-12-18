Propósito principal
    Vista interactiva que grafica la evolución histórica del empleo por sector industrial en Puerto Rico utilizando datos del Quarterly Census of Employment and Wages (QCEW) bajo la clasificación NAICS. Permite filtrar la gráfica por frecuencia y categoría, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, formulario de filtros y contenedor de la gráfica.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las categorías e inyectar la gráfica pre-renderizada desde el servidor.
    * JavaScript (Interno): Incluye un script en línea para definir la variable global API_URL y un bloque al final del documento para manipular menús desplegables.

Dependencias (Archivos vinculados)
    * CSS: css/income_employment.css, css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/resetSession.js, js/header_menu.js
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error en el JavaScript interno: El script al final del archivo busca un elemento con id="naics_time" que no existe en el HTML, lo que generará un error en la consola del navegador al cargar la página o cambiar la frecuencia.
    * Posible error de copy-paste en el botón de descarga: El botón "Descargar CSV" apunta a la ruta 'files/qcew/nomina' y su título dice "nómina por sector industrial", a pesar de que esta vista es sobre empleo.
    * Error ortográfico en la descripción: Dice "Estadíaticas" en lugar de "Estadísticas".
    * ID duplicado: El atributo id="drop_title" se repite en las dos etiquetas label del formulario.