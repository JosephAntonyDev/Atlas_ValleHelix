// Genera index.html y estilo.css a partir de contenido/. Sin dependencias: node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { MEDIO_LADO, PARADAS, TIPOS } from '../contenido/recorrido.mjs'
const raiz = new URL('../', import.meta.url), lee = (f) => readFileSync(new URL(f, raiz), 'utf8').replace(/\r\n/g, '\n')
const min = (c) => c.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '').replace(/;}/g, '}'), huella = (t) => createHash('sha256').update(t).digest('hex').slice(0, 8)
const css = min(lee('contenido/marca.css') + lee('contenido/atlas.css')), js = lee('atlas.js'), WIKI = '../Wiki_ValleHelix/'
writeFileSync(new URL('estilo.css', raiz), css)
const pct = (v) => (v + MEDIO_LADO) / (2 * MEDIO_LADO) * 100, p = PARADAS.map((q) => [pct(q.x), pct(q.z)])
// Curva suave que pasa por todas las paradas (Catmull-Rom)
const largos = [0]
const largo = (a, c1, c2, b) => {
  let suma = 0, q = a
  for (let i = 1; i <= 200; i++) { const t = i / 200, u = 1 - t, r = [0, 1].map((k) => u ** 3 * a[k] + 3 * u * u * t * c1[k] + 3 * u * t * t * c2[k] + t ** 3 * b[k]); suma += Math.hypot(r[0] - q[0], r[1] - q[1]); q = r }
  return suma
}
const ruta = p.slice(1).reduce((d, b, i) => {
  const a = p[i], a0 = p[i - 1] || a, b1 = p[i + 2] || b, c = (q, r, s, m) => [q[0] + m * (s[0] - r[0]) / 7, q[1] + m * (s[1] - r[1]) / 7].map((v) => v.toFixed(2))
  const c1 = c(a, a0, b, 1), c2 = c(b, a, b1, -1)
  largos.push(largos.at(-1) + largo(a, c1.map(Number), c2.map(Number), b))
  return `${d}C${c1} ${c2} ${b.map((v) => v.toFixed(2))}`
}, `M${p[0].map((v) => v.toFixed(2))}`)
const mapa = ['noche', 'dia'].map((t) => `<picture class="solo-${t}"><source type="image/avif" srcset="assets/img/mapa-${t}-1024.avif 1024w, assets/img/mapa-${t}-2048.avif 2048w" sizes="(max-width:900px) 260vw, 140vw"><img src="assets/img/mapa-${t}-1024.webp" width="1024" height="1024" alt=""${t === 'noche' ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`).join('')
const foto = (n, alt, clase = '') => `<img${clase} src="assets/img/${n}-720.webp" srcset="assets/img/${n}-720.webp 720w, assets/img/${n}-1440.webp 1440w" sizes="(max-width:900px) 100vw, 720px" width="1440" height="630" alt="${alt}" loading="lazy" decoding="async">`
const banco = [
  [`${foto('raptor-noche', 'Retrato del raptor emplumado', ' class="solo-noche"')}${foto('raptor-dia', 'Retrato del raptor emplumado', ' class="solo-dia"')}`, 'raptor.html', 'Raptor emplumado', 'Oye cada paso que das.'],
  [foto('coahuila', 'El Coahuilaceratops con sus grandes cuernos'), 'coahuilaceratops.html', 'Coahuilaceratops', 'Seis piezas y mucha paciencia.'],
  [foto('vehiculos', 'El rover y el camión frente al laboratorio'), 'vehiculos.html', 'Rover y camión', 'Esperan en el garaje de cada torre.'],
  [foto('maquinas', 'Las seis máquinas frente al laboratorio, de noche'), 'laboratorio.html', 'Las seis máquinas', 'Del primer analizador al reciclador.'],
]
const flecha = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`
writeFileSync(new URL('index.html', raiz), `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Atlas del Valle Helix · Fósiles a Medianoche</title>
<meta name="description" content="Recorre el Valle Helix parada a parada: bosques, cuevas, excavaciones y pueblos de Fósiles a Medianoche, sobre el mapa del juego.">
<meta name="theme-color" content="#112624">
<meta property="og:title" content="Atlas del Valle Helix"><meta property="og:description" content="Recorre el valle parada a parada sobre el mapa del juego."><meta property="og:type" content="website">
<script>try{if(localStorage.helixTema==='dia')document.documentElement.dataset.tema='dia'}catch{}</script>
<link rel="icon" href="assets/marca/helix.svg" type="image/svg+xml">
<link rel="preload" href="assets/marca/barlow-condensed-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/marca/helix-campo-400.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="estilo.css?${huella(css)}">
<script src="atlas.js?${huella(js)}" defer></script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><div class="contenedor">
<a class="marca" href="#contenido"><img src="assets/marca/helix.svg" width="36" height="36" alt=""><span>Atlas Helix</span></a>
<nav class="menu" aria-label="Secciones"><a href="#plaza">Recorrido</a><a href="#habitantes">Criaturas y máquinas</a><a class="queda" href="${WIKI}index.html">Wiki</a></nav>
<button class="astro" type="button" data-tema-cambio aria-label="Cambiar a modo día"></button>
</div></header>
<main id="contenido">
<div class="viaje">
<div class="plano" role="group" aria-label="Mapa del recorrido"><div class="lienzo">${mapa}
<svg viewBox="0 0 100 100" aria-hidden="true"><path class="via" d="${ruta}" data-metas="${largos.map((l) => +(l / largos.at(-1)).toFixed(4)).join(' ')}"/><path class="hecha" d="${ruta}"/></svg>
${PARADAS.map((q, i) => `<a class="parada" href="#${q.id}" style="left:${p[i][0].toFixed(2)}%;top:${p[i][1].toFixed(2)}%;--t:${TIPOS[q.tipo]}"><span>${q.nombre}</span></a>`).join('')}
<img class="rover" src="assets/img/r-rover.webp" width="360" height="360" alt="" style="left:50%;top:50%"></div></div>
<div class="escalas">
<section class="inicio"><h1>Atlas del Valle Helix</h1><p>Diecisiete paradas por la isla de Fósiles a Medianoche. Sube al rover y baja por la página: el mapa te sigue.</p><a class="boton" href="#plaza">Empezar el recorrido</a></section>
${PARADAS.map((q) => `<section class="escala" id="${q.id}" style="--t:${TIPOS[q.tipo]}"><button type="button" data-nombre="${q.nombre}" aria-label="Ampliar la foto: ${q.nombre}"><img src="assets/img/${q.id}-640.webp" srcset="assets/img/${q.id}-640.webp 640w, assets/img/${q.id}-1120.webp 1120w" sizes="(max-width:900px) 100vw, 42vw" width="1120" height="700" alt="${q.alt}" loading="lazy" decoding="async"></button><h2>${q.nombre}</h2><p>${q.texto}</p>${q.guia ? `<a href="${WIKI}${q.guia[0]}">${q.guia[1]}</a>` : ''}</section>`).join('\n')}
</div></div>
<div class="franja" aria-hidden="true"></div>
<section class="banco contenedor" id="habitantes"><h2>Quién vive aquí y con qué trabajas</h2>
<div class="piezas">${banco.map(([im, u, t, d]) => `<a class="pieza" href="${WIKI}${u}">${im}<div><h3>${t}</h3><p>${d}</p></div></a>`).join('')}</div></section>
</main>
<footer class="pie"><div class="contenedor"><p class="pie-nota" style="margin-top:0;border:0;padding:0"><span>Atlas de <strong>Fósiles a Medianoche: Valle Helix</strong>, un juego de Roblox en desarrollo. Está en prueba privada y todavía no se puede entrar. El mapa y las fotos corresponden a la versión 110. Para aprender a jugar, abre la <a href="${WIKI}index.html">Wiki</a>. Roblox no participa en este atlas ni lo patrocina.</span></p></div></footer>
<dialog id="visor" aria-label="Foto ampliada"><figure></figure><div class="visor-pie"><b aria-live="polite"></b><button type="button" data-paso="-1" aria-label="Foto anterior">${flecha('m15 5-7 7 7 7')}</button><button type="button" data-paso="1" aria-label="Foto siguiente">${flecha('m9 5 7 7-7 7')}</button><button type="button" aria-label="Cerrar la foto">${flecha('m6 6 12 12M18 6 6 18')}</button></div></dialog>
</body>
</html>
`)
console.log(`Listo: ${PARADAS.length} paradas, estilo.css ${(css.length / 1024).toFixed(1)} KB`)
