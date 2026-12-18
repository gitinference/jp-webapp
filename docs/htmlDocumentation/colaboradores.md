Propósito principal
    Vista de Nuestro Equipo que presenta a los profesores, estudiantes de bachillerato y estudiantes de maestría del Recinto Universitario de Mayagüez que colaboran en los proyectos de la Junta de Planificación.

Tecnologías y Herramientas
    * HTML5: Para la estructuración semántica de la página y el diseño de las tarjetas de perfil de los colaboradores.
    * Django Template Language (DTL): Para la inyección de rutas estáticas en los recursos locales como hojas de estilo e imágenes.
    * Webflow: La página utiliza código base exportado de la plataforma Webflow para su estructura y diseño visual.
    * Integraciones de terceros: Scripts externos integrados para accesibilidad (UserWay), analíticas (Hotjar, Google Analytics) y seguridad en formularios (reCAPTCHA).

Dependencias (Archivos vinculados)
    * CSS: css/home.css y enlaces externos a FontAwesome y los estilos globales de Webflow.
    * JavaScript: Scripts externos como jQuery, Webflow JS, Hotjar, UserWay y reCAPTCHA. No se utilizan dependencias de JavaScript locales en este archivo.
    * Recursos visuales: Set de favicons multiplataforma, logos del Gobierno de Puerto Rico, e imágenes de perfil cargadas tanto de forma local (natalia-l-roldan.jpg, juan-j-rivera.jpg) como de servidores externos (GitHub, i.ibb.co).

Notas Adicionales
    * El archivo contiene un bloque muy extenso de CSS directamente incrustado en la etiqueta style de la cabecera. Se recomienda mover todo este código al archivo css/home.css para mantener el HTML más limpio y ordenado.
    * La mayoría de las etiquetas de imagen de los perfiles tienen el atributo alt vacío. Para cumplir con las guías de accesibilidad, se recomienda agregar el nombre de cada miembro del equipo dentro de ese atributo.