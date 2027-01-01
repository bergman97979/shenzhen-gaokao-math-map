"""Export the local learning app as one HTML file without external assets."""
from pathlib import Path
import sys, base64
root=Path(__file__).resolve().parents[1]
def content(name): return (root/name).read_text(encoding='utf8')
html=content('index.html').replace('?v=17','')
for f in ['writing.js','compass.js','trig-draw.js','wave.js','mini.js','examroom.js','focus.js','coach.js','vendor/katex.js','sketch.js','fast.js','figures.js','student.js','app.js','data.js']:
    html=html.replace('<script src="'+f+'"></script>','<script>'+content(f)+'</script>')
html=html.replace('<link rel="manifest" href="manifest.webmanifest">','')
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+content('style.css')+'</style>')
html=html.replace('<link rel="stylesheet" href="student.css">','<style>'+content('student.css')+'</style>')
for f in ['writing.css','compass.css','focus.css','coach.css','fast.css','vendor/katex.css']:
    html=html.replace('<link rel="stylesheet" href="'+f+'">','<style>'+content(f)+'</style>')
assert '<script src=' not in html and '<link rel="stylesheet"' not in html
html=html.replace('icon.svg','data:image/svg+xml;base64,'+base64.b64encode(content('icon.svg').encode()).decode())
html=html.replace('href="evidence.html"','href="https://bergman97979.github.io/shenzhen-gaokao-math-map/evidence.html?v=15"')
html=html.replace('href="evidence.html?x=15#','href="https://bergman97979.github.io/shenzhen-gaokao-math-map/evidence.html?x=15#')
html=html.replace('href="beijing.html?v=16','href="https://bergman97979.github.io/shenzhen-gaokao-math-map/beijing.html?v=16')
html=html.replace('lean.html?v=17#','https://bergman97979.github.io/shenzhen-gaokao-math-map/lean.html?v=17#')
Path(sys.argv[1]).write_text(html,encoding='utf8')
