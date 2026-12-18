Propósito principal
    Página de perfil o información de la cuenta de usuario en el portal de la Junta de Planificación. Muestra los datos básicos del usuario autenticado (nombre de usuario, correo electrónico, fecha de creación y último inicio de sesión) junto con opciones para cambiar el correo electrónico o la contraseña.

Tecnologías y Herramientas
    * HTML5: Para la estructura del panel de información del usuario y el panel lateral descriptivo.
    * Django Template Language (DTL): Para cargar la hoja de estilos y los favicons con static, incluir el token CSRF e inyectar dinámicamente los datos del usuario desde el servidor (user.username, user.email, user.date_joined y user.last_login).

Dependencias (Archivos vinculados)
    * CSS: css/landing_page.css
    * JavaScript: Ninguno.
    * Recursos visuales: Set de favicons multiplataforma.

Notas Adicionales
    * Error funcional en los botones de navegación: Las etiquetas button no soportan el atributo href en HTML. Como además están dentro de un form con method="post", al hacer clic en "Change Email" o "Change Password" no navegarán a /add-email/ ni a /add-password/, sino que simplemente enviarán un formulario vacío a la misma página. Deberían ser enlaces (a) con estilo de botón, y el form con csrf_token es innecesario en esta vista.
    * Error de copy-paste en el título: La etiqueta title dice "Log In" en lugar de algo acorde a la vista como "Información de la Cuenta".
    * Mezcla de idiomas: El documento está declarado en español (lang="es") y usa etiquetas como "Fecha de Creación" y "Última Actualización", pero mezcla "Username", "Email", "Change Email" y "Change Password" en inglés.
    * Falta la etiqueta meta viewport en el head, lo que puede afectar la visualización en dispositivos móviles.