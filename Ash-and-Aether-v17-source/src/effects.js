function worldEffects(){
 if(P.ex){seaDraw9();return}if(land9()){drawLand10();drawTraffic11()}drawCity9();bridges182();if(P.room)return;air8();if(!place9()&&!water9())wildlife8();if(P.vault)vaultGlow8();
 if(arena){
 let {x,z}=arena.t;draw(ringMesh,model(x,.118,z,0,11.17,1,11.17),[1,1.03,.9]);
 for(let v of danger){
  draw(ringMesh,model(v.x,.17,v.z,0,v.r,1,v.r),[1,.17,.1]);
  let sz=v.r*(1-v.t/1.53);draw(ringMesh,model(v.x,.18,v.z,0,sz,1,sz),[1,.44,.16])
 }}
 let t=home();
 if(t&&dist(P,t)<34){
 for(let side of [-1,1])for(let i=0;i<11;i++){
 let u=(worldTime*.59+hash(i,side))%1;
 draw(rig.spark,model(t.x+9.7*side+.23*Math.sin(i+worldTime*2),1.9+u*2.06,t.z+6+Math.cos(i)*.24,i,.79,1.6,.23),[1,.66,.23])
 }}
}

const relicTypes=[
 ['Heart of basalt','A warm stone that pulses like a second heart. Gain 8 maximum vitality.'],
 ['Glass moon','A crescent of blue glass. Gain 5 maximum focus.'],
 ['Lion’s fang','A golden tooth as long as your palm. Gain 2 attack.']
];
let waypoint=null;
function shrineAt(cx,cz){
 let x=cx*SIZE+24,z=cz*SIZE+24;
 if(P.ex||clear10(x,z,5)||P.room||place9(x,z,5)||shore9(x,z)<6||townNear(x,z)||hash(cx,cz,199)<=.88)return null;
 let id=P.realm+':'+cx+','+cz;
 let name=['Hollow','Sleeping','Burning','Drowned','Silent','Moonlit','Hidden','Forsaken'][Math.floor(hash(cx,cz,211)*8)]+' '+['Pillar','Cairn','Watch','Sanctum','Altar','Hearth'][Math.floor(hash(cx,cz,212)*6)];
 return {id,x,z,name,kind:'relic',type:Math.floor(hash(cx,cz,213)*3)}
}
function nearestShrine(){
 let a=Math.floor(P.x/SIZE),b=Math.floor(P.z/SIZE),best;
 for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++){
 let v=shrineAt(a+i,b+j);
 if(v&&!P.relics.includes(v.id)&&(!best||dist(v,P)<dist(best,P)))best=v
 }
 return best
}
