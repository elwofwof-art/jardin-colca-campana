Jardín del Colca - Sitio de campaña (frontend + backend)
======================================================

Contenido:
- backend/: servidor Node/Express que sirve archivos estáticos y expone /api/config
- backend/public/: assets (images, PDF), config.json y un index.html simple
- frontend/: React app (consumirá /api/config)

Instrucciones rápidas (Opción A - deploy todo junto):
1. Subir todo el repo a GitHub.
2. En Render.com (o Heroku) crear un servicio Web que use Node, apuntando al folder 'backend'.
   - Asegúrate que 'backend/package.json' y 'backend/server.js' estén en la raíz de esa app.
3. El backend servirá el contenido de backend/public y el endpoint /api/config.
4. Para desplegar frontend como SPA dentro del backend, corre 'npm run build' en frontend y copia el contenido 'build' dentro de backend/public (index.html + assets).

Editar contenidos sin tocar código:
- backend/public/config.json contiene todo el texto editable (nombres, biografías, enlaces, rutas de fotos).
- Para reemplazar fotos: subir la imagen a backend/public/assets/ y editar la ruta en config.json.

ENFASIS INCLUIDO: El texto del candidato y la biografía del vicepresidente incluyen frases que recalcan que "TODO EL EQUIPO DEL CONSEJO DIRECTIVO ES INDISPENSABLE PARA EJECUTAR EL PLAN" y que "LA PARTICIPACIÓN ACTIVA DE TODOS LOS VECINOS ES FUNDAMENTAL". Puedes ajustar palabras en backend/public/config.json.

