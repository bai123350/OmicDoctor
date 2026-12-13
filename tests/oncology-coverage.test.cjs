const assert = require('node:assert/strict');
const {readFileSync, existsSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const repo = join(__dirname, '..');
const read = rel => readFileSync(join(repo, rel), 'utf8');
const index = JSON.parse(read('docs/oncology/coverage.json'));
const inventory = index.topic_inventory.flatMap(group => group.topics);
test('oncology coverage separates first editions, supplements and unwritten topics', () => {
  const {totals} = index;
  assert.equal(new Set(inventory.map(t => t.slug)).size, inventory.length);
  assert.equal(inventory.length, totals.editorial_topics);
  assert.equal(index.written.length, totals.first_version_topics);
  assert.equal(index.research_supplements.length, totals.research_supplements);
  assert.equal(inventory.filter(t => t.status === 'planned').length, totals.planned_topics);
  assert.equal(index.written.reduce((n,t) => n+t.milestones, 0), totals.evidence_milestones);
  for (const t of inventory) {
    if (t.status === 'planned') assert.ok(!t.path);
    else assert.ok(existsSync(join(repo, t.path)), t.slug);
  }
});
test('each oncology edition has a root README link and existing evidence chapters', () => {
  const readme = read('README.md');
  for (const t of index.written) {
    assert.ok(readme.includes('/docs/'+t.slug+'/README.md)'), t.slug);
    for (const key of ['guide','biomarkers','omics','timeline']) assert.ok(existsSync(join(repo,t[key])), t[key]);
    if (!t.aliases) continue;
    const data = JSON.parse(read(t.directory+'timeline-data.json'));
    assert.equal(data.length,t.milestones);
    assert.ok(data.every(t => /^https:\/\//.test(t.source)));
    assert.deepEqual(new Set(data.map(t => t.lane)), new Set(['up','down']));
    assert.ok(data.every((t,i) => i===0 || t.year >= data[i-1].year));
    const html = read(t.directory+'paper-discovery-timeline.html');
    assert.ok(html.includes('Google Scholar'));
    for (const [,img] of html.matchAll(/<img src="(images\/[^"]+\.svg)"/g)) assert.ok(existsSync(join(repo,t.directory,img)),img);
  }
});
