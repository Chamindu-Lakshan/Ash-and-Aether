// Keep authored locations fixed. Blend out into the outer range and island belt.
let low12=false,slow12=0,framing12=0;
function pausePan12(){return !!(arena||swing||casting>0||guard||chainClock>0||stagger>0||warning11>0||work10||scene12)}
function lodStep12(dt){
 slow12=clamp(slow12+(dt>46?2:dt<25?-1:0),0,100);
 let low=P.profile.lod==='light'||P.profile.lod==='auto'&&(slow12>65||low12&&slow12>8);
 if(low!==low12){low12=low;worldCache='';resize()}
}
function outer12(x,z){
 let r=Math.hypot(x,z),a=x+620*(noise(x/1600,z/1600,71)-.5),b=z+690*(noise(x/1760,z/1720,72)-.5);
 let f=noise(a/1860,b/1790,73)*.53+noise(a/770,b/790,74)*.29+noise(a/270,b/290,75)*.13+noise(a/119,b/125,76)*.05;
 let coast=(f-.485)*2050+(3780-r)*.16,stress=1-Math.abs(noise(a/580,b/610,77)*2-1);
 let elevation=stress**4*(22+noise(a/202,b/201,32)*57),moisture=noise(a/1480,b/1410,39)-.24*stress;
 let temperature=.56+z/10800-elevation*.006+.22*noise(a/790,b/830,19);
 return {coast,elevation,moisture,temperature,stress}
}
function shore12(x,z){
 let r=Math.hypot(x,z),f=outer12(x,z),coast=f.coast;
 let lake= Math.hypot(x+1730,(z-1580)*1.55)-375+98*noise(x/153,z/107,83);
 return Math.min(lake,mix(146,coast,smooth(clamp((r-850)/540,0,1))),Math.hypot(x,z-900)-171+22*(noise(x/48,z/51,85)-.5))
}
function soil12(x,z){
 let s=phen8(zone8(x,z)),raw=soil8(x,z,s);
 if(!land9()||date8().s===3)return raw;
 let n=noise(x*.08,z*.08,95),l=0;
 for(let [u,v] of [[-16,-9],[-9,16],[16,9],[9,-16]])l+=Number(phen8(zone8(x+u,z+v))===3);
 if(!l&&s!==3)return raw;
 let w=smooth(clamp(l*.21+(s===3?.16:0)+.23*(n-.5),0,1));
 return lerp7(soil8(x,z,s===3?date8().s:s),soil8(x,z,3),w)
}
// Blend overlapping, forward-facing strips. The wrap samples a continuous section.
function wrapSky12(img){
 let c=document.createElement('canvas');c.width=3904;c.height=780;let g=c.getContext('2d');
 for(let i=0;i<3904;i++){
 let a=(i+580)%3904,k=smooth(clamp((a-1400)/410,0,1))*smooth(clamp((3904-a)/454,0,1));
 let u=a>=3450?300+(a-3904)*.65:300+a*.89,v=3903-(a-1400)*.73;
 if(k<1){g.globalAlpha=1;g.drawImage(img,Math.floor(u),0,1,780,i,0,1,780)}
 if(k>0){g.globalAlpha=k;g.drawImage(img,Math.floor(v),0,1,780,i,0,1,780)}
 }
 return c
}
function skyBelt12(id){
 if(typeof getComputedStyle==='undefined')return;
 let e=$(id),img=new Image();
 img.onload=()=>{wrapSky12(img).toBlob(blob=>{if(blob)e.style.backgroundImage='url('+URL.createObjectURL(blob)+')'},'image/webp',.94)};
 img.src=getComputedStyle(e).backgroundImage.slice(5,-2)
}
function init12(){
 for(let r of Object.values(peoples11))if(!(Math.abs(r.socket)<.1&&r.height>0))throw Error('Invalid rig socket');
 for(let m of mounts10)if(!(m.seat>.9&&m.seat<2.3))throw Error('Invalid seat');
 for(let [k,t] of Object.entries(stuff9))if(!t[0]||!(t[1]>0))throw Error('Missing item '+k);
 skyBelt12('sky');skyBelt12('night8');
 window.addEventListener('pointerdown',wakeAudio12);window.addEventListener('keydown',wakeAudio12)
}
function wind12(){return {bearing:TAU*noise(P.day*.31,P.time*.083,86),strength:.09+.1*noise(P.day,P.time*.1,82),storm:date8().s===2||P.day%5===0}}
function seasonSpeed12(){return [1,1.04,.94,.83][date8().s]}
const bend12=(n)=>Math.sin((n-68)*PI/240)*Math.sin((n-68)*PI/480)*7;
const routes12=new Map();
function curvePath12(a,b,points){
 let key=a.coach+'/'+b.coach;if(routes12.has(key))return routes12.get(key);
 let out=[points[0]];
 for(let i=1;i<points.length;i++){
 let p=points[i-1],q=points[i],N=Math.ceil(dist(p,q)/16);
 for(let j=1;j<=N;j++){
 let x=mix(p.x,q.x,j/N),z=mix(p.z,q.z,j/N);
 if(continentYard14(a.coach)===0&&p.x!==q.x)z+=bend12(x)*smooth(clamp(Math.abs(x-34)/28,0,1));
 else if(continentYard14(a.coach)===0&&p.x!==34)x+=bend12(z)*smooth(clamp(Math.min(...yards10.map(t=>Math.abs(t.z-z)))/34,0,1));
 out.push(j===N?{...q}:{x,z})
 }}
 routes12.set(key,out);return out
}
function fixTrip12(t,o){
 if(!t)return;
 let path=coachPath10(yards10[t.from],yards10[t.to]),best=Infinity;
 for(let j=1;j<path.length;j++){let p=path[j-1],q=path[j],dx=q.x-p.x,dz=q.z-p.z,k=clamp(((o.x-p.x)*dx+(o.z-p.z)*dz)/(dx*dx+dz*dz||1),0,1),d=Math.hypot(o.x-p.x-k*dx,o.z-p.z-k*dz);if(d<=best){best=d;t.idx=j}}
}
