// Replan only if a landmark blocks the direct route or a moving target has changed course.
function pathTo(a,x,z){
 let step=1.12,cells=new Map(),open=[],best=null;
 function enqueue(i,j,g,prev){
 if(Math.abs(i)>19||Math.abs(j)>19)return;
 let u=a.x+i*step,v=a.z+j*step,id=i+','+j;
 if((cells.get(id)?.g??Infinity)<=g||blocked(u,v,.39))return;
 if(prev)g+=.55*Math.max(0,sampleTerrain(u,v).cost-.87);
 let h=Math.hypot(x-u,z-v),p={i,j,x:u,z:v,g,prev,h,f:g+h*1.13};
 cells.set(id,p);open.push(p)
 }
 enqueue(0,0,0,null);
 for(let k=0;k<245&&open.length;k++){
 let idx=0;for(let i=1;i<open.length;i++)if(open[i].f<open[idx].f)idx=i;
 let p=open.splice(idx,1)[0];if(p.closed)continue;p.closed=true;
 if(!best||p.h<best.h)best=p;
 if(p.h<1.1)break;
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
 if(!i&&!j||blocked(p.x+i*step*.5,p.z+j*step*.5,.36))continue;
 enqueue(p.i+i,p.j+j,p.g+step*(i*j?1.414:1),p)
 }
 }
 let path=[];while(best&&best.prev){path.unshift({x:best.x,z:best.z});best=best.prev}return path
}
function walk(a,x,z,speed,dt){
 if(!a.route||combatClock>=a.planAt||Math.hypot(a.goX-x,a.goZ-z)>3.8){
 a.goX=x;a.goZ=z;a.planAt=combatClock+.86+.04*a.phase;
 a.route=dist(a,{x,z})>2.35&&!clearLine(a,{x,z})?pathTo(a,x,z):[]
 }
 while(a.route.length&&dist(a,a.route[0])<.48)a.route.shift();
 let q=a.route[0];steerActor(a,q?q.x:x,q?q.z:z,speed,dt)
}
function remember(a,phrase){
 let b=getBond(a);b.memo=phrase;b.when=P.day
}
function memory(a,b){
 if(b.married)return 'Welcome home, '+P.name+'. I’ve left a lamp burning for you.';
 if(b.memo)return (P.day===b.when?'Earlier today':'On day '+b.when)+', '+b.memo;
 if(P.ending)return P.ending==='light'?'The snow is melting on the high passes. Your choice brought spring back.':'The traders tell me there are green leaves below Emberfall now.';
 if(a.role==='Camp marshal'&&P.training>=3)return 'I saw the dents in those training posts. You’re ready for the hunt.';
 return a.line
}
function socialPulse(a,d){
 if(a===buddy||a.id==='camp-npc1'&&!P.quest||a.role==='Camp marshal'||d<3.8||P.time<7||P.time>20)return false;
 if(combatClock>=(a.visitAt||0)){
 a.visitAt=combatClock+14+2*a.phase;
 let neighbors=actors.filter(v=>v!==a&&v!==buddy&&v.kind==='npc'&&!v.away&&dist(v,a)<12&&v.role!=='Camp marshal'&&dist(v,P)>3.2);
 let other=neighbors[Math.floor(hash(a.homeX,P.day,Math.floor(combatClock/12))*neighbors.length)];
 if(other&&!other.meeting&&a.phase<4.5){
 a.meeting=other.id;other.meeting=a.id;other.till=a.till=combatClock+5.6;other.visitAt=combatClock+22;
 }
 }
 if(a.meeting){
 let other=actors.find(v=>v.id===a.meeting&&!v.away);
 if(!other||other===buddy||a.till<combatClock||dist(other,P)<2.8){a.meeting=null;return false}
 a.task=(a.role==='Merchant'?'Trading with ':'Talking to ')+other.name;
 if(dist(a,other)>1.68)walk(a,other.x,other.z,1.42,1/60);else a.dir=bearing(a,other);
 return true
 }
 return false
}
function tactic(a,dt,d,see,dir,beast){
 if(!see||d>14)return false;
 if(a.brace>0){
 a.dir=dir;a.task='Blocking';return true
 }
 if(!beast&&!a.boss&&d<6.2&&a.observed>=2&&!a.broken&&a.blockWait<=0&&a.lastStyle!=='power'){
 a.brace=.78;a.blockWait=5.3;a.observed=0;a.wind=0;a.task='Blocking';return true
 }
 if(!a.boss&&!a.trial&&a.hp<a.maxHp*.23&&!a.fled&&d<5.2){
 a.fled=true;a.fleeUntil=combatClock+1.22;a.safeX=a.x-6*Math.sin(dir);a.safeZ=a.z-6*Math.cos(dir)
 }
 if(a.fleeUntil>combatClock){a.task='Pulling back';walk(a,a.safeX,a.safeZ,4.5,dt);return true}
 if(a.lastStyle==='ranged'&&!beast&&!a.boss&&d>4.1&&d<12&&a.evadeWait<=0){
 a.evadeWait=3.8;a.evadeTime=.38;a.evadeSide=a.phase>3?1:-1
 }
 if(a.evadeTime>0){
 a.task='Sidestepping';walk(a,a.x+Math.cos(dir)*a.evadeSide*2,a.z-Math.sin(dir)*a.evadeSide*2,4.4,dt);a.dir=dir;return true
 }
 if(beast&&d>3.1&&d<11){
 let pack=actors.filter(v=>v.species==='beast'&&!v.dead&&v.alert>0&&dist(P,v)<11).sort((a,b)=>a.id.localeCompare(b.id));
 let idx=pack.indexOf(a);
 if(idx>0){
 let wing=idx%2?1:-1,angle=bearing(P,pack[0])+wing*1.68;
 if(!a.surroundUntil)a.surroundUntil=combatClock+1.56;
 if(combatClock<a.surroundUntil){
 a.task=wing>0?'Flanking right':'Flanking left';walk(a,P.x+Math.sin(angle)*2.5,P.z+Math.cos(angle)*2.5,5.37,dt);a.dir=dir;return true
 }
 }
 }
 return false
}
function tickMind(a,dt){
 for(let key of ['blockWait','brace','evadeWait','evadeTime','recover','broken'])a[key]=Math.max(0,(a[key]||0)-dt);
 if(!a.recover)a.poise=Math.max(0,(a.poise||0)-15*dt)
}
function chooseOrder(k){
 if(!buddy)return;
 buddy.order=k;notify(buddy.name+' · '+({follow:'Following',fight:'Engaging',cover:'Covering',wait:'Holding position'})[k]);
 if(k==='wait'){buddy.anchorX=buddy.x;buddy.anchorZ=buddy.z}
 let b=getBond(buddy);b.answer=k==='follow'?'I’m right behind you.':k==='wait'?'I’ll wait here until you come back.':k==='cover'?'I’ll stay close and watch your back.':'I’ll engage any threats ahead of you.';
 renderPanel()
}
function orders(a,b){
 let help=document.createElement('section');help.className='memory';
 let memo=memory(a,b)+' · '+(a.trait||'Practical')+' · '+(traits11[a.trait]||traits11.Practical);
 help.innerHTML='<small>What '+esc(a.name)+' remembers</small><p>'+esc(memo)+'</p>';
 if(a===buddy){
 let order=a.order||'fight';
 help.innerHTML+='<div class="row">'+[['follow','Follow'],['fight','Engage'],['cover','Protect me'],['wait','Wait here']].map(([k,label])=>`<button class="small ${order===k?'active':''}" onclick="chooseOrder('${k}')">${label}</button>`).join('')+'</div>'
 }
 $('body').append(help)
}
function allyPlan(a,d,dt){
 if(a.order==='follow')return false;if(a.order==='wait'){a.task='Holding position';if(dist(a,{x:a.anchorX,z:a.anchorZ})>1)walk(a,a.anchorX,a.anchorZ,3.6,dt);return true}
 let enemy=actors.filter(v=>v.kind==='enemy'&&!v.dead&&dist(P,v)<(a.order==='cover'?7:a.trait==='Curious'?19:13)&&clearLine(a,v)).sort((x,y)=>(x.wind>0?-4:0)+dist(P,x)-(y.wind>0?-4:0)-dist(P,y))[0];
 if((a.role==='Herbalist'||a.trait==='Practical')&&P.hp<maxHP()*.68&&allyClock<=0){
 a.task='Coming to heal you';if(d>3.6)walk(a,P.x,P.z,6,dt);
 else{P.hp=Math.min(maxHP(),P.hp+38);allyClock=13;burst(P,[.22,.96,.65]);remember(a,'I dressed your wounds while we were on the road.')}
 return true
 }
 if(!enemy)return false;
 if(a.order==='cover'&&d>3.4){walk(a,P.x,P.z,6.8,dt);a.task='Returning to guard';return true}
 if(a.order==='cover'&&dist(P,enemy)>3.1){
 let angle=bearing(P,enemy);walk(a,P.x+1.7*Math.sin(angle),P.z+1.7*Math.cos(angle),5.5,dt);a.task='Guarding you';return true
 }
 a.task='Engaging '+enemy.name;
 if(dist(a,enemy)>2.12)walk(a,enemy.x,enemy.z,5.6,dt);
 else if(a.cd<=0){a.dir=bearing(a,enemy);a.cd=1.86;a.release=.34;impact(enemy,(11+P.level*2)*(a.trait==="Adventurous"?1.5:1),2,a.dir,a);remember(a,'we fought '+enemy.name+' together.')}
 return true
}
