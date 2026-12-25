// Created by the V18.3 game in a second-floor, jointly owned suite.
const assert=require('node:assert/strict');
const prev='ash-aether-realms-18';
const text=fs.readFileSync(require('node:path').join(__dirname,'v183-home.json'),'utf8');
values[prev]=text;loadSave();
assert.equal(P.spouse,'camp-npc0');assert.equal(P.gold,525);
assert.equal(P.profile.home.key,'8:14:2:1');assert.equal(P.profile.home.savings,25);assert(P.profile.home.decor);
assert(P.room&&P.room.p===8&&P.room.b===14&&P.room.floor===2);
assert.equal(py,2*rise15);assert(Math.abs(P.x-room9().x)<1);
P.x=room9().x-.53;P.z=room9().z-1.42;assert(owns183());
assert(P.profile.bonds[P.spouse].history.length>=4);
assert.equal(values[prev],text);assert.equal(KEY,'ash-aether-realms-19.3.6');
save(true);loadSave();assert(owns183());assert.equal(values[prev],text);
console.log('PASS V18.3 save, relocated second-floor suite, spouse, furnishings, memories, savings and original slot');
