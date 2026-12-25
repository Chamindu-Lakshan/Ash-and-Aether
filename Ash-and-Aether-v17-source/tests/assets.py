import hashlib,json,subprocess,sys,os
from pathlib import Path
os.chdir(Path(__file__).resolve().parents[1])
def scan(p):
 try:
  from PIL import Image
 except ImportError:
  size=subprocess.check_output(['identify','-ping','-format','%wx%h',str(p)],text=True)
 else:
  with Image.open(p) as im:
   size=f"{im.width}x{im.height}"
 return [size,p.stat().st_size,hashlib.sha256(p.read_bytes()).hexdigest()]
items={p.as_posix():scan(p) for p in sorted(Path('assets').glob('*'))}
file=Path('assets.json')
if '--record' in sys.argv: file.write_text(json.dumps(items,indent=2), encoding='utf-8')
if items!=json.loads(file.read_text(encoding='utf-8')):sys.exit('Image integrity check failed. Check assets before updating manifest.')
