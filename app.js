const el=(tag,value,cls)=>{const e=document.createElement(tag);if(value!==undefined)e.textContent=value;if(cls)e.className=cls;return e};
const query=document.getElementById('query'), results=document.getElementById('results'), detail=document.getElementById('detail');
const count=document.getElementById('count');
function renderList(){
 const found=search(query.value);
 count.textContent=found.length+' / '+catalog.length;
 results.replaceChildren();
 if(!found.length)results.append(el('p','未找到已收录的疾病。试试英文名或简称。'));
 for(const d of found){
  const card=el('a',undefined,'card');card.href='#'+d.id;
  card.append(el('span',d.system,'eyebrow'),el('h3',d.name),el('p',d.lead),el('small',d.status+' · 查看证据 →'));
  results.append(card);
 }
}
function renderDetail(focus){
 const id=location.hash.slice(1).split('--')[0],d=catalog.find(x=>x.id===id);
 detail.hidden=!d;
 detail.replaceChildren();
 if(!d)return;
 const header=el('div',undefined,'detailhead');
 header.append(el('div',d.system+' / '+d.status,'eyebrow'),el('h2',d.name),el('p',d.english+' · 来源核对：'+d.checked));
 if(d.id==='alzheimers-disease'){
  const illustrated=el('a','查看患者读片图解（含 MRI、PET 原图）');
  illustrated.href='docs/alzheimers/imaging-gallery.html';
  const papers=el('a','查看关键论文流程图（试验设计、结果与风险）');
  papers.href='docs/alzheimers/paper-workflows.html';
  const map=el('a','1997–2026 研究进展流程图');
  map.href='docs/alzheimers/research-map-1997-2026.html';
  const guide=el('a','完整专题正文：从疾病由来到诊疗、照护与研究');
  guide.href='docs/alzheimers/complete-guide.html';
  const primary=el('p');primary.append(guide);
  header.append(primary);
  const biomarkers=el('a','标志物论文专章：影像、脑脊液与血检');biomarkers.href='docs/alzheimers/biomarker-research.html';
  const omics=el('a','多组学论文专章：遗传、单核、空间与蛋白代谢');omics.href='docs/alzheimers/omics-research.html';
  const research=el('p');research.append(biomarkers,' · ',omics);header.append(research);
  const timeline=el('a','阿尔茨海默病重大论文时间线');timeline.href='docs/alzheimers/paper-discovery-timeline.html';
  const links=el('p');links.append(timeline,' · ',illustrated,' · ',papers,' · ',map);
  header.append(links);
 }
 detail.append(header);
 const nav=el('nav',undefined,'toc');nav.setAttribute('aria-label','疾病章节');
 for(const [key,label] of Object.entries(sections)){
  const a=el('a',label);a.href='#'+id+'--'+key;nav.append(a);
 }
 detail.append(nav);
 for(const [key,label] of Object.entries(sections)){
  const section=el('section',undefined,'entry');section.id=id+'--'+key;section.append(el('h3',label));
  if(!d.entries[key].length)section.append(el('p','待补：本版没有纳入足够来源，暂不撰写结论。','muted'));
  for(const [title,body,level,refs] of d.entries[key]){
   const row=el('div',undefined,'claim'),head=el('h4',title);
   head.append(' ',el('span',level,'pill'));
   row.append(head,el('p',body));
   const links=el('ul',undefined,'refs');
   for(const i of refs){
    const [name,url]=d.sources[i-1], a=el('a','['+i+'] '+name), li=el('li');a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);links.append(li);
   }
   row.append(links);section.append(row);
  }
  detail.append(section);
 }
 const gaps=el('section',undefined,'entry');gaps.append(el('h3','尚未覆盖'));const list=el('ul');
 for(const gap of d.gaps)list.append(el('li',gap));gaps.append(list);detail.append(gaps);
 const sub=location.hash.slice(1);
 if(sub!==id) document.getElementById(sub)?.scrollIntoView();
 else if(focus){detail.focus();detail.scrollIntoView()}
}
query.addEventListener('input',renderList);
window.addEventListener('hashchange',()=>renderDetail(true));
renderList();renderDetail(false);
