# Visual Castle

Sitio web de [Visual Castle](https://visualcastle.tech): agencia de crecimiento y producción digital en Guatemala, con un área de tecnología propia.

Hecho con [Remix](https://remix.run) y desplegado en Cloudflare Pages.

## Páginas

| Ruta          | Archivo                           | Contenido                                                          |
| ------------- | --------------------------------- | ------------------------------------------------------------------ |
| `/`           | `app/routes/_index/route.jsx`     | Portada con video, historia, las dos áreas, clientes y cierre      |
| `/agencia`    | `app/routes/agencia/route.jsx`    | Problema, servicios, reels, método C.A.S.T.L.E. y reporte mensual  |
| `/tecnologia` | `app/routes/tecnologia/route.jsx` | Timetable, recorridos 360° y sitios web                            |

Lo compartido vive en `app/components` (cabecera, pie, botones, pestañas, cierre) y los datos de contacto en `app/config.js`. Los colores y medidas están como variables en `app/global.css`.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:7777
npm run build
npm run lint
```

## Despliegue

```bash
npm run deploy   # compila y publica en Cloudflare Pages
```

## Licencia

El código parte de la plantilla de [Hamish Williams](https://github.com/HamishMW/portfolio) (MIT, ver `LICENSE`). Las imágenes, videos y logotipos son de Visual Castle y sus clientes y no se incluyen en esa licencia.
