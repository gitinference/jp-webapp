Propósito principal
    Provee una herramienta interactiva para observar los ciclos económicos en Puerto Rico mediante el análisis de variables e indicadores macroeconómicos. Permite visualizar gráficas dinámicas y descargar los datos en formato CSV para estudiar el comportamiento de la economía a corto plazo.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica de la información, el formulario de selección de indicadores y los contenedores para la gráfica y el mapa.
    * Django Template Language (DTL): Para inyectar las rutas de archivos estáticos, manejar la seguridad del formulario con el token CSRF y renderizar la gráfica directamente desde el servidor.

Dependencias (Archivos vinculados)
    * CSS: css/ciclos_economicos.css, css/indicadores.css, css/website.css, css/forms/jquery-ui_1.10.2.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. También cuenta con un script en línea para definir la variable global de la API.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png, y un iframe externo de Google Maps.

Notas Adicionales
    * Hay un detalle a corregir en el HTML: dentro del formulario, tanto el botón de enviar (Submit) como el botón de Descargar CSV tienen asignado el mismo atributo id="submit". Es una mala práctica de HTML tener IDs duplicados y podría causar conflictos con JavaScript; se recomienda cambiar el ID del botón de descarga a algo como id="download_csv".