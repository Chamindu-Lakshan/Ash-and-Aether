// Compact, asset-free GPU renderer with vertex normals, sun/ambient shading, procedural grain and distance fog.
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
function program(v,f){let p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));return p}
let shadeMap,shadeX=1e8,shadeZ=1e8,shadeRealm='',shadowTexture;
function bakeSun(){
 if(shadeRealm===P.realm&&Math.max(Math.abs(P.x-shadeX),Math.abs(P.z-shadeZ))<20)return;
 shadeRealm=P.realm;shadeX=Math.floor(P.x);shadeZ=Math.floor(P.z);
 let sheet=document.createElement('canvas');sheet.width=sheet.height=768;let pen=sheet.getContext('2d');
 if(!pen.setTransform)return;
 pen.fillStyle='#fff';pen.fillRect(0,0,768,768);
 pen.setTransform(8,0,0,8,384-shadeX*8,384-shadeZ*8);
 function oval(x,z,r,w,h,alpha){pen.beginPath();pen.ellipse(x,z,w,h,r,0,TAU);pen.fillStyle='rgba(5,9,16,'+alpha+')';pen.fill()}
 for(let c of (city191()?lots191:region192()?.houses||colliders)){
 let {x,z,rx,rz}=c;if(Math.abs(x-shadeX)>61||Math.abs(z-shadeZ)>61)continue;
 if(rx>.49){
 oval(x-rx*.54,z-rz*.31,.38,rx*1.63,rz*1.16,.33);
 if(rx>2){pen.fillStyle='#888';pen.fillRect(x-rx-3,z-rz-1,rx*2+3,rz*2+1.42)}
 }else{
 let f=4+hash(x,z)*7;oval(x,z,0,1.7,1.6,.26);oval(x-2,z-1,.46,2.5,.16,.53);
 for(let j=0;j<14;j++){let i=j*f/16;oval(x-2-i,z-1-i*.5,.45+hash(j,x),.44+(14-j)*.14,.48+hash(z,j)*.75,.17)}
 }}
 for(let t of towns.filter(t=>t.realm===P.realm)){
 for(let i=0;i<4;i++){let x=t.x+[-13,-7,7,13][i],z=t.z+13;oval(x-1.87,z-.93,.46,2.32,.105,.47);oval(x-2.81,z-1.54,.4,.94,.31,.55)}
 for(let j of [-1,1])oval(t.x+j*9.7-1,t.z+5.6,.47,1.3,.52,.47);
 }
 let softened=document.createElement('canvas');softened.width=softened.height=768;let smoothPen=softened.getContext('2d');
 smoothPen.filter='blur(1.8px)';smoothPen.drawImage(sheet,0,0);shadeMap=smoothPen.getImageData(0,0,768,768).data;
 if(gpu){gl.activeTexture(gl.TEXTURE1);shadowTexture=shadowTexture||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,shadowTexture);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,softened);
 for(let w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.activeTexture(gl.TEXTURE0)}
}

const prog=program(`attribute vec3 aPos,aNormal,aColor;attribute float aMat;
uniform float uWind;uniform mat4 uVP,uModel;uniform vec3 uTint;varying vec3 vPos,vNorm,vColor,vLocal;varying float mat;
float wind8(vec3 p,float m,float v,float time){
 float tip=m>16.5?1.-fract(v*4.):m>11.5?clamp(1.-fract(v*2.),0.,1.):0.;
 float gust=.72+.4*sin(.51*time-.14*p.x-.18*p.z);
 float push=gust*(.12*sin(time*1.57-.4*p.x-.26*p.z)+.09*sin(time*.84-.14*p.x));
 float twig=(m>3.1&&m<3.3)||m>11.5&&v<.5?1.:0.;
 if(m>16.5)return tip*tip*(.57*push+.021*sin(p.x*4.3+p.z+time*3.7));
 return push*(tip*.68+twig*.45)+tip*.039*sin(3.12*time+p.z*1.45+p.x);
}
void main(){vec4 p=uModel*vec4(aPos,1.);vPos=p.xyz;vNorm=normalize(mat3(uModel)*aNormal);vColor=(aMat>7.5&&aMat<8.5)||aMat>11.5?aColor:aColor*uTint;vLocal=aPos;mat=aMat;
 if(aMat>11.5||(aMat>3.1&&aMat<3.3)){float w=wind8(aPos,aMat,aColor.y,uWind);p.xz+=vec2(w,w*.37);}
 gl_Position=uVP*p;}`,
`precision highp float;
varying vec3 vPos,vNorm,vColor,vLocal;varying float mat;
uniform vec3 uEye,uSun,uFog,uTint;uniform sampler2D portraits,fabrics,garden,bloom8,harvest17;uniform float uLight,uPixel,uReef,uRange;
uniform sampler2D atlas,shade,uOcclusion;uniform mat4 uSunVP;uniform vec2 center;uniform vec4 uFire;uniform vec3 vaultColor;
float compareDepth(vec2 uv,float z){return step(z,dot(texture2D(uOcclusion,uv).rg,vec2(1.,1./255.)));}
float shadow(vec3 n,float ndl){
 if(uPixel<=0.||ndl<=0.)return 1.;
 vec3 s=(uSunVP*vec4(vPos+n*(.009+.015*(1.-ndl)),1.)).xyz*.5+.5;
 float edge=max(abs(s.x-.5),abs(s.y-.5));
 if(edge>.5)return 1.;
 float z=s.z-.000105-(1.-ndl)*uPixel*.43;
 vec2 px=s.xy/uPixel-.5,f=fract(px),base=(floor(px)+.5)*uPixel;
 vec2 x=vec2(uPixel,0.),y=x.yx;
 float a=mix(compareDepth(base,z),compareDepth(base+x,z),f.x);
 float b=mix(compareDepth(base+y,z),compareDepth(base+x+y,z),f.x);
 return mix(mix(a,b,f.y),1.,smoothstep(.40,.5,edge));
}
float rand(vec2 v){vec3 q=fract(v.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){
 vec3 n=normalize(vNorm),V=normalize(uEye-vPos),base=vColor;float l=length(uEye-vPos);
 float metal=step(4.5,mat)*(1.-step(5.5,mat));
 float ao=1.;
 if(mat>7.5&&mat<8.5){
 vec3 skin=texture2D(portraits,vColor.xy).rgb;
 base=mix(vec3(.61,.38,.26),skin,vColor.z)*uTint;
 }else if(metal>.5||(mat>8.5&&mat<11.5)){
 vec2 coord=vec2(vLocal.x+.36*vLocal.z,-vLocal.y+.25*vLocal.z);
 float kind=metal>.5?0.:mat<9.5?1.:mat<10.5?2.:3.;
 float ratio=kind==0.?1.86:kind==3.?2.72:3.18;
 vec2 uv=.5*vec2(mod(kind,2.),floor(kind/2.))+.013+fract((coord+.54)*ratio)*.474;
 vec3 fabric=texture2D(fabrics,uv).rgb;
 float tone=kind==0.?fabric.g:kind==2.?fabric.r:dot(fabric,vec3(.56,.32,.12));
 float gain=kind==0.?.79+tone*.68:kind==3.?.47+tone*2.4:.64+tone*1.14;
 base*=mix(1.,gain,1.-smoothstep(5.,20.,l));
 }
 
 if(mat>.5&&mat<4.5){
 bool flatY=abs(n.y)>.65;
 vec3 ax=flatY||abs(n.x)<.65?vec3(1.,0.,0.):vec3(0.,0.,1.),ay=flatY?vec3(0.,0.,1.):vec3(0.,-1.,0.);
 vec2 uv=vec2(dot(ax,vPos),dot(ay,vPos));
 uv=fract(uv*(mat<1.5?.26:mat<2.5?.287:.32))*.487+.006;
 uv+=vec2(mod(floor(mat+.5)-1.,2.),floor((mat-.5)/2.))*.5;
 vec3 t=texture2D(atlas,uv).rgb;
 float detail=1.-smoothstep(13.,72.,l);
 if(mat<1.5){
   vec2 alt=fract(vec2(vPos.x*.089+vPos.z*.054,vPos.z*.089-vPos.x*.054))*.466+.017;
   float moss=texture2D(atlas,alt).g;
   base*=mix(vec3(.89,.91,.97),vec3(1.12,1.08,.99),smoothstep(.22,.7,moss));
 }
 if(mat<1.5){
 float tone=dot(t,vec3(.24,.61,.15));
 t=mix(t,vec3(tone),.859);
 base*=mix(vec3(1.),.59+t*.86,detail);
 }else base*=mix(vec3(1.),mat<2.5?.22+(base.b>.62?vec3(t.g):t)*1.32:.27+t*1.44,detail);
 if(l<28.){
 vec2 b=vec2(.0016,0.);
 float dx=texture2D(atlas,uv+b).g-texture2D(atlas,uv-b).g;
 float dy=texture2D(atlas,uv+b.yx).g-texture2D(atlas,uv-b.yx).g;
 n=normalize(n-(dx*ax+dy*ay)*.74*(1.-smoothstep(10.,28.,l)));
 }
 vec2 pos=(vPos.xz-center)/96.+.5;
 if(mat<2.5&&min(pos.x,pos.y)>.005&&max(pos.x,pos.y)<.995)ao=mix(1.,texture2D(shade,pos).r,uPixel>0.?.39:.88);
 }
 float finish=0.;
 if(mat < -19.5){
  float id=floor(-mat-19.5);
  bool timber=id>=8.&&id<12.;
  vec3 U=abs(n.y)>.65?vec3(1.,0.,0.):normalize(vec3(n.z,0.,-n.x));
  vec3 W=abs(n.y)>.65?vec3(0.,0.,1.):vec3(0.,-1.,0.);
  vec2 p=vec2(dot(vPos,U),dot(vPos,W));
  float rows=timber||id==1.||id==2.||id==5.||id==12.||id==15.?4.:id==3.?8.:id==6.||id==13.?1.:2.;
  float r=floor(p.y*rows),freq=timber?.5:id==1.&&mod(r,2.)>.5?4.:id==13.?4.:id==14.||id==12.?2.:rows*.5;
  vec2 tile=vec2(p.x*freq+.5*r,p.y*rows);
  if(id==5.||id==7.)tile.x+=.62*rand(vec2(r,id));
  vec2 v=fract(tile),scale=vec2(freq,rows),gap=min(v,1.-v)/scale;
  if(id==2.)gap.x=min(gap.x,abs(v.x-.33)/freq);
  if(id==13.)gap.y=1.;
  float edge=min(gap.x,gap.y),detail=1.-smoothstep(13.,58.,l);
  float tex=texture2D(atlas,vec2(timber?0.:.5,.5)+.009+fract(p*.31)*.482).g;
  float shade=.77+.34*tex+.20*rand(floor(tile));
  if(timber){
   shade+=.064*sin(184.*p.y+1.61*sin(p.x*7.+p.y*5.));
   if(id!=10.&&length(vec2(gap.x-.077,gap.y-.11))<.023)shade*=.45;
  }
  if(id==6.)shade+=.11*cos(17.*p.y+1.7*sin(7.*p.x));
  if(id==14.){float d=abs(v.x-.5)+abs(v.y-.5);if(d<.39)base=mix(base,vec3(.85,.58,.23),d>.27?.83:.22);}
  if(id==15.)shade*=.72+.28*smoothstep(.02,.08,min(abs(v.x-v.y),abs(1.-v.x-v.y)));
  if(id==16.){edge=.3;shade=.87+.23*tex;}
  float cut=smoothstep(.003,.026,edge);
  base*=mix(1.,shade*(.57+.43*cut),detail);
  vec3 bevel=gap.x<gap.y?U*sign(v.x-.5):W*sign(v.y-.5);
  n=normalize(n+bevel*(1.-smoothstep(.007,.034,edge))*.36*detail);
  finish=id==13.||id==14.||id==6.?.62:id==11.||id==7.?.39:.08;
  base*=.91+.09*smoothstep(.0,.52,mod(vPos.y,5.));
 }

 float ndl=max(dot(n,uSun),0.),ndv=clamp(abs(dot(n,V)),0.,1.);
 float visibility=shadow(n,ndl),sun=clamp((uLight-.43)*1.65,0.,1.);
 float rough=metal>.5?.26:.84-finish;
 float realSun=ndl;
 ndl=.10+.34*smoothstep(.048,.215,ndl)+.24*smoothstep(.45,.66,ndl)+.32*ndl;
 
 vec3 h=normalize(uSun+V),env=reflect(-V,n);
 float sheen=pow(1.-ndv,4.),spec=pow(max(dot(h,n),0.),mix(110.,9.,rough));
 vec3 ambient=mix(vec3(.20,.20,.21),vec3(.54,.64,.78),n.y*.5+.5);
 vec3 direct=mix(vec3(1.16,.77,.42),vec3(1.04,.92,.74),sun);
 direct=mix(direct,vec3(1.42,.58,.29),uFire.w);
 vec3 radiance=(ambient*(.74+.26*sun)+visibility*ndl*direct*(.50+.5*sun))*ao;
 vec3 col=base*radiance;
 vec3 sky=mix(vec3(.13,.11,.10),vec3(.66,.77,.89),smoothstep(-.25,.68,env.y));
 col+=metal*sky*(.22+sheen*.36)+direct*spec*(metal*.94+.04)*visibility;
 col+=sheen*(.064+.07*max(dot(n,-uSun),0.));
 float rim=smoothstep(.62,.94,1.-ndv);
 if((mat<.5&&mat>-.5)||metal>.5||(mat>8.5&&mat<11.5)){
 col=mix(col,col*vec3(.87,.95,1.07)+vec3(.052,.061,.109),.61*(1.-ndl));
 col+=vec3(.9,.82,.68)*metal*.31*smoothstep(.935,.973,dot(n,h))*visibility;
 col=mix(col,vec3(.066,.079,.15),rim*.74);
 }else if(mat<4.5)col+=.036*vec3(.46,.7,1.)*(1.-realSun);
 col*=uLight;
 if(uLight<.79){float night=clamp((.79-uLight)*4.,0.,1.);col*=mix(vec3(1.),vec3(.67,.85,1.31),night);col+=vec3(.03,.045,.10)*night*(1.-ndv);}

 
 if(mat>7.5&&mat<8.5){
 float wrap=.30+.44*smoothstep(-.27,.15,dot(n,uSun))+.26*realSun;
 float keyLight=mix(wrap,smoothstep(.38,.62,wrap),.19);
 float blush=exp(-pow(abs(abs(vLocal.x)-.069)*35.,2.)-pow(abs(vLocal.y+.036)*42.,2.))*smoothstep(.042,.096,vLocal.z);
 float rim=pow(1.-max(0.,dot(n,normalize(uEye-vPos))),3.);
 col=base*(vec3(.68,.645,.675)+vec3(.54,.49,.445)*visibility*keyLight)*uLight+vec3(.043,.028,.022)*sheen;
 float softLight=smoothstep(-.55,.28,dot(n,uSun))*(1.-keyLight);
 col+=vec3(.077,.023,.016)*blush*uLight+vec3(.09,.068,.055)*rim*visibility;
 col+=base*vec3(.115,.048,.032)*softLight*visibility*uLight;
 }
 
 float d=length(vec3(abs(vPos.x-uFire.x)-9.7,vPos.y-1.96,vPos.z-uFire.y));
 float flame=1.+.12*sin(uFire.z*8.)+.08*sin(uFire.z*12.7);
 col+=vec3(1.,.43,.12)*flame*(base*.98+.19)/(1.+.75*d*d);
 if(vaultColor.g>.01){
 vec3 d1=vec3(abs(vPos.x)-8.26,vPos.y-2.59,mod(vPos.z,6.)-3.);
 vec3 d2=vPos-vec3(0.,2.16,-10.9);
 float light8=(.84+.08*sin(uFire.z*3.5))*(1.55/(1.+dot(d1,d1)*.88)+2.5/(1.+dot(d2,d2)));
 col=mix(col,col*vec3(.82,.84,.99),.76)+vaultColor*light8*(.23+.87*base);
 }
 if(mat>5.5&&mat<6.5)col=base;
 if(mat>6.5&&mat<7.5){
 float f=rand(floor(vPos.xz*14.)+floor(vPos.y*23.));
 if(f<.16)discard;
 col*=.69+.54*f;
 }
 if(mat>11.5){
 vec4 leaf=mat>16.5?texture2D(harvest17,vColor.xy):mat>15.5?texture2D(bloom8,vColor.xy):texture2D(garden,vColor.xy);
 vec3 f=leaf.rgb;
 if(mat>16.5){if(leaf.a<.39)discard;}else if(mat>15.5){if(max(f.r,max(f.g,f.b))<.18)discard;}else if(leaf.a<.33||max(f.g,max(f.r,f.b))-min(f.r,min(f.g,f.b))<.174||f.b>f.g+.22)discard;
 if(mat>15.5)f*=1.06;else if(mat>14.5)f=vec3(f.g*1.24+.16,f.r*.57+f.g*.24,f.b*.35);else if(mat>13.5)f=vec3(.18+f.g*.83,f.r*.45,f.b*.69+.1);
 else if(mat>12.5)f=mix(f.bgr*vec3(.6,.8,1.),vec3(.87,.96,1.02),smoothstep(.29,.67,f.g)*.95);
 // Warm light through the tips, cool ambient occlusion near the soil.
 float tip=1.-fract(vColor.y*(mat>16.5?4.:2.));
 float transmit=pow(max(dot(-V,uSun),0.),3.)*(.18+.42*tip);
 col=f*vColor.z*uLight*(vec3(.62,.69,.77)+visibility*direct*(.28+.17*tip+transmit));
 col+=vec3(.98,.74,.31)*transmit*visibility*tip*.19*uLight;
 }
 if(mat>.36&&mat<.38){
 vec2 v=vPos.xz;float t=uFire.z;
 float ripple=sin(4.9*v.y+1.67*t+.83*sin(v.x*2.2+t)+.81*sin(v.y*1.63+v.x*2.67));
 ripple=.72*ripple+.28*sin(2.1*v.x+v.y-t*.85);
 float glint=pow(.5+.5*ripple,17.)*(.56+.44*sin(v.x*2.7-t+v.y*.86));
 float fres=pow(1.-clamp(abs(V.y),0.,1.),2.);
 col=mix(base*(.83+ripple*.047),vec3(.44,.72,.92),fres*.67)*uLight;
 vec3 rippleNormal=normalize(vec3(.058*cos(4.9*v.y+t),1.,.07*sin(v.x*2.7+v.y*2.1-t)));
 float sunPath=pow(max(dot(reflect(-V,rippleNormal),uSun),0.),110.);
 col=mix(col,uFog*(.76+.17*ripple),fres*.54);
 col+=vec3(.06,.084,.09)*smoothstep(.38,.94,rippleNormal.z*8.+fres)*sun;
 col+=vec3(.48,.52,.49)*glint*(.32+sun*.63)+vec3(1.,.81,.54)*sunPath*sun;
 }
 if(mat>.40&&mat<.42){
  float cascade=sin(vPos.y*4.+uFire.z*15.+sin(vPos.x*11.));
  col=mix(col,vec3(.73,.92,.98),.38+.16*cascade);
 }
 if(mat>.3&&mat<.45){float shore=smoothstep(.66,.79,vColor.g);col+=vec3(.43,.51,.48)*shore*smoothstep(.42,.83,sin(vPos.x*3.1+uFire.z*1.8+sin(vPos.z*4.2)))*uLight;}
 if(uReef>.5){
 float depth9=clamp((l-2.)/25.,0.,.92);
 float beam9=pow(.5+.5*sin(vPos.x*1.3+vPos.z*1.67+uFire.z+sin(vPos.z*2.-uFire.z)),8.);
 col=mix(col*vec3(.67,.91,1.03)+vec3(.008,.105,.135)*beam9,vec3(.05,.38,.49),depth9);
 }
 float scatter=pow(max(0.,dot(-V,uSun)),6.)*sun;
 float ground=1.-smoothstep(0.,23.,vPos.y);
 float haze=1.-exp(-mix(.000127,.000258,ground)*l*l*mix(1.,.22,smoothstep(20.,42.,uEye.y-vPos.y)));
 if(uRange>0.)haze=.28*smoothstep(12.,190.,l)+.82*smoothstep(.14,1.,l/uRange);
 vec3 warmth=mix(vec3(1.,.53,.29),vec3(1.,.84,.56),sun);
 vec3 air=uFog+warmth*scatter*.23;
 if(uReef<.5&&vaultColor.g<.01){
 float edge=pow(1.-ndv,3.)*smoothstep(-.3,.46,dot(n,uSun))*visibility;
 col+=edge*warmth*(.13+.12*metal)*uLight;
 if(mat>11.5)col+=warmth*scatter*.13*vColor.z;
 col+=warmth*scatter*(.017+.13*haze);
 }
 col+=vec3(.042,.026,.009)*smoothstep(.57,.91,col.r)*sun;float veil=ground*warmth.r*smoothstep(9.,70.,l)*(.035+.105*(1.-sun))*uLight;
 col=mix(col,air,clamp(haze*.91+veil,0.,1.));
 col=max(vec3(0.),col);
 vec3 high=max(col-.68,vec3(0.));
 col=min(col,vec3(.68))+high/(1.+high*3.125);
 col=mix(vec3(dot(col,vec3(.22,.70,.08))),col,1.052);
 col+=(rand(gl_FragCoord.xy)-.5)*.008;
 float opacity=uRange>0.?1.-smoothstep(.74,1.,l/uRange):1.;
 gl_FragColor=vec4(col*opacity,opacity);
}
`);
const A={p:gl.getAttribLocation(prog,'aPos'),n:gl.getAttribLocation(prog,'aNormal'),c:gl.getAttribLocation(prog,'aColor'),m:gl.getAttribLocation(prog,'aMat')},U={};
['VP','Model','Tint','Eye','Sun','Range','Fog','Light','Pixel','Occlusion','SunVP','Fire'].forEach(k=>U[k]=gl.getUniformLocation(prog,'u'+k));
let atlasData=null;
const atlasImage=new Image;
atlasImage.onload=()=>{
 const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;let g=sheet.getContext('2d');g.drawImage(atlasImage,0,0,1024,1024);
 atlasData=g.getImageData(0,0,1024,1024).data;
 if(gpu){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}
};
atlasImage.src='@@assets/6.webp@@';
