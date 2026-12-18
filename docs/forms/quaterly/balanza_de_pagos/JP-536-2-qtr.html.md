Propósito principal
Presenta el formulario trimestral JP-536.2 para recopilar información relacionada con el Producto Bruto.

Tecnologías y Herramientas
- **Django Template Language:** Hereda el layout compatible `base_form.html` y conserva la ruta, CSRF y nombres de campos existentes.
- **HTML y CSS:** Organiza los campos de captura con la hoja de estilos actualmente vinculada.
- **JavaScript:** Carga el script global del menú desde la plantilla base.

Dependencias (Archivos vinculados)
- **CSS:** `staticfiles/css/forms/balanza_de_pagos/JP-304.css` (referencia actual), `staticfiles/css/website.css`
- **JavaScript:** `staticfiles/js/header_menu.js`
- **Recursos visuales:** `staticfiles/images/JP_poster.jpg` y favicons heredados de `base.html`.
