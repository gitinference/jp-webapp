Propósito principal
Permite reportar transacciones con el exterior para la Balanza de Pagos de Puerto Rico mediante el formulario trimestral JP-362.

Tecnologías y Herramientas
- **Django Template Language:** Hereda el layout compatible `base_form.html` y conserva la ruta, CSRF y nombres de campos existentes.
- **HTML y CSS:** Presenta la estructura de captura y las tablas con la hoja de estilos específica.
- **JavaScript:** Carga el script global del menú desde la plantilla base.

Dependencias (Archivos vinculados)
- **CSS:** `staticfiles/css/forms/balanza_de_pagos/JP-362-qtr.css`, `staticfiles/css/website.css`
- **JavaScript:** `staticfiles/js/header_menu.js`
- **Recursos visuales:** `staticfiles/images/JP_poster.jpg` y favicons heredados de `base.html`.
