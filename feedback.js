const opticsPractice = {
 '半波损失':'交换入射介质与透射介质，比较反射系数的正负，再分别描述相位和振幅。',
 '双缝干涉':'固定波长和屏距，把缝距从 0.30 mm 调到 0.60 mm，记录两次条纹间距。',
 '单缝衍射':'保持波长和屏距不变，将缝宽减半，比较中央亮纹两侧第一暗纹之间的距离。',
 '光的偏振':'分别设置 0°、45°、90°，记录透射比，用三个读数检验你的预测。',
 '全反射':'让光从玻璃射向空气，在临界角两侧各取一个角度，比较折射光的传播方向。'
};
function personalFeedback(){
 const root=el('section',undefined,'card');
 root.append(el('h2','我的个性化评价'));
 let chats=[];
 try{chats=JSON.parse(localStorage.getItem('physInquiryOpticsTutor')||'[]')}catch{}
 for(const topic of assessTopics){
  const lab=topic.lab;
  const exp=records.filter(r=>r.topic===lab).at(-1);
  const chat=chats.filter(r=>r.topic===topic.name).at(-1);
  const tests=assessments.filter(r=>r.answers.some(a=>a.i===topic.i));
  const test=tests.at(-1);
  if(!exp&&!chat&&!test)continue;
  const card=el('article',undefined,'bubble');
  card.append(el('h3',lab));
  let review=false;
  if(test){
   const answer=test.answers.find(a=>a.i===topic.i);
   const baseline=test.baseline?.answers?.find(a=>a.i===topic.i);
   const phase=test.phase==='pre'?'前测':'后测';
   card.append(el('p',phase+'「'+answer.question+'」中，你选了「'+answer.selected+'」，本题'+(answer.ok?'正确。':'需复习。')));
   if(baseline)card.append(el('p','同一知识点的前后测表现：'+(baseline.ok?'正确':'待修正')+' → '+(answer.ok?'正确':'待修正')+'。'));
   review ||= !answer.ok;
  }
  if(exp){
   card.append(el('p','实验探究：'+(exp.prediction?'起初的预测符合模型。':'起初的预测与模型有差异。')+(exp.transfer?'你在迁移题中作出了正确判断。':'迁移题仍需巩固。')));
   if(exp.reflection)card.append(el('p','你的观察记录：「'+exp.reflection+'」'));
   review ||= !exp.transfer;
  }
  if(chat){
   const first=chat.first||[],last=chat.final||[];
   const corrected=first.filter(x=>!x.ok&&last.some(y=>y.question===x.question&&y.ok));
   card.append(el('p','助手练习：首次答对 '+first.filter(x=>x.ok).length+'/'+first.length+'，使用提示 '+chat.hints+' 次。'+(corrected.length?'你在重试时修正了「'+corrected[0].question+'」的判断。':'')));
   review ||= last.some(x=>!x.ok);
  }
  card.append(el('strong',review?'建议优先复习':'下一次探究'),el('p',(opticsPractice[lab]||('结合「'+lab+'」，说明：'+testBank[topic.i][4]))+(review?'先写下预测，再用读数检查。':'先预测结果，再解释规律成立的条件。')));
  root.append(card);
 }
 if(root.children.length===1){
  const b=el('button','开始光学前测');b.onclick=()=>showView('assessment');root.append(b);
 }
 return root;
}
function openFeedback(){
 showView('report');
 const card=$('reportBody').firstElementChild;
 card.scrollIntoView({block:'start'});
}
document.getElementById('feedbackNav').onclick=openFeedback;
