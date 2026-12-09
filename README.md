# Diconsa Iquinuapa

Landing page responsive creada con Astro y Tailwind CSS para la tienda Diconsa de Iquinuapa, Jalpa de Méndez, Tabasco.

## Instalación

```sh
npm install
cp .env.example .env
npm run dev
```

Configura `PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` con las credenciales del proyecto Supabase.

## Supabase

Ejecuta el archivo `supabase/schema.sql` desde el editor SQL de Supabase. Este crea:

- Tabla `leads_diconsa` para el formulario de contacto.
- Tabla `products` para el catálogo.
- Bucket público `product-images`.
- Políticas básicas de lectura pública y administración autenticada.

Para habilitar la administración de promociones, ejecuta también `supabase/promotions.sql`
desde el editor SQL. Las promociones activas y dentro de sus fechas de vigencia aparecerán
automáticamente en el apartado de inicio.

Para habilitar el buscador del catálogo y los avisos de llegadas/novedades, ejecuta
`supabase/store-updates.sql` desde el editor SQL. El catálogo incluye búsqueda por texto
combinable con los filtros de categoría.
Si ya habías ejecutado una versión anterior de este archivo, vuelve a ejecutar la versión
actualizada para añadir el campo de imagen y el bucket de fotos para novedades.

Después crea un usuario desde Authentication > Users. Ese correo y contraseña permitirán entrar en `/admin`.

## Comandos

```sh
npm run dev
npm run build
npm run preview
```

## Publicación en GitHub Pages

El repositorio incluye un flujo de despliegue automático. Registra los secretos
`PUBLIC_SUPABASE_URL` y `PUBLIC_SUPABASE_ANON_KEY` en **Settings > Secrets and variables > Actions**
y cada actualización de la rama `main` publicará el sitio automáticamente.
