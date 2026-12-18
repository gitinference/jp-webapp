Propósito principal
    Vista interactiva que muestra los cambios en los Índices de Precios al Consumidor (IPC) de Puerto Rico, producidos por el Departamento del Trabajo y Recursos Humanos. Presenta tres gráficas distintas (niveles del índice, crecimiento porcentual interanual y tasa de crecimiento interanual) que permiten filtrar por frecuencia y categoría, además de descargar los datos en formato CSV.

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página, menú de navegación, instrucciones de uso, formulario de filtros y contenedores de gráficas.
    * Django Template Language (DTL): Para cargar recursos estáticos, proteger el formulario con el token CSRF, poblar dinámicamente las opciones de categoría e inyectar las tres gráficas pre-renderizadas desde el servidor (consumer, cambio_porcentual y primera_diferencia).

Dependencias (Archivos vinculados)
    * CSS: css/indicadores.css, css/product_hts.css, css/website.css
    * JavaScript: js/exportcsv.js, js/header_menu.js. También incluye un script en línea para definir la variable global API_URL.
    * Recursos visuales: Set de favicons multiplataforma, images/gobierno_de_puerto_rico.png y un iframe externo de Google Maps.

Notas Adicionales
    * IDs duplicados: Los atributos id="instruction_li", id="dropdowns", id="drop_title", id="submit" e id="submit_3" se repiten múltiples veces a lo largo del documento. Se recomienda cambiarlos por clases para cumplir con los estándares de HTML.
    * Detalles ortográficos: Faltan tildes en varias partes del texto, como en "Indice" (en el título de la pestaña, encabezado principal e instrucciones) y en "categoria" / "categorias".
    * Mezcla de idiomas: Las opciones de los selectores de frecuencia (Yearly, Monthly, Quarterly, Fiscal) y el botón "Submit" están en inglés, mientras que el resto de la página está en español.