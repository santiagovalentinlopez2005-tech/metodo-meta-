# Método META — Sueldo Real

Landing page y flujo de pago del Método META, un sistema digital para conseguir mejores
oportunidades laborales y negociar el sueldo en el mercado argentino.

## Estructura

- `index.html` — landing principal.
- `pago.html` — página de pago por transferencia (datos en `assets/config.js`).
- `assets/config.js` — configuración centralizada: precio, datos de transferencia, WhatsApp.
- `assets/covers/` — portadas reales del producto y los bonos.
- `assets/sections/` — piezas visuales generadas para hero, método, bundle, etc.

Sitio 100% estático (HTML/CSS/JS sin build), pensado para desplegarse tal cual en Vercel.

## Editar datos de pago

Todo el precio y los datos de transferencia se editan en un único lugar:
`assets/config.js`.
