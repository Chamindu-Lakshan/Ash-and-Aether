"""Link ordered script modules into a single offline browser document."""
import re,base64,sys
from pathlib import Path
from pack import registry
src=Path(__file__).resolve().parent
import subprocess
for check in ["assets","shaders"]: subprocess.run([sys.executable,str(src/"tests"/(check+".py"))],check=True)
modules=(src/'modules.txt').read_text().splitlines()
def inject(m):
 path=src/m[1]
 return 'data:image/'+path.suffix[1:]+';base64,'+base64.b64encode(path.read_bytes()).decode()
page=(src/'index.template.html').read_text()
app='\n'.join((src/x).read_text() for x in modules)
app=app.replace('/*localPack*/{}', registry(src/'local'))
html=re.sub(r'@@(assets/[\w.]+)@@',inject,page.replace('@@game@@',app).replace('@@styles@@',(src/'style.css').read_text()))
assert '@@' not in html
dest=Path(sys.argv[1] if len(sys.argv)>1 else 'Ash-and-Aether-v19.1.1.html')
assert len(html.encode()) < 11500000, "bundle exceeds 11.5 MB"
dest.write_text(html)
print(dest,len(html),'characters')
