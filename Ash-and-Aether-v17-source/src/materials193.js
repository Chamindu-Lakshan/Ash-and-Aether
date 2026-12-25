// Eighteen surface styles. Negative IDs are reserved for architecture so animated
// leaves and the character texture pages never alias a building material.
const style193=[
 [8,9,12,5],[4,4,13,3],[16,10,12,1],[0,14,14,4],[17,9,13,1],
 [15,10,12,7],[6,14,2,2],[17,11,14,5],[7,4,7,3]
];
function medium193(t){return -20-t}
const surfaces193=new Map();
function grain193(t){
 let old=surfaces193.get(t);if(old)return old;
 let a=new Uint8Array(256*256),wood=t>=8&&t<=11;
 for(let y=0;y<256;y++){
  let step=wood?16:[32,16,16,8,32,16,64,32,0,0,0,0,16,64,32,16,64,32][t],row=y/step|0;
  for(let x=0;x<256;x++){
   let K=wood?128:t===1?row%2?16:32:t===2?64:t===13||t===15?16:t===14||t===12?32:step*2;
   let u=(x+row*K/2+(t===5||t===7?row%3*12:0))%K,v=y%step;
   let dx=Math.min(u,K-u,t===2?Math.abs(u-22):999),dy=Math.min(v,step-v);
   let g=127+(hash(x,y,t)-.5)*19+16*(hash((x-u)/K,row,t)-.5);
   if(wood)g+=9*Math.sin(y*2.1+1.4*Math.sin(.13*x+.41*row))+5*Math.sin(.5*x+y*4);
   if(wood&&t!==10&&dx<5&&dx>2&&Math.abs(v-8)<2)g=48;
   if(t===6)g+=17*Math.cos(.29*y+Math.sin(.12*x)+.025*x);
   if(t===14)g+=Math.abs(u-16)+Math.abs(v-16)<11?47:-9;
   if(t===15)g+=(x+y)%13<3||(256+x-y)%13<3?-49:0;
   if(t===16)g=140+9*hash(x,y,43);
   else if(dx<1.5||t!==13&&dy<1.3)g*=wood?.46:.58;
   else if(v===2||u===2)g+=22;
   a[x+y*256]=g
  }
 }
 surfaces193.set(t,a);return a
}
function clad193(b,start,i){
 let [wall,deck,roof,base]=style193[i];
 for(let k=start;k<b.a.length;k+=10){
  let m=b.a[k+9],v=b.a[k+4];
  if(m===4)b.a[k+9]=medium193(v>.8?base:wall);
  if(m===3)b.a[k+9]=medium193(v>.22&&v<.99?roof:deck)
 }
}
