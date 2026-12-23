# ¿Cómo se dice? (demo)

Mascota virtual en pixel art para enseñar vocabulario en lenguas indígenas. Público: niñas, niños y adolescentes. Interfaz y comentarios en español de México.

## Reglas
- JavaScript, CSS y HTML sin frameworks ni compilación. Los scripts se cargan en este orden: lexico, textos, musica, sprites, sprites-libres, juego.
- Sin peticiones a terceros, analítica ni cookies. Si algo lo cambia, hay que cambiar también el aviso de privacidad en `textos.js` y `README.md`.
- No inventar formas en lengua indígena, ni como ejemplo. Las pistas de `lexico.js` van solo en español.
- No incluir música tradicional ni grabaciones sin permiso documentado de la comunidad y de quien tenga los derechos.
- La variación no es error: dos formas de decir algo se guardan y se muestran juntas.
- La mascota puede entristecerse por falta de tiempo juntos, nunca porque alguien no sepa una palabra.
- Lo que escriben las personas pasa siempre por `esc()` antes de entrar al HTML.

## Guardado
- localStorage: `como-se-dice-v1` (partida), `como-se-dice-clase` (listas del grupo y marcas), `como-se-dice-dic` (diccionario), `como-se-dice-musica` (encendida o no).
- No renombrar claves ni ids de `lexico.js`: las partidas guardadas dependen de ellos. Las conversiones van en `cambia()` y `sano()`.
- Puede haber varias pestañas: `alDia()` toma lo que guardó otra. No escribir la partida sin pasar por `guarda()`.
- Un campo nuevo en la partida se agrega también en `sano()`, con su tipo; si no, se pierde al recargar. «Empezar de cero» debe borrar todas las claves.
- `window.claude` solo existe cuando el juego se abre dentro de Claude; ahí solo sirve para las descargas (`descarga()`).
- «Adelantar 8 horas» solo aparece con `?prueba` en la dirección: cambia de forma permanente las fechas de la partida.

## Agregar
- Pregunta: una línea en `lexico.js`.
- Mascota: función en `SERES` y colores en `PALETAS` (`sprites.js`), nombre en `NOMBRES` (`juego.js`) y carita en `CARAS`.
- Sprite de Pixel Grove: pegar la función en `sprites-libres.js` y registrarla con `deLienzo()`.
- Actividad: texto en `ACTIVIDADES` (`textos.js`) y función en `INICIA` (`juego.js`).

## Publicar
GitHub Pages desde `main`, carpeta raíz. Conservar `.nojekyll`. `sw.js` busca primero la versión nueva; si se agrega un archivo, sumarlo a su lista.

## Pendiente
Audio, avisos en el teléfono, probar en iPhone y Android reales.
