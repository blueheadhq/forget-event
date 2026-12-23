# Fiestas de la Sandía — Sitio estático

Landing estática (HTML/CSS/JS planos, sin build ni dependencias) para las Fiestas de la Sandía. Todo el contenido está en español.

## Cómo verlo

Abre `index.html` directamente en el navegador (doble clic) o sirve la carpeta:

```sh
python3 -m http.server 8000
# luego visita http://localhost:8000
```

## Estructura

```
/
├── index.html          # landing completa (secciones ancladas)
├── css/
│   └── styles.css      # variables de paleta + estilos
├── js/
│   └── main.js         # scroll suave, menú móvil, selector de paleta
└── assets/
    └── favicon.svg     # favicon (rebanada de sandía)
```

## Paletas propuestas

Definidas en `css/styles.css` como clases `.palette-1` / `.palette-2` / `.palette-3` (variables CSS), aplicadas al `<body>` y conmutables en vivo desde la sección «Paleta» de la landing.

**Paleta activa del sitio: la 1 — «Sandía clásica»** (`<body class="palette-1">` en `index.html`; sus valores son además la reserva de `:root`).

1. **Sandía clásica** *(predeterminada)* — rojo pulpa `#E63946`, rosa `#FF8FA3`, verde corteza `#2A9D8F`, crema `#FFF3E4`, carbón suave `#264653`.
2. **Atardecer en la playa** — coral `#FF6B6B`, melocotón `#FFD6A5`, verde menta `#06D6A0`, arena `#FDF6EC`, azul mar `#118AB2`.
3. **Sandía néon / feria nocturna** — rosa chicle `#FF4D6D`, verde lima `#8AC926`, amarillo sol `#FFCA3A`, crema `#FFFDF7`, azul noche `#1982C4`.

Para cambiar la paleta activa, edita la clase del `<body>` en `index.html` (p. ej. `class="palette-2"`). La sección «Paleta» de la landing incluye un selector en vivo (botones por paleta) que conmuta la clase del `<body>` para probarlas; al recargar vuelve a la paleta activa del HTML.

### Accesibilidad del color (verificado con la fórmula WCAG)

Los hex «de marca» originales de la paleta no siempre cumplen el contraste AA (4,5:1) para texto normal sobre la crema, así que cada paleta define variables con variantes oscurecidas:

- `--verde-corteza`: tono **oscurecido** para usarse como *fondo con texto encima* (header, footer, kicker, insignias, texto de fecha). Cumple AA en las 3 paletas.
- `--carbono`: tono **oscurecido** para el texto del cuerpo sobre crema. Paleta 1: 9,2:1 · Paleta 2: 4,6:1 · Paleta 3: 5,1:1.
- `--verde-brillo` y `--sombra-fondo`: rellenos vivos y sombra de texto para que los textos crema sobre colores claros (botón CTA, insignias) también pasen AA. `--verde-brillo` queda disponible como relleno decorativo para futuros usos.

Los títulos grandes (h1–h3, ≥18,7 px) solo necesitan 3:1 y lo cumplen en las 3 paletas.

## Verificación (revisión final)

- Abre sin build: HTML/CSS/JS planos; `python3 -m http.server` o doble clic en `index.html`.
- HTML con etiquetas balanceadas y anclas/`aria-controls` apuntando a `id` existentes (verificado con script).
- JS válido (`node --check js/main.js`); el scroll suave respeta `prefers-reduced-motion` (también en CSS, vía regla `@media`).
- Contraste WCAG AA verificado para texto normal en las 3 paletas (ver «Accesibilidad del color» arriba).
- Responsive: grids `auto-fit minmax(16rem, 1fr)` y menú hamburguesa ≤40rem.

## Placeholders a rellenar

Los datos pendientes están marcados entre `[corchetes]` en `index.html`. Búscalos con:

```sh
grep -n "\[" index.html
```

| Placeholder | Dónde | Editar por |
|---|---|---|
| `[Nombre de las Fiestas]` | Header (logo/texto) | Nombre corto para la cabecera |
| `[Nombre oficial de las Fiestas de la Sandía]` | Hero (`<title>` y `<h1>`) | Nombre oficial del evento |
| `[DD–DD de mes]` | Hero | Fechas del evento |
| `[Horario]` | Hero | Horario del evento |
| `[Lugar]` | Hero | Lugar del evento |
| `[Descripción breve del evento]` | `<meta name="description">` | Meta descripción |
| `[Día 1]` · `[Día 2]` · `[Día 3]` | Sección programa | Días del programa |
| `[Fecha del día 1..3]` | Sección programa | Fecha de cada día |
| `[00:00]` | Tarjetas de programa | Hora de cada actividad |
| `[Actividad]` | Tarjetas de programa | Nombre de la actividad |
| `[Descripción breve de la actividad]` | Tarjetas de programa | Detalle de cada actividad |
| `[Correo electrónico]`, `[correo-electronico@ejemplo.com]`, `[enlace-a-redes-sociales]`, `[telefono-de-contacto]`, `[Teléfono]` | Footer | Datos de contacto |
| `[Año]` | Footer | Año del evento |