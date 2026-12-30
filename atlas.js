// Tema día/noche, recorrido (el mapa sigue a la parada que lees) y visor de fotos. Sin dependencias.
const raiz = document.documentElement, $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)]
const vertical = matchMedia('(max-width:900px) and (orientation:portrait),(max-width:600px)')
const calma = matchMedia('(prefers-reduced-motion: reduce)')
const astro = $('[data-tema-cambio]')
const rotula = () => astro.setAttribute('aria-label', raiz.dataset.tema === 'dia' ? 'Cambiar a modo noche' : 'Cambiar a modo día')
rotula()
astro.addEventListener('click', () => {
  const dia = raiz.dataset.tema !== 'dia'
  const cambia = () => { if (dia) raiz.dataset.tema = 'dia'; else delete raiz.dataset.tema; try { localStorage.helixTema = dia ? 'dia' : 'noche' } catch {} rotula() }
  if (!document.startViewTransition || calma.matches) return cambia()
  document.startViewTransition(async () => { cambia(); const i = $$('.lienzo picture img').find((e) => e.offsetWidth); if (i) await Promise.race([i.decode().catch(() => {}), new Promise((r) => setTimeout(r, 900))]) })
})

const plano = $('.plano'), lienzo = $('.lienzo'), rover = $('.rover'), hecha = $('.hecha'), via = $('.via')
const escalas = $$('.escala'), pines = $$('.parada'), P = pines.map((p) => [parseFloat(p.style.left) / 100, parseFloat(p.style.top) / 100])
const total = via.getTotalLength()
// Fracción de la ruta recorrida al llegar a cada parada (la calcula scripts/build.mjs)
const metas = via.dataset.metas.split(' ').map(Number)
hecha.style.strokeDasharray = total
let W, H, lado, lejos, centros = [], pedido = 0, vista = { t: -1 }, activa = -2
const suave = (k) => k * k * (3 - 2 * k), mezcla = (a, b, k) => a + (b - a) * k
function mide() {
  W = plano.clientWidth; H = plano.clientHeight
  lado = Math.max(W, H) * (W < 700 ? 2.6 : 2.5)
  lejos = Math.min(W, H) * (W < 700 ? 1.06 : 1) / lado
  lienzo.style.width = lienzo.style.height = `${lado}px`
  centros = escalas.map((e) => { const r = e.getBoundingClientRect(); return r.top + scrollY + r.height / 2 })
  vista.t = -1
  pide()
}
function pinta() {
  pedido = 0
  const movil = vertical.matches, alto = innerHeight, cab = 60, foco = scrollY + (movil ? cab + H + (alto - cab - H) / 2 : cab + (alto - cab) / 2)
  // t = 0 es la vista general; t = n es la parada n
  const inicio = centros[0] - (movil ? 320 : alto * .85)
  let t = 0
  if (foco > inicio) {
    if (foco <= centros[0]) t = (foco - inicio) / (centros[0] - inicio)
    else { let i = centros.findIndex((c) => c > foco); if (i < 0) t = centros.length; else t = i + (foco - centros[i - 1]) / (centros[i] - centros[i - 1]) }
  }
  if (calma.matches) t = Math.round(t)
  if (t === vista.t) return
  vista.t = t
  const i = Math.floor(t), k = suave(Math.max(0, Math.min(1, ((t - i) - .16) / .68)))
  let s, cx, cy, avance
  if (t < 1) { s = mezcla(lejos, 1, k); cx = mezcla(.5, P[0][0], k); cy = mezcla(.5, P[0][1], k); avance = 0 }
  else {
    avance = i >= P.length ? metas.at(-1) : mezcla(metas[i - 1], metas[i], k)
    const p = via.getPointAtLength(total * avance)
    s = 1; cx = p.x / 100; cy = p.y / 100
  }
  const S = lado * s
  let x = W / 2 - cx * S, y = H / 2 - cy * S
  x = S > W ? Math.min(0, Math.max(W - S, x)) : (W - S) / 2
  y = S > H ? Math.min(0, Math.max(H - S, y)) : (H - S) / 2
  lienzo.style.transform = `translate(${x}px,${y}px) scale(${s})`
  lienzo.style.setProperty('--e', 1 / s)
  hecha.style.strokeDashoffset = total * (1 - avance)
  hecha.style.opacity = avance ? 1 : 0
  const a = via.getPointAtLength(total * avance), b = via.getPointAtLength(Math.min(total, total * avance + .6))
  rover.style.left = `${a.x}%`; rover.style.top = `${a.y}%`
  if (Math.abs(b.x - a.x) > .08) rover.classList.toggle('vuelta', b.x < a.x)
  const n = Math.min(P.length, Math.round(t)) - 1
  if (n !== activa) { activa = n; pines.forEach((p, j) => p.classList.toggle('aqui', j === n)) }
}
const pide = () => { pedido ||= requestAnimationFrame(pinta) }
addEventListener('scroll', pide, { passive: true })
new ResizeObserver(mide).observe(plano)
new ResizeObserver(mide).observe($('.escalas'))
mide()

// Visor
const visor = $('#visor'), fotos = $$('.escala button')
let n = 0
const muestra = (i) => {
  n = (i + fotos.length) % fotos.length
  const f = fotos[n].firstElementChild
  $('figure', visor).innerHTML = `<img src="${f.src.replace(/-640|-1120/, '-1120')}" width="1120" height="700" alt="${f.alt}">`
  $('b', visor).textContent = fotos[n].dataset.nombre
}
fotos.forEach((b, i) => b.addEventListener('click', () => { muestra(i); visor.showModal() }))
visor.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) b.dataset.paso ? muestra(n + +b.dataset.paso) : visor.close(); else if (e.target.tagName !== 'IMG') visor.close() })
visor.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') muestra(n + 1); if (e.key === 'ArrowLeft') muestra(n - 1) })
visor.addEventListener('close', () => fotos[n].focus())
