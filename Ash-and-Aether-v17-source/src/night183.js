const nightNames183=['Rowan Lantern','Frostlight','Paper Crane','Amber Moon','Rose Lantern','Jade Blossom','Copper Rose','Pearl Tide','Firefly'];
const hosts183=['Aster','Nessa','Ren','Samira','Lyra','Mei','Iria','Tala','Suri'];
const guests183=['Bryn','Edda','Aoi','Yara','Vera','Lian','Mira','Cora','Nila'];
for(const list of buildings9)for(const d of list)if(venue183(d))d.name=nightNames183[d.p.k.i]+(d.u===14?' · Brothel':' · Evening salon');
function venue183(d){return d?.u===14||d?.u===15}
function nightOpen183(){return confirmed183&&(P.time>=17||P.time<2)}
function nightShift183(id){
 const m=/^night-(\d+)-(14|15)-(0|1)$/.exec(id);
 if(!m)return null;
 const off=(P.day-(P.time<2?1:0)+Number(m[1])+Number(m[2])+Number(m[3]))%3===0;
 if(P.time>=2&&P.time<17)return 'Off site';
 if(off&&P.time>=17&&P.time<22)return 'Social evening';
 return P.time>=17&&P.time<18?'Preparing the salon':P.time>=1&&P.time<2?'Closing the salon':'Hosting guests'
}
function freeNight183(a){
 if(a.id?.startsWith('court19-'))return P.time>=19&&P.time<22&&Number(a.id.split('-')[2])<7;
 const shift=nightShift183(a.id);return !shift||shift==='Social evening'
}
function nightStaff183(d,key){
 for(let slot=0;slot<2;slot++){
  const j=d.p.k.i,id='night-'+j+'-'+d.u+'-'+slot;
  const role=slot===0?'Host':d.u===14?'Courtesan':'Storyteller';
  const name=(slot?guests183:hosts183)[j]+(d.u===14?' Vale':' Wren');
  addActor({id,name,role,night183:true,age:25+((j*3+d.u+slot)%16),kind:'npc',house15:d.serial,civil:d.p.id,
   x:d.x+(slot?-2.67:-.55),z:d.z+(slot?.8:-2.72),color:slot?0x8c4365:d.p.k.roof,chunk:key,
   line:slot?'Sit with me a moment. I collect stories from the roads.':'Welcome. We open at five and close at two.'})
 }
}
function nightLine183(a){
 return ({
  'Preparing the salon':'The lamps are lit. Tonight’s stories begin at six.',
  'Social evening':'It’s my night off. I’d like to hear about your travels.',
  'Hosting guests':a.role==='Courtesan'?'I’m working tonight. Let’s keep our conversation here in the salon.':a.role==='Storyteller'?'They say a lost heir once came through here in a miner’s coat.':'The private lounge is upstairs. Please respect every guest’s wishes.',
  'Closing the salon':'Last call. We open again tomorrow at five.'
 })[nightShift183(a.id)]||'Come back after five.'
}
function nightChat183(a,n){
 const city=places9[a.civil].name;
 const stories={
  Courtesan:['My favorite part of '+city+' is the walk home when the stalls are still shuttered.','Sometimes a guest only wants to tell someone what they left behind. I keep their stories here.'],
  Host:['The first lantern is for travelers. The last one stays lit until everyone is safely out.','The quiet room upstairs overlooks '+city+'. Take the stairs on the east wall.'],
  Storyteller:['Once a ferryman in '+city+' took a pearl for passage. At dawn it hatched into a dragon.','I trade a tale for a tale. What did you see on the road here?']
 };
 return n%3===0?nightLine183(a):stories[a.role][(n-1)%2]
}
function nightMind183(a,dt,d){
 a.task=nightShift183(a.id);a.line=nightLine183(a);
 a.dir+=angleDiff(d<4?bearing(a,P):.31*Math.sin(worldTime*.45+a.phase),a.dir)*Math.min(1,dt*5);
 if(a.task==='Off site')return;
 const h=buildings9[a.civil][a.house15];
 const resting=a.task==='Social evening';
 const x=a.role==='Host'?(resting?1.62:-.55):-2.67;
 const z=a.role==='Host'?(resting?.48:-2.72):resting?1.72:.5;
 const cross=a.role==='Host'&&((resting&&a.z<h.z-1.1)||(!resting&&a.z>h.z-2.35));
 const targetX=cross?1.66:x;
 a.x=mix(a.x,h.x+targetX,Math.min(dt*3,1));
 if(!cross||a.x>h.x+1.51)a.z=mix(a.z,h.z+z,Math.min(dt*3,1))
}
function nightPrompt183(b){
 if(!nightOpen183())return {name:b.name,label:'Closed · The exit stays open',x:P.x,z:P.z,action9:()=>notify('Open from 17:00 to 02:00.')};
 if(P.room.floor===1)return {name:b.name,label:'Private lounge · Rest or invite a partner',x:P.x,z:P.z,action9:()=>openPanel('salon183')};
 const a=nearby13().find(a=>a.night183);
 if(!a)return;
 return {name:a.name,label:'Talk to '+a.name+' · '+a.role,x:a.x,z:a.z,action9:()=>talk13(a)}
}
function salon183(){
 const d=room9();if(!venue183(d)||!nightOpen183())return '';
 return `<div class="intro182"><h3>${esc(d.name)}</h3><small>UPPER LOUNGE · 18+</small></div>
 <p>Settle in for tea or invite a partner for a quiet conversation. Guests decide for themselves whether to join you.</p>
 <div class="row"><button onclick="tea183()" ${P.gold<4?'disabled':''}>Tea · 4 gold · Restore stamina</button><button onclick="openPanel('social')">Partner invitations</button></div>`
}
function tea183(){
 if(modal!=='salon183'||!venue183(room9())||P.room.floor!==1||!nightOpen183()||P.gold<4)return;
 P.gold-=4;P.sta=100;save(true);closePanel();notify('Tea in the lantern lounge · stamina restored')
}
function nightFacade183(b,d){
 const {x,z}=d,tone=hex(d.u===14?0x923a58:0x365578);
 awning9(b,x,3.3,z+4.4,tone);
 for(let s of [-1,1]){
  for(let j=0;j<3;j++)lantern(b,x+s*(1.1+j*.68),2.52,z+5.86,.75);
  banner(b,x+s*2.36,6.08,z+4.55,tone,1.35)
 }
}
function nightInterior183(b,y,box,tint){
 const velvet=hex(0x8b3958);
 for(let s of [-1,1]){
  box(3,oak9,-.9,.41,2.56*s,3.64,.65,.89);
  box(10,velvet,-.9,.79,2.56*s,3.6,.19,.89);
  box(10,tint,-.9,1.06,2.93*s,3.64,.84,.18);
  lantern(b,-2.97,y+2.26,2.87*s,1.02);
  banner(b,-3.63,y+2.73,1.43*s,velvet,.9)
 }
 box(3,oak9,-2.77,.53,0,1.09,1.07,1.93);
 box(5,brass,-2.77,1.12,0,1.2,.1,2.1);
 lantern(b,-2.77,y+1.63,0,.68)
}
