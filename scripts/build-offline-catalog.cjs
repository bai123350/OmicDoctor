const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const source = path.join(root, 'docs/diseases/coverage.json');
const out = path.join(root, 'offline-catalog.js');
const seen = new Set();
const topics = JSON.parse(fs.readFileSync(source,'utf8')).topics.map(t=>{
  if(!/^[a-z0-9-]+$/.test(t.slug) || seen.has(t.slug)) throw new Error('Invalid or duplicate topic: '+t.slug);
  seen.add(t.slug);
  if(t.offline_path !== 'docs/'+t.slug+'/index.html' || !fs.existsSync(path.join(root,t.offline_path))) throw new Error('Missing offline topic: '+t.slug);
  if(!Array.isArray(t.aliases) || !t.aliases.every(s=>typeof s==='string'&&s.trim())) throw new Error('Invalid aliases: '+t.slug);
  return {id:t.slug,name:t.title,aliases:t.aliases,topicPath:t.offline_path};
});
const output = '// Generated from docs/diseases/coverage.json; run node scripts/build-offline-catalog.cjs.\n'
  + 'const offlineDiseaseTopics = '+JSON.stringify(topics,null,2)+';\n'
  + "if(typeof module !== 'undefined') module.exports=offlineDiseaseTopics;\n";
if(process.argv.includes('--check')){
  if(fs.readFileSync(out,'utf8')!==output) throw new Error('Offline catalog is out of date');
}else{
  fs.writeFileSync(out,output);
}
