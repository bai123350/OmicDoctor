const {test}=require('node:test');
const a=require('node:assert/strict');
const {search,catalog}=require('../catalog.js');
test('spelling variants and FDA starter indication',()=>{
 for (const [alias,id] of new Map([
  ['2 型糖尿病','type-2-diabetes'],['2型糖尿病','type-2-diabetes'],['２型糖尿病','type-2-diabetes'],
  ['1 型糖尿病','type-1-diabetes'],["Crohn's disease",'crohns-disease'],["Crohn’s disease",'crohns-disease'],
  ['UACR','chronic-kidney-disease'],['U-ACR','chronic-kidney-disease'],['RA','rheumatoid-arthritis']
 ])) a.equal(search(alias)[0]?.id,id,alias);
 a.ok(['type-1-diabetes','type-2-diabetes'].every(id=>search('糖尿病').some(d=>d.id===id)));
 const ad=catalog.find(d=>d.id==='alzheimers-disease');
 a.match(ad.entries.biomarkers.flat().join(' '),/专科环境.*50 岁及以上.*不用于无症状筛查/);
 a.ok(ad.sources.some(([,url])=>url.includes('K242706.pdf#page=4')));
});
