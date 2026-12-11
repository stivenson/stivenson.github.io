# JavaScript Assets

Scripts JavaScript del cliente de Soporte en Crisis TOC. Las páginas se sirven desde
la raíz del repositorio en GitHub Pages.

## Scripts y páginas que los usan

- `emotion_game.js`: versión anterior, cargada por `test_onestvision_client.html`.
- `emotion_game_v2.js`: versión actual cargada por `toc_support.html`. Su cliente se
  conecta al backend de Railway en `https://llm-toc-help-n8n-production.up.railway.app`
  con la ruta `/chat`.
- `phaser.min.js`: Phaser.js 3.70.0, copia local que las páginas pueden cargar como
  fallback si falla el CDN de unpkg.

## Configuración de la versión v2

La URL y ruta del backend se configuran en `emotion_game_v2.js`:

```javascript
const API_CONFIG = {
  BASE_URL: "https://llm-toc-help-n8n-production.up.railway.app",
  WEBHOOK_PATH: "/chat",
};
```

Para cambiar la integración de `test_onestvision_client.html`, edita `emotion_game.js`;
esa página no carga la versión v2.

## Estructura de publicación

Conserva los scripts en `js/` y las páginas HTML en la raíz:

```text
repo/
├── test_onestvision_client.html
├── toc_support.html
└── js/
    ├── emotion_game.js
    ├── emotion_game_v2.js
    └── phaser.min.js
```
