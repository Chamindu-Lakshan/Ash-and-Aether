const assert=require('node:assert/strict');
P=mkState();begin();
let data=snapshot11(P);values['ash-aether-realms-15']=data;delete values[KEY];loadSave();assert.equal(values['ash-aether-realms-15'],data);
const {w,h,d}=coast16,ids=new Int32Array(d.length);let next=0;
for(let i=0;i<d.length;i++)if(d[i]>0&&!ids[i]){
 let q=[i];ids[i]=++next;
 for(let k=0;k<q.length;k++)for(let t of [q[k]-1,q[k]+1,q[k]+w,q[k]-w])if(d[t]>0&&!ids[t]){ids[t]=next;q.push(t)}
}
let land=new Set();
for(let p of [...continents14,...islands16]){
 let id=ids[Math.round(p.x/8)+w/2+w*(h/2+Math.round(p.z/8))];
 assert(id&&!land.has(id),p.name+' has an unexpected land bridge');land.add(id);
 assert(shore9(p.x,p.z)>0,p.name)
}
for(let p of [...places9,...yards10,...ruins14,...doors10,...towns.filter(s=>s.realm==='surface')])assert(oceanCoast14(p.x,p.z)>0,p.name);
console.log('4 separate continents, 12 distinct island landings, main settlements, ruins and stables verified.');
openPanel('map');let a=chart11,cv=$('chart');assert.equal(a.hits.filter(t=>t.region!=null).length,4);
if(process.env.ATLAS_CAPTURE)fs.writeFileSync(process.env.ATLAS_CAPTURE,cv.toBuffer('image/png'));
cv.clientWidth=360;paintAtlas11();assert.equal(a.hits.filter(t=>t.region!=null).length,4);if(process.env.ATLAS_CAPTURE)fs.writeFileSync("/tmp/mobile16.png",cv.toBuffer("image/png"));cv.clientWidth=1100;paintAtlas11();
let t=a.hits.find(t=>t.region===2);selectMap11(t.x,t.y);assert.equal(a.region,2);
assert.deepEqual(a.results.map(i=>catalog11()[i]).filter(p=>p.kind==='capital').map(p=>p.name).sort(),['Canopy Rise','Jade Quay']);
quick16('island');assert.equal(a.results.length,12);
$('queryMap11').value='vespera';search16();assert.equal(a.results.length,1);selectSpot11(a.results[0]);assert.equal(a.dx,islands16[0].x);
routePoint11();assert.equal(waypoint.name,'Vespera');assert.equal(P.x,0);openPanel('map');region16(-1);
cv.getBoundingClientRect=()=>({left:0,top:0,width:550,height:350});
const pointer=(id,x,y,type='pointerup')=>({type,pointerId:id,clientX:x,clientY:y,preventDefault(){}});
cv.onwheel({...pointer(1,300,175),deltaY:-1});assert.equal(Math.round(a.x+50/a.zoom),600);
let k=a.zoom;cv.onpointerdown(pointer(1,225,170));cv.onpointerdown(pointer(2,325,170));cv.onpointermove(pointer(2,425,170));assert.equal(a.zoom,k*2);
cv.onpointerup(pointer(1,225,170));cv.onpointerup(pointer(2,425,170));assert.equal(a.dx,null);
let old=a.x;cv.onpointerdown(pointer(1,280,130));cv.onpointermove(pointer(1,245,130));cv.onpointerup(pointer(1,245,130));assert(a.x>old&&!a.panning);
region16(-1);$('queryMap11').value='Dwarven';search16('capital');assert.equal(a.results.length,1);
a.routes=a.fog=true;findMe16();assert.equal(a.x,P.x);assert(a.tiles.size>0);
console.log('Map label hit tests, region and kingdom filters, island tracking, wheel anchoring, pinch and drag verified.');
closePanel();harbor9(4);
openPanel('map');assert(chart11.sea);assert.equal(catalog11().length,21);if(process.env.ATLAS_CAPTURE)fs.writeFileSync('/tmp/ferry16.png',$('chart').toBuffer('image/png'));quick16('island');selectSpot11(0);assert($('boarding16').innerHTML.includes('embark9(11)'));closePanel();
function sail(){for(let n=0;n<6000&&!P.voy.arrived;n++)cruise9(.1);assert(P.voy.arrived);landShip9()}
for(let p of islands16){
 embark9(p.port);assert.equal(P.voy.to,p.port);if(p.port===11){cruise9(.1);openPanel('map');findMe16();assert.equal(chart11.x,P.voy.x/seaScale14);closePanel();save(true);loadSave();assert.equal(P.voy.to,11)}
 sail();assert(land9());assert.equal(P.x,p.x);assert.equal(P.z,p.z);assert(!water9());assert(!blocked(P.x,P.z),p.name);
 if(p.port===11){save(true);loadSave();assert.equal(P.x,p.x)}
 let r=closest();assert(r?.label?.includes('Return ferry'),p.name+' '+r?.label);r.action9();assert.equal(P.voy.to,4);
 sail();assert.equal(P.ex,'port');assert.equal(P.life.port,4)
}
console.log('12 return ferry trips, voyage save, surface reload, ground and collision checks passed.');
