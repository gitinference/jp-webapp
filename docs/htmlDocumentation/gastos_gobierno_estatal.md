Propósito principal
    Vista interactiva que presenta las cifras de gastos e ingresos del gobierno estatal de Puerto Rico por partida, provistos por el Departamento de Hacienda. Permite filtrar dos gráficas distintas (Gasto de Gobierno Estatal e Ingresos estatales) por frecuencia y métrica, así como descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, instrucciones, formularios de filtrado y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar archivos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente los menús de métricas e inyectar las gráficas pre-renderizadas desde el servidor (gasto_graph y revenue_graph).
    * JavaScript (Interno): Incluye un script en línea para definir la variable global API_URL y otro bloque al final del documento que intenta manipular menús desplegables.

Dependencias (Archivos vinculados)
    * CSS: css/income_employment.css, css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/header_menu.js
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error de copy-paste en las instrucciones: La sección de instrucciones describe una gráfica de pastel de "importaciones y exportaciones por país", lo cual no corresponde a los gastos e ingresos estatales. También tiene un error tipográfico ("frecuancia").
    * Error en el JavaScript interno: El script al final del archivo busca elementos con id="frequency" e id="naics_time" que no existen en este HTML (es código residual de la página de nómina/NAICS), lo que generará un error en la consola al cargar la página.
    * Problemas de estructura HTML: Hay una etiqueta de cierre  después del formulario sin que se haya abierto previamente un  para el contenido principal. Además, los atributos id="buttons" e id="submit" están duplicados.