// One cutout texture, four rows. Material 17 uses the same alpha cutoff in all passes.
let cropPixels17;
const flora17=new Image();
flora17.onload=()=>{
 const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;
 let g=sheet.getContext('2d');g.drawImage(flora17,0,0,1024,1024);
 // Reject pale cutout fringe before the GPU downsamples it. Keep the white flower petals.
 let im=g.getImageData(0,0,1024,1024),p=im.data;
 for(let n=0;n<1024*1024;n++){
  let j=n*4,tile=((n%1024)>>8)+4*(n>>18),lo=Math.min(p[j],p[j+1],p[j+2]),hi=Math.max(p[j],p[j+1],p[j+2]);
  if((tile===2||tile===1||tile===13)&&(hi-lo<(tile===2?62:42)||lo>169))p[j+3]=0;
  else p[j+3]=clamp((p[j+3]-131)*2.2,0,255)
 }
 g.putImageData(im,0,0);
 if(soft)cropPixels17=g.getImageData(0,0,1024,1024).data;
 else{
  gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);
  gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.activeTexture(gl.TEXTURE0)
 }
 worldCache=''
};
flora17.src='@@assets/12.webp@@';
const provinces17=[
 ['Cloudberry bells',6,14,'berry','apple','Whitebell'],
 ['Frost spires',9,13,'flower','berry','Bluewind'],
 ['Plumveil blossom',15,12,'rice','flower','Silkbrook'],
 ['Ember lily',10,13,'flower','wheat','Sunwell'],
 ['Crown poppy',5,13,'wheat','apple','Redgate'],
 ['Moonpetal lotus',11,12,'tea','rice','Mistfall'],
 ['Copper rose',8,14,'apple','flower','Rosethorn'],
 ['Sunwheel',7,13,'flower','tea','Goldshore'],
 ['Violet mist',4,12,'rice','tea','Rainveil']
];
const crops17={
 tea:['Tea plantation',0,'tealeaf','Picking tea tips'],rice:['Rice paddies',1,'rice','Checking the water'],
 wheat:['Wheat fields',2,'grain','Reaping sheaves'],apple:['Apple orchard',3,'apple','Picking apples'],
 flower:['Flower farm',4,'petals','Gathering blossoms'],berry:['Berry garden',14,'berries','Pruning bushes']
};
Object.assign(stuff9,{tealeaf:['Tea leaves',5],rice:['Paddy rice',5],petals:['Flower petals',4],apple:['Apples',5],berries:['Bilberries',4],pilaf:['Harvest pilaf',21],pie:['Orchard pie',25],sachet:['Floral sachet',16]});
Object.assign(dishes9,{pilaf:[54,24],pie:[66,18]});
recipes9.push(['Cooking','pilaf',{rice:2,herb:1}],['Baking','pie',{apple:1,berries:1,grain:1}],['Cooking','tea',{tealeaf:2}],['Sewing','sachet',{petals:2,flax:1}]);
function fan17(b,x,y,z,w,h,a,id,light=1,tilt=0){
 let old=b.mat;b.mat=17;
 const u=(id%4)*.25+.004,v=(id>>2)*.25+.003,n=[0,.94,.34];
 let d=Math.cos(a)*w/2,e=Math.sin(a)*w/2;
 let A=[[x-d,y,z-e],n,[u,v+.24,light*.85]],B=[[x+d,y,z+e],n,[u+.242,v+.24,light*.85]],
 C=[[x+d-e*tilt,y+h,z+e+d*tilt],n,[u+.242,v,light*1.1]],D=[[x-d-e*tilt,y+h,z-e+d*tilt],n,[u,v,light*1.1]];
 for(let p of [A,B,C,A,C,D])b.v(...p);b.mat=old
}
function plant17(b,x,y,z,w,h,a,id,light=1){
 fan17(b,x,y,z,w,h,a,id,light,.13);fan17(b,x,y,z,w*.93,h*.95,a+1.52,id,light*.94,-.17)
}
function landFlower17(i){return provinces17[i][1]}
function winter17(i){return date8().s===3&&[0,1,2,4,6].includes(i)}
// Flowering, fruiting, and winter silhouettes share the same forked scaffold.
function bough17(b,x,y,z,h,i,fruit=3,ripe=true){
 let old=b.mat,s=date8().s,cold=winter17(i),bark=hex(i===1?0x8d7561:0x705038);
 let at=(a,v,r)=>[x+Math.cos(a)*h*r,y+h*v,z+Math.sin(a)*h*r];
 b.mat=3;cord(b,[[x,y-.26,z],at(.6,.23,.035),at(2,.45,.064),at(1,.76,.04)],[.068*h,.046*h,.034*h,.011*h],bark,8);
 for(let j=0;j<5;j++){let a=j*2.399+x;
  cord(b,[at(.6,.16,.02),at(a,.023,.087),at(a,-.024,.154)],[h*.029,h*.023,.015],bark,5)
 }
 for(let j=0;j<8;j++){
  let a=j*2.399+z,up=.44+j*.049,r=.375-.018*j,tip=at(a,up+.12,r),fork=at(a+.17,up-.022,r*.65);
  b.mat=3;cord(b,[at(2,up-.174,.033),fork,tip],[h*.025,h*.017,.014],bark,5);
  let other=at(a+.52,up+.16,r*.87);cord(b,[fork,other],[.034,.01],bark,4);
  let [u,v,w]=tip;
  if(cold){sprig(b,u,v,w,.31*h,.086*h,a,0,.92);continue}
  let sprout=fruit===15||fruit===3&&s===0?15:fruit;
  sprig(b,u,v-h*.08,w,h*.46,h*.34,a+.7,0,.89);
  plant17(b,other[0],other[1]-.09*h,other[2],.44*h,.34*h,a,sprout===3&&!ripe?0:sprout,.91+j*.018);
  if(sprout===3&&ripe&&j%2===0){
   b.mat=0;for(let f=0;f<3;f++){let U=u+.18*Math.cos(a+f*2),V=v-.24+f*.055,W=w+.16*Math.sin(a+f*2);
    b.sphere(U,V,W,.083,.083,.08,hex(f===1?0xe75c2d:0xb72724),7,5);
    b.mat=3;b.cone(U,V+.06,W,.008,.009,.1,bark,5);b.mat=0
   }
  }
 }
 b.mat=old
}
function grove17(b,x,z,r,i){
 let k=capital9(x,z).i,profile=provinces17[k],winter=winter17(k);
 let id=winter?13:i%5===0?profile[1]:i%3?profile[2]:13;
 if(id===11&&shore9(x,z)>7)id=12;
 let size=.4+r*.68;
 for(let j=0;j<3;j++){
  let u=x+Math.sin(i*7+j*2.35)*.65,v=z+Math.cos(i*3+j*2.35)*.66;
  let h=size*(j?.54:1);
  plant17(b,u,height(u,v)-.075,v,h*(id===13?1.65:1.16),h,i+j*1.74,j&&id!==13?profile[2]:id,.86+hash(i,j)*.17)
 }
}
// Woven beds face the street, with gaps in the low fences at every front door.
function kitchen17(b,p){
 let {x,z,k}=p,i=k.i;
 for(let side of [-1,1]){
  let u=x+side*15.8,v=z-18.6;
  for(let j=0;j<3;j++){
   let xx=u+(j-1)*1.75;
   box9(b,1,hex(0x775038),xx,.09,v,1.55,.18,6);
   for(let t of [-1,1])box9(b,3,oak9,xx+.75*t,.15,v,.08,.23,6);
   for(let n=0;n<6;n++){
    let id=[provinces17[i][1],14,side<0?7:6][j];
    plant17(b,xx,.16,v-2.46+n*.98,1.28,.74+hash(n,j,3)*.45,j+n*1.7,id)
   }
  }
  for(let n=0;n<7;n++){
   let w=v+(n-3)*1.02;
   box9(b,3,pale9,u+side*2.97,.38,w,.102,.85,.104)
  }
  for(let t of [.24,.62])box9(b,3,oak9,u+side*2.95,t,v,.13,.098,6.24);
  bough17(b,x+side*22,0,z-18,4.15,i,side<0?15:3);
  obstacle9(x+side*22,z-18,.27,.27);
  for(let j=0;j<5;j++)plant17(b,x+side*(16+j*1.36),.01,z+15.1,1.48,1.13,j,provinces17[i][1])
 }
}
// Narrow irregular patches break up exposed ground beside the roads.
function verges17(b,cx,cz){
 if(!land9())return;
 let x0=cx*SIZE,z0=cz*SIZE;
 for(let n=0;n<76;n++){
  let x=x0+hash(cx,cz,600+n)*SIZE,z=z0+hash(cx,cz,700+n)*SIZE;
  let road=roadDist10(x,z);
  if(frontierAt18(x,z)?.a.type==="mountain"&&height(x,z)>52)continue;
  if(road<4.8||place9(x,z,2)||estate17(x,z,2)||townNear(x,z)||shore9(x,z)<4||mountainClear9(x,z))continue;
  let k=capital9(x,z).i,s=phen8(zone8(x,z));
  if(s===3||s===4||s===5&&n%4)continue;
  let v=noise(x/16,z/16,60);
  if(road>11&&v<.45)continue;
  let id=n%6?13:provinces17[k][1];
  let y=height(x,z);if(Math.abs(height(x+1,z)-y)>.77)continue;
  for(let j=0;j<5;j++){
   let u=x+hash(j,n,54)*1.8-1,w=z+hash(j,n,92)*1.8-1,r=hash(j,n,87);
   fan17(b,u,height(u,w)-.05,w,1.24,.37+.36*r,j*2.4+n,j<2?id:13,.76+.18*r)
  }
 }
}
function doorway17(b,d){
 if(d.u===13)return;
 let old=b.mat,i=d.p.k.i;
 for(let s of [-1,1]){
  let u=d.x+s*2.61,v=d.doorZ+.31;
  b.mat=4;b.cone(u,.01,v,.224,.341,.46,hex(0xb26442),10);b.cone(u,.39,v,.366,.367,.085,hex(0xe7bf86),10);
  plant17(b,u,.39,v,.89,.68+.15*hash(d.serial,s),s,d.u===12?landFlower17(i):provinces17[i][2])
 }
 b.mat=old
}
