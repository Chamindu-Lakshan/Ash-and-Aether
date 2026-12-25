// Persist only JSON state. Render caches, input buffers and audio have a session lifetime.
function journey11(){
 return {surveys:[],armor:0,saddle:0,plates:1,seats:1,marks:[],fog:{},rep:Array(9).fill(0),markets:{},tasks:{},belt:['tonics','bread','stew','tea','horse','draw','tools','atlas','pack'],slot:0,convoys:[],escorts:0,flight:0,companion:''}
}
function cleanJourney11(j){
 let o=journey11();if(!j||typeof j!=='object')return o;
 let int=(v,m=99999)=>Number.isInteger(v)&&v>=0&&v<=m?v:0;
 o.plates=1|int(j.plates,7);o.seats=1|int(j.seats,7);
 for(let [k,b] of [['armor','plates'],['saddle','seats']])if(o[b]&(1<<int(j[k],2)))o[k]=int(j[k],2);
 o.rep=o.rep.map((_,i)=>int(j.rep?.[i],100));o.slot=int(j.slot,8);o.escorts=int(j.escorts);
 o.belt=o.belt.map((v,i)=>Object.hasOwn(actions11,j.belt?.[i])?j.belt[i]:v);
 o.companion=typeof j.companion==='string'?j.companion.slice(0,80):'';
 o.flight=int(j.flight,58);
 if(Array.isArray(j.marks))o.marks=j.marks.filter(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)&&Math.abs(p.x)<1e7&&Math.abs(p.z)<1e7&&typeof p.name==='string').slice(0,64).map(p=>({x:p.x,z:p.z,name:p.name.slice(0,32)}));
 for(let [k,v] of Object.entries(j.fog||{}).slice(-4096))if(/^-?\d+,-?\d+$/.test(k)&&Number.isInteger(v))o.fog[k]=v|0;
 for(let [k,v] of Object.entries(j.markets||{})){
 let [id,item]=k.split('/');
 if(/^[0-8]$/.test(id)&&Object.hasOwn(stuff9,item)&&v)o.markets[k]={qty:int(v.qty,9999),day:int(v.day,1e7)}
 }
 for(let i=0;i<9;i++)if(j.tasks?.[i])o.tasks[i]=int(j.tasks[i],1e7);
 if(Array.isArray(j.surveys))o.surveys=frontier18.map(a=>a.type).filter(id=>j.surveys.includes(id));
 o.convoys=restoreTraffic11(j.convoys);return o
}
// Small non-security checksum detects accidental truncation and corruption.
function checksum11(str){
 let a=1,b=0;for(let i=0;i<str.length;i++){a=(a+str.charCodeAt(i))%65521;b=(b+a)%65521}
 return (b*65536+a).toString(16)
}
function snapshot11(state){
 if(state===P&&climbing192)state={...state,x:climbing192.x,z:climbing192.z};
 let data=JSON.stringify(state),time=Date.now();
 return JSON.stringify({schemaVersion:15,timestamp:time,checksum:checksum11(time+':'+data),data:JSON.parse(data)})
}
function read11(text){
 let f=JSON.parse(text);if(!f||typeof f!=='object')throw Error('Invalid file');
 let v=f.schemaVersion??10;
 if((v===11||v===12||v===13||v===14||v===15)&&(!Number.isFinite(f.timestamp)||checksum11(f.timestamp+':'+JSON.stringify(f.data))!==f.checksum))throw Error('Checksum mismatch');
 if(v!==10&&v!==11&&v!==12&&v!==13&&v!==14&&v!==15)throw Error('Unsupported schema');
 let s=v>=11?f.data:f.data||f;
 if(v===10){s.journey=s.journey||journey11();v++}
 if(!s||!Object.hasOwn(classDefs,s.classId)||!['surface','abyss'].includes(s.realm)||![s.level,s.x,s.z,s.hp,s.gold,s.xp,s.weapon].every(Number.isFinite)||s.level<1||s.hp<0||s.gold<0||s.xp<0||s.weapon<1||!Number.isInteger(s.quest)||s.quest<0||s.quest>7||!s.bonds||!s.stats||!Array.isArray(s.skills)||s.skills.length!==3||!s.skills.every(Number.isFinite)||!Array.isArray(s.visited)||Math.max(Math.abs(s.x),Math.abs(s.z))>1e7)throw Error('Invalid player');
 if(v===11&&!s.profile){s.profile=profile12();s.profile.world14=false;if(s.road?.trip&&yards10[s.road.trip.from]&&yards10[s.road.trip.to])fixTrip12(s.road.trip,s);for(let t of s.journey?.convoys||[])if(t&&yards10[t.from]&&yards10[t.to])fixTrip12(t,t)}return v<14?migrate14(s):s
}
function saved(){
 try{
 for(let key of [KEY,KEY+'.stage',KEY+'.backup',...[19.2,19.1,19,18,17,16,15,14,13,12,11,10,9,8,7,6].map(i=>'ash-aether-realms-'+i),'ash-aether-last-furnace','ash-aether-rpg-v2','ash-aether-rpg-v1']){
 let s=localStorage.getItem(key);if(s)try{return read11(s)}catch{}
 }
 }catch{}return null
}
let saveStatus11='',saveAt11=0;
function save(silent=false){
 try{
 let str=snapshot11(P);read11(str);
 let old=localStorage.getItem(KEY);localStorage.setItem(KEY+'.stage',str);
 read11(localStorage.getItem(KEY+'.stage'));
 if(old){let good=false;try{read11(old);good=true}catch{}if(good)localStorage.setItem(KEY+'.backup',old)}
 localStorage.setItem(KEY,str);
 if(localStorage.getItem(KEY)!==str)throw Error('Write failed');
 localStorage.removeItem?.(KEY+'.stage');saveStatus11='Saved';saveAt11=performance.now();
 if(!silent)notify('Journey saved.');return true
 }catch{
 saveStatus11='Save failed · export from menu';saveAt11=performance.now();
 if(!silent)notify(saveStatus11);return false
 }}
function backup11(){
 let raw;try{raw=localStorage.getItem(KEY+'.backup');read11(raw)}catch{return notify('No valid backup yet.')}
 importSave({files:[{text:async()=>raw}]})
}
function download11(name,obj){
 let el=document.createElement('a');el.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}));el.download=name;el.click();setTimeout(()=>URL.revokeObjectURL(el.href),2000)
}
