"""Optional local score and letterbox artwork. No remote paths or code."""
import base64, json, subprocess

def registry(root):
    out = {}
    for key in ('lanterns','dawn'):
        entry = {}
        path = root / (key+'.json')
        try:
            if path.stat().st_size < 512:
                notes = json.loads(path.read_text(encoding='utf8'))
                if isinstance(notes,list) and 4 <= len(notes) <= 32 and all(type(n)==int and -12<=n<=24 for n in notes):
                    entry['score'] = notes
        except (OSError,ValueError):
            pass
        path = root / (key+'.webp')
        try:
            if path.stat().st_size < 320000:
                try:
                    from PIL import Image
                except ImportError:
                    dim = subprocess.check_output(['identify','-format','%m %w %h',str(path)],text=True,timeout=4).split()
                else:
                    with Image.open(path) as im:
                        dim = [im.format, str(im.width), str(im.height)]
                if len(dim)==3 and dim[0]=='WEBP' and 1<=int(dim[1])<=2048 and 1<=int(dim[2])<=1024:
                    entry['art']='data:image/webp;base64,'+base64.b64encode(path.read_bytes()).decode()
        except (OSError, ValueError, subprocess.SubprocessError):
            pass
        if entry:
            out[key]=entry
    return json.dumps(out)
