Propósito principal
    Vista interactiva que presenta los Indicadores Económicos Seleccionados de Puerto Rico. Permite al usuario filtrar tres gráficas distintas (indicadores base, crecimiento porcentual interanual y tasa de crecimiento interanual) por frecuencia y categoría, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, instrucciones de uso, formulario de filtros y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones de los menús desplegables e inyectar las tres gráficas pre-renderizadas desde el servidor (indicadores, cambio_porcentual y primera_diferencia).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/website.css
    * JavaScript: js/exportcsv.js, js/indicadores.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * Errores de copy-paste en los botones de descarga: Los dos últimos botones de "Descargar CSV" tienen el atributo title indicando "índice de precios al consumidor" en lugar de "indicadores económicos".
    * IDs duplicados: Los atributos id="instruction_li", id="dropdowns", id="drop_title", id="submit" e id="submit_3" se repiten múltiples veces a lo largo del documento. Se recomienda cambiarlos por clases para cumplir con los estándares de HTML.
    * Mezcla de idiomas: Las opciones de los selectores de frecuencia están en inglés (Yearly, Monthly, Quarterly, Fiscal) mientras que el resto de la interfaz y las instrucciones están en español.