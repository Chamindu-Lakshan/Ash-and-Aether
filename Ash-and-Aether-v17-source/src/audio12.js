// Six gain buses and a capped pool of short, synthesised emitters.
let mix12=null;
const busNames12=['Master','Music','Ambience','Effects','Steps','Voices'];
function wakeAudio12(){
 if(muted||mix12||!window.AudioContext&&!window.webkitAudioContext)return;
 try{
 audio=audio||new (window.AudioContext||window.webkitAudioContext)();audio.resume();
 let buses=busNames12.map(()=>audio.createGain());
 buses.forEach((g,i)=>{g.gain.value=P.profile.vol[i];g.connect(i?buses[0]:audio.destination)});
 let buf=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),arr=buf.getChannelData(0);
 for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1;
 let wind=audio.createBufferSource(),filter=audio.createBiquadFilter(),gain=audio.createGain();wind.buffer=buf;wind.loop=true;gain.gain.value=0;filter.type='lowpass';wind.connect(filter).connect(gain).connect(buses[2]);wind.start();
 mix12={buses,buf,filter,gain,next:0,animal:0,i:0,voices:0}
 }catch{}
}
function note12(bus,f,n,v,pan=0,delay=0,noisy=false){
 let m=mix12;if(!m||muted||m.voices>=18)return;
 let o=noisy?audio.createBufferSource():audio.createOscillator(),g=audio.createGain(),p=audio.createStereoPanner(),t=audio.currentTime+delay;
 if(noisy){o.buffer=m.buf;let l=audio.createBiquadFilter();l.frequency.value=f;o.connect(l).connect(g)}
 else{o.type=bus===5?'triangle':'sine';o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(f*(bus===5?.82:bus===2?1.32:1.002),t+n);o.connect(g)}
 p.pan.value=clamp(pan,-1,1);g.connect(p).connect(m.buses[bus]);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+Math.min(n*.25,bus===1?.44:.025));g.gain.exponentialRampToValueAtTime(.0001,t+n);
 m.voices++;o.onended=()=>m.voices--;o.start(t);o.stop(t+n+.01)
}
function voice12(a){if(!audioGate11('voice'))return;for(let i=0;i<3;i++)note12(5,(a.woman10?225:146)*(1+.08*Math.sin(a.phase+i*2)),.13,.048,0,i*(a.trait==='Curious'?.115:.18))}
function foot12(){
 let hz=P.room||P.voy?432:water9()?4600:road9(P.x,P.z)||underground9()?1850:phen8(zone8())===3?850:skyState8().rain?325:1240;
 note12(4,hz*(.94+.12*Math.random()),.122,.17,0,0,true)
}
function soundscape12(dt){
 let m=mix12;if(!m)return;
 let t=audio.currentTime,duck=['dialogue','invite12','confirm12'].includes(modal);
 m.buses.forEach((g,i)=>g.gain.setTargetAtTime(P.profile.vol[i]*(i===0&&(muted||!started||document.hidden)?0:duck&&(i===1||i===2)?.26:1),t,.13));
 if(!started||muted||document.hidden)return;
 let c=skyState8(),woods=c.b==='grove'||c.b==='meadow',battle=arena||focus||warning11>0;
 m.gain.gain.setTargetAtTime(P.room?.008:.041*c.wind+.001*clamp(py,0,75),t,.6);
 m.filter.frequency.setTargetAtTime(woods?1380:533,t,.5);
 if(t>m.next){
 let scale=scene12?(scene12.score||[0,4,7,11,14,11,7,4]):battle?[0,7,1,0,3,1,7,6]:P.voy?[0,7,12,7,9,4]:P.room?[0,4,7,9,7,4]:c.night?[0,3,10,7,5,7]:[0,7,12,16,14,9,7,4];
 let root=woods?146.83:130.81,i=m.i++,f=root*2**(scale[i%scale.length]/12);
 note12(1,f,battle?1.4:3.3,.063);if(i%3===0)note12(1,root*.5,4.3,.075);m.next=t+(battle?.46:P.room?.7:1.16)
 }
 if(t>m.animal){
 let threat=actors.find(a=>a.kind==='enemy'&&!a.dead&&dist(P,a)<12);
 if(threat)note12(2,192,.81,.18,Math.sin(bearing(P,threat)-yaw),0,true);
 else if(land9()&&!scene12){let pan=Math.sin(worldTime);for(let i=0;i<3;i++)note12(2,c.night?3840:1720+i*200,.126,c.night?.009:.017,pan,i*.156);if(woods)note12(2,2980,.86,.023,pan,0,true)}
 m.animal=t+(P.time<9||c.night?3:7)+Math.random()*3
 }
}
function mixPanel12(){
 return `<div class="grid">${busNames12.map((v,i)=>`<label class="field">${v}<input type="range" min="0" max="100" value="${P.profile.vol[i]*100}" oninput="P.profile.vol[${i}]=this.value/100" onchange="save(true)"></label>`).join('')}</div><h3>Scene detail</h3><div class="row">${['auto','full','light'].map((k,i)=>`<button onclick="P.profile.lod='${k}';lodStep12(0);save(true);renderPanel()" class="${P.profile.lod===k?'primary':''}">${['Adaptive','Full','Light'][i]}</button>`).join('')}<button onclick="P.profile.clothSteps=3-P.profile.clothSteps;save(true);renderPanel()">Cloth substeps · ${P.profile.clothSteps}</button></div><p>Adaptive reduces distant detail and resolution during sustained slow frames.</p>${settings12()}`
}
