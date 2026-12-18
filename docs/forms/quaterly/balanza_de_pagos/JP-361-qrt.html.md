Propósito principal
Presenta el formulario trimestral JP-361 para informar transacciones en Puerto Rico de compañías de seguros externas.

Tecnologías y Herramientas
- **Django Template Language:** Hereda el layout compatible `base_form.html` y conserva la ruta, CSRF y nombres de campos existentes.
- **HTML y CSS:** Organiza los campos de captura con la hoja de estilos específica.
- **JavaScript:** Carga el script global del menú desde la plantilla base.

Dependencias (Archivos vinculados)
- **CSS:** `staticfiles/css/forms/balanza_de_pagos/JP-361-qrt.css`, `staticfiles/css/website.css`
- **JavaScript:** `staticfiles/js/header_menu.js`
- **Recursos visuales:** Favicons heredados de `base.html`.
