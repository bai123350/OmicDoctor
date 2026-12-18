const {test}=require('node:test'), assert=require('node:assert/strict');
const {catalog,sections,search}=require('../catalog.js');
test('stable unique disease records with all coverage areas explicit',()=>{
 assert(catalog.length>=3); assert.equal(new Set(catalog.map(d=>d.id)).size,catalog.length);
 for(const d of catalog){
  assert.match(d.id,/^[a-z0-9-]+$/);
  if (!d.entries) {
   assert.match(d.topicPath,/^docs\/[a-z0-9-]+\/index\.html$/);
   assert.equal(d.status,'持续更新');
   assert.ok(require('node:fs').existsSync(d.topicPath),d.id);
   continue;
  }
  assert.match(d.checked,/^\d{4}-\d{2}-\d{2}$/);
  assert.equal(d.status,'首版·未穷尽'); assert(d.sources.length>=2);
  assert.deepEqual(Object.keys(d.entries),Object.keys(sections));
  for(const [key,rows] of Object.entries(d.entries)){
   assert(Array.isArray(rows)); for(const [title,body,level,refs] of rows){
    assert(title && body && ['指南','监管','人体试验','探索研究','权威概览'].includes(level));
    assert(refs.length && refs.every(i=>Number.isInteger(i)&&i>0&&i<=d.sources.length),d.id+key);
    if(key==='research') assert.notEqual(level,'指南');
   }
  }
  assert(d.sources.every(s=>s[0] && /^https:\/\//.test(s[1])));
  assert(d.entries.biomarkers.length && d.entries.diagnosis.length && d.entries.treatment.length);
 }
});
test('search matches Chinese and English aliases, but not unrelated text',()=>{
 assert.equal(search('血压')[0].id,'hypertension'); assert.equal(search('  TYPE 2   DIABETES ')[0].id,'type-2-diabetes');
 assert.deepEqual(search('unrelated'),[]); assert.equal(search('').length,catalog.length);
});
