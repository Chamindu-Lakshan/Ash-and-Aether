function exportSave(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([snapshot11(P)],{type:'application/json'}));a.download='Ash-and-Aether-save.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function importSave(input){if(!gate183(()=>importSave(input)))return;
 let file=input.files[0];if(!file)return;
 file.text().then(txt=>{
 let s=read11(txt);if(!Object.hasOwn(classDefs,s.classId)||!['surface','abyss'].includes(s.realm)||![s.x,s.z,s.level,s.quest,s.hp].every(Number.isFinite)||Math.max(Math.abs(s.x),Math.abs(s.z))>1e7||!Number.isInteger(s.quest)||s.quest<0||s.quest>7||!s.stats||!s.bonds||!Array.isArray(s.skills)||s.skills.length!==3)throw Error();
 let next=mkState();for(let k of Object.keys(next)){if(typeof next[k]==='number'){if(Number.isFinite(s[k]))next[k]=clamp(s[k],-1e7,1e7)}else if(typeof next[k]==='string'&&typeof s[k]==='string')next[k]=s[k].slice(0,50)}
 for(let k of ['armor','skin','hair','cape'])if(!/^#[a-f0-9]{6}$/i.test(next[k]))throw Error();
 if(next.level<1||next.level>800||next.xp<0||next.weapon<1)throw Error();
 for(let k of Object.keys(next.stats))next.stats[k]=clamp(Number(s.stats[k])||0,0,10000);
 next.skills=s.skills.map(x=>clamp(Number(x)||0,0,5));next.visited=towns.filter(t=>s.visited?.includes(t.id)).map(t=>t.id);
 next.relics=Array.isArray(s.relics)?s.relics.filter(id=>typeof id==='string'&&/^(surface|abyss):[-0-9,]+$/.test(id)):[];next.claimed=Object.keys(trials).filter(id=>s.claimed?.includes(id));next.ending=['light','ember'].includes(s.ending)?s.ending:'';next.face=Number.isInteger(s.face)&&s.face>=0&&s.face<subjects.length?s.face:0;next.cut=[0,1,2].includes(s.cut)?s.cut:0;next.beard=Number(!!s.beard);next.helm=['Open','Knight','Crown'].includes(s.helm)?s.helm:'Open';next.advanced=!!s.advanced;next.spouse=typeof s.spouse==='string'?s.spouse:null;
 for(let [id,b] of Object.entries(s.bonds))if(/^[-a-zA-Z0-9,:]+$/.test(id)&&!Object.hasOwn(Object.prototype,id))next.bonds[id]={name:String(b.name),role:String(b.role),value:clamp(Number(b.value)||0,0,100),married:!!b.married,lastGift:+b.lastGift||0,lastDate:+b.lastDate||0,chats:+b.chats||0,favor:+b.favor||0,memo:String(b.memo||'').slice(0,180),when:+b.when||1,answer:String(b.answer||'').slice(0,400)};
 restoreKit(s,next);P=next;begin();notify('Journey imported')
 }).catch(()=>{input.value='';$('importMessage').textContent='Could not read this save. Choose an Ash & Aether JSON file.'})
}
