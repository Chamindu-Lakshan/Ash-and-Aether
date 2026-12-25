const assert=require('node:assert/strict');
let old='ash-aether-realms-19.2',snapshot=fs.readFileSync(require('node:path').join(__dirname,'v192-stairs.json'),'utf8');
values[old]=snapshot;loadSave();
let p=plans193[2];
assert.equal(KEY,'ash-aether-realms-19.3.6');
assert.equal(P.name,'Yara');assert.equal(P.seal191,1);assert.equal(P.seals192,8);assert.equal(P.gold,901);
assert.equal(plan193(),p);assert(!blockPlan193(p,P.x,P.z,.31));assert.equal(P.lift191,5);
P.x=p.cx+p.sx;P.z=p.cz+p.sz;P.lift191=2.5;save(true);loadSave();
assert.equal(P.lift191,2.5);assert.equal(P.x,p.cx+p.sx);assert.equal(P.z,p.cz+p.sz);
assert.equal(values[old],snapshot);
console.log('PASS Hanami V19.2 save relocation and V19.3.6 mid-stair reload')

