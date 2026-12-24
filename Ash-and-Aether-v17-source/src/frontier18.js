// Stable keys keep journal progress independent of atlas sorting.
const fieldNotes18={
 grass:'Sunsea grass grows tallest in the folds between the hills.',
 flower:'Crown poppies share these slopes with white bells in spring.',
 mountain:'A high ridge of ice runs across the summit.',
 canyon:'The ravine winds east through bands of red stone.',
 pit:'The basin drops nearly fifty metres below the rim.'
};
function journal18(){
 return frontier18.map(a=>{
  const recorded=P.journey.surveys.includes(a.type);
  return {...a,kind:'frontier',recorded,description:recorded?'✓ '+fieldNotes18[a.type]:'Survey on foot within 18 m · 25 gold'};
 })
}
function surveySite18(){
 if(!land9()||P.room||P.voy||riding10()||arena||work10||P.hp<=0)return;
 return frontier18.find(a=>dist(P,a)<=18&&!P.journey.surveys.includes(a.type))
}
function surveyPrompt18(){
 const site=surveySite18();
 if(!site)return;
 const label='Survey '+site.name;
 return {x:site.x,z:site.z,name:label,label,action9(){
  if(surveySite18()!==site)return;
  P.journey.surveys.push(site.type);
  const complete=P.journey.surveys.length===frontier18.length;
  P.gold+=complete?100:25;
  exp(complete?100:25);
  notify(site.name+' · '+(complete?'Frontier complete · 100 gold':'Journal updated · 25 gold'));
  save(true)
 }}
}
