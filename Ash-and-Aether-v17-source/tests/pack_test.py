from pathlib import Path
import json, sys, tempfile, base64
root = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root))
from pack import registry

with tempfile.TemporaryDirectory() as temp:
    p=Path(temp)
    assert registry(p)=='{}'
    notes=p/'dawn.json'
    for bad in ['[true,0,1,2]','{}','[1,2,3,99]','[]','invalid']:
        notes.write_text(bad)
        assert registry(p)=='{}'
    notes.write_text('[1,4,5,7]')
    entry=json.loads(registry(p))
    assert entry=={'dawn':{'score':[1,4,5,7]}}
    path=p/'dawn.webp'
    path.write_bytes(base64.b64decode("UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA"))
    assert json.loads(registry(p))['dawn']['art'].startswith('data:image/webp;base64,')
    print('PASS local artwork, score and fallback')
