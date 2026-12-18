Propósito principal
    Vista interactiva que presenta los gastos de las agencias del gobierno federal en Puerto Rico, permitiendo al usuario filtrar datos por fecha, agencia o categoría, visualizar gráficas y descargar reportes en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica de la página, formularios interactivos y contenedores de gráficas.
    * Django Template Language (DTL): Para inyectar rutas estáticas, protección de formularios (CSRF token) y renderizar variables del servidor (como las gráficas y las opciones de los filtros).
    * JavaScript (Interno): Un bloque de código al final del documento que actualiza dinámicamente las opciones de los menús desplegables (meses, trimestres, años) dependiendo de la frecuencia seleccionada.

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/resetSession.js, js/header_menu.js
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png, y un iframe externo de Google Maps para la dirección física.

Notas Adicionales
    * El archivo incluye la lógica de JavaScript directamente en el HTML para manejar los cambios de los menús desplegables. Si se requiere limpieza a futuro, este bloque podría moverse a un archivo .js independiente.
    * Las gráficas se están inyectando directamente desde el servidor usando la etiqueta "safe" de Django, lo que significa que el HTML de la gráfica ya viene pre-formateado desde el backend.