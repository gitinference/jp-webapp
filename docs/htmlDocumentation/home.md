Propósito principal
    Página principal (Inicio) del portal de la Junta de Planificación de Puerto Rico. Presenta la misión y visión de la agencia, un carrusel interactivo de fotografías, información institucional sobre la Ley Orgánica de la Junta y los datos de contacto oficiales.

Tecnologías y Herramientas
    * HTML5: Para la estructuración de la página, tarjetas de misión y visión, carrusel de imágenes y secciones de contacto.
    * Django Template Language (DTL): Para inyectar las rutas de los archivos estáticos locales (CSS y JavaScript del carrusel).
    * Webflow: Estructura visual y clases CSS exportadas directamente desde la plantilla oficial de PR.gov.
    * Integraciones de terceros: Incluye herramientas externas para analíticas (Google Analytics, Hotjar), accesibilidad (UserWay), fuentes (Google WebFont), redes sociales (Facebook SDK) y seguridad (reCAPTCHA).

Dependencias (Archivos vinculados)
    * CSS: css/home.css, css/slider.css, además de hojas de estilo externas de Webflow y FontAwesome.
    * JavaScript: js/slider.js (local para controlar el carrusel de imágenes), además de scripts externos (jQuery, Webflow JS, prits-webflow-attrs-min.js, Google Analytics, Hotjar, UserWay, Facebook SDK y reCAPTCHA).
    * Recursos visuales: Favicons y logos oficiales del Gobierno de Puerto Rico y la Junta de Planificación cargados desde servidores externos (Webflow y docs.pr.gov), y 5 fotografías del carrusel alojadas en i.ibb.co.

Notas Adicionales
    * ID duplicado: Las tarjetas de "Nuestra misión" y "Nuestra visión" comparten el mismo atributo id="cards". Se recomienda cambiarlo a una clase para cumplir con los estándares de HTML.
    * Código residual: Al final del documento hay un script de reCAPTCHA que hace referencia a un formulario llamado "wf-form-AntecedentesPenales", el cual no existe en esta página (es código heredado de la plantilla original de PR.gov).
    * El título de la pestaña es genérico ("PR.gov"); convendría cambiarlo a algo más específico como "Inicio - Junta de Planificación".