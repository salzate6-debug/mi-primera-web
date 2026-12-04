# Mi primera web

Sitio personal creado con HTML, CSS y JavaScript. Incluye un blog, una sección de perfil y un portafolio donde se puede abrir **Reflejo Barber Shop**.

## Visitar el sitio

- [Mi primera web](https://salzate6-debug.github.io/mi-primera-web/)
- [Reflejo Barber Shop](https://salzate6-debug.github.io/mi-primera-web/barberia/)

## Reflejo Barber Shop

La página permite consultar servicios, tarifas, barberos y estilos de corte. Desde el catálogo se puede elegir un servicio y pasar al formulario de citas.

1. Elige un servicio y un barbero.
2. Selecciona la fecha y una hora de ejemplo.
3. Completa el formulario y pulsa **Simular reserva y notificación** para ver la confirmación de prueba.
4. Usa **Limpiar formulario** para empezar de nuevo.

El formulario es una **simulación** que funciona en el navegador. No consulta disponibilidad real, guarda citas ni envía correos.

## Abrir en tu equipo

```bash
git clone https://github.com/salzate6-debug/mi-primera-web.git
cd mi-primera-web
```

Abre `index.html` en el navegador y entra a **Mis proyectos**. También puedes abrir `barberia/index.html` directamente. No necesitas instalar dependencias.

## Archivos principales

| Archivo | Función |
| --- | --- |
| [`index.html`](index.html) | Página principal y acceso al portafolio. |
| [`barberia/index.html`](barberia/index.html) | Catálogo, formulario y vista previa. |
| [`barberia/estilos.css`](barberia/estilos.css) | Diseño y adaptación a pantallas pequeñas. |
| [`barberia/reservas.js`](barberia/reservas.js) | Selección del servicio, validación del formulario y vista previa de la cita. |
