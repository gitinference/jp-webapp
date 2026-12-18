Propósito principal
    Vista "Nuestro Equipo" (o Colaboradores) que presenta al equipo de trabajo del proyecto de la Junta de Planificación de Puerto Rico, destacando a los profesores y estudiantes del Recinto Universitario de Mayagüez (UPRM).

Tecnologías y Herramientas
    * HTML5: Para la estructura semántica de la página y las tarjetas de presentación (fotos y redes) de cada miembro del equipo.
    * Django Template Language (DTL): Para la inyección de las rutas de los archivos estáticos.
    * Integraciones de terceros: Utiliza scripts externos para accesibilidad (UserWay), análisis de usuarios (Hotjar, Google Tag Manager) y seguridad (reCAPTCHA).

Dependencias (Archivos vinculados)
    * CSS: css/demografico.css, css/colaboradores.css, además de hojas de estilo externas (Webflow y FontAwesome para los íconos).
    * JavaScript: Múltiples scripts externos (jQuery, Webflow JS, Hotjar, UserWay, reCAPTCHA). No utiliza archivos JS locales propios.
    * Recursos visuales: Logos oficiales del Gobierno de Puerto Rico, favicons de Webflow y fotografías de perfil alojadas en servidores externos (i.ibb.co y GitHub).

Notas Adicionales
    * Hay un bloque grande de código CSS incrustado directamente en el HTML (adentro de ). Para mantener el archivo más limpio y ordenado, lo ideal sería mover todo ese bloque adentro del archivo css/colaboradores.css.
    * El título de la pestaña de la página es muy genérico ("PR.gov"). Sería mejor cambiarlo a algo como "Nuestro Equipo - PR.gov" o "Colaboradores".