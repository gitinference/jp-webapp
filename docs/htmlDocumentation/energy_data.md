Propósito principal
    Vista interactiva que presenta estadísticas de generación, demanda y precios de energía en Puerto Rico. Permite al usuario seleccionar la frecuencia y la métrica deseada para visualizar la gráfica correspondiente y descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, barra de navegación, formulario de filtros y contenedores de la gráfica.
    * Django Template Language (DTL): Para cargar archivos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones de métricas e inyectar la gráfica pre-renderizada desde el servidor.
    * CSS (Interno): Incluye un bloque de estilos en la cabecera para ajustar el ancho máximo, la alineación a la izquierda del contenido y el tamaño de la gráfica (con soporte para contenedores tipo Vega-Embed).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/website.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Hay etiquetas de cierre duplicadas e inválidas justo antes del pie de página (se cierran dos veces las etiquetas div, form y main). Esto debe limpiarse para evitar problemas de renderizado en el navegador.
    * Tanto el botón de Submit como el de Descargar CSV comparten el mismo atributo id="submit". Se recomienda cambiar el ID del botón de descarga para evitar conflictos.
    * A diferencia del menú de frecuencia, el menú desplegable de métricas no tiene una lógica de Django para mantener seleccionada la opción elegida tras recargar la página.