// One jointly owned suite, kept separate from temporary rentals.
function restoreHome183(v,spouse){
 if(!spouse||!v||spouse!==v.owner||typeof v.key!=='string'||!/^\d+:\d+:[12]:[0-3]$/.test(v.key))return null;
 const [p,b]=v.key.split(':').map(Number);
 if(buildings9[p]?.[b]?.u!==12)return null;
 const n=x=>Number.isSafeInteger(x)&&x>0?Math.min(10000000,x):0;
 return {key:v.key,owner:spouse,savings:n(v.savings),supper:n(v.supper),last:n(v.last),decor:v.decor===true}
}
function owns183(i=bedNear15()){
 const home=P.profile.home;
 return i>=0&&home&&home.owner===P.spouse&&home.key===innKey14(i)
}
function family183(){
 const id=P.spouse,b=P.bonds[id],r=P.profile.bonds[id],a={...r?.portrait,id};
 if(!confirmed183||!b||!r||!adult14(a)||!r.romanceFlag)return '';
 const v=P.profile.home,here=owns183();
 let dest='';
 if(v){
  const [p,n,f,i]=v.key.split(':').map(Number);
  dest=places9[p].name+' · '+buildings9[p][n].name+' · Floor '+f+' · Room '+(i+1)
 }
 return `<section class="hearth"><small>HOUSEHOLD</small><h3>Home with ${esc(b.name)}</h3>
 ${!v?`<p>Stand by an upstairs guest bed to buy that suite together. Ownership replaces nightly rent.</p><button onclick="homeAction183('buy')" ${P.gold<300||bedNear15()<0?'disabled':''}>Buy shared home · 300 gold</button>`:
 `<p>${esc(dest)} · ${v.decor?'Furnished':'Unfurnished'}</p><button onclick="homeAction183('track')">Track home</button>
 <p>Household savings · ${v.savings} gold</p><div class="row"><button onclick="homeAction183('deposit')" ${P.gold<25?'disabled':''}>Deposit 25</button><button onclick="homeAction183('withdraw')" ${v.savings<25?'disabled':''}>Withdraw 25</button></div>
 ${!here?'<p>Visit your bed to decorate or make supper together.</p>':`<div class="row">${v.decor?'':`<button onclick="homeAction183('decorate')" ${v.savings<50?'disabled':''}>Furnish · 50 savings</button>`}
 <button onclick="homeAction183('meal')" ${!v.supper||P.time<17||P.time>=22||!qty9('grain')||r.tension?'disabled':''}>Share supper · 1 wheat</button></div>`}
 <p>${v.supper?'Supper planned for day '+v.supper+' · 17:00–22:00':v.last===P.day?'We ate together today.':'Plan family supper at home. Remember to bring wheat.'}</p>
 ${v.supper?'<button onclick="homeAction183(\'cancel\')">Cancel plans</button>':v.last===P.day||r.tension?'':'<button onclick="homeAction183(\'plan\')">Plan supper</button>'}`}
 </section>`
}
function familyClock183(){
 const v=P.profile.home;
 if(!v?.supper||v.supper>P.day||v.supper===P.day&&P.time<22)return;
 v.supper=0;const r=P.profile.bonds[P.spouse];
 if(r&&!r.tension){r.tension='missed';notify('You missed supper. Talk with your spouse.')}
}
function homeAction183(cmd){
 if(modal!=='social'||!family183())return;
 let v=P.profile.home,r=P.profile.bonds[P.spouse],a={...r.portrait,id:P.spouse},i=bedNear15();
 familyClock183();
 if(!v){
  if(cmd!=='buy'||P.gold<300||i<0)return;
  P.gold-=300;P.profile.home={key:innKey14(i),owner:P.spouse,savings:0,supper:0,last:0,decor:false};
  remember183(a,'we bought our first home.')
 }else if(cmd==='track'){
  const [p,b]=v.key.split(':').map(Number),d=buildings9[p][b];
  return guide10({name:'Shared home',x:d.x,z:d.doorZ+2})
 }else if(cmd==='deposit'&&P.gold>=25){P.gold-=25;v.savings+=25}
 else if(cmd==='withdraw'&&v.savings>=25){P.gold+=25;v.savings-=25}
 else if(cmd==='plan'&&!r.tension&&!v.supper&&v.last!==P.day)v.supper=P.day+(P.time>=22?1:0);
 else if(cmd==='cancel')v.supper=0;
 else if(cmd==='decorate'&&owns183(i)&&v.savings>=50&&!v.decor){
  v.savings-=50;v.decor=true;remember183(a,'we furnished our room together.')
 }else if(cmd==='meal'&&owns183(i)&&v.supper===P.day&&P.time>=17&&P.time<22&&!r.tension&&qty9('grain')>0){
  give9('grain',-1);v.last=P.day;v.supper=0;
  P.profile.bonded=Math.max(P.profile.bonded,time9()+(v.decor?16:10));
  P.sta=100;r.affinity=Math.min(100,r.affinity+3);
  remember183(a,'we cooked supper and talked until the lanterns went out.');
  notify('Shared supper · stamina restored and bonded')
 }else return;
 save(true);renderPanel()
}
function homeDecor183(){
 const v=P.profile.home;if(!P.room||!v?.decor)return;
 const i=+v.key.split(':')[3];if(!owns183(i))return;
 const d=room9(),[x,z]=suites15[i];
 draw(homeBanner183,model(d.x+x,P.room.floor*rise15,d.z+z-.91,0))
}
const homeBanner183=meshFrom(b=>{
 box9(b,3,oak9,0,2.61,0,1.45,.08,.12);
 banner(b,0,2.59,.08,hex(0x963955),.87);
 lantern(b,.65,2.26,.09,.6)
});
