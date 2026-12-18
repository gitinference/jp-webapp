Propósito principal
    Vista interactiva del Centro de Datos Macroeconómicos de la Junta de Planificación que presenta variables macroeconómicas de Puerto Rico (como Producto Bruto, inversión en construcción e ingreso neto). Ofrece enlaces a documentos en Excel y dos gráficas interactivas (Series Históricas 1950-2011 y 2001-2023) filtrables por frecuencia y categoría, con opción para descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, enlaces a documentos, instrucciones, formulario de filtros y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones de categoría e inyectar las dos gráficas pre-renderizadas desde el servidor (graph y graph2001).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css (incluye un enlace comentado a css/macro.css).
    * JavaScript: js/exportcsv.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error de copy-paste en los botones de descarga: Ambos botones de "Descargar CSV" tienen el atributo title indicando "indice de precios al consumidor" en lugar de datos macroeconómicos.
    * Etiquetas sin cerrar: La etiqueta  y el  que envuelven al formulario se abren antes del  pero nunca se cierran antes de .
    * IDs duplicados: Los atributos id="dropdowns", id="drop_title", id="submit" e id="submit_3" se repiten en las dos secciones de gráficas.
    * Mezcla de idiomas: Las opciones de frecuencia ("Quarterly", "Fiscal") y los botones "Submit" están en inglés, mientras que el resto de la interfaz está en español.