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
│   └── main.js         # scroll suave, menú móvil
└── assets/
    └── favicon.svg     # favicon (rebanada de sandía)
```

## Paleta del sitio

**Paleta activa: «Atardecer en la playa»** (la opción 2), definida con sus
variables CSS en `:root` de `css/styles.css`: coral `#FF6B6B`, melocotón
`#FFD6A5`, verde menta `#06D6A0`, arena `#FDF6EC`, azul mar oscurecido
`#0E7A9E`.

Las otras dos propuestas se conservan como clases sobre `<body>` por si se
quisieran recuperar: `.palette-1` (Sandía clásica) y `.palette-3` (Sandía néon /
feria nocturna):

1. **Sandía clásica** (conservada) — rojo pulpa `#E63946`, rosa `#FF8FA3`, verde corteza `#2A9D8F`, crema `#FFF3E4`, carbón suave `#264653`.
2. **Atardecer en la playa** *(elegida, activa en `:root`)* — coral `#FF6B6B`, melocotón `#FFD6A5`, verde menta `#06D6A0`, arena `#FDF6EC`, azul mar `#118AB2`.
3. **Sandía néon / feria nocturna** (conservada) — rosa chicle `#FF4D6D`, verde lima `#8AC926`, amarillo sol `#FFCA3A`, crema `#FFFDF7`, azul noche `#1982C4`.

Para cambiar la paleta, edita las variables del bloque `:root` en
`css/styles.css` (o añade la clase `.palette-1` / `.palette-3` al `<body>` para
probar una alternativa). La landing ya no incluye la sección «Paleta de colores»
ni el selector en vivo: la paleta está decidida.

### Accesibilidad del color (verificado con la fórmula WCAG)

Los hex «de marca» originales de la paleta no siempre cumplen el contraste AA (4,5:1) para texto normal sobre la crema, así que cada paleta define variables con variantes oscurecidas:

- `--verde-corteza`: tono **oscurecido** para usarse como *fondo con texto encima* (header, footer, kicker, texto de fecha). Cumple AA en las 3 paletas.
- `--carbono`: tono **oscurecido** para el texto del cuerpo sobre crema. Paleta 1: 9,2:1 · Paleta activa (2): 4,6:1 · Paleta 3: 5,1:1.
- `--verde-brillo` y `--sombra-fondo`: rellenos vivos y sombra de texto para que los textos crema sobre colores claros (botón CTA) también pasen AA. `--verde-brillo` queda disponible como relleno decorativo para futuros usos.

Los títulos grandes (h1–h3, ≥18,7 px) solo necesitan 3:1 y lo cumplen en las 3 paletas.

## Verificación (revisión final)

- Abre sin build: HTML/CSS/JS planos; `python3 -m http.server` o doble clic en `index.html`.
- HTML con etiquetas balanceadas y anclas/`aria-controls` apuntando a `id` existentes (verificado con script).
- JS válido (`node --check js/main.js`); el scroll suave respeta `prefers-reduced-motion` (también en CSS, vía regla `@media`).
- Contraste WCAG AA verificado para texto normal en la paleta activa (y también en las dos propuestas conservadas; ver «Accesibilidad del color» arriba).
- Responsive: grids `auto-fit minmax(16rem, 1fr)` y menú hamburguesa ≤40rem.

## Datos del evento (ficticios)

El contenido de la landing usa datos ficticios coherentes entre sí. Ya no quedan
placeholders entre `[corchetes]` (`grep -n "\[" index.html` no devuelve nada).
Si quieres cambiarlos, están en estos puntos de `index.html`:

- **Evento:** «Fiestas de la Sandía» (cabecera y footer) / nombre completo
  «Fiestas de la Sandía 2025: tres días de verano en el Valle de la Sandía»
  (`<title>`, `<h1>` del hero y créditos del footer).
- **Fechas:** viernes 12 – domingo 14 de julio (hero, footer y tarjeta de fecha
  de cada día del programa).
- **Lugar:** Plaza de la Sandía, Valle de la Sandía (hero y footer).
- **Horario:** 10:00–23:00, entrada libre (kicker del hero y footer).
- **Programa:** 3 días × 3 actividades con sus horas y descripciones
  (sección «Programa y actividades»).
- **Contacto (footer):** `hola@fiestadelasandia.es`,
  `@fiestadelasandia` (Instagram), teléfono `+34 900 123 456`.
- **Meta descripción:** el resumen del evento usado por buscadores (`<head>`).