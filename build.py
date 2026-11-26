"""Construye Cyber Chile Electric V3.
   dist/    -> sitio multiarchivo (hosting estático)
   entrega/ -> un solo HTML autónomo (imágenes recomprimidas, sin dependencias)
Uso: python -I build.py
"""
import base64, hashlib, json, re, shutil, sys
from io import BytesIO
from mimetypes import guess_type
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC, ASSETS, DIST, OUT = ROOT/'src', ROOT/'assets', ROOT/'dist', ROOT/'entrega'
CSS = ['base','home','shop','motion']
JS = ['data/contacto.js','data/catalogo.js','data/contenido.js','data/fuentes.js','data/politicas.js','js/illustrations.js','js/core.js','js/fx.js','js/ui.js','js/views-home.js','js/views-shop.js','js/main.js']
SINGLE_SKIP = ('alero-560','camara-1150','camara-720','ferreteria-amplia-1150','ferreteria-amplia-720','taller-editorial-900','taller-editorial-560')

def read(p): return (SRC/p).read_text(encoding='utf-8')
def min_css(s):
    s = re.sub(r'/\*.*?\*/', '', s, flags=re.S)
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'\s*([{};,>~])\s*', r'\1', s)
    s = re.sub(r':\s+', ':', s)
    return s.replace(';}', '}').strip()
def strip_js_comments(s):
    out=[]
    for line in s.split('\n'):
        t=line.strip()
        if t.startswith('//') or (t.startswith('/*') and t.endswith('*/')): continue
        out.append(line)
    return '\n'.join(out)
def data_uri(path, quality=None):
    raw = path.read_bytes(); mt = guess_type(path.name)[0] or 'application/octet-stream'
    if quality and path.suffix == '.webp':
        try:
            from PIL import Image
            im = Image.open(BytesIO(raw)); im.load(); b = BytesIO(); im.save(b,'WEBP',quality=quality,method=6)
            if len(b.getvalue()) < len(raw): raw = b.getvalue()
        except Exception: pass
    return f'data:{mt};base64,'+base64.b64encode(raw).decode('ascii')

css = min_css(''.join(read(f'css/{n}.css') for n in CSS))
js = strip_js_comments('\n;\n'.join(read(f) for f in JS))
tpl = read('index.html')

# ---------- dist ----------
if DIST.exists(): shutil.rmtree(DIST)
(DIST/'assets').mkdir(parents=True)
shutil.copytree(ASSETS, DIST/'assets', dirs_exist_ok=True)
h = hashlib.sha1((css+js).encode()).hexdigest()[:8]
(DIST/'styles.css').write_text(css.replace('@@FONDO@@','assets/fondo-catalogo.webp'), encoding='utf-8')
(DIST/'app.js').write_text(js, encoding='utf-8')
page = (tpl.replace('@@FAVICON@@','assets/emblema-cyber-chile.svg').replace('@@EMBLEMA@@','assets/emblema-cyber-chile.svg').replace('@@NOMBRE@@','assets/nombre-cyber-chile-fondo-oscuro.svg')
        .replace('@@HEAD_ASSETS@@', f'<link rel="preload" as="image" href="assets/camara.webp" fetchpriority="high"><link rel="stylesheet" href="styles.css?v={h}">')
        .replace('@@BODY_ASSETS@@', f'<script src="app.js?v={h}"></script>'))
(DIST/'index.html').write_text(page, encoding='utf-8')
(DIST/'.nojekyll').write_text('', encoding='utf-8')
(DIST/'robots.txt').write_text('User-agent: *\nDisallow: /\n', encoding='utf-8')

# ---------- entrega (archivo único) ----------
OUT.mkdir(exist_ok=True)
amap = {}
for a in sorted(ASSETS.rglob('*')):
    if not a.is_file(): continue
    rel = a.relative_to(ASSETS).as_posix()
    if a.stem in SINGLE_SKIP: continue
    amap[rel] = data_uri(a, 66 if a.parent.name != 'productos' else 70)
fav = amap['emblema-cyber-chile.svg']
css1 = css.replace('@@FONDO@@', amap['fondo-catalogo.webp'])
single = (tpl.replace('@@FAVICON@@',fav).replace('@@EMBLEMA@@',fav).replace('@@NOMBRE@@',amap['nombre-cyber-chile-fondo-oscuro.svg'])
          .replace('@@HEAD_ASSETS@@', '<style>'+css1+'</style>')
          .replace('@@BODY_ASSETS@@', '<script>window.CC_ASSETS='+json.dumps(amap,separators=(',',':'))+';</script><script>'+js.replace('</script','<\\/script')+'</script>'))
f = OUT/'Cyber_Chile_Electric_V3.html'
f.write_text(single, encoding='utf-8')
print(f'dist OK ({sum(p.stat().st_size for p in DIST.rglob("*") if p.is_file())//1024} KB) · entrega {f.stat().st_size//1024} KB · css {len(css)//1024} KB · js {len(js)//1024} KB')
