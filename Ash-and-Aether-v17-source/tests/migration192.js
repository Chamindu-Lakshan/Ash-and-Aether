const assert=require('node:assert/strict');
const old='ash-aether-realms-19.1',text=fs.readFileSync(require('node:path').join(__dirname,'v191-stairs.json'),'utf8');
values[old]=text;loadSave();
assert.equal(P.name,'Meris');assert.equal(P.gold,1707);assert.equal(P.seal191,1);
assert.equal(lots191[P.deed191].label,'Residence');
assert.equal(P.lift191,2.5);assert.equal(py,55.5);
assert.equal(P.seals192,0);assert.equal(P.deed192,-1);
save(true);assert.equal(values[old],text);assert.notEqual(values[KEY],text);loadSave();
assert.equal(P.lift191,2.5);assert.equal(P.gold,1707);
console.log('PASS V19.1.1 stair, deed, seal and previous slot')
