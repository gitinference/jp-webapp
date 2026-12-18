Propósito principal
    Página de inicio de sesión (Log In) para el portal de la Junta de Planificación. Permite a los usuarios autenticarse mediante nombre de usuario y contraseña para acceder a los formularios y gestionar sus datos.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario de autenticación (campos de texto y contraseña) y el panel lateral de bienvenida.
    * Django Template Language (DTL): Para cargar la hoja de estilos y los favicons con static, generar la ruta del formulario dinámicamente con url ('web_app:log_in_page'), proteger el envío con el token CSRF y conservar el nombre de usuario ingresado tras un envío fallido (request.POST.username).

Dependencias (Archivos vinculados)
    * CSS: css/landing_page.css
    * JavaScript: Ninguno.
    * Recursos visuales: Set de favicons multiplataforma.

Notas Adicionales
    * Enlace sin funcionalidad: El enlace de "Forgot password" apunta a href="#", por lo que actualmente no redirige a ningún flujo de recuperación de contraseña.
    * Falta de retroalimentación de errores: Aunque el campo de usuario guarda el valor enviado previamente (request.POST.username), la plantilla no tiene ningún bloque para mostrar mensajes de error de Django (por ejemplo, "usuario o contraseña incorrectos") si el inicio de sesión falla.
    * Mezcla de idiomas: El documento está declarado en español (lang="es") y el panel de bienvenida está en español, pero el título, los placeholders, el enlace de recuperación y el botón están en inglés.
    * Falta la etiqueta meta viewport en el head, lo que puede afectar cómo se visualiza la pantalla de inicio de sesión en dispositivos móviles. 