# ¿Cómo se dice?

**Demo.** Una mascota en pixel art pregunta cómo se dicen las cosas en una lengua indígena. Niñas, niños y adolescentes le enseñan; lo que no saben, lo investigan con su familia. La mascota empieza hablando español y poco a poco usa lo que le enseñaron.

- **Cuidado individual:** alimentar, jugar, enseñar palabras y resolver encargos.
- **Cuidar en clase:** cinco actividades con una persona adulta que guíe: presentación, enseñar en grupo, buscar palabras, definir sin español y tomar un recado. Incluye una pantalla para proyectar.

**Jugar:** https://aguacero-cux.github.io/como-se-dice/

Hecho por Diego Mendoza Hernández ([aguacero-cux](https://github.com/aguacero-cux/como-se-dice)).

El juego no trae palabras en ninguna lengua indígena: las escribe quien juega.

## Publicar una copia en GitHub Pages

1. Crea un repositorio público y sube estos archivos a la raíz.
2. En Settings > Pages, elige «Deploy from a branch», rama `main`, carpeta `/ (root)`.
3. En unos minutos aparece la dirección: `https://USUARIO.github.io/REPOSITORIO/`.

Para probarlo en tu computadora basta abrir `index.html`. Para obtener una versión en un solo archivo: `python3 herramientas/un-archivo.py`.

## Privacidad

- El juego no recaba datos: no tiene cuentas, cookies, estadísticas ni servidor, y no pide nada a otros sitios.
- Las palabras y los avances se guardan en el navegador de cada dispositivo (localStorage). Si se borran los datos del navegador, se pierden; en Mascota se puede descargar un respaldo. En iPhone y iPad, Safari puede borrarlos tras unos 7 días sin uso; se evita agregando el juego a la pantalla de inicio.
- El alojamiento puede registrar la dirección IP de las visitas. GitHub declara que lo hace por seguridad.
- Este repositorio es público: no subas listas de palabras, nombres ni diccionarios sin permiso de quien los hizo.

## Archivos

| Archivo | Contenido |
|---|---|
| `lexico.js` | Lo que pregunta la mascota, por temas |
| `textos.js` | Bienvenida, guía, actividades, privacidad y licencia |
| `sprites.js` | Mascotas, personajes, accesorios y paisaje |
| `sprites-libres.js` | Sprites de otros autores y su adaptador |
| `musica.js` | Música de la bienvenida |
| `juego.js` | Funcionamiento |
| `index.html` | Estructura y estilos |
| `sw.js`, `manifest.webmanifest` | Instalación y uso sin internet |

## Licencia y créditos

Código, textos y dibujos propios: MIT (ver `LICENSE`). Las palabras que escriben las personas no son parte del proyecto ni de su licencia.

- Gato: [Pixel Grove](https://goemon-labs.github.io/pixel-grove/), CC0.
- Letra del texto: subconjunto renombrado de Andika, de SIL International, SIL Open Font License 1.1.
- Letra de los títulos: Jersey 15, de Soft Type Project, SIL Open Font License 1.1.
- Sonidos y música: generados en el juego con Web Audio. La música es una pieza original, incluida en la licencia MIT.
- Licencia de las letras y avisos de autoría: ver `LICENSE-FUENTES.txt`.
