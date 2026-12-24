// Floors are linked interior zones; retaining the same building ID preserves services.
function floors14(b){
 if(!b)return [];
 if(b.u===17||venue183(b))return [0,1];
 if(b.u===13)return [-1,0,1,2,3];
 if(b.u===12)return [-1,0,1,2];
 if(b.u===0)return [0,1];
 return [0];
}
function floorName14(b,n){
 if(b.u===17)return n?'Private library':'Reception room';
 if(venue183(b))return n===1?'Private lounge':'Lantern quarter · 18+';
 return n===-1?'Cellar / vault':n===0?(b.u===13?'Great hall':b.u===12?'Inn reception':'Ground floor'):b.u===13?['','Royal library','Council gallery','Watchtower'][n]:b.u===12?'Guest rooms · floor '+n:'Meeting hall';
}
function restoreInn14(v){
 let out={};for(let [key,until] of Object.entries(v||{}))if(/^\d+:\d+:\d+:\d+$/.test(key)&&Number.isFinite(until)&&until>=0)out[key]=Math.min(1e8,until);return out
}
function restoreSeaTrade14(v){
 return Array.isArray(v)?v.filter(t=>t&&Number.isInteger(t.from)&&Number.isInteger(t.to)&&t.from>=0&&t.from<9&&t.to>=0&&t.to<9&&t.from!==t.to&&Number.isFinite(t.progress)&&Number.isFinite(t.deliveries)).slice(0,6).map(t=>({from:t.from,to:t.to,progress:clamp(t.progress,0,.999),deliveries:clamp(t.deliveries|0,0,1e7)})):[];
}
function innKey14(room){return P.room.p+':'+P.room.b+':'+P.room.floor+':'+room}
function rent14(room){
 let b=room9(),n=P.room?.floor||0;if(b?.u!==12||n<1||n>2||![0,1,2,3].includes(room))return;
 if(room!==bedNear15())return notify("Approach the room first.");
 let key=innKey14(room),until=P.profile.inn14[key]||0;
 if(owns183(room)||until>time9())return rest15();
 let price=12+(n-1)*6;if(P.gold<price)return notify('The room costs '+price+' gold.');
 P.gold-=price;P.profile.inn14[key]=time9()+24;save(true);notify('Room '+(room+1)+' reserved for 24 hours. Use the bed to rest.')
}
function portPrompt14(){if(!land9()||arena||riding10())return null;let p=place9();if(!p||p.v)return null;let x=p.x+6,z=p.z+9;if(Math.hypot(P.x-x,P.z-z)>1.65)return null;return {x,z,label:"Harbor · "+p.name,action9:()=>harbor9(p.k.i)}}
// The first four family slots are permanently excluded from adult systems.
const familyNames14=['Ari','Mina','Tovin','Lena','Emi','Ivo','Nala','Rin','Tessa','Oren','Suri','Niko','Alba','Haru','Nia','Bo','Milo','Aya'];
const ageBands14=[1,7,12,16,21,37,69];
function spawnFamily14(p,key){
 let k=p.k;
 for(let i=0;i<ageBands14.length;i++){
 let age=ageBands14[i],gender=(i+p.id)%2===0,baseX=p.x+(i%2?1:-1)*(1.5+i*.55),baseZ=p.z+8+(i%3)*2.1;
 let r={id:'family14-'+p.id+'-'+i,kind:'npc',family14:true,age,guardian14:'family14-'+p.id+'-5',name:familyNames14[(p.id*5+i)%familyNames14.length]+' '+k.village,role:age<3?'Baby':age<13?'Child':age<18?'Teen student':age<25?'Young adult':age>60?'Elder':'Parent',line:age<18?'Hello! My family lives in this town.':age>60?'I remember the old roads before the ferries.':'Our family is spending the day near the square.',civil:p.id,x:baseX,z:baseZ,chunk:key,color:[k.roof,k.beam,k.trim][i%3],gender14:gender};
 addActor(r)
 }
}
function familyMind14(a,dt,d){
 if(a.age>=18)return false;
 let g=actors.find(b=>b.id===a.guardian14);
 if(!g)return true;
 if(venue183(building15(g.x,g.z,1))){a.task='With family at home';walk(a,a.homeX,a.homeZ,1.25,dt);return true}
 if(a.age<3){a.x=g.x+.41*Math.cos(g.dir);a.z=g.z-.41*Math.sin(g.dir);a.dir=g.dir;a.task='With parent';return true}
 if(P.time<7||P.time>=19){a.task='At home';walk(a,g.x,g.z,1.25,dt)}
 else if(d<2.6){a.task='Saying hello';a.dir+=angleDiff(bearing(a,P),a.dir)*Math.min(1,dt*3)}
 else{let t=worldTime*.31+a.phase;a.task=a.age<13?'Playing near family':'Studying / errands';walk(a,a.homeX+Math.sin(t)*1.7,a.homeZ+Math.cos(t)*1.5,a.age<13?1.6:1.25,dt)}
 return true
}
// A physical ruin at each capital's outskirts; no instant menu entry.
const ruins14=realms9.map(k=>({kind:'trail',code:'ruin14-'+k.i,name:k.name.split(' —')[0]+' · Fallen citadel',x:k.x-75,z:k.z-65}));
function ruinMesh14(b,cx,cz,key){
 if(!land9())return;
 signalPost16(b,cx,cz);
 for(let [i,r] of ruins14.entries())if(Math.floor(r.x/SIZE)===cx&&Math.floor(r.z/SIZE)===cz){
 let c=hex(realms9[i].wall),y=height(r.x,r.z);
 for(let j of [-1,1]){for(let t=0;t<5;t++){let x=r.x+j*3,z=r.z-7+t*2;block9(b,4,col(c,.72+hash(j,t)*.4),x,y+1.3+hash(t,j)*.7,z,.8,2.6+hash(t,j)*1.4,1.65)}arch9(b,r.x+j*1.7,y+3.2,r.z-6,1.4,2.2,c,.34)}
 box9(b,4,c,r.x,y+.09,r.z-2,6.4,.18,9);box9(b,3,oak9,r.x,y+.58,r.z-5,1.2,.75,.72);box9(b,5,gold,r.x,y+.88,r.z-5,1.22,.12,.75)
 }
}
function ruinPrompt14(){if(!land9()||arena||riding10())return null;let r=ruins14.find(r=>Math.hypot(P.x-r.x,P.z-r.z+4)<3);
 if(!r)return null;
 return {x:r.x,z:r.z-4,label:P.profile.ruins14.includes(r.code)?'Survey fallen citadel':'Search ruined citadel',action9:()=>{if(P.profile.ruins14.includes(r.code))return notify('The old chamber is quiet.');P.profile.ruins14.push(r.code);give9('gem',2);P.gold+=28;exp(45);save(true);notify('Ancient cache · 28 gold, 2 gems and 45 XP')}}
}
