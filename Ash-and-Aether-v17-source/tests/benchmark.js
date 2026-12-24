await flora8.decode();innerWidth=can.clientWidth=800;innerHeight=can.clientHeight=450;P=mkState();P.level=15;begin();if(process.argv[4]==='light'){P.profile.lod='light';lodStep12(0)}resize();
const bench=(name,frames=55)=>{
let times=[],logic=[],paint=[],batches=[],stats=a=>[.5,.95,1].map(v=>a.slice().sort((x,y)=>x-y)[Math.ceil(a.length*v)-1].toFixed(2));
for(let i=-8;i<frames;i++){
let t0=performance.now();if(arena&&i%15===0)attack();update(1/60);if(i%6===0)updateHUD();let t1=performance.now();yaw+=.003;render();showLabels();let t2=performance.now();
if(i>=0){times.push(t2-t0);logic.push(t1-t0);paint.push(t2-t1)}
}
console.log(JSON.stringify({name,total:stats(times),logic:stats(logic),paint:stats(paint),count:actors.length,frames,canvas:[can.width,can.height],slow:times.filter(t=>t>33.33).length}))
}
move9(null,0,146,0,'');bench("Solcourt");travel('camp');startTrial('camp');bench('camp combat');
