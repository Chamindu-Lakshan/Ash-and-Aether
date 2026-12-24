// The east bank is a continuous part of Asterfall. Plot and road coordinates
// are relative to the processional axis, but world coordinates are saved.
function bank191(x,z){return x>=288&&x<672&&z>=-432&&z<528}
function city191(x=P.x,z=P.z){return land9()&&bank191(x,z)}
const steps191=[-169,-64,36,140,242],bridges191=[-136,68,312];
const rows191=[-136,-94,-34,6,68,110,170,212,272,312,354,396,438,480];
const wards191=[
 ['Crown Heights',0,-219,'Lionspire • cross the three drawbridges'],
 ['Lionheart Ward',-72,-136,'Walled manors and the ducal court'],
 ['Silver Terrace',72,-94,'Silk merchants and counting houses'],
 ['Cathedral Hill',69,-136,'Sun basilica and cloister'],
 ["Scholar’s Heights",-70,-94,'Library, scriptorium and colleges'],
 ['High Council Ward',-66,-34,'Magistrates and petition hall'],
 ['Grand Exchange',0,68,'Auction stalls, provisions and money changers'],
 ['Adventurers’ Square',68,6,'Guild contracts and lodging'],
 ['Iron Street',-73,110,'Smiths, armorers and toolmakers'],
 ['Artisan Quarter',72,110,'Glass, cloth and joinery'],
 ['Old Solcourt',-480,138,'Founding town • guilds, Old Court and harbor'],
 ['Hearthward',-71,212,'Courtyard homes and bakehouses'],
 ['Lantern Quarter',70,170,'Evening inns • licensed venues in Old Solcourt'],
 ['Festival Square',0,212,'Performance steps and public fountain'],
 ['Garrison Ward',70,-34,'Drill yard and guard hall'],
 ['Rivergate',-119,68,'West bridge, mill and wharves'],
 ['Lowmarket',-52,312,'Caravans and cheap rooms'],
 ['Outer Commons',0,438,'Orchards, fields and farmsteads']
].map(([name,u,z,description],i)=>({name,x:480+u,z,description,i,kind:'capital'}));
function ward191(x,z){
 if(z<-185)return wards191[0];
 if(z>365)return wards191[17];
 if(x<370)return wards191[15];
 let best=Infinity,r;for(let q of wards191){
  if(q.i===10||!q.i)continue;
  let d=(q.x-x)**2*.6+(q.z-z)**2;if(d<best){best=d;r=q}
 }return r
}
function river191(x,z){return Math.abs(x-336)<9&&z>-404&&z<507}
function crossing191(z){return bridges191.some(v=>Math.abs(z-v)<6)}
function level191(z){let h=3;for(let v of steps191)h+=10*smooth(clamp((v+12-z)/24,0,1));return h}
function relief191(x,z,h){
 const edge=Math.min(x-288,672-x,z+432,528-z);
 let target=level191(z);
 if(x<366)target*=.12+.88*smooth(clamp((x-310)/56,0,1));
 return mix(h,target,smooth(clamp(edge/24,0,1)))
}
function axis191(z){
 const bends=[[-190,0],[-81,0],[-48,-7],[20,-7],[55,0],[124,0],[156,7],[226,7],[257,0],[330,0],[375,-9],[410,-9],[435,0],[530,0]];
 for(let i=1;i<bends.length;i++){const [a,x]=bends[i-1],[b,y]=bends[i];if(z<b)return mix(x,y,clamp((z-a)/(b-a),0,1))}
 return 0
}
const lots191=[],paved191=[],stones191=[],foliage191=[],walls191=[],spires191=[],halls191=[];
function road191(x,z,X,Z,w,rank=1){paved191.push({x:x+480,z,X:X+480,Z,w,rank})}
function lot191(u,z,dir,w,d,n,type,seed){
 let x=u+480,i=lots191.length,q=ward191(x,z);
 let label=type||['Baker','Clothier','Apothecary','Residence','Residence','Residence','Residence','Residence','Inn','Produce','Residence','Townhouse'][seed%12];
 let a={x,z,dir,w,d,n,seed,i,q,label,side:Math.round(Math.sin(dir*PI/2)),face:Math.round(Math.cos(dir*PI/2))};
 a.rx=(a.side?d:w)/2;a.rz=(a.side?w:d)/2;
 a.entry={x:x+a.side*(d/2+1),z:z+a.face*(d/2+1),name:label};
 lots191.push(a);return a
}
function local191(a,x,z){return [(x-a.x)*a.face-(z-a.z)*a.side,(x-a.x)*a.side+(z-a.z)*a.face]}
function from191(a,x,z){return {x:a.x+x*a.face+z*a.side,z:a.z-x*a.side+z*a.face}}
function plan191(){
 let seed=7,rand=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 for(let z=-196;z<512;z+=4)road191(axis191(z),z,axis191(z+4),z+4,18,3);
 for(let a of [-112,-65,66,119]){
  let last=a;for(let [i,z] of rows191.entries()){
   let X=a+Math.round(4*Math.sin(i*1.64+a));if(i)road191(last,rows191[i-1],X,z,Math.abs(a)>90?5:8);
   last=X
  }
 }
 for(let [i,z] of rows191.entries()){
  let axis=axis191(z),major=bridges191.includes(z),plaza=[68,212].includes(z);
  road191(major?-192:-121,z,major?162:142,z,major?12:i%2?8:10,major?2:1);
  if(plaza)road191(axis-24,z,axis+24,z,32,2);
  for(let t of [-1,1]){
   for(let s of [-1,1]){
    // Deliberate gaps for lanes, public courts and the widening of the avenue.
    for(let [A,B] of [[axis*s+(plaza?29:27),54],[76,101],...(s>0?[[129,156]]:[])]){
     if(i>=10&&A>75&&(i+s+t)%3!==0)continue;
     let landmark=A===76&&t<0?({'0,-1':'Ducal court','0,1':'Sun basilica','1,-1':'Grand library','1,1':'Silk exchange','2,-1':'Council hall','2,1':'Watch house','3,1':'Adventurers’ Guild','4,-1':'Caravan inn','4,1':'Goldsmith','5,-1':'Smithy','5,1':'Weavers’ hall','6,1':'Lantern inn','7,-1':'Hearth bakery','9,-1':'Grain hall'})[i+','+s]:null;
     let n=landmark?1:Math.max(1,Math.floor((B-A)/(8.4+rand()*2.8))),rest=B-A;
     for(let j=0;j<n;j++){
      let size=j===n-1?rest:rest/(n-j)+rand()*1.4-.7;
      let w=size-1.35,d=8.1+rand()*2.1,gap=major?7.4:5.65;
      let floors=landmark?3:i>9?1+(rand()>.7):1+Math.floor(rand()*(i<3?4:3));
      lot191(s*(A+size/2),z+t*(gap+rand()*1.25+d/2),t<0?0:2,w,d,floors,landmark,seed);
      rest-=size;A+=size
     }
    }
   }
   if(!plaza)for(let s of [-1,1]){
    let d=9+rand()*1.4,mid=z+t*12.15;
    lot191(axis191(mid)+s*(11.8+d/2),mid,s>0?3:1,9.55+rand()*1.7,d,i>=10?1:2+Math.floor(rand()*2),null,seed)
   }
  }
  for(let s of [-1,1]){
   if(plaza)for(let t of [-1,1])for(let j=0;j<3;j++)stones191.push([axis+s*(11+5*j),z+t*9,'stall']);
   for(let t of [-1,1])foliage191.push([axis+s*(plaza?24:9.6),z+t*(major?7:5),'lamp'])
  }
 }
 // The walls follow the cliff lip on the east and stop at the mercantile gates.
 for(let [a,b] of [[-182,61],[75,305],[319,361]]){
  for(let z=a;z<b;z+=6)stones191.push([161+3*Math.sin(z*.035),z,'curtain']);
 }
 for(let s of [-1,1])for(let i=0;i<12;i++)stones191.push([s*(14+i*11),331,'south']);
 for(let z of bridges191)stones191.push([-144,z,'bridge']);
 for(let u of [-104,97])for(let z of [363,403,449,485])for(let j=0;j<6;j++)foliage191.push([u+36+j*4,z,'orchard']);
 for(let z=357;z<=498;z+=6)for(let u of [-100,90])foliage191.push([u,z,'field']);
 stones191.push([-122,46,'mill']);
 for(let z of [68,212])stones191.push([axis191(z)+16,z,'fountain'])
}
plan191();
const lotGrid191=new Map(),cell191=(x,z)=>Math.floor(x/16)+','+Math.floor(z/16);
function index191(){
 for(let a of lots191)for(let x=Math.floor((a.x-a.rx-5)/16);x<=Math.floor((a.x+a.rx+5)/16);x++)
 for(let z=Math.floor((a.z-a.rz-5)/16);z<=Math.floor((a.z+a.rz+5)/16);z++){
  let k=x+','+z;if(!lotGrid191.has(k))lotGrid191.set(k,[]);lotGrid191.get(k).push(a)
 }
}
function lotAt191(x=P.x,z=P.z,r=.4){
 return lotGrid191.get(cell191(x,z))?.find(a=>Math.abs(a.x-x)<a.rx+r&&Math.abs(a.z-z)<a.rz+r)
}
