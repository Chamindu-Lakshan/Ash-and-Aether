// The surface renderer, water, atlas and navigation use one signed coastal distance field.
// Coordinates are metres, north is negative Z. Rings 1–4 are mainland, 5+ are islands.
const islands16=[
 ['Vespera',-3090,-1310,'Western subcontinent'],['Oris',1430,1070,'Eastern subcontinent'],
 ['Cinder Key',-1180,-1260,'Volcanic isles'],['Silversail',720,-1450,'The northern passage'],
 ['Pearl Keys',1390,-610,'Coral shoals'],['Ternrock',-1180,1500,'The inner sea'],
 ['Saffron Isle',-3640,1720,'Sunset archipelago'],['Glasswing',3950,2460,'The southern passage'],
 ['Skylark',3030,-2340,'Northwind strait'],['Redhaven',-5170,200,'The outer banks'],
 ['Lunara',4650,-2750,'Moonrise chain'],['Whisper Cay',-230,1260,'Pearl strait']
].map(([name,x,z,description],i)=>({name,x,z,kind:'island',description,port:i+11}));
const shores16=[
 // Asterfall. The western fork doubles back across a drowned valley.
 [-4720,-450,-4080,-810,-3570,-640,-3260,-330,-2770,-570,-2520,-300,-2030,-500,-1770,-860,-1300,-650,-850,-930,-570,-690,-240,-830,210,-790,820,-970,610,-600,990,-320,790,-110,1090,260,950,640,670,460,500,890,160,680,60,750,-110,735,-540,930,-710,670,-930,710,-1460,1210,-1810,1060,-1550,680,-1920,470,-2120,710,-2510,580,-2950,940,-3380,1160,-3990,1040,-3350,780,-3080,470,-2440,190,-2200,-20,-3030,200,-3630,-60,-3890,220,-4250,130,-4600,490,-4380,10,-3870,-290,-4270,-460],
 // Nivara. Ice channels and long spits of the northern shelf.
 [-5320,-2750,-4660,-3290,-4200,-3240,-4040,-3700,-3620,-3870,-3720,-3430,-3250,-3690,-3390,-3240,-2790,-3530,-2260,-3420,-1880,-3850,-1330,-3700,-1460,-3260,-1180,-3190,-810,-3710,-190,-3880,350,-3680,960,-3900,1710,-3530,2530,-3670,3110,-3340,2330,-3260,1910,-2900,2440,-2720,1790,-2510,1560,-2080,1100,-2420,730,-2060,240,-2160,-230,-1750,-630,-2050,-1070,-1870,-1470,-2210,-2170,-2120,-2330,-2570,-2740,-2360,-3260,-2810,-3760,-2650,-4150,-2170,-4510,-2280,-4070,-2900,-4670,-2700,-4960,-2460],
 // Elarion. A hook around a great east-facing gulf.
 [1860,-1240,2210,-1890,2610,-1500,3090,-1730,3440,-2180,3980,-2010,4410,-2240,4680,-1810,5250,-1970,5810,-1550,5240,-1420,4980,-1080,4460,-1220,4080,-710,3680,-660,3310,-250,4090,-340,4670,110,4950,540,5280,330,5760,730,5400,990,5630,1680,5090,1320,4700,1600,4590,2070,4210,1770,4280,1170,3870,810,3560,1220,3520,1780,2890,2100,3180,1500,2770,1120,2470,1270,2170,680,2350,200,2050,-100,2410,-470,2280,-910],
 // Kharad. Rift coast, broad uplands and an elongated eastern arm.
 [-4560,2960,-4190,2680,-3440,2700,-3020,2340,-2740,2520,-2220,1650,-1910,1820,-2070,2350,-1690,2100,-1130,2260,-800,1910,-460,2180,10,2010,400,2340,890,2040,1430,2330,2050,1930,2310,2350,2790,2480,2870,2940,3340,3290,2490,3130,2280,2760,1670,2860,1290,3260,1650,3680,1030,3560,600,3130,320,3610,-260,3850,-690,3520,-1260,3760,-1620,3350,-2080,3570,-2820,3440,-3230,3130,-2680,3090,-2190,2700,-3200,2860,-3960,3260],
 [-4130,-1570,-3690,-1900,-3340,-1750,-2760,-1940,-2600,-1630,-2130,-1500,-2410,-1070,-2730,-1270,-2920,-900,-3520,-990,-3470,-1430],
 [920,960,1280,780,1240,400,1730,660,1820,1140,2150,1480,1750,1550,1730,1430,1490,1240,980,1330],
 [-1510,-1170,-1360,-1550,-960,-1470,-840,-1120,-1200,-1040],
 [470,-1220,510,-1490,950,-1860,1030,-1530,820,-1250],
 [1110,-400,1240,-780,1670,-990,1510,-510,1310,-270],
 [-1590,1720,-1310,1370,-970,1250,-880,1690,-1230,1810],
 [-4290,2050,-3940,1550,-3630,1460,-3360,1680,-2820,1460,-3170,1880,-3820,2030],
 [3530,2150,4020,2220,4440,2530,4180,2770,3780,2660],
 [2520,-2110,2820,-2440,3300,-2630,3210,-2230],
 [-5450,860,-5500,240,-5150,-320,-4810,40,-5000,360],
 [3910,-2870,4410,-3160,4770,-3050,5190,-2460,4520,-2550],
 [-480,1290,-430,1070,-80,1090,40,1270]
];
const coast16=(()=>{
 const w=1650,h=1050,n=w*h,S=8,mask=new Uint8Array(n),d=new Float32Array(n),region=new Uint8Array(n);
 function ring(a,id){
  for(let y=0;y<h;y++){
   let z=(y-h/2)*S,X=[];
   for(let i=0,j=a.length-2;i<a.length;j=i,i+=2){
    let b=a[i+1],c=a[j+1];if((b>z)!==(c>z))X.push(Math.ceil((a[i]+(a[j]-a[i])*(z-b)/(c-b))/S+w/2))
   }
   X.sort((a,b)=>a-b);for(let k=1;k<X.length;k+=2)mask.fill(id,y*w+X[k-1],y*w+X[k])
  }
 }
 shores16.forEach((a,i)=>ring(a,i+1));
 let seed=76285;function rnd(){seed=Math.imul(seed,1664525)+1013904223|0;return (seed>>>0)/4294967296}
 // Broken chains of islets, following the volcanic arcs.
 for(let [x,z,X,Z,num] of [[-5600,-1740,-4520,-1040,14],[-5020,1400,-4330,2450,11],[-2930,1000,-2030,1280,10],[-660,-1420,200,-1240,7],[1190,-1990,1970,-1620,8],[2910,-3060,3950,-3290,10],[5050,-700,5900,-150,10],[5480,2130,4680,3180,14],[3590,2940,4200,3660,7],[540,1070,490,1890,9],[-5030,2690,-4190,3700,8]]){
  for(let i=0;i<num;i++){let t=i/num,u=x+(X-x)*t+220*(rnd()-.5),v=z+(Z-z)*t+220*(rnd()-.5),r=30+rnd()*92;
   ring([u-r*1.6,v+r*.5,u-r*.6,v-r*.7,u+r*1.4,v-r*.8,u+r*.3,v+r*.6],20)}
 }
 const lattice=Float32Array.from({length:65536},()=>rnd()*2-1);
 function field(x,y){
  let a=Math.floor(x),b=Math.floor(y),i=(a+b*331)&65535,u=x-a,v=y-b;u*=u*(3-2*u);v*=v*(3-2*v);
  return (1-v)*(lattice[i]*(1-u)+lattice[i+1&65535]*u)+v*(lattice[i+331&65535]*(1-u)+lattice[i+332&65535]*u)
 }
 function warp(x,y){return field(x/47,y/47)*17+field(x/18,y/18)*9+field(x/7,y/7)*5+field(x/3,y/3)*2.8+field(x,y)*1.5}
 const ids=new Uint8Array(n);
 for(let i=0;i<n;i++){
  let x=i%w,y=i/w|0,u=Math.round(x+warp(x,y)),v=Math.round(y+warp(y+940,x+73)),id=mask[u+w*v]||0;
  if(u<0||v<0||u>=w||v>=h)id=0;
  ids[i]=id;if(id>0&&id<=4)region[i]=id;
 }
 // Keep each ferry landing on its own headland, even at maximum displacement.
 for(let [j,p] of islands16.entries())for(let y=-12;y<=12;y++)for(let x=-12;x<=12;x++)
 if(x*x+y*y<90)ids[(Math.round(p.z/S)+h/2+y)*w+Math.round(p.x/S)+w/2+x]=j+5;
 function transform(a,owners){
  function step(i,j,r){if(a[j]+r<a[i]){a[i]=a[j]+r;if(owners)region[i]=region[j]}}
  for(let i=w+1;i<n-w-1;i++){step(i,i-1,8);step(i,i-w,8);step(i,i-w+1,11.314);step(i,i-w-1,11.314)}
  for(let i=n-w-2;i>w;i--){step(i,i+1,8);step(i,i+w,8);step(i,i+w-1,11.314);step(i,i+w+1,11.314)}
 }
 for(let i=0;i<n;i++)d[i]=region[i]?0:1e5;
 transform(d,true);
 // Assign one climate to the whole of each named island, including the far shore.
 for(let i=0;i<n;i++)if(ids[i]>=5&&ids[i]<=16)region[i]=[1,1,1,2,3,4,4,3,3,1,3,1][ids[i]-5];
 for(let i=0;i<n;i++)d[i]=i>w&&i<n-w-1&&(!ids[i]!==!ids[i+1]||!ids[i]!==!ids[i-1]||!ids[i]!==!ids[i+w]||!ids[i]!==!ids[i-w])?4:1e5;
 transform(d,false);for(let i=0;i<n;i++)if(!ids[i])d[i]=-d[i];
 return {w,h,S,d,region,field}
})();
function oceanCoast14(x,z){
 const {w,h,S,d}=coast16;let u=x/S+w/2,v=z/S+h/2;
 if(u<2||v<2||u>=w-2||v>=h-2)return -500;
 let a=u|0,b=v|0,i=a+b*w;u-=a;v-=b;
 return (1-v)*((1-u)*d[i]+u*d[i+1])+v*((1-u)*d[i+w]+u*d[i+w+1])
}
function continentAt14(x,z){
 let {w,h,S,region}=coast16;
 return region[Math.max(2,Math.min(w-3,Math.round(x/S+w/2)))+w*Math.max(2,Math.min(h-3,Math.round(z/S+h/2)))]-1
}
