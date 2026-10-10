# Método META — Sueldo Real

Landing page y flujo de pago del Método META, un sistema digital para conseguir mejores
oportunidades laborales y negociar el sueldo en el mercado argentino.

## Estructura

- `index.html` — landing principal. Los 5 botones de compra apuntan al checkout de Shopify.
- `assets/covers/` — portadas reales del producto y los bonos.
- `assets/sections/` — piezas visuales generadas para hero, método, bundle, etc.

Sitio 100% estático (HTML/CSS/JS sin build), pensado para desplegarse tal cual en Vercel.

## Checkout

El pago y la entrega los maneja Shopify (checkout propio + entrega digital automática por
mail). Para conectar el link real, reemplazar las 5 apariciones de
`[SHOPIFY_CHECKOUT_URL_AQUI]` en `index.html` por la URL del producto/checkout de Shopify.
