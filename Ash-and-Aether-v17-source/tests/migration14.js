const assert=require('node:assert/strict');
let legacy=fs.readFileSync(require('node:path').join(__dirname,'v13-save.json'),'utf8'),k='ash-aether-realms-13';values[k]=legacy;loadSave();
assert.equal(P.gold,123);assert.equal(P.x,3080);assert.equal(P.z,8);assert.equal(continentAt14(P.x,P.z),2);assert.equal(P.profile.intimacyMode,'off');assert(!P.profile.ageConfirmed14);assert.equal(values[k],legacy);assert.equal(JSON.parse(values[KEY]).schemaVersion,15);
console.log('PASS V13 save relocation, gold retention, age default, new schema and untouched original');
