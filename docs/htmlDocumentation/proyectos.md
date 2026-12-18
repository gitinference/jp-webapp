Propósito principal
    Página de catálogo o directorio de "Proyectos" del portal de la Junta de Planificación de Puerto Rico. Presenta una cuadrícula con 16 tarjetas descriptivas que enlazan hacia todas las aplicaciones interactivas de datos económicos y demográficos del sitio (Ciclos Económicos, Indicadores, Datos Demográficos, Macroeconómicos, Proyecciones, IDH, Transacciones Foráneas, HTS, Product Price Ranking, Empleo, IPC, Gastos Federales, Datos Energéticos, Gastos Estatales, Nómina y Número de Establecimientos).

Tecnologías y Herramientas
    * HTML5: Para la estructura de la barra de navegación, la cuadrícula de tarjetas de proyectos y el pie de página.
    * Django Template Language (DTL): Para cargar la hoja de estilos local mediante la etiqueta static.
    * Webflow: Estructura visual y clases CSS exportadas directamente desde la plantilla oficial de PR.gov.
    * Integraciones de terceros: Incluye herramientas externas para analíticas (Google Analytics, Hotjar), accesibilidad (UserWay), fuentes (Google WebFont), redes sociales (Facebook SDK) y seguridad (reCAPTCHA).

Dependencias (Archivos vinculados)
    * CSS: css/home.css (local), además de hojas de estilo externas de Webflow y FontAwesome.
    * JavaScript: Ningún archivo local. Carga scripts externos (jQuery, Webflow JS, prits-webflow-attrs-min.js, Google Analytics, Hotjar, UserWay, Facebook SDK y reCAPTCHA) y contiene scripts internos heredados.
    * Recursos visuales: Favicons y logos oficiales desde servidores de Webflow, y las ilustraciones de las tarjetas alojadas externamente en i.ibb.co (se reciclan las mismas 6 imágenes entre los 16 proyectos).

Notas Adicionales
    * Posibles enlaces invertidos: La tarjeta de "Empleo por Sector Industrial" (Proyecto 10) apunta a /ingresos-de-empleos/, mientras que "Nómina por Sector Industrial" (Proyecto 15) apunta a /empleo-por-industria/. Conviene verificar las rutas en Django.
    * Etiqueta de botones confusa: Todos los botones de las 16 tarjetas dicen "Iniciar Sesión" en lugar de "Ver Proyecto" o "Acceder", a pesar de que llevan directamente a vistas públicas.
    * ID duplicado: Catorce de las dieciséis tarjetas comparten exactamente el mismo atributo id="w-node-_600ab40d-3c0d-63a5-f657-bdcfd9052f41-2f87d216" por copiar y pegar la estructura de Webflow.
    * Código residual: Al final del archivo hay un script de reCAPTCHA que hace referencia a un formulario inexistente llamado "wf-form-AntecedentesPenales" (heredado de PR.gov). Además, el título de la pestaña sigue siendo genérico ("PR.gov").
    * Errores de texto y atributos alt: Se repiten errores tipográficos de las otras vistas ("preveer", "productoutilizando", "Estadíaticas", "Indice" sin tilde) y varios atributos alt de las imágenes no coinciden con el proyecto de la tarjeta (por ejemplo, "Nómina por Sector Industrial" tiene alt="Ciclos Economicos").