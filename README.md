# Jusux — Proyecto base USIP 2026-I

Ecommerce sencillo de jugos naturales, construido con **HTML + CSS + JavaScript vanilla**.

## Estructura del proyecto

```
proyecto_base/
├── index.html              # Página principal (hero + Best Juice)
├── producto.html           # Detalle de producto (pendiente)
├── assets/
│   ├── img/                # Imágenes de productos
│   └── icons/              # Íconos SVG (search, cart, user)
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   └── pages.css
└── js/
    ├── usip.js             # Nuestro archivo para ejecutar codigo js
    ├── data.js             # Productos mock
    ├── main.js             # Render del home
    └── producto.js         # Render del detalle
```

## Fases del desarrollo

- [x] **Fase 1 —** Estructura HTML semántica de `index.html`
- [ ] **Fase 2 —** Sistema de estilos (variables, header, hero, tarjetas)
- [ ] **Fase 3 —** Responsive y ajustes visuales
- [ ] **Fase 4 —** `data.js` + render dinámico del grid
- [ ] **Fase 5 —** Página de detalle de producto
- [ ] **Fase 6 —** Pulido final (hover, transiciones, accesibilidad)

## Cómo ejecutar

Abrir `index.html` directamente en el navegador, o servir el directorio con un servidor estático:

```bash
python3 -m http.server 8000
# luego abrir http://localhost:8000
```
