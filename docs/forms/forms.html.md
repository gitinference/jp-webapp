Propósito principal
Presenta el índice de cuestionarios disponibles y permite navegar a formularios trimestrales, anuales, de gastos y otros módulos.

Tecnologías y Herramientas
- **Django Template Language:** Conserva las rutas existentes y las variables de usuario usadas por el perfil y cierre de sesión.
- **HTML y CSS:** Mantiene el diseño institucional del catálogo de formularios y carga estilos externos.
- **JavaScript:** Carga una sola vez la lógica externa del perfil y las funciones del índice, evitando declaraciones globales duplicadas.

Dependencias (Archivos vinculados)
- **CSS:** `staticfiles/css/forms.css`, `staticfiles/css/forms_page.css`, `staticfiles/css/website.css`
- **JavaScript:** `staticfiles/js/forms/forms_page.js`, `staticfiles/js/header_menu.js`
- **Recursos visuales:** Logos, favicon y imágenes remotas utilizadas por la interfaz institucional.
