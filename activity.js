// Each learning action has its own storage key so tabs do not overwrite each other.
const activityPrefix = 'physInquiryOpticsEvent:';
const transientActivity = new Map();
function logActivity(topic, kind, detail, correct = null) {
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const entry = {date:new Date().toISOString(), topic, kind, detail, correct};
  try { localStorage.setItem(activityPrefix + id, JSON.stringify(entry)); }
  catch { transientActivity.set(id, entry); }
}
function activityEntries(){
  const entries = [...transientActivity.values()];
  try {
    for (let i=0;i<localStorage.length;i++){
      const key=localStorage.key(i);
      if(key?.startsWith(activityPrefix)) {
        try { const e=JSON.parse(localStorage.getItem(key)); if(e?.date && e.kind) entries.push(e); } catch {}
      }
    }
  } catch {}
  return entries.sort((a,b)=>b.date.localeCompare(a.date));
}
function activityPanel(){
  const entries=activityEntries(), card=el('section',undefined,'card');
  card.append(el('h2','学习足迹'));
  const graded=entries.filter(e=>typeof e.correct==='boolean');
  card.append(el('p','已完成测验 '+assessments.length+' 次 · 已完成实验探究 '+records.length+' 次'));
  card.append(el('p','新版逐题记录 '+graded.length+' 次作答，其中答对 '+graded.filter(e=>e.correct).length+' 次。','muted'));
  if(transientActivity.size)card.append(el('p','浏览器存储不可用，本次新增足迹仅保留到页面关闭。'));
  if(entries.length){
    const list=el('details'); list.open=true;
    list.append(el('summary','最近学习活动（最多显示 30 条）'));
    for(const e of entries.slice(0,30)){
      list.append(el('div',new Date(e.date).toLocaleString('zh-CN')+' · '+e.topic+' · '+e.kind+'\n'+e.detail+(typeof e.correct==='boolean'?(e.correct?' · 正确':' · 待巩固'):''),'bubble'));
    }
    card.append(list);
    const exportBtn=el('button','导出本机学习记录','secondary');
    exportBtn.onclick=()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({version:11,events:entries,assessments,experiments:records},null,2)],{type:'application/json'}));const link=el('a');link.href=url;link.download='光学学习记录.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
    card.append(exportBtn);
  }
  return card;
}
