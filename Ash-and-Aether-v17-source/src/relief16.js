// Hypsometric overview. Bake once, then crop in world space for panning.
// Ridges are cartographic shading, not a substitute for local elevation sampling.
let paper16;
function relief16(){
 if(paper16)return paper16;
 let {w,h,d,field:f,region}=coast16,cv=document.createElement('canvas');cv.width=w;cv.height=h;
 let g=cv.getContext('2d'),im=g.createImageData(w,h),pix=im.data,ht=new Float32Array(d.length);
 function sat(t){return Math.min(1,Math.max(0,t))}
 const palette=[
 [[66,121,96],[144,161,97],[182,145,99],[211,194,155],[246,242,219]],
 [[95,145,134],[123,153,143],[142,155,153],[203,218,213],[248,253,249]],
 [[40,114,94],[95,151,95],[167,163,98],[200,173,130],[241,239,214]],
 [[125,139,92],[183,158,98],[183,124,79],[167,146,124],[246,225,197]],
 [[174,150,91],[210,171,106],[202,142,78],[179,127,87],[246,222,177]]
 ];
 for(let i=0;i<d.length;i++){
  let x=i%w,y=i/w|0,q=d[i],R,G,B;
  let a=f(x/95,y/95),b=f(x/29,y/29),c=f(x/11,y/11),s=f(x/4,y/4),n=f(x,y);
  if(q<0){
   let deep=sat(-q/620),shallow=Math.exp(q/87),light=7*a+4*b+2*c+1.2*s+3*n;
   let band=-q+3*b+2*n;if(Math.abs(band-38)<4||Math.abs(band-95)<4||Math.abs(band-175)<4)light+=10;
   R=21-8*deep+28*shallow+light*.56;G=77-32*deep+92*shallow+light;B=100-31*deep+67*shallow+light;
   if(q>-6){R=162;G=209;B=184}
  }else{
   let u=x*.018+c*.16+s*.07,v=y*.021+b*.4+s*.05;
   let peak=1-Math.abs(f(u,v)+.34*c+.16*s+.085*n);
   let z=(.24+.18*a+.16*b+.11*c+.07*s+.035*n+.65*Math.pow(Math.max(0,peak),4))*sat(q/175);
   ht[i]=z;
   let slope=(ht[i-1]+ht[i-w]-2*z)*158;
   let light=Math.max(-65,Math.min(64,slope))+n*7;
   let r=region[i]-1,t=sat(z)*3.998,j=t|0,k=t-j,l=palette[r];
   function color(ch){let lo=l[j][ch]+(l[j+1][ch]-l[j][ch])*k;
    if(!r){let arid=sat((670-x)/170+a*.5+c*.14);lo+=(palette[4][j][ch]*(1-k)+palette[4][j+1][ch]*k-lo)*arid}
    return lo+light}
   R=color(0);G=color(1);B=color(2);
   let sand=sat(1-q/42);R+=(242-R)*sand;G+=(217-G)*sand;B+=(157-B)*sand;
  }
  let j=i*4;pix[j]=R;pix[j+1]=G;pix[j+2]=B;pix[j+3]=255
 }
 g.putImageData(im,0,0);return paper16=cv
}
function surface16(g,a){
 let k=a.zoom,{w,h,S}=coast16;
 g.fillStyle='#102f46';g.fillRect(0,0,1100,700);
 let c=relief16();a.terrain={c};
 g.drawImage(c,550-(a.x+w*S/2+S/2)*k,350-(a.z+h*S/2+S/2)*k,w*S*k,h*S*k);
 if(k<.36||a.sea){
  let step=k<.15?1000:500;
  g.lineWidth=1;g.strokeStyle='rgba(187,225,217,.115)';g.beginPath();
  for(let u=(550-a.x*k)%(step*k);u<1100;u+=step*k){g.moveTo(u,0);g.lineTo(u,700)}
  for(let v=(350-a.z*k)%(step*k);v<700;v+=step*k){g.moveTo(0,v);g.lineTo(1100,v)}
  g.stroke()
 }else{
  // Keep a border of cached tiles during close inspection.
  let level=k<.75?12:k<1.45?7:k<2.5?3:k<4.9?2:1,N=48,M=N*level,cache=a.tiles??=new Map();
  let left=Math.floor((a.x-550/k)/M),top=Math.floor((a.z-350/k)/M);
  for(let j=top;j*M<a.z+350/k;j++)for(let i=left;i*M<a.x+550/k;i++){
   let key=i+'/'+j+'/'+level,t=cache.get(key);
   if(!t){
    if(a.panning)continue;
    t=document.createElement('canvas');t.width=t.height=N;
    let b=t.getContext('2d'),im=b.createImageData(N,N),p=im.data;
    for(let v=0;v<N;v++)for(let u=0;u<N;u++){
     let x=i*M+(u+.5)*level,z=j*M+(v+.5)*level,d=shore9(x,z),l=height(x,z),rd=onRoad10(x,z),pos=4*(u+N*v);
     let color=rd?[220,184,123]:d<-85?[19,63,86]:d<0?[40,120,139]:d<7?[210,189,135]:l>52?[214,222,213]:l>23?[148,146,123]:l>9?[127,148,100]:[73,117,91];
     let shade=rd||d<0?0:clamp((height(x+level,z+level)-l)*9,-39,39);
     for(let q=0;q<3;q++)p[pos+q]=color[q]+shade;p[pos+3]=255
    }
    b.putImageData(im,0,0);cache.set(key,t);if(cache.size>160)cache.delete(cache.keys().next().value)
   }
   let X=550+(i*M-a.x)*k,Y=350+(j*M-a.z)*k;
   g.drawImage(t,Math.floor(X),Math.floor(Y),Math.ceil(X+M*k)-Math.floor(X),Math.ceil(Y+M*k)-Math.floor(Y))
  }
 }
}
