Propósito principal
    Vista informativa e interactiva sobre el Índice de Desarrollo Humano (IDH) basado en datos del Programa de las Naciones Unidas para el Desarrollo (PNUD). Explica las dimensiones del índice, muestra una hoja de ruta visual y presenta dos gráficas interactivas (índices normales y ajustados) con botones para descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, secciones explicativas, menú de navegación, contenedores de gráficas y botones de descarga.
    * Django Template Language (DTL): Para cargar recursos estáticos e inyectar las dos gráficas pre-renderizadas desde el servidor (graph_html y adjusted_graph_html).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/website.css (incluye un enlace comentado a css/indice.css).
    * JavaScript: js/idh_download.js, js/header_menu.js.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png, images/hdiRoadMap.png y un iframe externo de Google Maps.

Notas Adicionales
    * Error de estructura HTML en la primera gráfica: La etiqueta  se cierra inmediatamente en la misma línea () antes de abrir , dejando una etiqueta de cierre  sobrante al final del bloque.
    * Error ortográfico: En la sección de "Información sobre gráficas" dice "taza de crecimiento" en lugar de "tasa de crecimiento".
    * ID duplicado: El atributo id="buttons" se repite en las dos secciones de descarga de CSV.
    * Estructura del menú de navegación: Dentro de la lista ul.burger_menu, la mayoría de los enlaces () están puestos directamente sin estar envueltos en etiquetas .