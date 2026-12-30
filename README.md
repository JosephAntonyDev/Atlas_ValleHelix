# Atlas de Valle Helix

Un recorrido de 17 paradas por el valle de **Fósiles a Medianoche**, un juego de Roblox en desarrollo. Baja por la página y el rover avanza por el mapa hasta el lugar que estás leyendo.

Abre [index.html](index.html) en un navegador. No necesita instalación ni servidor.

- **Mapa:** el relieve, las carreteras y las posiciones son los del juego. La línea une las paradas y no sigue las carreteras. Pulsa un punto para ir a esa parada.
- **Fotos:** pulsa una para ampliarla. Pasa a la siguiente con las flechas y cierra con Escape.
- **Modo día y noche:** cambia el mapa entero con la luna de arriba.

Las capturas son de la versión 110, en prueba privada.

## Cómo editarlo

`index.html` y `estilo.css` se generan. Edita `contenido/` y ejecuta:

```
node scripts/build.mjs
```

| Archivo | Contenido |
|---|---|
| `contenido/recorrido.mjs` | Las paradas, en orden, con sus textos y coordenadas |
| `contenido/marca.css` | Colores, letras y botones. Es la misma hoja en la Wiki, el Atlas y el Laboratorio |
| `contenido/atlas.css` | Diseño propio del Atlas |
| `atlas.js` | Tema, recorrido y visor de fotos. Se edita directamente |

`assets/img` y `assets/marca` son las imágenes y letras en uso. `assets/field`, `assets/exports` y `assets/previews` conservan los renders y el plano de la web anterior.

La [Wiki](https://github.com/JosephAntonyDev/Wiki_ValleHelix) explica cómo se juega. Los enlaces entre ambas webs son relativos: las dos carpetas deben estar una junto a la otra.

## Licencias

Barlow Condensed, de Jeremy Tribby, se incluye con su [licencia OFL 1.1](assets/marca/BARLOW-OFL.txt). Helix Campo es un recorte renombrado de Source Sans Pro, de Adobe, con su [licencia OFL 1.1](assets/marca/HELIX-CAMPO-OFL.txt). Las imágenes y la marca pertenecen al proyecto. Roblox no participa en este atlas ni lo patrocina.

[Mediciones de rendimiento y accesibilidad](AUDITORIA.md)
