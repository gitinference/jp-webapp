
## Re-auditoría: Pendientes

La comparación de segunda ronda renderizó estáticamente las **134 parejas** sin errores. No se encontraron regresiones nuevas en rutas de templates, variables de contexto, campos de formulario (incluidos `name`, `value`, `type` y `required`), textos ES/EN ni JavaScript/CSS externalizado. Los 127 archivos Python siguen idénticos. Las diferencias de acciones y CSRF restantes corresponden a las dos correcciones de rutas ya documentadas, formularios vacíos/duplicados reparados y tokens añadidos o deduplicados donde el original estaba roto.

No se detectaron diferencias de idioma entre cada versión española/inglesa y su correspondiente template original. Las dos diferencias visibles ya documentadas —el navbar compartido en la página de éxito y el encabezado específico de medición I+D— permanecen intencionales.

### 🟡 VISUAL — Backups fuera de paridad

Los 32 templates anuales de `templates/forms/yearly/ingreso_neto/bk/` siguen distintos de sus copias en `jp-webapp/`; tampoco tienen referencias Python. Además, `templates/colaboradores_bk.html` conserva 2 bloques `<style>` y 7 bloques `<script>`. No afectan las rutas activas y se dejaron intactos por la restricción de no modificar backups.

### 🟡 VISUAL — Paridad píxel a píxel no certificada

Se verificaron estáticamente las declaraciones CSS y sus enlaces, pero no se compararon capturas ni estilos calculados en navegador. Por eso no corresponde afirmar paridad visual píxel a píxel.

**Conclusión:** no se hallaron discrepancias funcionales nuevas en las plantillas activas. La paridad estática de contratos y recursos activos quedó confirmada, salvo las diferencias intencionales descritas; no puede declararse una coincidencia total del repositorio debido a los backups y a la validación visual pendiente. Las rutas y los activos faltantes en ambas versiones se excluyen de esta lista por ser problemas preexistentes.
