Propósito principal
    Vista interactiva que presenta datos demográficos y estadísticas vitales de Puerto Rico (nacimientos, mortalidad, matrimonios, etc.) mediante gráficas dinámicas. Permite al usuario filtrar la información por frecuencia y tipo de estadístico, y descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica de la página, presentación de instrucciones y el formulario de filtrado.
    * Django Template Language (DTL): Para inyectar de forma segura las gráficas pre-renderizadas desde el servidor, proteger el formulario con el token CSRF y cargar las rutas de los archivos estáticos.

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css, css/forms/jquery-ui_1.10.2.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. (También incluye un script en línea para definir la variable global API_URL).
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe de Google Maps para la dirección física.

Notas Adicionales
    * Hay un error ortográfico en el párrafo de introducción: dice "conceguida" en lugar de "conseguida".
    * En la sección de "Instrucciones", la numeración de los párrafos se salta el número 2 (pasa del 1 al 3, 4 y 5).
    * Dentro del formulario, tanto el botón de "Submit" como el botón de "Descargar CSV" comparten el mismo atributo id="submit". Esto es una mala práctica en HTML y se recomienda cambiar el ID del botón de descarga (ej. id="download_csv") para evitar conflictos en el código.