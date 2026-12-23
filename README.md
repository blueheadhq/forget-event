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

Definidas en `css/styles.css` como clases `.palette-1` / `.palette-2` / `.palette-3` (variables CSS), aplicadas al `<body>` y conmutables en vivo desde la sección «Paleta» de la landing. La paleta activa ahora es la **paleta 1** (`<body class="palette-1">` en `index.html`).

1. **Sandía clásica** *(predeterminada)* — rojo pulpa `#E63946`, rosa `#FF8FA3`, verde corteza `#2A9D8F`, crema `#FFF3E4`, carbón suave `#264653`.
2. **Atardecer en la playa** — coral `#FF6B6B`, melocotón `#FFD6A5`, verde menta `#06D6A0`, arena `#FDF6EC`, azul mar `#118AB2`.
3. **Sandía néon / feria nocturna** — rosa chicle `#FF4D6D`, verde lima `#8AC926`, amarillo sol `#FFCA3A`, crema `#FFFDF7`, azul noche `#1982C4`.

Para cambiar la paleta activa, edita la clase del `<body>` en `index.html` (p. ej. `class="palette-2"`). La sección «Paleta» de la landing incluye un selector en vivo (botones por paleta) que conmuta la clase del `<body>` para probarlas; al recargar vuelve a la paleta activa del HTML.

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
| `[Correo electrónico]`, `[enlace a redes sociales]`, `[Teléfono]` | Footer | Datos de contacto |
| `[Año]` | Footer | Año del evento |