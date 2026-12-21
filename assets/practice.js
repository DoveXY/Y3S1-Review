"use strict";
(()=>{
const main=$("#content"),popup=$("#popup"),keys=Object.keys(courses);
const {read,write,code,records,record}=progressStore;
const all=[],index=new Map();
for(const [key,items] of Object.entries(questionBank)){
 for(const {id:lesson,name,questions} of items)for(const q of questions){
  const local=code(lesson,q[0]),id=key+"/"+local;
  const entry={id,local,key,lesson,name,q,question:q[0],options:q.slice(2,-1),correct:+q[1],explain:q.at(-1)};
  all.push(entry);index.set(id,entry)
 }
}
const routes=[["pick","分科练习","pen"],["wrong","错题回练","reset"],["data","进度备份","file"]];
$("#top nav").innerHTML=routes.map(([r,label,i])=>`<a href="#${r}" data-route="${r}">${icon(i,17)}${label}</a>`).join("");
$("#top .tools").innerHTML=siteTools;
function theme(){
 const dark=loadTheme();
 document.documentElement.dataset.theme=dark?"dark":"light";
 const b=$("#theme");b.title=dark?"切换到浅色":"切换到深色";
 b.setAttribute("aria-label",b.title);b.innerHTML=icon(dark?"sun":"moon",20);
}
$("#theme").onclick=()=>{storeTheme(!loadTheme());theme()};
theme();
let history={},session=null,config={key:"",unit:"",size:10,mode:"instant",order:"fresh"};
let timer;
const letter=i=>String.fromCharCode(65+i);
const format=(q,text)=>inline(text).replaceAll('href="#','href="'+courses[q.key].page+'#');
const locationText=q=>courses[q.key].code+" · "+courses[q.key].short+pad(q.lesson)+" "+esc(q.name);
const back=q=>courses[q.key].page+"#l/"+q.lesson;
const activeSession=()=>session&&!session.finished;
const title=t=>`<div class="page-title"><small>2026–27 <span>/</span> SEMESTER 1</small><h1>${t}</h1></div>`;
function alertUser(msg){
 const status=$("#status");status.textContent=msg;
 clearTimeout(timer);status.classList.add("show");timer=setTimeout(()=>status.classList.remove("show"),2900)
}
function confirmChoice(label,desc,ok,fn){
 popup.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${label}</h2><button type="button" class="icon-btn" aria-label="关闭" data-cancel>${icon("close",20)}</button></div>
 <div class="modal-in"><p>${esc(desc)}</p><div class="form-buttons"><button class="text-btn" data-cancel>取消</button><button class="go-button" id="approve">${ok}</button></div></div>`;
 $$("[data-cancel]",popup).forEach(b=>b.onclick=()=>popup.close());
 $("#approve").onclick=()=>{popup.close();fn()};
 popup.showModal();
}
function loadHistory(){
 history={};
 for(const key of keys){
  const results=records(key);
  for(const q of all.filter(q=>q.key===key)){
   const rec=results[q.local];
   if(rec&&Number.isInteger(rec.choice)&&q.options[rec.choice]!==undefined)history[q.id]={...rec,right:rec.choice===q.correct};
  }
 }
}
function validSession(value){
 if(!value||!Array.isArray(value.ids)||!value.ids.length||value.ids.length>all.length||
    !Array.isArray(value.picks)||value.picks.length!==value.ids.length||
    new Set(value.ids).size!==value.ids.length||typeof value.uid!=="string"||
    !["instant","test"].includes(value.mode)||!Number.isInteger(value.position)||
    value.position<0||value.position>=value.ids.length)return null;
 if(!value.ids.every((id,i)=>index.has(id)&&(value.picks[i]===null||
   (Number.isInteger(value.picks[i])&&index.get(id).options[value.picks[i]]!==undefined))))return null;
 return value
}
function loadSession(){session=validSession(read("practice",null))}
function storeSession(){write("practice",session)}
function courseButtons(key){
 return `<div class="scope-tabs" role="group" aria-label="选择课程">${["",...keys].map(c=>`<button data-course-choice="${c}" aria-pressed="${c===key}">${c?courses[c].code:"全部课程"}</button>`).join("")}</div>`
}
function numbers(key){
 const ids=all.filter(q=>!key||q.key===key),tried=ids.filter(q=>history[q.id]);
 return {total:ids.length,practiced:tried.length,errors:tried.filter(q=>!history[q.id].right).length}
}
function stats(){
 return `<div class="study-header stats-head"><h2>各科练习记录</h2><small>每题按最近一次作答统计</small></div><div class="stats-card">${keys.map(key=>{
  const c=courses[key],n=numbers(key);
  return `<div class="stats-row">
    <a class="course-meta" href="${c.page}"><strong>${c.code}</strong>${c.name}</a>
    <div class="progress-pair"><div class="track" role="progressbar" aria-label="${c.code} 已练题数" aria-valuenow="${n.practiced}" aria-valuemin="0" aria-valuemax="${n.total}"><i style="width:${n.practiced/n.total*100}%"></i></div>${n.practiced} / ${n.total}</div>
    <a href="#wrong/${key}" class="num ${n.errors?"has-errors":""}">错题 ${n.errors}</a>
    <a class="quick-link" href="#pick/${key}">分科练习 ${icon("arrow",15)}</a>
   </div>`
 }).join("")}</div>`
}
function resume(){
 if(!session)return "";
 const finished=session.finished,n=session.ids.length,answered=session.picks.filter(p=>p!==null).length;
 const correct=session.ids.filter((id,i)=>session.picks[i]===index.get(id).correct).length;
 return `<div class="session-box">
  <div><strong>${finished?"最近一组":"上次练习还没有完成"}</strong><p>${session.mode==="test"?"交卷后解析":"逐题解析"} · ${finished?"答对":"已答"} ${finished?correct:answered} / ${n} 题</p></div>
  <a class="resume-link" href="#resume">${finished?"查看结果":"继续练习"} ${icon("arrow",17)}</a></div>`
}
function writtenLinks(){
 const list=config.key?[config.key]:keys;
 return `<div class="study-header stats-head"><h2>笔试套练</h2><small>独立推导后自行核对</small></div>
 <div class="written-links">${list.map(key=>{
  const c=courses[key],db=read(key+".written",{}),ids=c.papers.flat();
  const count=level=>ids.filter(n=>db?.[n]?.level===level).length;
  const misses=count("review");
  return `<div><a href="${c.page}#paper/1"><b>${c.code}</b><span>${c.papers.length} 套 ${icon("arrow",14)}</span></a>
  ${misses?`<a class="retry" href="${c.page}#paper/retry">需重练 ${misses} 题</a>`:`<small>做对 ${count("done")} / ${ids.length}</small>`}</div>`
 }).join("")}</div>`
}
function scopeOptions(){
 const c=courses[config.key];
 if(!c)return '<option value="">五门课均衡抽题</option>';
 return `<option value="">全部模块</option>${courseGroups(c).map((group,i)=>`<optgroup label="${group.name}">
  <option value="g${i}">模块 ${pad(i+1)} · ${group.name}</option>
  ${group.ids.map(id=>`<option value="l${id}">${c.short}${pad(id)} · ${esc(questionBank[config.key].find(l=>l.id===id).name)}</option>`).join("")}</optgroup>`).join("")}`;
}
function pool(){
 const {key,unit}=config;
 if(!key)return all;
 const group=unit.startsWith("g")?courseGroups(courses[key])[Number(unit.slice(1))]:null;
 return all.filter(q=>key===q.key&&(!unit||(group?group.ids.includes(q.lesson):unit==="l"+q.lesson)))
}
const group=(label,k,entries)=>`<div class="select-row"><span class="field-label">${label}</span><div class="option-group" role="group" aria-label="${label}">
 ${entries.map(([value,text])=>`<button type="button" class="option-pill" data-set="${k}" data-value="${value}" aria-pressed="${config[k]===value}">${text}</button>`).join("")}</div></div>`;
function renderPick(){
 main.innerHTML=title("考前自测")+`<p class="practice-intro">从 ${all.length} 道随堂题中组一套练习。答错的题会进入错题本，重做答对后自动移出。</p>${resume()}
 <section class="study-card">
 <div class="study-header"><h2>选择练习范围</h2><div class="mini-links"><a href="#wrong${config.key?"/"+config.key:""}">${icon("reset",15)}错题回练</a></div></div>
 ${courseButtons(config.key)}
 <div class="select-row"><label for="unit" class="field-label">复习范围</label><select id="unit" ${config.key?"":"disabled"}>${scopeOptions()}</select></div>
 ${group("每组题量","size",[[5,"5 题"],[10,"10 题"],[20,"20 题"],[0,"全部"]])}
 ${group("抽题顺序","order",[["fresh","未练优先"],["random","随机抽题"]])}
 ${group("答题模式","mode",[["instant","逐题解析"],["test","交卷后解析"]])}
 <p class="mode-note"></p>
 <div class="work-row"><p id="scope-count"></p><button type="button" class="go-button" data-act="start"></button></div>
 </section>${writtenLinks()}${stats()}`;
 const select=$("#unit");
 select.value=config.unit;if(!select.value)config.unit="";
 select.onchange=()=>{config.unit=select.value;updatePick()};
 updatePick()
}
function updatePick(){
 const candidates=pool(),n=candidates.length;
 const unseen=candidates.filter(q=>!history[q.id]).length;
 $("#scope-count").textContent=`范围内 ${n} 题 · 还有 ${unseen} 题未练`;
 const start=$('[data-act="start"]');start.disabled=!n;
 start.innerHTML=`开始练习 · ${Math.min(n,config.size||n)} 题 ${icon("arrow",16)}`;
 $(".mode-note").textContent=config.mode==="instant"?"选择后立即显示答案与解析，每题记录第一次选择。":"交卷前可修改选项，整组提交后再记录成绩和错题。";
 $$("[data-set]").forEach(b=>b.setAttribute("aria-pressed",String(config[b.dataset.set])===b.dataset.value))
}
function shuffle(items){
 const copy=items.slice();
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy
}
function selectQuestions(items,count,order){
 // Within each priority tier rotate across courses and draw without replacement.
 const tiers=order==="fresh"?[items.filter(q=>!history[q.id]),items.filter(q=>history[q.id])]:[items],out=[];
 for(const tier of tiers){
  const rows=shuffle(keys).map(k=>shuffle(tier.filter(q=>q.key===k)));
  while(rows.some(row=>row.length))for(const row of rows)if(row.length)out.push(row.pop())
 }
 return out.slice(0,count||out.length)
}
function start(items,mode="instant"){
 if(!items.length)return;
 function begin(){
  session={uid:Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8),ids:items.map(q=>q.id),picks:items.map(()=>null),mode,position:0,finished:false};
  storeSession();go("resume")
 }
 if(activeSession())confirmChoice("开始新一组练习？","上一组的答题位置会被替换。逐题解析中已记录的作答仍会保留，未交卷的测验不会计分。","开始新一组",begin);
 else begin()
}
function answered(){
 return session.picks.every(p=>p!==null)
}
function question(){
 const {ids,picks,position:i,mode}=session;
 const q=index.get(ids[i]),chosen=picks[i],instant=mode==="instant",graded=instant&&chosen!==null;
 const n=ids.length,end=i===n-1,num=picks.filter(v=>v!==null).length;
 const feedback=graded?(chosen===q.correct?"答对了。":"正确答案是 "+letter(q.correct)+"。"):"";
 main.innerHTML=`<section class="question-view">
 <div class="answer-head"><div class="unit-crumb"><a href="#pick">考前自测</a>${icon("next",14)}<strong>${mode==="instant"?"逐题解析":"交卷后解析"}</strong></div><a class="resume-link" href="#pick">保存并退出 ${icon("arrow",16)}</a></div>
 <div class="question-meter" role="progressbar" aria-label="本组答题进度" aria-valuenow="${num}" aria-valuemin="0" aria-valuemax="${n}"><i style="width:${num*100/n}%"></i></div>
 <div class="quiz">
 <small class="unit-crumb">${locationText(q)}</small>
 <h3 tabindex="-1" class="practice-text">${format(q,q.question)}</h3>
 <div>${q.options.map((o,k)=>`<button type="button" data-choice="${k}" ${graded?"disabled":""} class="${graded&&k===q.correct?"yes":graded&&k===chosen?"no":""}" aria-pressed="${chosen===k}">
 <span>${letter(k)}</span><div class="practice-text">${format(q,o)}</div></button>`).join("")}</div>
 <div role="status" class="feedback practice-text ${chosen===q.correct?"right":"wrong"}">${graded?`<b>${feedback}</b>${format(q,q.explain)}<div class="detail-actions"><a href="${back(q)}">回看本讲 ${icon("arrow",13)}</a></div>`:""}</div>
 <div class="answer-bottom">
 <button class="text-btn" data-act="prev" ${i===0?"disabled":""}>${icon("left",15)}上一题</button>
 <span>${i+1} / ${n}</span>
 <button class="practice-next" data-act="next" ${instant&&chosen===null?"disabled":""}>${!end?"下一题":!answered()?"找未答题":instant?"查看结果":"交卷"}${icon("next",15)}</button></div></div>
 <div class="study-header"><h2>答题卡</h2><small>已答 ${num} / ${n} 题</small></div>
 <div class="question-grid">${ids.map((id,j)=>{
  const correct=index.get(id).correct,done=picks[j]!==null;
  const state=!done?"未答":!instant?"已选":picks[j]===correct?"正确":"错误";
  return `<button data-jump="${j}" aria-label="第 ${j+1} 题，${state}" ${j===i?'aria-current="step"':""} class="${!done?"":state==="错误"?"miss":"answered"}">${j+1}</button>`
 }).join("")}</div>
 <div class="work-row"><p>按 1–4 或 A–D 选择，方向键切题。</p>${answered()?`<button class="text-btn" data-act="finish">${instant?"查看结果":"提交本组"}</button>`:""}</div>
 </section>`;
}
function pick(i){
 const q=index.get(session.ids[session.position]);
 if(q.options[i]===undefined||session.finished)return;
 if(session.mode==="instant"&&session.picks[session.position]!==null)return;
 session.picks[session.position]=i;
 if(session.mode==="instant")record(q.key,q.lesson,q.q,i,session.uid);
 storeSession();question();
 if(session.mode==="instant"){
  $(".practice-next").focus({preventScroll:true});$(".answer-bottom").scrollIntoView({block:"nearest"})
 }else $("[data-choice='"+i+"']").focus({preventScroll:true})
}
function move(i){
 if(!session||session.finished||i<0||i>=session.ids.length)return;
 session.position=i;storeSession();question();scrollTo(0,0);
 $(".quiz h3").focus({preventScroll:true})
}
function finish(){
 if(!answered()){move(session.picks.indexOf(null));return}
 const submit=()=>{
  if(session.mode==="test")session.ids.forEach((id,i)=>{const q=index.get(id);record(q.key,q.lesson,q.q,session.picks[i],session.uid)});
  session.finished=true;storeSession();route()
 };
 if(session.mode==="test")confirmChoice("提交这组练习？","交卷后显示整组答案和解析，错题将加入对应课程的错题本。","确认交卷",submit);
 else submit()
}
function next(){
 if(session.position===session.ids.length-1){finish();return}
 move(session.position+1)
}


function answerDetail(q,pick){
 const correct=pick===q.correct;
 return `<details class="answer-card"><summary><div class="practice-text">
 <small><b class="${correct?"right":"wrong"}">${correct?"正确":"待复习"}</b> · ${locationText(q)}</small>${format(q,q.question)}</div>${icon("down",17)}</summary>
 <div class="details-body practice-text">
 ${correct?"":`<p class="mistake">你的选择　${letter(pick)}　${format(q,q.options[pick])}</p>`}
 <p class="right-answer">正确答案　${letter(q.correct)}　${format(q,q.options[q.correct])}</p>
 <p>${format(q,q.explain)}</p>
 <div class="detail-actions"><a href="${back(q)}">回看本讲 ${icon("arrow",14)}</a><a href="#pick/${q.key}/l${q.lesson}">本讲组题 ${icon("arrow",14)}</a></div>
 </div></details>`
}
const missed=()=>session.ids.filter((id,i)=>index.get(id).correct!==session.picks[i]).map(id=>index.get(id));
function report(){
 const total=session.ids.length,bad=missed();
 const rows=session.ids.map((id,i)=>[index.get(id),session.picks[i]]).sort(([a,x],[b,y])=>Number(x===a.correct)-Number(y===b.correct));
 main.innerHTML=title("练习结果")+`<div class="study-card">
 <div class="study-header"><div class="result-score">${total-bad.length}<small> / ${total} 题正确</small></div>
 <div class="form-buttons">${bad.length?'<button class="go-button" data-act="retry">重做本组错题</button>':""}<a class="text-btn" href="#pick">再来一组</a></div></div>
 <div class="work-row"><p>${bad.length?`本组还有 ${bad.length} 题需要复习。展开题目可查看解法。`:"全部答对了。这组题已从错题本移出。"}</p><a class="resume-link" href="#wrong">全部错题 ${icon("arrow",15)}</a></div></div>
 <div class="question-card-list">${rows.map(([q,n])=>answerDetail(q,n)).join("")}</div>`
}
function wrongQueue(key){
 return all.filter(q=>(!key||q.key===key)&&history[q.id]&&!history[q.id].right)
  .sort((a,b)=>history[b.id].at-history[a.id].at)
}
function renderWrong(){
 const q=wrongQueue(config.key),count=numbers(config.key);
 main.innerHTML=title("错题回练")+`<p class="practice-intro">随堂题和组题练习共用这份记录。每次答对后，题目会自动移出错题本。</p>
 <section class="study-card"><div class="study-header"><h2>选择课程</h2><small>已练 ${count.practiced} 题</small></div>
 ${courseButtons(config.key)}
 ${q.length?`<div class="work-row"><p>当前有 ${q.length} 道错题，按最近作答时间排列。</p><div class="form-buttons">
 ${q.length>10?'<button class="text-btn" data-act="ten">随机 10 题</button>':""}
 <button class="go-button" data-act="retry-all">重做 ${q.length} 题 ${icon("arrow",16)}</button></div></div>`:
 `<div class="empty">${icon("check",29)}<p>${count.practiced?"这里的错题已经全部订正。":"还没有需要回练的题目。"}</p>
 <a class="tool-link" href="#pick${config.key?"/"+config.key:""}">去做一组练习 ${icon("arrow",15)}</a></div>`}
 </section>
 <div class="question-card-list">${q.map(o=>answerDetail(o,history[o.id].choice)).join("")}</div>${writtenLinks()}`
}
const validId=(key,n)=>Number.isInteger(n)&&questionBank[key].some(l=>l.id===n);
const safeRoute=(key,s)=>{
 if(typeof s!=="string"||!/^(l|ref|exam)\/[1-9]\d{0,2}$/.test(s))return false;
 const [kind,n]=s.split("/");return kind!=="l"||validId(key,+n);
};
function verified(source){
 if(!source||typeof source!=="object"||source.format!=="Y3S1-2627"||source.version!==1||
  !source.courses||typeof source.courses!=="object"||!keys.some(k=>Object.hasOwn(source.courses,k)))throw Error("请选择由本站导出的 Y3S1 学习进度文件。");
 const result={};let tried=0,learned=0,bookmarks=0,assessed=0;
 for(const k of keys){
  const d=source.courses[k]||{};
  if(typeof d!=="object"||!Array.isArray(d.done||[])||!Array.isArray(d.saved||[])||typeof (d.answers||{})!=="object")throw Error("文件中的课程记录格式有误。");
  const a={done:[...new Set((d.done||[]).filter(n=>validId(k,n)))],saved:[...new Set((d.saved||[]).filter(s=>safeRoute(k,s)))],last:validId(k,d.last)?d.last:0,answers:{}};
  a.written={};
  for(const id of courses[k].papers.flat()){
   const mark=d.written?.[id];
   if(!mark||!["","done","review"].includes(mark.level)||!Number.isSafeInteger(mark.at)||mark.at<0||mark.at>Date.now()+86400000)continue;
   a.written[id]={level:mark.level,at:mark.at};
   if(mark.level)assessed++
  }
  for(const q of all.filter(q=>q.key===k)){
   const row=d.answers?.[q.local];
   if(!row||!Number.isInteger(row.choice)||q.options[row.choice]===undefined)continue;
   if(!Number.isSafeInteger(row.attempts)||row.attempts<1||!Number.isSafeInteger(row.hits)||row.hits<0||row.hits>row.attempts||
    !Number.isSafeInteger(row.at)||row.at<0||row.at>Date.now()+86400000)continue;
   a.answers[q.local]={at:row.at,attempts:row.attempts,hits:row.hits,choice:row.choice,right:row.choice===q.correct};
   tried++
  }
  learned+=a.done.length;bookmarks+=a.saved.length;result[k]=a
 }
 return {result,tried,learned,bookmarks,assessed}
}
function snapshot(){
 const data={format:"Y3S1-2627",version:1,savedAt:new Date().toISOString(),courses:{}};
 for(const k of keys)data.courses[k]={done:read(k+".done",[]),saved:read(k+".saved",[]),last:read(k+".last",0),answers:records(k),written:read(k+".written",{})};
 data.courses=verified(data).result;return data
}
function exportData(){
 const data=snapshot();
 const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"}));
 const link=document.createElement("a");link.href=url;link.download="Y3S1-progress-"+data.savedAt.slice(0,10)+".json";
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
async function importData(file){
 if(!file)return;
 try{
  if(file.size>2*1024*1024)throw Error("文件过大，请选择本站导出的 JSON 进度文件。");
  const {result,tried,learned,bookmarks,assessed}=verified(JSON.parse((await file.text()).replace(/^\uFEFF/,"")));
  if(!tried&&!learned&&!bookmarks&&!Object.values(result).some(d=>d.last||Object.keys(d.written).length))throw Error("文件中没有可合并的学习记录。");
  confirmChoice("合并学习进度？",`备份含 ${learned} 讲已掌握、${bookmarks} 个收藏、${tried} 道自测记录和 ${assessed} 道笔试标记。保留当前收藏和掌握进度，同一道题以较新的记录为准。`,"合并进度",()=>{
   const current=snapshot().courses;
   for(const k of keys){
    const a=current[k],b=result[k];
    for(const key of ["done","saved"])write(k+"."+key,[...new Set([...a[key],...b[key]])]);
    if(!a.last&&b.last)write(k+".last",b.last);
    for(const field of ["answers","written"]){
     for(const [key,row] of Object.entries(b[field]))if(!a[field][key]||row.at>a[field][key].at)a[field][key]=row;
     write(k+"."+field,a[field])
    }
   }
   route();alertUser("已合并当前浏览器中的学习进度。")
  })
 }catch(error){
  alertUser(error instanceof SyntaxError?"文件不是有效的 JSON，请选择本站导出的进度。":error.message)
 }
}
function renderBackup(){
 const {tried,learned,bookmarks,assessed}=verified(snapshot());
 main.innerHTML=title("进度备份")+`<p class="practice-intro">学习记录保存在当前浏览器中。换设备、换浏览器或清除站点数据前，可以先保存一份副本。</p>
 <section class="study-card backup"><h2>五门课的学习记录</h2><p class="report">已掌握 ${learned} 讲 · 已收藏 ${bookmarks} 页 · 已练 ${tried} 题 · 笔试已核对 ${assessed} 题</p>
 <div class="form-buttons">
 <button class="go-button" data-act="export">${icon("file",17)} 导出进度</button>
 <button class="text-btn" data-act="import">导入并合并</button>
 <input type="file" id="restore" accept=".json,application/json" hidden></div>
 <ul><li>保存已掌握讲次、收藏、上次阅读位置、已记录的作答、错题和笔试标记。计时和进行中的答题卡只留在本机。</li>
 <li>导入时合并收藏和掌握进度，同一道题采用时间较新的作答。当前设备已有的阅读位置优先。</li>
 <li>文件只在当前页面读取，进度不会上传至 GitHub 或学校系统。</li></ul>
 <p class="muted-note">在线站点和离线文件的存储可能相互独立。若浏览器限制本地文件存储，建议用在线站点学习。</p></section>
 ${stats()}`;
 $("#restore").onchange=e=>{const file=e.target.files[0];e.target.value="";importData(file)}
}
function go(hash){
 if(location.hash==="#"+hash)route();
 else location.hash=hash
}
function page(){return location.hash.slice(1).split("/")[0]||"pick"}
function route(){
 if(popup.open)popup.close();loadHistory();loadSession();
 let [r,key,unit]=location.hash.slice(1).split("/");
 if(!["pick","resume","wrong","data"].includes(r)||r==="resume"&&!session)r="pick";
 config.key=keys.includes(key)?key:"";
 config.unit=config.key&&/^[lg]\d+$/.test(unit)?unit:"";
 if(r==="resume"){if(session.finished)report();else question()}
 else if(r==="wrong")renderWrong();
 else if(r==="data")renderBackup();
 else renderPick();
 for(const a of $$("[data-route]")){
  if(a.dataset.route===(r==="resume"?"pick":r))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")
 }
 document.title=($("h1",main)?.textContent||"考前自测")+" · Y3S1 Review";
 main.focus({preventScroll:true});scrollTo(0,0)
}
main.addEventListener("click",e=>{
 const button=e.target.closest("button");if(!button||button.disabled)return;
 const d=button.dataset;
 if(d.courseChoice!==undefined)go((page()==="wrong"?"wrong":"pick")+(d.courseChoice?"/"+d.courseChoice:""));
 if(d.set){config[d.set]=d.set==="size"?Number(d.value):d.value;updatePick()}
 if(d.choice!==undefined)pick(+d.choice);
 if(d.jump!==undefined)move(+d.jump);
 switch(d.act){
  case "start":start(selectQuestions(pool(),config.size,config.order),config.mode);break;
  case "prev":move(session.position-1);break;
  case "next":next();break;
  case "finish":finish();break;
  case "retry":start(shuffle(missed()));break;
  case "retry-all":start(wrongQueue(config.key));break;
  case "ten":start(shuffle(wrongQueue(config.key)).slice(0,10));break;
  case "export":exportData();break;
  case "import":$("#restore").click();break;
 }
});
document.addEventListener("keydown",e=>{
 if(popup.open||page()!=="resume"||!activeSession()||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat)return;
 if(/^[1-9a-i]$/i.test(e.key)){e.preventDefault();pick(/^\d$/.test(e.key)?+e.key-1:e.key.toUpperCase().charCodeAt(0)-65)}
 if(e.key==="ArrowRight"&&!$(".practice-next").disabled){e.preventDefault();next()}
 if(e.key==="ArrowLeft"){e.preventDefault();move(session.position-1)}
});
window.addEventListener("hashchange",route);
window.addEventListener("pageshow",e=>{if(e.persisted){theme();route()}});
window.addEventListener("storage",e=>{
 if(e.key===stateBase+"dark")theme();
 else if(e.key===stateBase+"practice"&&page()==="resume")route();
 else if(e.key?.startsWith(stateBase)&&page()!=="resume"&&!popup.open){const pos=scrollY;route();scrollTo(0,pos)}
});
window.history.scrollRestoration="manual";
route();
})();
