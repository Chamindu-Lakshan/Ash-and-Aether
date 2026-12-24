import hashlib,json,subprocess,sys,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
def scan(p):
 size=subprocess.check_output(['identify','-ping','-format','%wx%h',str(p)],text=True)
 return [size,p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest()]
items={str(p):scan(p) for p in sorted(Path('assets').glob('*'))}
file=Path('assets.json')
if '--record' in sys.argv: file.write_text(json.dumps(items,indent=2))
if items!=json.loads(file.read_text()):sys.exit('Image integrity check failed. Check assets before updating manifest.')
