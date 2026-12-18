Propósito principal
    Página para agregar o actualizar el correo electrónico de un usuario en el portal de la Junta de Planificación. Solicita el nuevo correo electrónico junto con las credenciales de la cuenta (nombre de usuario y contraseña) para validar y guardar el cambio.

Tecnologías y Herramientas
    * HTML5: Para la estructura del formulario de actualización (campos de correo electrónico, texto y contraseña) y el panel lateral informativo.
    * Django Template Language (DTL): Para cargar la hoja de estilos y los favicons con static, generar la ruta de envío dinámicamente con url ('web_app:add_email'), proteger el formulario con el token CSRF y conservar el nombre de usuario ingresado tras un envío fallido (request.POST.username).

Dependencias (Archivos vinculados)
    * CSS: css/landing_page.css
    * JavaScript: Ninguno.
    * Recursos visuales: Set de favicons multiplataforma.

Notas Adicionales
    * Error de copy-paste en el título: La etiqueta title dice "Log In" en lugar de algo acorde a la vista como "Actualizar Correo Electrónico".
    * Falta de retroalimentación de errores o éxito: La plantilla no incluye ningún bloque para mostrar mensajes de Django si la actualización falla (por ejemplo, contraseña incorrecta o correo inválido) o si se completó con éxito.
    * Mezcla de idiomas: El documento está declarado en español (lang="es") y el panel lateral está en español, pero el encabezado ("New Email"), los placeholders y el botón ("Add email") están en inglés.
    * Falta la etiqueta meta viewport en el head, lo que puede afectar la visualización en dispositivos móviles.