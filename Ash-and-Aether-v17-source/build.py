"""Link ordered script modules into a single offline browser document."""
import argparse, re,base64,sys
from pathlib import Path
from pack import registry
src=Path(__file__).resolve().parent
import subprocess
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", nargs="?", default=None)
parser.add_argument("--skip-shader-check", action="store_true",
                    help="Skip the Linux EGL/GLES compile check (e.g. native Windows).")
args=parser.parse_args()
subprocess.run([sys.executable,str(src/"tests"/"assets.py")],check=True)
if args.skip_shader_check:
    print("WARNING: skipping EGL/GLES shader check; verify shaders separately.", file=sys.stderr)
else:
    subprocess.run([sys.executable,str(src/"tests"/"shaders.py")],check=True)
modules=(src/'modules.txt').read_text(encoding='utf-8').splitlines()
def inject(m):
 path=src/m[1]
 return 'data:image/'+path.suffix[1:]+';base64,'+base64.b64encode(path.read_bytes()).decode()
page=(src/'index.template.html').read_text(encoding='utf-8')
app='\n'.join((src/x).read_text(encoding='utf-8') for x in modules)
app=app.replace('/*localPack*/{}', registry(src/'local'))
html=re.sub(r'@@(assets/[\w.]+)@@',inject,page.replace('@@game@@',app).replace('@@styles@@',(src/'style.css').read_text(encoding='utf-8')))
assert '@@' not in html
dest=Path(args.output or src/'Ash-and-Aether-v19.3.6.html')
assert len(html.encode()) < 11500000, "bundle exceeds 11.5 MB"
dest.write_text(html, encoding='utf-8', newline='\n')
print(dest,len(html),'characters')
