function render(){if(started&&!studio6())updateSeason8();
 let inMotion=Math.abs(velX)+Math.abs(velZ)>.04||!!drag||Math.abs(vy)>.1||dodgeT>0||!!lockId&&!!focus&&Math.abs(angleDiff(playerYaw+PI,yaw))>.005;
 if(inMotion)movingAt=performance.now();
 let low=soft&&started&&!closeup&&modal!=='creation'&&(performance.now()-movingAt<250);
 if(low!==fastMode){fastMode=low;resize()}
 let w=canvas.width,h=canvas.height,hell=P.realm==='abyss',sun=P.vault?.35:Math.max(.045,skyState8().sun);
 let elevated10=riding10()&&!studio6()&&!closeup;let d=(camDistance+framing12*1.5+(elevated10?(P.road.trip?4.1:airborne11()?5.3:2.5):0))*Math.cos(pitch),shakeX=Math.sin(worldTime*157)*shake*settings11.shake;
 let aim=[P.x,py+1.64*physique(P,true).s+shakeX+(elevated10?(airborne11()?.52:.16):0),P.z];
 let ss=Math.sin(yaw),cc=Math.cos(yaw);
 for(let i=.6;i<d;i+=.23){if(!airborne11()&&!P.walk19&&blocked(P.x+ss*i,P.z+cc*i,.15)||mountainZone9(P.x,P.z)&&height(P.x+ss*i,P.z+cc*i)>py+1.37+Math.tan(pitch)*i){d=Math.max(.8,i-.35);break}}
 if(started)bakeSun();let x=P.x+ss*d,z=P.z+cc*d;
 eye=[x,Math.max(py+1.85+(elevated10?(airborne11()?.75:.55):0)+Math.tan(pitch)*d,inSeat192(region192())||inKeep191(P.x,P.z)&&city191()?py+.75:height(x,z)+.95),z];if(inSeat192(region192())||house192()||city191()&&(lotAt191()||inKeep191()))eye[1]=Math.min(eye[1],py+2.82);
 if(city191()&&P.lift191&&P.z<-189&&!inKeep191()&&!lotAt191()&&!closeup&&!studio6()){
  let reach=Math.min(3.55,d);
  for(let i=.9;i<reach;i+=.22)if(Math.abs(support191(P.x+ss*i,P.z+cc*i,P.lift191)-P.lift191)>1.4){reach=Math.max(1.26,i-.28);break}
  eye=[P.x+ss*reach,py+2.19+Math.max(-.31,Math.tan(pitch)*reach),P.z+cc*reach]
 }
 if(P.walk19&&!studio6()&&!closeup){
  const q=palaceAt182();
  if(q&&Math.abs(P.x-q.x)>30&&Math.abs(P.z-q.z)>22&&P.walk19<9){
   const len=1.65;eye=[P.x+ss*len,py+2.07+Math.tan(pitch)*.85,P.z+cc*len]
  }
 }
 let preview=studio6();
 if(closeup)setPortraitCamera(w,h,aim);else if(!preview&&d>2.4){let n=(w/h>.85?.53:.25);aim[0]+=cc*n;aim[2]-=ss*n;eye[0]+=cc*n;eye[2]-=ss*n}if(preview){eye=portrait?[0,1.66,Math.max(.77,.57*h/w)]:[0,1.34,Math.max(2.57,1.97*h/w)];aim=[0,portrait?1.62:.963,0];
 let factor=physique(P,true).s;
 if(!portrait&&lab7.clip==='Jump'){eye[2]*=1.53;eye[1]+=1;aim[1]+= .58}
 if(!portrait&&lab7.clip==='Strike')eye[2]=Math.max(4.54,4.96*h/w);
 if(portrait){aim[1]+=previewHeight7();eye[1]+=previewHeight7()}
 eye=eye.map(v=>v*factor);aim=aim.map(v=>v*factor)}
 let threshold=land9()&&!riding10()&&place9()?.id!=null?buildings9[place9().id].find(q=>Math.abs(q.x-P.x)<1.48&&Math.abs(q.doorZ-P.z)<3.45):null;
 if((P.room||threshold)&&!closeup&&!preview){
 let b=room9()||threshold,distCam=2.52;
 for(let t=.1;t<=2.52;t+=.09){
 let u=P.x+ss*t-b.x,v=P.z+cc*t-b.z;
 if(v>3.64&&Math.abs(u)<.85&&Math.abs(py)<.3&&cc>0)continue;
 if(Math.abs(u)>3.91||v< -3.64||v>3.64&&v<4.38&&Math.abs(u)>.85||v>3.64&&P.room&&Math.abs(py)>.4||u>2.11&&P.x-b.x>2.1&&Math.abs(v)<2.12&&support15(b,b.x+u,b.z+v,py)<py-1){distCam=Math.max(.26,t-.12);break}
 }
 let first=distCam<.88;
 aim=[P.x-ss*(first?1:0),py+1.35-(first?.24:0),P.z-cc*(first?1:0)];
 let nextEye=[P.x+ss*distCam,py+1.68+clamp(Math.tan(pitch)*distCam,-.32,.63),P.z+cc*distCam];
 let blend=P.room?1:smooth(clamp((3.45-Math.abs(b.doorZ-P.z))/2.7,0,1))*smooth(clamp((1.48-Math.abs(b.x-P.x))/.75,0,1));
 eye=lerp7(eye,nextEye,blend)
 }
 if(scene12){
 let s=scene12,u=s.t/s.duration;eye=[P.x+.58-u*.92,py+1.58, P.z+Math.max(s.gesture?2.8:2.06-.43*u,1.52*h/w)];aim=[P.x,py+1.36,P.z];if(s.sit||s.gesture)[eye,aim]=pairCamera15(s);ss=0;cc=1
 }
 if(!preview&&!scene12&&!closeup&&(reel17||work10?.a.field!=null)){
  [eye,aim]=lens17(eye,aim);let a=Math.atan2(eye[0]-aim[0],eye[2]-aim[2]);ss=Math.sin(a);cc=Math.cos(a)
 }
 rangeH=reachH();
 vp=mul(perspective(w/h),view(eye,aim));
 let climate=skyState8();softLight=preview?.98:P.vault?.72:hell?.82:(.52+.58*sun)*(climate.rain?.82:1);
 softFog=P.ex==='reef'?[.05,.38,.51]:underground9()?[.12,.1,.18]:P.vault?[.13,.16,.22]:hell?[.53,.23,.16]:lerp7([.074,.115,.24],climate.rain?[.47,.63,.69]:[.75,.846,.94],climate.twilight);
 if(P.ex)softLight=P.ex==='reef'?.94:underground9()?.82:Math.max(.69,softLight);let sky=$('sky'),hor=.5-(eye[1]-aim[1])/(Math.hypot(eye[0]-aim[0],eye[2]-aim[2])||1)*.984;
 sky.style.backgroundPosition=(-yaw/TAU*innerHeight*6-innerHeight*.33)+'px '+Math.round(clamp(hor-.85,-.20,0)*innerHeight)+'px';
 sky.style.filter=hell?'sepia(1) saturate(5) hue-rotate(319deg) brightness(.65)':'brightness('+(.28+sun*.79)+')';sky8(sky,sun);$('night8').style.backgroundPosition=Math.round(-yaw/TAU*innerHeight*6-innerHeight*1.51)+'px '+Math.round(clamp(hor-.662,-.2,0)*innerHeight)+'px';
 if(inSeat192(region192()))softLight=P.lift191<0?.63:.87;if(city191()&&!preview){if(inKeep191()&&P.lift191<-.5){softLight=.59;softFog=[.1,.115,.17]}else softLight=inKeep191()?.83:softLight*.91}if(P.room)softLight=Math.max(softLight,P.room.floor<0?.85:1.0);if(scene12)softLight=scene12.lighting==="amber"?1.14:1.01;
 if(soft){
 if(!framePixels||framePixels.width!==w||framePixels.height!==h){framePixels=ctx.createImageData(w,h);pixels=framePixels.data;depth=new Float32Array(w*h)}
 pixels.fill(0);depth.fill(0);
 }else{
 gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(prog);
 for(let a of Object.values(A))gl.enableVertexAttribArray(a);
 gl.uniform1i(gl.getUniformLocation(prog,'shade'),1);gl.uniform2f(gl.getUniformLocation(prog,'center'),shadeX,shadeZ);gl.uniformMatrix4fv(U.VP,false,vp);gl.uniform3fv(U.Eye,eye);gl.uniform3fv(U.Fog,softFog);gl.uniform1f(U.Range,rangeH);gl.uniform3fv(U.Sun,unit([.72,.59,.36]));gl.uniform1f(U.Light,softLight);gl.uniform1f(gl.getUniformLocation(prog,'uReef'),P.ex==='reef'&&!preview?1:0)
 }
 if(preview){
 let dummy={...P,x:0,z:0,hit:0,stride:0};let orig=py;let prev=[playerYaw,velX,velZ,dodgeT,vy,swing,casting,landing];py=previewHeight7()*physique(P,true).s;
 playerYaw=spin+.095*Math.sin(worldTime*.67);velX=velZ=vy=dodgeT=casting=landing=0;swing=null;
 drawHuman(dummy,true);py=orig;[playerYaw,velX,velZ,dodgeT,vy,swing,casting,landing]=prev
 }else{
 let stamp=[Math.floor(worldTime*(low12?1:quality==='Performance'?3:7)),w,h,P.realm,...eye.map(v=>v.toFixed(3)),...aim.map(v=>v.toFixed(3)),sun.toFixed(2)].join('/');
 if(soft&&!fastMode&&worldCache===stamp){pixels.set(worldColor);depth.set(worldDepth)}
 else{
 let terrainQueue11=[],nearH=new Set();
 for(let [key,c] of chunks){let [cx,cz]=key.split(',').map(Number),dx=cx*SIZE+24-eye[0],dz=cz*SIZE+24-eye[2];
 if(P.ex){draw(c.mesh);continue}if(P.room&&Math.abs(cx*SIZE+24-P.x)<31&&Math.abs(cz*SIZE+24-P.z)<31){draw(c.mesh);continue}if(c.royal191&&Math.hypot(dx,dz)<143){c.mesh.court192=true;c.mesh.location=[cx*48+24,cz*48+24];nearH.add(key);terrainQueue11.push({mesh:c.mesh,d:dx*dx+dz*dz});continue}if(c.precinct&&Math.hypot(P.x-c.precinct.x,P.z-c.precinct.z)<84){c.mesh.location=[c.precinct.x,c.precinct.z];nearH.add(key);terrainQueue11.push({mesh:c.mesh,d:dx*dx+dz*dz});continue}if(reel17?.f.city19||reel17?.f.palace){if(Math.hypot(dx,dz)>176)continue}else if(Math.hypot(dx,dz)>(low12?83:soft?98:130)||dx*ss+dz*cc>38||Math.abs(dx*cc-dz*ss)>42+Math.max(0,-dx*ss-dz*cc)*.55*w/h)continue;c.mesh.location=[cx*SIZE+24,cz*SIZE+24];nearH.add(key);terrainQueue11.push({mesh:c.mesh,d:dx*dx+dz*dz})}
 for(let c of terrainQueue11.sort((a,b)=>a.d-b.d))draw(c.mesh)
 horizonH(nearH);
 if(soft&&!fastMode){worldColor=pixels.slice();worldDepth=depth.slice();worldCache=stamp}
 }
 drawRooms15();if(scene12?.gesture||scene12?.sit){pair15(scene12)}else if(scene12){
 let a=scene12.a;playerYaw=1.06+.04*Math.sin(worldTime);
 drawHuman(scene12.hero??={...P,x:P.x-.43,dir:playerYaw,stride:0},true);
 drawHuman(scene12.partner??={...a,x:P.x+.43,z:P.z,dir:-1.06,moving:false,hit:0});
 }else{
 drawField12();drawFields17();let nearTown=townNear(P.x,P.z);
 for(let a of [...actors,P]){
 if(atEast191(a))continue;if(a!==P&&a.house15!=null&&!sameRoom15(a))continue;
 if(P.room&&a!==P&&a.house15==null&&(!threshold||P.room.floor||dist(a,P)>16||building15(a.x,a.z)))continue;if(closeup&&a!==closeup.person&&dist(closeup.person,a)<1.56)continue;let dd=dist(a,P);if(a.away||a.dead>0||dd>(low12?26:soft?34:49)||Math.abs((a.x-eye[0])*cc-(a.z-eye[2])*ss)>2+Math.max(0,(eye[0]-a.x)*ss+(eye[2]-a.z)*cc)*.53*w/h||(a.x-eye[0])*ss+(a.z-eye[2])*cc>3)continue;
 let y=a===P?floorY15():a.y15??height(a.x,a.z),ox=a.x,oz=a.z;
 let base=nearTown&&Math.abs(ox-nearTown.x)<13&&Math.abs(oz-nearTown.z)<11?.083:.024;
 draw(shadowMesh,model(ox-.71,y+base+.003,oz-.39,-.46,1.11,1,.29),[.94,.95,1.04]);draw(shadowMesh,model(ox,y+base+.005,oz,0,.386,1,.26),[.58,.57,.61]);
 if(a===P){if((P.room||city191()||region192())&&Math.hypot(eye[0]-P.x,eye[2]-P.z)<.88&&!closeup)continue;if(!P.road.trip||closeup)drawHuman(P,true);continue}
 if(a.kind==='relic')draw(ringMesh,model(ox,y+.81+.19*Math.sin(worldTime*2),oz,0,1.27,1,1.27),[.33,1.3,3]);else if(a.kind==='dummy')draw(dummyMesh,model(ox,y,oz,0));
 else if(a.kind==='resource')draw(oreMesh,model(ox,y,oz,0));
 else if(a.marine){danger8(a);monster9(a)}else if(a.form){danger8(a);if(a.form==='widow')spider8(a,y+base);else mammal8(a,y+base)}else if(a.species==='beast')wolf(a,y+base);
 else if(a.kind==='npc'&&!a.family14&&dd>(soft?10:23)&&!closeup)crowd11(a,y);else drawHuman(a);
 if(a.wind>0||focus===a)draw(ringMesh,model(ox,y+.13,oz,0,1.04,1,1.04),a.wind>0?[1,.19,.07]:[.88,.81,.54])
 }
 }
 if(!scene12&&!inSeat192(region192())&&!house192()&&!(city191()&&(inKeep191()||lotAt191())))worldEffects();for(let f of fx){let r=f.r*(1-f.t*1.65);draw(ringMesh,model(f.x,height(f.x,f.z)+.16,f.z,0,r,1,r),f.color)}
 for(let s of shots)if(s.fire11)draw(rig.spark,model(s.x,s.y,s.z,0,3,3,3),[2,.41,.07]);else draw(rig.arrow,pose(I,s.x,s.y,s.z,-Math.atan2(s.vy,s.spd),s.dir),P.kit.rune?aura6():P.classId==='Arcanist'?[.21,.95,1]:[1,.83,.46]);
 for(let s of sparks)draw(rig.spark,model(s.x,s.y,s.z,s.vx),s.tint);
 }
 if(soft){
 const stride=canvas.width;
 for(let i=stride+1;i<depth.length-stride-1;i++){
 let p=depth[i];if(p<.04)continue;
 let a=Math.min(depth[i-1],depth[i+1],depth[i-stride],depth[i+stride]);
 if(a<p*.953&&p-a>.003){
 let k=i*4,g=p>.14?.70:.86;
 pixels[k]=pixels[k]*g+8;pixels[k+1]=pixels[k+1]*g+10;pixels[k+2]=pixels[k+2]*g+17
 }
 }
 if(!preview&&(land9()&&!P.room||P.ex==='port'||P.ex==='deck')){
  let warm=(1-sun)*climate.twilight*.27;
  for(let j=0;j<depth.length;j++){
   let q=depth[j];if(q<=0)continue;let i=j*4;
   if(rangeH)pixels[i+3]*=1-smooth(clamp((1/q/rangeH-.74)/.26,0,1));
   let mist=rangeH?.12*smooth(clamp((1/q-18)/135,0,1)):Math.min(.52,Math.max(0,(1/q-18)*.0065))*(climate.rain?1.25:.88);
   pixels[i]=pixels[i]*(1-mist)*(1+warm)+mist*softFog[0]*255;
   pixels[i+1]=pixels[i+1]*(1-mist)+mist*softFog[1]*255;
   pixels[i+2]=pixels[i+2]*(1-mist)*(1-warm)+mist*softFog[2]*255
  }
 }
 if(!preview&&climate.twilight<.95&&!P.vault&&!hell){
 let night=1-climate.twilight;
 for(let i=0;i<pixels.length;i+=4){
 if(!pixels[i+3]||pixels[i]>175)continue;
 pixels[i]*=1-.34*night;pixels[i+1]*=1-.15*night;pixels[i+2]=pixels[i+2]*(1+.21*night)+14*night
 }}
 ctx.putImageData(framePixels,0,0)
 }else flushDraws(w,h,preview,sun)
}
function resize(){
 let d=(low12&&!studio6()?.78:1)*Math.min((devicePixelRatio||1)*(quality==='Performance'?.8:1),soft?Math.min(1,Math.sqrt((fastMode?245000:800000)/(canvas.clientHeight*canvas.clientWidth))):quality==='High'?1.8:quality==='Performance'?.9:1.25);
 canvas.width=Math.round(canvas.clientWidth*d);canvas.height=Math.round(canvas.clientHeight*d)
}
function toggleView(){if(closeup){endPortrait();return}viewMode=!viewMode;$('hud').classList.toggle('hidden',viewMode);$('unhide').classList.toggle('hidden',!viewMode)}
function qualityChange(){quality=quality==='Balanced'?'High':quality==='High'?'Performance':'Balanced';try{localStorage.setItem('aether-graphics',quality)}catch{}worldCache='';resize();render();renderPanel()}
let closeup=null;
function beginPortrait(person){release10();
 if(!person||!started||closeup)return;
 let back=modal;
 if(back)closePanel();
 if(!viewMode)toggleView();
 closeup={person,back,yaw,pitch};
 yaw=person===P?playerYaw:person.dir+clamp(angleDiff(bearing(person,P),person.dir),-.56,.56)*.76;
 yaw-=.23;pitch=.065;guard=false;drag=null;endJoy();
 $('unhide').textContent='Return';$('unhide').style.opacity='1';
 $('labels').innerHTML=''
}
function endPortrait(){
 let savedView=closeup;closeup=null;
 yaw=savedView.yaw;pitch=savedView.pitch;drag=null;
 $('unhide').textContent='Show HUD';$('unhide').style.opacity='';
 if(viewMode)toggleView();
 if(savedView.back)openPanel(savedView.back)
}
function setPortraitCamera(w,h,aim){
 let a=closeup.person,t=townNear(a.x,a.z),lift=t&&Math.abs(t.x-a.x)<13.9&&Math.abs(t.z-a.z)<11.8?.07:0;
 let z=Math.max(.816,.448*h/w),c=Math.cos(pitch)*z;
 aim[0]=a.x;aim[1]=(a===P?py:height(a.x,a.z))+1.599*physique(a,a===P).s+lift;aim[2]=a.z;
 eye=[a.x+Math.sin(yaw)*c,aim[1]+Math.sin(pitch)*z,a.z+Math.cos(yaw)*c]
}

let dermal=null;
const faceSheet=new Image(),silkSheet13=new Image();
let facesReady13=0,portraitAtlas13=null;
faceSheet.onload=silkSheet13.onload=()=>{
 if(++facesReady13<2)return;
 let tmp=document.createElement('canvas');tmp.width=2048;tmp.height=3072;let brush=tmp.getContext('2d');
 brush.drawImage(faceSheet,0,0,2048,2048);
 brush.drawImage(silkSheet13,0,2048,2048,1024);portraitAtlas13=tmp;
 dermal=soft?brush.getImageData(0,0,2048,3072).data:true;
 if(gpu){
 gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tmp);
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(let w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
 gl.activeTexture(gl.TEXTURE0)
 }
};
faceSheet.src='@@assets/7.webp@@';
silkSheet13.src='@@assets/11.webp@@';
