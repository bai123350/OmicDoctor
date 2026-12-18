const { test } = require('node:test');
const { strict: assert } = require('node:assert');
const fs = require('node:fs');
const { catalog, search } = require('../catalog.js');
const coverage = require('../docs/diseases/coverage.json');
test('report vocabulary routes to the CKD guide', () => {
  for (const q of ['慢性肾脏病','CKD','eGFR','UACR','肌酐','尿白蛋白']) {
    assert.equal(search(q)[0]?.id,'chronic-kidney-disease',q);
    assert.equal(search(q)[0].topicPath,'docs/chronic-kidney-disease/index.html');
  }
});
test('all manifest topics searchable; prior entries and spelling still work', () => {
  for (const t of coverage.topics) {
    const entry=search(t.slug)[0];
    assert.equal(entry?.id,t.slug,t.slug);
    assert.ok(fs.existsSync(entry.topicPath),entry.topicPath);
  }
  for (const [q,id] of Object.entries({'慢阻肺':'copd',COPD:'copd','房颤':'atrial-fibrillation',AF:'atrial-fibrillation',OSA:'obstructive-sleep-apnea',MASLD:'masld-mash',HbA1c:'type-2-diabetes',pTau217:'alzheimers-disease','高血压':'hypertension'})) assert.equal(search(q)[0]?.id,id,q);
  assert.equal(new Set(catalog.map(t=>t.id)).size,catalog.length);
  assert.equal(catalog.filter(t=>t.entries).length,3);
});
test('directory distinguishes mixed evidence events from research studies', () => {
  const html=fs.readFileSync('docs/diseases/index.html','utf8');
  assert.ok(html.includes('时间线节点'));
  assert.ok(!html.includes('个研究节点'));
});
test('FLOW retains independent topic placements and shared source identity', () => {
  const getTimeline=t=>JSON.parse(fs.readFileSync('docs/'+t+'/timeline-data.json','utf8'));
  for (const topic of ['chronic-kidney-disease','type-2-diabetes']) {
    const flow=getTimeline(topic).filter(x=>x.sourceId==='PMID:38785209');
    assert.equal(flow.length,1,topic);
    assert.equal(flow[0].studyId,'NCT03819153');
    assert.equal(flow[0].evidenceType,'randomized-trial');
  }
  assert.equal(getTimeline('chronic-kidney-disease').find(x=>x.sourceId==='KDIGO:CKD:2024').evidenceType,'guideline');
});
test('specific report aliases resolve ahead of incidental substring matches', () => {
  const qs = {'RA':'rheumatoid-arthritis','抗 CCP':'rheumatoid-arthritis','尿白蛋白／肌酐比':'chronic-kidney-disease','NT‑proBNP':'heart-failure'};
  for (const [q,id] of Object.entries(qs)) {
    assert.equal(search(q)[0]?.id,id,q);
    assert.equal(search(q)[0]?.topicPath,`docs/${id}/index.html`,q);
  }
});
