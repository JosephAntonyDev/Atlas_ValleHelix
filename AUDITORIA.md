# Lighthouse · Atlas Valle Helix

Se midió la portada en Chrome local con Lighthouse 13.9.1, con los perfiles de móvil y escritorio y una ejecución por versión y perfil. La referencia corresponde al commit cba8d85. Las cifras pueden variar según la máquina y el alojamiento.

| Perfil | Versión | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Móvil | cba8d85 | 95 | 100 | 96 | 91 | 2.93 s | 0 ms | 0.001 |
| Móvil | Actual | 98 | 100 | 100 | 100 | 2.26 s | 0 ms | 0.001 |
| Escritorio | cba8d85 | 100 | 100 | 96 | 91 | 0.61 s | 0 ms | 0.000 |
| Escritorio | Actual | 100 | 100 | 100 | 100 | 0.49 s | 0 ms | 0.001 |

Las cuatro puntuaciones van de 0 a 100. LCP mide cuándo aparece el elemento principal, TBT el tiempo de bloqueo y CLS los desplazamientos inesperados de la página. En las tres métricas finales, menos es mejor.

Se optimizó la vista previa de los fósiles, se subrayaron los enlaces de texto y se añadieron descripción e icono de pestaña. Se probaron las tres capas del mapa, el zoom, el selector de parcelas y el visor de diseños.

Se revisó el ancho de la página a 320, 390, 768, 1366 y 1440 px. La evaluación automática de accesibilidad tiene cobertura parcial. Queda por contrastar la experiencia en dispositivos físicos y con la latencia del alojamiento final.
