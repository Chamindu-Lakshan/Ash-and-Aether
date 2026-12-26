// Software rendering uses a reciprocal depth buffer and perspective-correct world-space materials.
let framePixels,depth,pixels;
const triV=new Float64Array(15), clipped=new Float64Array(20);
function raster(v,i,j,k,r,g,b,mat,strength){
 let surface=mat<=-20?grain193(-20-mat):null;let W=framePixels.width,H=framePixels.height,za=1/v[i+2],zb=1/v[j+2],zc=1/v[k+2],
 ax=(v[i]*za+1)*W*.5,ay=(1-v[i+1]*za)*H*.5,bx=(v[j]*zb+1)*W*.5,by=(1-v[j+1]*zb)*H*.5,cx=(v[k]*zc+1)*W*.5,cy=(1-v[k+1]*zc)*H*.5;
 let left=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),right=Math.min(W-1,Math.floor(Math.max(ax,bx,cx))),top=Math.max(0,Math.ceil(Math.min(ay,by,cy))),bottom=Math.min(H-1,Math.floor(Math.max(ay,by,cy)));
 if(left>right||top>bottom)return;
 let det=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(Math.abs(det)<(mat>=8?.005:.24))return;
 let ux=(by-cy)/det,uy=(cx-bx)/det,vx=(cy-ay)/det,vy=(ax-cx)/det;
 let ua=v[i+3]*za,ub=v[j+3]*zb,uc=v[k+3]*zc,va=v[i+4]*za,vb=v[j+4]*zb,vc=v[k+4]*zc;
 let tile=((mat-1)&1)*512+(((mat-1)>>1)&1)*524288,tex=mat>0&&mat<=4&&atlasData&&strength>.03;
 let base=1-(mat===1?.56:mat===2?.8:.73)*strength,factor=(mat===1?.00478:mat===2?.00521:.00568)*strength;
 for(let y=top;y<=bottom;y++){
 let xlo=left,xhi=right;
 if(right-left>15){
 let e=(y-ay)/(by-ay),f=(y-ay)/(cy-ay),g1=(y-by)/(cy-by),mn=right,mx=left;
 if(e>=0&&e<=1){let x=ax+(bx-ax)*e;mn=Math.min(mn,x);mx=Math.max(mx,x)}
 if(f>=0&&f<=1){let x=ax+(cx-ax)*f;mn=Math.min(mn,x);mx=Math.max(mx,x)}
 if(g1>=0&&g1<=1){let x=bx+(cx-bx)*g1;mn=Math.min(mn,x);mx=Math.max(mx,x)}
 xlo=Math.max(left,Math.ceil(mn));xhi=Math.min(right,Math.floor(mx))
 }
 let u=(xlo-cx)*ux+(y-cy)*uy,t=(xlo-cx)*vx+(y-cy)*vy,idx=y*W+xlo;
 for(let x=xlo;x<=xhi;x++,idx++,u+=ux,t+=vx){
 let q=1-u-t;if(u<-.00001||t<-.00001||q<-.00001)continue;
 let z=u*za+t*zb+q*zc;if(z<=depth[idx])continue;
 let off=idx*4;
 if(mat>.40&&mat<.42){
 let a=57+28*Math.sin((u*va+t*vb+q*vc)/z*.025-worldTime*15);
 pixels[off]=r+a;pixels[off+1]=g+a;pixels[off+2]=b+a;pixels[off+3]=255;depth[idx]=z;continue
 }
 if(mat>.365&&mat<.375){
 let U=(u*ua+t*ub+q*uc)/z,V=(u*va+t*vb+q*vc)/z,T=worldTime;
 let wave=.5+.5*Math.sin(4.3*V+1.4*T+.81*Math.sin(U*2.1+1.9*T)+.61*Math.sin(2*V+U*3.5));
 let shine=wave**14*(.57+.43*Math.sin(U*2.7-T+V*.8)),s=.81+wave*.18;
 pixels[off]=r*s+shine*114;pixels[off+1]=g*s+shine*95;pixels[off+2]=b*s+shine*81;pixels[off+3]=255;depth[idx]=z;continue
 }
 if(mat===-1){
 let x=(u*ua+t*ub+q*uc)/z,y=(u*va+t*vb+q*vc)/z;
 let a=smooth(clamp((1-x*x-y*y)*2.5,0,1));
 pixels[off]*=1-.48*a;pixels[off+1]*=1-.4*a;pixels[off+2]*=1-.24*a;continue
 }
 if(mat>11){
 let sheet8=mat>=17?cropPixels17:mat>=16?floraPixels:leafPixels;if(!sheet8)continue;
 let ix=((u*ua+t*ub+q*uc)/z)|0,iy=((u*va+t*vb+q*vc)/z)|0,o=(ix+iy*1024)*4;
 let R=sheet8[o],G=sheet8[o+1],B=sheet8[o+2];
 if(mat>=17?sheet8[o+3]<99:mat>=16?Math.max(R,G,B)<46:sheet8[o+3]<85||Math.max(R,G,B)-Math.min(R,G,B)<45||B>G+56)continue; if(mat===15){let n=R;R=G*1.24+41;G=n*.57+G*.24;B*=.35}
 if(mat===14){let v=R;R=46+G*.83;G=v*.45;B=B*.69+25}
 if(mat===13){let v=clamp((G-74)/95,0,.94);let old=R;R=mix(B*.6,222,v);G=mix(G*.8,245,v);B=mix(old,255,v)}
 pixels[off]=R*r+g*softFog[0];pixels[off+1]=G*r+g*softFog[1];pixels[off+2]=B*r*1.08+g*softFog[2];pixels[off+3]=255;depth[idx]=z;continue
 }
 depth[idx]=z;
 if(surface){let xx=Math.floor((u*ua+t*ub+q*uc)/z*.39)&255,yy=Math.floor((u*va+t*vb+q*vc)/z*.39)&255;
 let gain=1+(surface[xx+256*yy]/129-1)*strength;pixels[off]=r*gain;pixels[off+1]=g*gain;pixels[off+2]=b*gain
 }else if(mat===8&&dermal){
 let ix=((u*ua+t*ub+q*uc)/z)|0,iy=((u*va+t*vb+q*vc)/z)|0,o=(ix+iy*2048)*4;
 pixels[off]=r*mix(.61,dermal[o]/255,strength);pixels[off+1]=g*mix(.38,dermal[o+1]/255,strength);pixels[off+2]=b*mix(.26,dermal[o+2]/255,strength);
 }else if(gearData&&(mat===5||mat>8)){
 let ix=((u*ua+t*ub+q*uc)/z)|0,iy=((u*va+t*vb+q*vc)/z)|0,section=mat===5?0:mat-8;
 let o=(8+((ix&511)*496>>9)+(section%2)*512+(8+((iy&511)*496>>9)+(section>1?512:0))*1024)*4;
 let tone=(section===0?gearData[o+1]:section===2?gearData[o]:.56*gearData[o]+.32*gearData[o+1]+.12*gearData[o+2])/255;
 let gain=section===0?.79+tone*.68:section===3?.47+tone*2.4:.64+tone*1.14;
 pixels[off]=r*gain;pixels[off+1]=g*gain;pixels[off+2]=b*gain
 }else if(tex){
 let X=(u*ua+t*ub+q*uc)/z,Y=(u*va+t*vb+q*vc)/z,tx=Math.floor(X)&511,ty=Math.floor(Y)&511,shadow=1;
 if(mat<3&&shadeMap){let sc=mat===1?133:147,px=(384+8*(X/sc-shadeX))|0,pz=(384+8*(Y/sc-shadeZ))|0;if(px>2&&pz>2&&px<766&&pz<766)shadow=shadeMap[(px+pz*768)*4]/255}
 let tOff=(tile+4+((tx*504)>>9)+(4+((ty*504)>>9))*1024)*4;
 if(mat===1){
 let sample=atlasData[tOff+1]/255,gray=.63+.57*sample;
 let shade=shadow*gray;
 pixels[off]=r*shade;pixels[off+1]=g*shade;pixels[off+2]=b*shade;pixels[off+3]=255;continue
 }
 if(mat===2&&b>168&&b>r){
 let q=base+atlasData[tOff+1]*factor;pixels[off]=r*shadow*q;pixels[off+1]=g*shadow*q;pixels[off+2]=b*shadow*q;pixels[off+3]=255;continue
 }
 pixels[off]=r*shadow*(base+atlasData[tOff]*factor);pixels[off+1]=g*shadow*(base+atlasData[tOff+1]*factor);pixels[off+2]=b*shadow*(base+atlasData[tOff+2]*factor);
 }else{pixels[off]=r;pixels[off+1]=g;pixels[off+2]=b}
 pixels[off+3]=255;
 }}}
function softwareDraw(m,mat,tint,first11=0,last11=m.data.length){
 let a=m.data,M=mat===I?vp:mul(vp,mat),v=triV;
 let halfW=canvas.width*.5,halfH=canvas.height*.5;
 for(let i=first11;i<last11;i+=30){
 let z0=M[3]*a[i]+M[7]*a[i+1]+M[11]*a[i+2]+M[15];
 if(!m.farH&&mat===I&&(z0< -10||z0>(m.location&&rangeH?200:m.court192||reel17?.f.city19||reel17?.f.palace?185:94)))continue;
 if(!m.farH&&mat===I){let xx=M[0]*a[i]+M[4]*a[i+1]+M[8]*a[i+2]+M[12];if(Math.abs(xx)>z0+18)continue}
 let typ=m===shadowMesh?-1:a[i+9], scale=typ===1?133:typ===2?147:164,mask=31,out=0;
 for(let j=0;j<3;j++){
 let s=i+j*10,p=j*5,x=a[s],y=a[s+1],z=a[s+2];
 if(typ>11||typ>3.1&&typ<3.3){
 let tip=typ>=17?1-a[s+7]*4%1:typ>11?1-a[s+7]*2%1:0;
 let drift=(.14*Math.sin(worldTime*1.57-.4*x-.26*z)+.078*Math.sin(.84*worldTime-.14*x))*(tip*.65+(a[s+7]<.5||typ<4?.42:0));
 if(typ>=17)drift*=tip*tip*.45;x+=drift;z+=drift*.37
 }
 let w=j?M[3]*x+M[7]*y+M[11]*z+M[15]:z0;
 let X=M[0]*x+M[4]*y+M[8]*z+M[12],Y=M[1]*x+M[5]*y+M[9]*z+M[13];
 mask&=(w<.09?1:0)|(X<-w?2:0)|(X>w?4:0)|(Y<-w?8:0)|(Y>w?16:0);
 if(w<.09)out++;
 v[p]=X;v[p+1]=Y;v[p+2]=w;v[p+3]=(Math.abs(a[i+4])>.65||Math.abs(a[i+3])<.65?x:z)*scale;v[p+4]=(Math.abs(a[i+4])>.65?z:-y)*scale;
 if(typ===-1||typ>.365&&typ<.375){v[p+3]=x;v[p+4]=z}else if(typ>11){v[p+3]=a[s+6]*1024;v[p+4]=a[s+7]*1024}else if(typ===8){v[p+3]=a[s+6]*2048;v[p+4]=a[s+7]*3072}
 else if(typ===5||typ>8){let rate=512*(typ===5?1.86:typ===11?2.72:3.18);v[p+3]=(x+.36*z+.54)*rate;v[p+4]=(-y+.25*z+.54)*rate}
 }
 if(mask)continue;
 // Reject projected triangles too small to touch any sample before shading.
 if(!out&&mat!==I&&z0>3){
 let x0=v[0]/v[2],x1=v[5]/v[7],x2=v[10]/v[12],w=halfW;
 if(Math.ceil(Math.min(x0,x1,x2)*w+w)>Math.floor(Math.max(x0,x1,x2)*w+w))continue;
 let y0=v[1]/v[2],y1=v[6]/v[7],y2=v[11]/v[12],h=halfH;
 if(Math.ceil(h-Math.max(y0,y1,y2)*h)>Math.floor(h-Math.min(y0,y1,y2)*h))continue
 }
 let nx=a[i+3],ny=a[i+4],nz=a[i+5],X=mat[0]*nx+mat[4]*ny+mat[8]*nz,Y=mat[1]*nx+mat[5]*ny+mat[9]*nz,Z=mat[2]*nx+mat[6]*ny+mat[10]*nz;
 if(mat!==I){let norm=1/(Math.sqrt(X*X+Y*Y+Z*Z)||1);X*=norm;Y*=norm;Z*=norm}let sun=Math.max(0,.72*X+.59*Y+.36*Z), l=(v[2]+v[7]+v[12])/3, f=rangeH?Math.min(1,.2*smooth(clamp((l-12)/178,0,1))+.8*smooth(clamp((l/rangeH-.14)/.86,0,1))):smooth(clamp((l-5)/(m.court192||reel17?.f.palace||reel17?.f.city19?235:96),0,1))*.93,lit=255*softLight*(1-f),shine=0;
 sun=.10+.34*smooth(clamp((sun-.048)/.167,0,1))+.24*smooth(clamp((sun-.45)/.21,0,1))+.32*sun;
 if(typ===5){let h=X*(.72+Math.sin(yaw))+Y*(.59+pitch)+Z*(.36+Math.cos(yaw));shine=lit*(.037+.45*Math.pow(clamp(h*.61,0,1),20))}
 let r=a[i+6]*tint[0],g=a[i+7]*tint[1],b=a[i+8]*tint[2];
 if(typ==6){r*=255;g*=255;b*=255}else{
 r=r*(.42+Y*.13+sun*.88)*lit+shine+softFog[0]*255*f;
 g=g*(.48+Y*.13+sun*.72)*lit+shine+softFog[1]*255*f;
 b=b*(.58+Y*.13+sun*.51)*lit+shine+softFog[2]*255*f}
 if(P.ex==='reef'&&typ!==6){
 let water=clamp((l-2)/25,0,.92),u=.5+.5*Math.sin(a[i]*1.33+a[i+2]*1.67+worldTime+Math.sin(a[i+2]*2-worldTime));
 r=mix(r*.67,13,water);g=mix(g*.91+u**8*27,96,water);b=mix(b*1.03+u**8*33,123,water)
 }
 if(P.vault&&mat===I&&typ>0&&typ<6){
 let x=a[i],y=a[i+1],z=a[i+2],h=vaults8[P.vault.id].glow;
 let d1=(Math.abs(x)-8.26)**2+(y-2.59)**2+((z+60)%6-3)**2;
 let d2=x*x+(y-2.16)**2+(z+10.9)**2;
 let light=118/(1+.78*d1)+175/(1+d2);
 r=r*.82+light*h[0];g=g*.89+light*h[1];b=b*.98+light*h[2]
 }
 let strength=clamp((62-l)/33,0,1);
 if(typ>11){r=a[i+8]*softLight*(1-f)*1.09;g=255*f;}
 if(typ===8){
 let value=softLight*255*(.85+.17*smooth(clamp((sun-.045)/.236,0,1))+.075*sun);r=tint[0]*value;g=tint[1]*value;b=tint[2]*value;strength=a[i+8]
 }
 if(!out)raster(v,0,5,10,r,g,b,typ>3.1&&typ<3.3?3:typ,strength);
 else{
 let n=0;for(let j=0;j<15;j+=5){let k=(j+5)%15;if(v[j+2]>=.09){for(let h=0;h<5;h++)clipped[n++]=v[j+h]}
 if((v[j+2]<.09)!==(v[k+2]<.09)){let f=(.09-v[j+2])/(v[k+2]-v[j+2]);for(let h=0;h<5;h++)clipped[n++]=mix(v[j+h],v[k+h],f)}}
 raster(clipped,0,5,10,r,g,b,typ,strength);if(n===20)raster(clipped,0,10,15,r,g,b,typ,strength)
 }
 }}
