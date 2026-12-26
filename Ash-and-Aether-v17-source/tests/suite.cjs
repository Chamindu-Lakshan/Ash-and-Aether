const {spawnSync}=require('node:child_process');
const {join}=require('node:path');
const build=process.argv[2]||'Ash-and-Aether-v19.3.6.html';
const tasks=[['horizons'],['wonders193'],['migration193'],['migration192'],['climb192'],['paths192'],['courts192'],['nine192'],['solcourt191'],['routes191'],['migration19'],['kingdoms19'],['battlements19'],['relationships183'],['palaces182'],['ward18'],['frontier18'],['harvest17'],['shores16'],['walk15'],['moments15'],['expansion14'],['migration15'],['migration14'],['residents13'],['hearth'],['migration'],['journey'],['legacy'],['trades'],['vaults'],['voyage'],['campaign','Artificer'],['campaign','Ranger']];
for(const [file,hero] of tasks){
 console.log('Running',file,hero||'');
 const result=spawnSync(process.execPath,[join(__dirname,'run.cjs'),build,join(__dirname,file+'.js'),hero||''],{stdio:'inherit'});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status||1)
}
console.log(tasks.length+' test runs passed');
