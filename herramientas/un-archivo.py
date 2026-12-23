"""Junta el juego en un solo HTML para usarlo sin internet: python3 herramientas/un-archivo.py"""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
h = (R / 'index.html').read_text(encoding='utf-8')
h = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n?', '', h)
h = h.replace('<link rel="stylesheet" href="fuentes.css">', '<style>/*\n' + (R / 'LICENSE-FUENTES.txt').read_text(encoding='utf-8') + '*/\n' + (R / 'fuentes.css').read_text(encoding='utf-8') + '</style>')
h = re.sub(r'<script src="([\w-]+\.js)"></script>', lambda m: '<script>\n' + (R / m[1]).read_text(encoding='utf-8').replace('</script', '<\\/script') + '\n</script>', h)
(R / 'como-se-dice.html').write_text(h, encoding='utf-8')
print('Listo: como-se-dice.html')
