// Every atlas region has distinct landmarks for brow, pupils, nostrils, lip seam and chin.
const subjects=[
 [324,58,236,366,432,559,194,.101,0xb77d5c],[949,58,252,372,435,554,190,.097,0xbf8665],
 [328,665,868,1006,1082,1231,204,.105,0xc18d75],[949,667,887,1018,1092,1216,195,.096,0xd59e83]
].map(([x,h,e,n,m,c,r,w,s],i)=>[(x%627)*512/627+i%2*512+(i>1?1024:0),...[h,e,n,m,c].map(y=>(y-627*Math.floor(i/2))*512/627),r*512/627,w,s]);
const feminine10=i=>i>=104?1:i<4?i%2:Math.floor((i-4)/10)%2;
const dynHair10=[0x2a1f24,0x734532,0xc69a67,0x452924,0x5c3c38,0x383145];
for(let i=0;i<100;i++){
 let j=i%10,t=Math.floor(i/10),h=[0,132,265,398,533,666,796,919,1036,1148,1254],y=h[t],a=h[t+1]-y;
 let cx=[69,198,323,448,574,699,824,949,1073,1195][j]+(t===9&&j===4?-1:0);
 let eye=[55,190,318,456,588,725,846,968,1083,1194][t],lip=[102,238,365,504,636,770,892,1015,1124,1233][t];
 if([21,62].includes(i))lip-=10;
 let tone=[8,18,34,43,55,87].includes(i)?0x968dab:i===67?0x91544e:[7,14,17,30,38,47,52,56,74,77,93,95,97].includes(i)?0x915d45:[0,4,20,23,25,29,40,41,42,44,48,60,64,65,80,83,84,86].includes(i)?0xbc805e:0xe0ac92;
 subjects.push([cx*2048/1254,...[y+10,eye,eye+(lip-eye)*.67,lip,h[t+1]-3].map(v=>512+v*1536/1254),(t%2?41.7:43.8)*2048/1254,(t%2?.095:.104)+.009*(hash(i,5)-.5),tone])
}
// The new atlas occupies the lower third of the combined texture.
const dyes13=[0x74361d,0x241a1b,0x252236,0x87512c,0xcbbdcc,0x2b1917,0x96868a,0xd1a673,0x492921,0x40243d,0x5c3022,0x231f2c,0x2b1b17,0xa45027,0x968177,0x211719];
const tones13=[0xd39371,0x834833,0xe2aa90,0xb77350,0xe3b39d,0xb57451,0x774333,0xe5b798,0xd69c78,0xa37c9b,0xac6544,0xe9b6a0,0xb67452,0xe3a581,0xb5795c,0x814733];
for(let i=0;i<16;i++){
 let top=2048+256*(i>>2);
 subjects.push([256+512*(i%4),top+12,top+103,top+170,top+206,top+253,210,.093+.008*hash(i,501),tones13[i]])
}
function identity10(o){
 let seed=0;for(let c of o.id)seed=Math.imul(seed,31)+c.charCodeAt(0)|0;
 let i=Math.floor(hash(seed,2)*100),m=o.id.match(/^civil(\d+)-(-?1)-(\d+)$/);
 if(m){
 let p=+m[1],slot=Math.floor(p/2)*10+(+m[2]===1?5:0)+Number(m[3]);
 if(p%2)slot=90+Math.floor(p/2)+(m[2]==='1'?1:0)+Number(m[3])*17;
 i=(slot*37+11)%100
 }
 let race=[8,18,34,43,55,67,87,77,97].includes(i)?3:[21,29,44,62,66,81,89].includes(i)?2:[3,5,11,13,24,26,31,45,53,73,85,91].includes(i)?1:Math.floor(hash(seed,83)*4);
 o.face10=o.id.startsWith('camp-npc')&&Number(o.id.slice(-1))<4?[1,2,3,0][Number(o.id.slice(-1))]:4+i;
 if(o.face10<4)race=0;
 o.race10=race;o.woman10=!!feminine10(o.face10);o.cut10=o.woman10?(i%4?1:2):(i%3?0:2);
 o.dye10=[2,5,9,13,18,19,25,34,39,44,49,51,55,57,66,69,73,76,79,81,89,91,94,99].includes(i)?0xbeb8b6:[1,3,10,11,19,23,37,40,53,83,85].includes(i)?0xc8a270:[6,12,21,35,42,50,58,75,95].includes(i)?0x893e2a:dynHair10[i%6===2?0:i%6];
 if(o.silk13!==undefined){o.face10=104+o.silk13%16;o.woman10=true;o.cut10=[2,1,1,2,1,2][o.silk13%6];o.dye10=dyes13[o.face10-104];o.race10=o.face10===108?1:o.face10===113?3:o.silk13%9===8?2:0}
 o.scale10=hash(seed,414);o.girth10=hash(seed,942)
}
function frame10(a){
 let r=a.race10,w=a.woman10,h=a.scale10,b=.91+.18*a.girth10;
 return {s:([1,1.097,.785,1.14][r])*(w?.933:1)*(.956+.091*h),wide:(w?.875:1.052)*[1,.92,1.36,1.135][r]*b,waist:(w?.84:1)*[1,.9,1.33,1.12][r]*b,limb:(w?.877:1.055)*[1,.925,1.37,1.16][r]*b,pelvis:(w?1.085:1)*[1,.944,1.26,1.04][r]*b}
}
const skirt10=meshFrom(b=>{b.mat=10;loft(b,[[-.417,.278,.206],[-.395,.272,.201],[-.241,.225,.195],[-.107,.204,.174],[.014,.153,.151]],(i,j)=>j===0?hex(0xf6d18e):col(white,.65+.3*hash(i,7)),27,(p,a,j)=>[p[0]*(1+.034*Math.sin(a*13)),p[1]+.01*Math.sin(a*6),p[2]])});


function curve(points,t){
 let i=0;while(i<points.length-2&&t>points[i+1][0])i++;
 let a=points[i],b=points[i+1],f=clamp((t-a[0])/(b[0]-a[0]),0,1);
 return mix(a[1],b[1],f)
}
function profile(i,theta,y){
 let [cx,hairline,pupils,nostril,mouth,chin,r,width]=subjects[i],narrow=feminine10(i);
 let sn=Math.sin(theta),co=Math.cos(theta),front=Math.max(co,0);
 let factor=curve([[-.173,.05],[-.161,.366],[-.139,.594],[-.103,narrow?.786:.865],[-.061,.955],[-.029,1],[.026,.986],[.08,.971],[.126,.853],[.151,.57],[.164,.16]],y);
 let x=width*factor*sn,ax=Math.abs(x);
 let z0=curve([[-.173,.075],[-.153,.062],[-.121,.021],[-.075,-.008],[.0,-.01],[.094,-.009],[.164,-.027]],y);
 let frontZ=curve([[-.173,.086],[-.156,.118],[-.135,.129],[-.112,.122],[-.1,.13],[-.075,.127],[-.025,.123],[0,.12],[.022,.13],[.058,.128],[.095,.113],[.137,.074],[.164,-.008]],y);
 let nose=(narrow?.017:.022)*Math.exp(-((ax/.018)**2)-(((y+.045)/.022)**2))+.019*Math.exp(-((ax/.013)**2)-(((y+.018)/.043)**2))+.016*Math.exp(-(((ax-.018)/.011)**2)-(((y+.055)/.012)**2));
 let eyeBowl=.009*Math.exp(-(((ax-.047)/.023)**2)-((y/.017)**2)),cheek=.008*Math.exp(-(((ax-.061)/.03)**2)-(((y+.032)/.025)**2));
 let lip=.004*Math.exp(-((ax/.039)**4))*(Math.exp(-(((y+.091)/.006)**2))+Math.exp(-(((y+.102)/.005)**2)));
 let z=z0+(co>0?(frontZ-z0)*Math.pow(front,.695)+(nose*(.87+.27*hash(i,1))-eyeBowl+cheek*(.83+.4*hash(i,5))+lip)*front:co*factor*.127);
 let yp=curve([[-.173,chin+1],[-.159,chin-5],[-.096,mouth],[-.057,nostril],[0,pupils],[.097,hairline],[.164,hairline-(i<4?17:4)]],y);
 let xp=cx+sn*r*factor*(.983+.034*narrow);
 return [[x,y,z],[xp/2048,yp/3072,smooth(clamp((front-.045)/.36,0,1))]]
}
const heads=new Map();
function headMesh(index,high,morph=null,mood='calm',gaze=0){
 let key=[index,high,morph?.slice(0,4),mood,gaze].join('/');
 if(heads.has(key))return heads.get(key);
 let m=meshFrom(b=>{
 b.mat=8;
 let w=high?80:38,h=high?63:28;
 let points=Array.from({length:h+1},(_,j)=>Array.from({length:w},(_,i)=>vertex15(profile(index,(i/w-.5)*TAU,mix(-.173,.164,j/h)),morph,mood,gaze)));
 function at(i,j){return points[clamp(j,0,h)][(i+w)%w][0]}
 let v=points.map((row,j)=>row.map(([p,uv],i)=>[p,unit(cross(sub(at(i+1,j),at(i-1,j)),sub(at(i,j+1),at(i,j-1)))),uv]));
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let k=(i+1)%w;
 for(let a of [v[j][i],v[j][k],v[j+1][k],v[j][i],v[j+1][k],v[j+1][i]])b.v(...a)
 }
 });if(heads.size>48){let k=heads.keys().next().value;if(gpu)gl.deleteBuffer(heads.get(k).b);heads.delete(k)}heads.set(key,m);return m
}
const necks=subjects.map(([cx,hair,pupil,nose])=>meshFrom(b=>{
 b.mat=8;
 loft(b,[[-.262,.094,.089,-.008],[-.217,.078,.079,-.01],[-.155,.066,.07,-.014],[-.111,.069,.076,-.012],[-.069,.079,.079,-.017]],(i,j)=>[(cx+(cx>=0&&pupil>512?45:91)+(pupil>512?6:24)*Math.sin(i*.2244))/2048,(pupil+(nose-pupil)*(.37+j*.092))/3072,.86],32);
}));
const nape=meshFrom(b=>{
 for(let j of [-1,1]){
 oval(b,j*.102,-.027,.001,.019,.04,.026,hex(0xf4d6c6),16,9);
 oval(b,j*.114,-.028,.013,.008,.025,.017,hex(0xbb8976),12,7);
 cord(b,[[j*.111,-.046,.018],[j*.116,-.026,.023],[j*.116,-.003,.016],[j*.113,.004,.004],[j*.112,-.004,-.014]],.004,white,7)
 }
});
const coifs=[0,1,2,3,4,5].map(style=>meshFrom(b=>{b.mat=11;let parted=style>=3;style%=3;
 let long=style===1,cut=style===2;
 function scalp(a,f,raise=0){
 let c=Math.cos(a),sn=Math.sin(a),cx=Math.max(0,c);
 let end=(parted?1.15+.07*Math.cos(a*5):1.023)+.368*(1-cx)+.68*(1-cx)**2+.39*Math.max(0,-c);
 end-=.166*Math.exp(-(((cx-.34)/.18)**2));
 let t=end*f,r=Math.sin(t),side=1+.028*Math.sin(17*a+f*4);
 let drop=long?Math.max(0,-c+.12)*Math.max(0,f-.48)**2*1.31:0;
 let line=Math.max(0,f-.68)*(.018*Math.sin(11*a+1.3)+.012*Math.sin(15*a)+.021*Math.sin(4*a-.5));
 let edge=smooth(clamp((f-.74)*3.86,0,1))*cx;let x=(.121+raise-.011*edge)*sn*r*side;
 return [x+.017*(1-f)*(cut?0:1),.019+(.178+raise)*Math.cos(t)-drop+line,-.018+(.176+raise-.024*edge)*c*r+.007*cx]
 }
 let n=88;
 for(let i=0;i<n;i++)for(let j=0;j<22;j++){
 let a=TAU*i/n,d=a+TAU/n,f=j/22,g=(j+1)/22;
 let p=scalp(a,f),q=scalp(d,f),r=scalp(d,g),s=scalp(a,g);
 let c=col(white,.58+.25*hash(i,4)+.13*Math.sin(f*4));
 let norm=unit([p[0],p[1]*.6,p[2]]);
 b.quad(p,q,r,s,c,norm)
 }
 for(let i=0;i<144;i++){
 let a=i*TAU/144,o=hash(i,1),angle=hash(i,8),m=9;
 let start=.12+angle*.41;
 let raise=.0006+hash(i,88)*.002;
 for(let j=0;j<m;j++){
 let path=(s,k)=>{
 let u=s/m,t=start+u*(.967-start+.027*o);
 let p=scalp(a+(.26+.078*o)*(1-u)*(cut?-.46:1)+k*.008*(1-u*.91),t,raise+.002*Math.sin(9*u+a));
 return p
 };
 let p=path(j,1),q=path(j,-1),r=path(j+1,-1),s=path(j+1,1);
 b.quad(p,q,r,s,col(white,.39+1.01*angle),unit([p[0],p[1]*.58,p[2]]))
 }
 }
 function strand(p0,p1,p2,p3,r,col0,tilt){
 let last;
 for(let j=0;j<=9;j++){
 let t=j/9,u=1-t;
 let pt=p0.map((_,k)=>u*u*u*p0[k]+3*u*u*t*p1[k]+3*u*t*t*p2[k]+t*t*t*p3[k]);
 let w=r*Math.pow(Math.max(.0001,1-t),.78)*(.77+Math.sin(t*3.14)*.79);
 let row=[];
 for(let i=0;i<6;i++){
 let a=TAU*i/6,n=[Math.cos(a),Math.cos(a)*tilt,Math.sin(a)];
 row.push([pt[0]+n[0]*w,pt[1]+n[1]*w,pt[2]+n[2]*w*.65])
 }
 if(last)for(let i=0;i<6;i++){
 let k=(i+1)%6;
 b.quad(last[i],last[k],row[k],row[i],col(col0,(i===1?1:i===0?.64:.37)*(j===5?.71:1)),[Math.cos(i*1.05+.51),.39,Math.sin(i*1.05+.51)])
 }
 last=row
 }
}
b.mat=0;
if(parted){
 // Layered locks arch outwards from the part and tuck behind the ear.
 for(let d of [-1,1])for(let j=0;j<11;j++){
 let v=j/10,z=.14-.04*v,x=(cut?-.026:.005)+.012*Math.sin(v*3.4);
 let pts=[],w=[];
 for(let h=0;h<=13;h++){
 let u=h/13,arch=Math.sin(PI*u),a=u*1.45;
 pts.push([x*(1-u)+d*(-.002+.114*Math.sin(a)+.008*arch),.096+.074*v+.024*arch+.011*Math.sin(u*5+v*2+d)-(.192-.042*v)*u*u,.005+z*Math.cos(a)+.019*arch+.01*v]);
 w.push(.001+.009*(1-u**4)+.001*arch)
 }
 cord(b,pts,w,col(white,.71+.25*hash(j,d,13)),7)
 }
}else for(let j=0;j<11;j++){
 let a=(j-5)/5,k=hash(j,27),v=cut?.032:long?.059:.088,dir=long?Math.sign(a+.05):1;
 let x=a*.091,f=Math.sqrt(1-a*a*.69);
 strand([x*.65-.035*dir,.162,.044],[x-.029*dir,.18+k*.037,.149*f],[x+.015*dir,.098,.157*f],[x+.014*dir,.094-v*(.38+.62*k)-.02*a*a,.143*f],.017+.014*k,col(white,.72+.28*hash(j,34)),dir*.29)
}
for(let d of [-1,1])for(let j=0;j<6;j++){
 let k=hash(j,d,16),z=.078-j*.024;
 strand([.067*d,.138,z],[.122*d,.111,z+.017],[.128*d,.037,z-.03],[d*(.103+.03*k),.005-k*(long?.23:.067),z-.014-.048*k],.026,col(white,.69+.29*k),-.46*d)
}
}));
const beardLayer=meshFrom(b=>{
 for(let i=0;i<470;i++){
 let a=(hash(i,22)-.5)*2.84,y=-.128+Math.abs(a)*.039+(hash(i,71)-.5)*.043;
 let p=profile(0,a,y)[0],q=profile(0,a,Math.max(-.157,y-.019))[0];
 for(let j of [p,q]){j[0]*=1.045;j[2]+=.003}
 cord(b,[p,q,[q[0]*.98,q[1]-.007-.013*hash(i,39),q[2]+.001]],[.0028,.0024,.0003],col(white,.48+.58*hash(i,2)),3)
 }
});
function faceFor(a){if(a.face10!=null)return a.face10;return a.role==='Camp marshal'?2:a.role==='Herbalist'?3:a.role==='Forgekeeper'?1:a.role==='Merchant'?0:Math.floor(a.phase*.6)}
function showPerson(a,neck,player,hair,skin){
 if(!player&&a.family14&&!adult14(a))return youthFace14(a,neck,skin,hair);
 let i=player?P.face:faceFor(a),base=hex(subjects[i][8]),gain=player?skin.map((v,j)=>clamp(v/(i>=4?base[j]:[.78,.58,.427][j]),.24,1.56)): [1,1,1];
 let cc=player?P.cut:a.cut10??(i%2?1:0);
 let nx=mul(neck,model(0,-.004,0,0,.899*shape12(a,player)[3],.82,.878));
 if(!player)nx=scaled7(nx,a.race10===2?1.13:1,a.race10===1?1.06:1,1)
 if(!player&&a.court19&&a.rank19<3)draw(diadem19,nx);
 if(dermal)draw(necks[i],nx,gain.map(k=>k*.86));draw(nape,nx,base.map((v,k)=>v*gain[k]*.91));
 let mood=mood15(a,player),gaze=player?0:scene12?0:dist(a,P)<5?Math.round(clamp(angleDiff(bearing(a,P),a.dir)*1.6,-1,1)):0;
 if(dermal)draw(headMesh(i,!!scene12||studio6()||closeup?.person===a||(!soft&&quality==='High'&&player)||(!soft&&dist(P,a)<4),player?P.profile.sculpt:null,mood,gaze),nx,gain);
 else draw(bespoke.skull,nx,skin);
 draw(player||a===closeup?.person||dist(P,a)<(soft?2.8:5.3)?coifs[cc+((player?P.profile.bodyType==="feminine"||feminine10(i)&&P.profile.bodyType==="androgynous":a.woman10)?3:0)]:simpleHair[cc],player&&!studio6()?pose(nx,0,0,0,clamp(motion11.hair*.19,-.027,.027)):nx,hair);
 if((player?P.profile.bodyType==="feminine"||feminine10(i)&&P.profile.bodyType==="androgynous":a.woman10)&&(player||closeup?.person===a||scene12||dist(P,a)<(soft?3.5:8)))attireHead13(nx,a,player,hair,i);
 acting15(a,nx,player,i,gain,mood);if(player&&P.beard)draw(beardLayer,nx,hair);traits8(a,neck,player,skin)
}
let gearData=null;
const gearSheet=new Image;
gearSheet.onload=()=>{
 let c=document.createElement('canvas');c.width=c.height=1024;let g=c.getContext('2d');g.drawImage(gearSheet,0,0,1024,1024);
 gearData=soft?g.getImageData(0,0,1024,1024).data:true;
 if(gpu){gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.activeTexture(gl.TEXTURE0)}
};
gearSheet.src='@@assets/8.webp@@';
const simpleHair=[0,1,2].map(k=>meshFrom(b=>{
 b.mat=11;oval(b,0,.089,-.025,.12,.102,.148,white,17,10);
 oval(b,0,.012,-.081,.116,.149,.095,white,17,10);
 if(k===1)oval(b,0,-.105,-.097,.119,.209,.079,white,14,8)
}));
