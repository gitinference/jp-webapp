Propósito principal
    Página índice o directorio de "Cuestionarios" del portal de la Junta de Planificación de Puerto Rico. Incluye un menú desplegable de perfil de usuario (con datos de la cuenta, enlace a configuración y botón de cierre de sesión) y agrupa enlaces hacia todos los formularios del sistema organizados en cinco categorías: Gastos Intangibles, Cuestionarios Del Viajero, Construcción, Balanza de Pagos e Ingreso Neto.

Tecnologías y Herramientas
    * HTML5: Para la estructura de navegación, panel de usuario, listas categorizadas de enlaces y pie de página.
    * Django Template Language (DTL): Para cargar la hoja de estilos local con static, inyectar los datos del usuario autenticado (user.username y user.email), generar la ruta de cierre de sesión con url ('web_app:logout') y proteger ese formulario con el token CSRF.
    * Webflow: Estructura visual y clases CSS exportadas directamente desde la plantilla de PR.gov.
    * JavaScript (Interno): Controla la apertura y el cierre del cuadro de información del perfil de usuario al hacer clic en el botón o fuera de él.
    * Integraciones de terceros: Google Analytics, Hotjar, UserWay, Google WebFont, Facebook SDK y reCAPTCHA.

Dependencias (Archivos vinculados)
    * CSS: css/forms.css (local), además de hojas de estilo externas de Webflow y FontAwesome.
    * JavaScript: Ningún archivo local. Carga scripts externos (jQuery, Webflow JS, prits-webflow-attrs-min.js, Google Analytics, Hotjar, UserWay, Facebook SDK y reCAPTCHA) junto con scripts internos.
    * Recursos visuales: Favicons y logos oficiales desde servidores de Webflow, e íconos SVG en línea para los botones de perfil y cierre de sesión.

Notas Adicionales
    * Errores de estructura HTML: Contiene una etiqueta body duplicada dentro de section.links_container, etiquetas h4 y a mal cerradas o cruzadas en las secciones de Gastos Intangibles y Construcción (se cierra h4 antes que a), encabezados h4 puestos directamente dentro de ul sin etiquetas li, y una etiqueta de cierre ul sobrante al final de Ingreso Neto.
    * ID duplicado: El atributo id="center_links" se repite en todos los títulos y listas de las categorías.
    * Rutas con espacios y caracteres especiales: Algunos enlaces tienen espacios o tildes directamente en la URL (como /JP-364-informacion-sobre-compañias de seguros/ y /definición-gastos-comercialización-y-formacion-marca/), lo que puede generar errores de enrutamiento.
    * Código residual de PR.gov: Al final del archivo sigue presente el script de reCAPTCHA que busca el formulario inexistente "wf-form-AntecedentesPenales", y el título de la pestaña sigue siendo genérico ("PR.gov").
    * Errores ortográficos y tipográficos: En los nombres de los cuestionarios se repiten errores como "quaterly" (quarterly), "Pendinete", "spbre", "Goverment", "Servivios", "Scientificc" y "Enterntainment".