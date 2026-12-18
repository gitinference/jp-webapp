# Arquitectura del Frontend y Guía de Mantenimiento

## Propósito

Este documento explica cómo está organizado el frontend de la aplicación Django y cómo añadir nuevas páginas o formularios sin crear nuevamente HTML duplicado, CSS inline, JavaScript inline ni cambios incompatibles con el backend.

El objetivo visual es conservar la experiencia de la primera versión: textos, colores, tipografías, distribuciones y rutas existentes. Las modificaciones futuras deben mantener esa apariencia y no introducir una rediseño por cuenta propia.

## Ubicación principal

- `templates/`: plantillas Django.
- `staticfiles/css/`: hojas de estilos.
- `staticfiles/js/`: JavaScript externo.
- `staticfiles/images/`: recursos gráficos.
- `docs/`: documentación funcional y técnica.
- `web_app/`, `src/formularios/` y otros módulos Python: referencias del backend que no deben modificarse desde el frontend.

Los recursos compartidos viven directamente en `staticfiles/css/` y `staticfiles/js/`; los específicos de páginas pueden organizarse en `css/pages/` y `js/pages/`. Las plantillas deben cargar estos archivos con `{% load static %}` y `{% static 'ruta/al/archivo' %}`.

## Plantillas base

### `templates/base.html`

Es la única base global. Contiene:

- `<!DOCTYPE html>`.
- `<html>`, `<head>` y `<body>`.
- Metadatos y carga de CSS global.
- Navbar.
- Footer.
- Bloques extensibles para títulos, CSS específicos y JavaScript específico.

No debe añadirse HTML institucional duplicado a cada página.

### `templates/forms/base/base_form.html`

Es la base común de formularios. Extiende `base.html` y define la estructura compartida:

- Cabecera del formulario.
- Contenido principal.
- Bloque de formulario.
- Espacio para botones o acciones.

Los templates individuales deben extender esta base. Los formularios nuevos no deben recrear manualmente el `<head>`, navbar, footer ni estructura base.

## Formularios existentes

Los formularios se encuentran bajo `templates/forms/`:

- `templates/forms/gastos/`: formularios de gastos y activos intangibles.
- `templates/forms/quaterly/`: formularios trimestrales.
- `templates/forms/yearly/`: formularios anuales.
- `templates/forms/yearly/ingreso_neto/bk/`: copias de respaldo. No deben editarse ni eliminarse como parte de la migración normal.

Cada formulario activo debe conservar su ruta de entrada, porque el backend hace referencia directa a su archivo HTML.

Ejemplo de estructura:

```django
{% extends "forms/base/base_form.html" %}
{% load static %}

{% block title %}Título visible original{% endblock %}

{% block cssheader %}
<link rel="stylesheet" href="{% static 'css/ruta/especifica.css' %}">
{% endblock %}

{% block header %}
{% include "partials/partial_del_header.html" %}
{% endblock %}

{% block form_content %}
<main>
  <form method="POST" action="{% url 'web_app:nombre_ruta_existente' %}">
    {% csrf_token %}
    <!-- Campos específicos -->
  </form>
</main>
{% endblock %}

{% block jsfooter %}
<script src="{% static 'js/ruta/script_especifico.js' %}" defer></script>
{% endblock %}
```

## Parciales reutilizables

Los bloques repetidos deben colocarse en `templates/partials/`.

Ejemplos existentes:

- `_navbar.html`: menú principal.
- `_footer.html`: pie de página.
- `_header_jp.html`: cabecera institucional compartida.
- `_quarterly_income_header.html`: cabecera de formularios trimestrales de ingreso.
- `_quarterly_income_period.html`: período de formularios trimestrales.

Una cabecera solo debe convertirse en partial cuando se repita entre varias páginas o cuando tenga variaciones controladas por variables.

## CSS

Las hojas de estilo deben estar en `staticfiles/css/`.

Organización recomendada:

```text
staticfiles/css/
  website.css
  scrolloff.css
  template_inline_utilities.css
  pages/
  forms/
    gastos/
    ingreso_neto/
    balanza_de_pagos/
  forms.css
  succesfull_page.css
```

Reglas:

- No usar `style="..."` en HTML.
- No crear etiquetas `<style>` dentro de templates.
- Reutilizar selectores existentes antes de crear nuevos.
- Preferir clases sobre IDs. Los IDs solo deben usarse cuando JavaScript o el backend los requieran.
- No cambiar colores, fuentes, tamaños o distribución salvo que exista un bug evidente de layout.
- Usar media queries únicamente para corregir overflow, elementos montados o anchos fijos rotos.

Si varias hojas contienen el mismo bloque visual, extraerlo a una hoja modular compartida.
- Colocar reglas particulares de una página en `css/pages/<pagina>.css`; usar clases semánticas y nombres estables en código nuevo.
- `template_inline_utilities.css` conserva, mediante clases generadas, estilos literales migrados de páginas existentes. No añadir nuevas reglas manuales ni depender de esos nombres generados.
- `scrolloff.css` centraliza el estado compartido de los mapas que deben ignorar interacción durante el desplazamiento.

## JavaScript

Todo JavaScript debe estar en `staticfiles/js/`.

Organización recomendada:

```text
staticfiles/js/
  header_menu.js
  pages/
    page_actions.js
  forms/
    gastos/
    yearly/
    quaterly/
```

Reglas:

- No usar `onclick`, `onchange`, `onsubmit` u otros atributos inline.
- No crear etiquetas `<script>` con código dentro de templates.
- Usar `addEventListener` y `DOMContentLoaded`.
- No ocultar o mostrar elementos modificando `element.style`; preferir clases o el atributo `hidden`.
- Cada formulario debe cargar únicamente el JavaScript que necesita.
- Colocar la lógica específica de una página en `js/pages/<pagina>.js` y enlazarla desde la plantilla correspondiente. Pasar valores Django al HTML mediante atributos `data-*` escapados, no interpolarlos dentro de JavaScript inline.
- `js/pages/page_actions.js` es una capa de compatibilidad para eventos migrados de páginas existentes; el código nuevo debe registrar listeners explícitos en su archivo externo y no ampliar esa lista de acciones globales.

## Contrato obligatorio con Django

Antes de modificar un template, revisar los archivos Python que pueden referenciarlo:

- `render(..., "ruta/del/template.html")`.
- `request.POST.get("name")`.
- URLs en `web_app/urls.py`.
- Formularios Django en `web_app/forms.py`.
- Clases y módulos de gráficas o tablas que lean contenedores HTML.

No modificar sin una necesidad documentada:

- Atributos `name="..."`.
- Acciones `{% url '...' %}`.
- Token CSRF.
- Variables de contexto `{{ ... }}`.
- IDs usados por gráficos, tablas o JavaScript.
- Rutas de archivos Python.

Los nombres de POST existentes son el contrato principal del backend. Si se necesita cambiar uno, primero debe modificarse y validarse el backend en una tarea separada.

## Cómo añadir un formulario nuevo

1. Definir la ruta Django y el handler sin modificar archivos existentes.
2. Buscar globalmente en todos los archivos `.py` el nombre del nuevo template y sus campos.
3. Crear el HTML como un hijo de `templates/forms/base/base_form.html`.
4. Reutilizar un partial existente para la cabecera institucional.
5. Añadir solo campos y textos específicos.
6. Conservar `method="POST"`, `{% csrf_token %}` y la ruta de envío aprobada.
7. Extraer el CSS específico a `staticfiles/css/`.
8. Extraer toda la lógica a `staticfiles/js/`.
9. Crear el documento espejo bajo `docs/` conservando la ruta del template.
10. Validar nombres, rutas, IDs, etiquetas, estructura de formularios y recursos estáticos antes de probar Django.

## Cómo añadir una página que no sea formulario

1. Extender `templates/base.html`.
2. Cargar CSS específico desde `{% block cssheader %}`.
3. Cargar JavaScript específico desde `{% block jsfooter %}`.
4. Reutilizar navbar, footer y parciales existentes.
5. Crear la documentación espejo bajo `docs/`.

## Documentación de cada template

Cada template migrado debe tener un archivo espejo dentro de `docs/`, conservando la ruta y añadiendo `.md`.

Ejemplo:

```text
templates/forms/gastos/cuestionario.html
docs/forms/gastos/cuestionario.html.md
```

El documento debe tener exactamente estas secciones:

```markdown
Propósito principal
Descripción breve de qué hace la página y qué ve el usuario.

Tecnologías y Herramientas
- **Django Template Language:** Uso principal.
- **HTML y CSS:** Uso principal.
- **JavaScript:** Uso principal.

Dependencias (Archivos vinculados)
- **CSS:** `ruta/al/archivo.css`
- **JavaScript:** `ruta/al/script.js`
- **Recursos visuales:** Logos e imágenes relevantes.
```

## Archivos que no deben eliminarse

No eliminar durante la migración:

- Archivos con sufijo `bk`.
- Archivos backup dentro de carpetas `bk/`.
- Formularios Español/Inglés cuando ambos sean referenciados por el backend.
- Archivos de plantillas aunque parezcan duplicados si no se ha confirmado que ninguna vista los renderiza.

## Comprobaciones antes de entregar cambios

Antes de considerar terminado un template nuevo o migrado:

1. Extiende la base correcta.
2. No contiene CSS inline.
3. No contiene etiquetas `<style>`.
4. No contiene JavaScript inline.
5. No contiene `onclick`, `onchange`, `onsubmit` u otros manejadores inline.
6. Tiene un único formulario real si el backend espera POST.
7. Conserva el `{% csrf_token %}`.
8. Todos los `name` existen en el archivo Python correspondiente.
9. La acción `{% url '...' %}` existe en `web_app/urls.py`.
10. No hay IDs duplicados salvo los que el backend o gráficos todavía exijan.
11. CSS y JavaScript enlazados existen en `staticfiles/`.
12. Existe su archivo espejo en `docs/`.

Estas comprobaciones buscan evitar que el frontend vuelva a acumular deuda técnica sin cambiar el comportamiento ni la apariencia de la primera versión.
