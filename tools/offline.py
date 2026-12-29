"""Export the local learning app as one HTML file without external assets."""
from pathlib import Path
import sys, base64
root=Path(__file__).resolve().parents[1]
def content(name): return (root/name).read_text(encoding='utf8')
html=content('index.html').replace('?v=10','')
for f in ['figures.js','student.js','app.js','data.js']:
    html=html.replace('<script src="'+f+'"></script>','<script>'+content(f)+'</script>')
html=html.replace('<link rel="manifest" href="manifest.webmanifest">','')
html=html.replace('<link rel="stylesheet" href="style.css">','<style>'+content('style.css')+'</style>')
html=html.replace('<link rel="stylesheet" href="student.css">','<style>'+content('student.css')+'</style>')
html=html.replace('icon.svg','data:image/svg+xml;base64,'+base64.b64encode(content('icon.svg').encode()).decode())
Path(sys.argv[1]).write_text(html,encoding='utf8')
