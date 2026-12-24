import ctypes as c,re,os
os.environ['EGL_PLATFORM']='surfaceless'
E=c.CDLL('libEGL.so.1')
G=c.CDLL('libGLESv2.so.2')
ptr=c.c_void_p
E.eglGetDisplay.restype=ptr
D=ptr(E.eglGetDisplay(0))
assert E.eglInitialize(D,None,None)
a=(c.c_int*5)(0x3040,4,0x3033,1,0x3038);cfg=ptr();n=c.c_int()
assert E.eglChooseConfig(D,a,c.byref(cfg),1,c.byref(n)) and n.value
E.eglCreateContext.restype=ptr
cx=ptr(E.eglCreateContext(D,cfg,None,(c.c_int*3)(0x3098,2,0x3038)))
assert E.eglMakeCurrent(D,None,None,cx)
from pathlib import Path
src_dir=Path(__file__).resolve().parents[1]/'src'
for name,start,end in [('shaders','const prog=program(','const A='),('shadows','const lightProgram=program(','let lightDepth=')]:
 src=(src_dir/(name+'.js')).read_text().split(start)[1].split(end)[0]
 pr=G.glCreateProgram()
 for ty,s in zip([0x8b31,0x8b30],re.findall(r'`([^`]+)`',src),strict=True):
  h=G.glCreateShader(ty);G.glShaderSource(h,1,c.byref(c.c_char_p(s.encode())),None)
  G.glCompileShader(h);k=c.c_int();G.glGetShaderiv(h,0x8B81,c.byref(k));buf=c.create_string_buffer(4000);G.glGetShaderInfoLog(h,4000,None,buf);print('compiled',ty,k.value,buf.value);assert k.value
  G.glAttachShader(pr,h)
 G.glLinkProgram(pr);G.glGetProgramiv(pr,0x8B82,c.byref(k));G.glGetProgramInfoLog(pr,4000,None,buf);print('linked',k.value,buf.value);assert k.value
