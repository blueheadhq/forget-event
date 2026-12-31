# Tipografía autoalojada

El rótulo grande y los títulos del diseño usan una fuente display redondeada.
La elegida es **Baloo 2** (de Google Fonts, código abierto, redonda y
legible). Este directorio debe contener los archivos `woff2` autoalojados.

## Archivos esperados

Se referencia desde `css/styles.css` vía `@font-face` (ver «Tipografía» ahí):

- `Baloo2-Regular.woff2` → peso 400
- `Baloo2-SemiBold.woff2` → peso 600
- `Baloo2-Bold.woff2`    → peso 700

Descárgalos desde Google Fonts (subset latino) y colócalos aquí con esos
nombres exactos. No hace falta ningún build ni dependencia: el navegador los
carga directamente y si faltan, se usa la pila de respaldo del sistema.

## Estado: desviación documentada (sin red)

En el momento de implementar este paso no había acceso de red ni copia local
de los `woff2`, así que **no se pudieron añadir los archivos binarios** de
Baloo 2 aquí. La rama lo resuelve así:

- El bloque `@font-face` queda **escrito y activado** en `css/styles.css`,
  apuntando a `assets/fonts/Baloo2-*.woff2`.
- Como fallback, `--fuente-display` declara una pila de sistema redondeada y
  con peso alto (`ui-rounded`, `"SF Pro Rounded"`, `"Segoe UI"`, `system-ui`),
  que es la que se renderiza de momento.

Cuando alguien con red baje los tres `woff2` y los deje aquí, la tipografía
cambiará sola (la pila fallback nunca hará *flash* de estilo gracias a
`font-display: swap`). No hace falta tocar HTML ni JS.
