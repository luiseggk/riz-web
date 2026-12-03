# RIZ - Refacciones Industriales (sitio web)

Código fuente reconstruido a partir del sitio compilado (Angular 16.2 + PrimeNG 16 + Bootstrap 5 grid).

## Requisitos

- Node.js 18 o 20 (Angular 16 no es compatible con Node 22+ de forma oficial; si da problemas usa Node 20).

## Desarrollo

```bash
npm install
npm start          # http://localhost:4200
```

## Compilar para producción

```bash
npm run build      # genera dist/riz-web/
```

## Estructura

```
src/
  index.html                 Cabecera, metadatos, fuentes e iconos (Phosphor Icons por CDN)
  styles.css                 Estilos globales
  _redirects                 Regla SPA para Cloudflare Pages
  assets/img/                Logo, iconos e imágenes (gallery/ = galería)
  app/
    app.component.*          Barra de navegación + secciones
    components/
      main/                  Banner principal (#inicio)
      information/           Empresa, Visión, Misión (#empresa)
      services/              Beneficios y productos
      data/                  Tres bloques (reacción, productos, servicios)
      gallery/               Galería con PrimeNG Galleria (#galeria)
      footer/                Contacto, dirección y redes (#contacto)
```

Para cambiar las fotos de la galería, edita la lista en `src/app/components/gallery/gallery.component.ts`
y pon los archivos en `src/assets/img/gallery/`.

## Publicar en Cloudflare Pages (gratis)

**Opción A: subir a mano**
1. `npm run build`
2. Cloudflare → Workers & Pages → Create → Pages → *Upload assets*.
3. Arrastra el contenido de `dist/riz-web/`.
4. En *Custom domains* añade `riz.com.mx` (y `www.riz.com.mx`).

**Opción B: automático desde GitHub**
1. Sube este proyecto a un repositorio de GitHub.
2. Cloudflare → Pages → *Connect to Git* → elige el repositorio.
3. Build command: `npm run build` · Output directory: `dist/riz-web`
4. Variable de entorno `NODE_VERSION` = `20`.
Cada `git push` publicará la web automáticamente.
