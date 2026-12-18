Propósito principal
    Vista interactiva que presenta las proyecciones poblacionales de Puerto Rico basadas en el método de componentes (fecundidad, mortalidad y migración neta). Permite filtrar la gráfica interactiva por frecuencia y tipo de estadístico, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, sección introductoria, formulario de filtros y contenedor de la gráfica.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones del selector de estadísticos e inyectar la gráfica pre-renderizada desde el servidor.
    * CSS (Interno): Incluye un bloque de estilos directamente dentro de la etiqueta main para dar formato a tablas, botones de envío y reglas responsivas (media queries) para el contenedor de la gráfica.

Dependencias (Archivos vinculados)
    * CSS: css/home.css, css/proyecciones.css, css/ciclos_economicos.css, css/website.css, css/forms/jquery-ui_1.10.2.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * CSS incrustado y sobrecarga de hojas de estilo: El bloque style está colocado dentro de main en lugar de ir en un archivo CSS externo, y además carga hojas de estilo de otras vistas (como home.css y ciclos_economicos.css) que probablemente son innecesarias.
    * Código comentado residual: Contiene bloques comentados con etiquetas de Django para una tabla de año fiscal (d_table) y tres gráficas anteriores (mensual, fiscal y trimestral) que ya no se utilizan.
    * IDs duplicados y error de copy-paste: Los atributos id="drop_title" e id="submit" se repiten en el formulario. Además, el botón de "Descargar CSV" tiene el atributo title indicando "datos demográficos" en lugar de proyecciones poblacionales.
    * Estructura del menú de navegación: Dentro de la lista ul.burger_menu, varios enlaces (a) están sueltos sin estar envueltos en etiquetas li.
    * Errores ortográficos y mezcla de idiomas: En la introducción y etiquetas aparecen "preveer" (prever), "comunmente" (comúnmente), "poblaciónes" (poblaciones) y "Estadistico" (sin tilde). Las opciones de frecuencia (Yearly, Monthly, Quarterly, Fiscal) y el botón Submit están en inglés.