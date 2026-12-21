"use strict";
const prefix=courseKey+".";
function loadState(key,def){
 const value=progressStore.read(prefix+key,def);
 return Array.isArray(def)&&!Array.isArray(value)?def:value
}
function save(key,v){progressStore.write(prefix+key,v)}
const all=lessons.filter(Boolean),cases=examples.filter(Boolean),topics=sheets.filter(Boolean);
const experiments=[...new Set(all.flatMap(l=>l.sections.flatMap(s=>s.lines.filter(x=>x.startsWith("~")).map(x=>labs[x.slice(1)]))))].filter(x=>x.lesson&&x.controls.length);
const done=new Set(loadState("done",[]).filter(n=>Number.isInteger(n)&&lessons[n])),saved=new Set(loadState("saved",[]).filter(v=>typeof v==="string"&&/^(l|ref|exam)\/[1-9]\d*$/.test(v)));
let last=loadState("last",0),layout=loadState("layout","grid"),dark=loadTheme();
if(!lessons[last])last=0;
if(!["grid","list"].includes(layout))layout="grid";
const popup=$("#popup"),main=$("#content");
let current="",timerId,searchJump;
// On a narrow screen, keep the formulas for one case together. Numeric grids
// still need their column alignment, so leave those horizontally scrollable.
const tableWatcher=new ResizeObserver(entries=>entries.forEach(({target:e})=>{
 const width=e.clientWidth;
 if(!width)return;
 const table=$("table",e),heads=table.tHead?.rows[0].cells;
 if(heads&&heads.length<=5&&width<540){
  if(e.classList.contains("stacked")&&+e.dataset.fitWidth===width)return;
  e.classList.remove("stacked");
  if(e.scrollWidth>width+1){
   if(!$(".cell-label",table)){
    for(const row of table.tBodies[0].rows)for(const cell of row.cells){
     const label=document.createElement("span");
     label.className="cell-label";
     label.setAttribute("aria-hidden","true");
     label.innerHTML=heads[cell.cellIndex].innerHTML;
     cell.prepend(label);
    }
   }
   e.dataset.fitWidth=width;
   e.classList.add("stacked");
  }
 }else e.classList.remove("stacked");
 e.classList.toggle("wide",e.scrollWidth>width+1);
}));
const refName=course.refName||"公式速查";
const sections=[["home","课程学习","book"],["lab","交互演示","wave"],["exam","题型精讲","pen"],["ref",refName,"sum"]];
const groupOf=n=>groups.find(g=>g.ids.includes(n));
const colorStyle=g=>`style="--tone:${g.color}"`;
const headerLink=(id,text,i)=>`<a href="#${id}" data-nav="${id}">${icon(i,17)}${text}</a>`;
function topbar(){
 $("#top").innerHTML=`<div class="wrap top-in">
 <div class="identity"><a class="brand" aria-label="Y3S1 Review · 全部课程" title="全部课程" href="index.html"><img width="35" height="35" src="assets/mark.svg" alt=""><span>Y3S1 Review</span></a>
 <button type="button" class="course-switch" aria-haspopup="dialog" aria-label="切换课程，当前 ${course.code}" title="切换课程">${course.code}${icon("down",15)}</button></div>
 <nav aria-label="主导航">${sections.map(x=>headerLink(...x)).join("")}</nav>
 <div class="tools"><button id="open-search" aria-label="搜索知识点"><span>${icon('search',17)}<span>搜索知识点</span></span><kbd>Ctrl K</kbd></button>
 <button class="icon-btn" id="bookmarks" title="我的收藏" aria-label="我的收藏">${icon("mark",19)}</button>
 ${siteTools}</div></div>`;
 $(".course-switch").onclick=()=>modal("切换课程",`<nav class="course-options" aria-label="课程列表">
 ${Object.values(courses).map(c=>`<a href="${c===course?"#home":c.page}" ${c===course?'aria-current="true"':""}><b>${c.code}</b><span>${c.name}</span>${icon(c===course?"check":"next",17)}</a>`).join("")}
 <a href="index.html">${icon("grid",16)}<span>全部课程</span>${icon("next",17)}</a></nav>`);
 $("#open-search").onclick=search;$("#bookmarks").onclick=bookmarks;
 $("#theme").onclick=()=>{dark=!dark;storeTheme(dark);theme()};theme();
}
function theme(){
 document.documentElement.dataset.theme=dark?"dark":"light";
 const b=$("#theme");b.title=dark?"切换到浅色":"切换到深色";b.setAttribute("aria-label",b.title);b.innerHTML=icon(dark?"sun":"moon",20)
}
function notice(str){
 const e=$("#status");e.textContent=str;e.classList.add("show");clearTimeout(timerId);timerId=setTimeout(()=>e.classList.remove("show"),2400)
}
function completion(n){
 return `<button type="button" class="completion" data-done="${n}" aria-label="${done.has(n)?"取消掌握":"标记掌握"}第 ${n} ${course.unitZh}" aria-pressed="${done.has(n)}" title="${done.has(n)?"已掌握，点击撤销":"标记为已掌握"}">${icon("check",13)}</button>`
}
function progress(){
 const n=done.size;
 return `<div class="progress"><span>学习进度</span><div class="track" role="progressbar" aria-label="已掌握讲数" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${all.length}"><i style="width:${100*n/all.length}%"></i></div><b>${n} <span>/ ${all.length}</span></b></div>`
}
function chapterCards(){
 return groups.map((g,i)=>`<section class="chapter" ${colorStyle(g)}>
  <a class="chapter-head" href="#l/${g.ids.find(n=>!done.has(n))||g.ids[0]}">
   <div><small>MODULE ${pad(i+1)}</small><h3>${g.name}</h3></div>${chapterArt(i)}
  </a>
  <div class="chapter-list">${g.ids.map(n=>`<div class="chapter-row"><a href="#l/${n}"><span>${course.unitZh==="周"?chapterCode(n):pad(n)}</span>${lessons[n].name}</a>${completion(n)}</div>`).join("")}</div>
 </section>`).join("");
}
function startButton(){
 const n=resumeId(all.map(l=>l.id),last,done);
 return `<a class="primary" href="#l/${n}">${done.size===all.length?"重新复习":last||done.size?"继续学习 · "+chapterCode(n):"开始学习"} ${icon("arrow",18)}</a>`
}
function home(){
 return `<div class="wrap home">
 <section class="hero">
  <canvas id="wave-art" aria-label="${course.figure}"></canvas>
  <div class="hero-content"><div class="course-code"><strong>${course.code}</strong></div>
  <h1>${course.name}</h1><p>${course.en}</p>
  <div class="actions">${startButton()}<button type="button" class="hero-resource" data-action="resources">${icon("file",17)} 课件与考纲</button></div></div>
  <button id="motion" aria-label="暂停动画"></button>
 </section>
 <div class="directory"><div class="dir-title"><h2>课程目录</h2><span>${groups.length} 个模块 · ${all.length} 讲</span></div>
 <div class="dir-controls">${progress()}<div class="view-mode">${["grid","list"].map((m,i)=>`<button data-layout="${m}" aria-label="${i?"列表":"网格"}视图" title="${i?"列表":"网格"}视图" aria-pressed="${layout===m}">${icon(m,17)}</button>`).join("")}</div></div>
 </div>
 <div class="chapters ${layout}">${chapterCards()}</div>
 </div>`;
}
const pageTitle=title=>`<div class="page-title"><small>${course.code} <span>/</span> ${course.name}</small><h1>${title}</h1></div>`;
const {questionBands,band}=course;
function examIndex(key){
 const filter=questionBands.findIndex((_,i)=>key==="g"+i);
 return `<div class="wrap index-page"><div class="exam-top">${pageTitle("题型精讲")}
 <div class="exam-tools">
  <label class="prompt-mode"><input type="checkbox" id="prompt-first" ${loadState("promptFirst",false)?"checked":""}>先隐藏解答</label>
  <a class="start-written" href="#paper/1">${icon("pen",16)} 笔试套练 · ${course.papers.length} 套</a>
 </div></div>
 <nav class="tabs" aria-label="按知识点筛选题型">${["全部题型",...questionBands].map((s,i)=>`<a href="#exam${i?"/g"+(i-1):""}" ${i===filter+1?'class="chosen" aria-current="page"':""}>${s}</a>`).join("")}</nav>
 <div class="case-list">${cases.filter(e=>filter<0||band(e)===filter).map(e=>`<div class="case-row">
  <a href="#exam/${e.id}" class="case-title"><span class="index-no">${pad(e.id)}</span><strong>${e.name}</strong><span class="case-method">${e.en}</span>${icon("next",16)}</a>
  <div class="case-lessons">${e.tags.split(",").map(n=>`<a class="link-small" title="${lessons[n].name}" aria-label="第 ${n} ${course.unitZh} ${lessons[n].name}" href="#l/${n}">${chapterCode(n)}</a>`).join("")}</div>
 </div>`).join("")}</div></div>`;
}
function labIndex(key){
 const which=Number(key?.slice(1))-1,active=groups[which];
 return `<div class="wrap index-page">${pageTitle("交互演示")}
 <div class="tabs"><a href="#lab" class="${active?"":"chosen"}">全部</a>${groups.map((g,i)=>`<a href="#lab/g${i+1}" class="${which===i?"chosen":""}">${g.name}</a>`).join("")}</div>
 <div class="lab-grid">${experiments.filter(x=>!active||active.ids.includes(x.lesson)).map(x=>{
 const art=x.draw(475,...x.controls.map(c=>c.val)).match(/<svg [\s\S]+?<\/svg>/)?.[0]||"";
 return `<a href="#lab/${x.id}" class="lab-card" ${colorStyle(groupOf(x.lesson))}><div class="preview" aria-hidden="true">${art}</div><div><small>${course.unit} ${pad(x.lesson)}</small><h3>${x.title} ${icon("arrow",17)}</h3></div></a>`
 }).join("")}</div></div>`;
}
function labPage(obj){
 const i=experiments.indexOf(obj),l=lessons[obj.lesson],idx=l.sections.findIndex(s=>s.lines.includes("~"+obj.id));
 return `<div class="lab-page wrap">${crumb("lab","交互演示",obj.title)}
 <div class="lab" data-lab="${obj.id}"></div>
 <div class="lab-actions"><a class="green-link" href="#l/${l.id}/s${idx}">${icon("book",17)}${chapterCode(l.id)} · ${l.name}</a><a href="#lab/${experiments[(i+1)%experiments.length].id}">下一个演示 ${icon("arrow",17)}</a></div></div>`
}

const labels={l:"课程目录",exam:"题型精讲",ref:refName};
const lists={l:lessons,exam:examples,ref:sheets};
const crumb=(kind,text,name)=>`<div class="crumb"><a href="#${kind==="l"?"home":kind}">${text}</a>${icon("next",14)}<span>${name}</span></div>`;
function sideNav(kind,n){
 function link(id,name,small){
  return `<a href="#${kind}/${id}" ${n===id?'aria-current="page"':""}><span>${kind==="l"&&course.unitZh==="周"?chapterCode(id):pad(id)}</span><div>${name}${small?"<small>"+small+"</small>":""}</div>${kind==="l"&&done.has(id)?icon("check",16):""}</a>`
 }
 if(kind==="l")return groups.map((g,i)=>`<details ${g.ids.includes(n)?"open":""}><summary>${g.name}${icon("down",15)}</summary>${g.ids.map(id=>link(id,lessons[id].name)).join("")}</details>`).join("");
 return lists[kind].filter(Boolean).map(o=>link(o.id,o.name,kind==="ref"?o.en:"")).join("");
}
function saveBtn(){
 return `<button class="icon-btn save" aria-label="${saved.has(current)?"移除收藏":"收藏本页"}" title="${saved.has(current)?"移除收藏":"收藏本页"}" aria-pressed="${saved.has(current)}" data-action="save">${icon("mark",19)}</button>`
}
function markBtn(id){
 return `<button data-done="${id}" class="master ${done.has(id)?"isdone":""}">${icon("check",17)}${done.has(id)?"已掌握 · 撤销":"标记为已掌握"}</button>`
}
const choiceLetter=k=>String.fromCharCode(65+Number(k));
function quizMarkup({questions,id}){
 return `<section id="test" class="topic"><h2>随堂自测</h2><div class="training-links"><a href="practice.html#pick/${courseKey}/l${id}">${icon("pen",15)} 本讲组题</a><a href="practice.html#wrong/${courseKey}">${icon("reset",15)} 错题回练</a></div>${questions.map(([q,correct,...parts],i)=>{
  const explain=parts.pop(),end=i===questions.length-1;
  return `<div class="quiz" data-id="${i}" ${i?"hidden":""}>
   <h3 tabindex="-1" aria-describedby="quiz-count-${i}">${inline(q)}</h3>
   <div>${parts.map((a,k)=>`<button type="button" data-choice="${k}" aria-pressed="false"><span>${choiceLetter(k)}</span><div>${inline(a)}</div></button>`).join("")}</div>
   <div role="status" class="feedback"></div>
   <div class="print-answer"><b>答案 ${choiceLetter(correct)}</b>　${inline(explain)}</div>
   <div class="quiz-nav">
    <button type="button" data-quiz="prev" ${i?"":"disabled"}>${icon("left",16)}上一题</button>
    <span id="quiz-count-${i}">第 ${i+1} / ${questions.length} 题</span>
    <button type="button" data-quiz="${end?"restart":"next"}" disabled>${end?icon("reset",16)+"再做一遍":"下一题"+icon("next",16)}</button>
   </div>
  </div>`
 }).join("")}</section>`
}
function toc(o,kind){
 const links=o.sections.map((s,i)=>[s.title,"s"+i]);
 if(o.questions.length)links.push(["随堂自测","test"]);
 if(kind==="l"&&cases.some(e=>e.tags.split(",").includes(""+o.id)))links.push(["相关题型","related"]);
 return links.map(([text,key])=>`<a href="#${current}/${key}" data-anchor="${key}">${text}</a>`).join("");
}
function article(kind,obj){
 const id=obj.id,isL=kind==="l",isE=kind==="exam",list=lists[kind].filter(Boolean),position=list.indexOf(obj),prev=list[position-1],next=list[position+1];
 const related=isL?cases.filter(e=>e.tags.split(",").includes(""+id)):[];
 const linkSubject=isE?obj.tags.split(",").map(n=>`<a class="link-small" href="#l/${n}">${chapterCode(n)} ${lessons[n].name}</a>`).join(""):"";
 const group=isL?groupOf(id):null;
 const prompt=obj.intro.filter(x=>!x.startsWith("~")),figures=obj.intro.filter(x=>x.startsWith("~"));
 return `<div class="reading wrap">
 <aside class="side"><div class="side-head"><a href="#${isL?"home":kind}">${icon(isL?"book":isE?"pen":"sum",18)}${labels[kind]}</a></div>
 ${isL?progress():""}<nav aria-label="${labels[kind]}">${sideNav(kind,id)}</nav></aside>
 <article>
 <div class="toolbar"><button data-action="menu">${icon("list",18)} 目录</button>
 ${crumb(kind,labels[kind],group?group.name:obj.name)}
 <div><button type="button" class="icon-btn" title="课件与考纲" aria-label="课件与考纲" data-action="resources" ${isL?'data-lesson="'+id+'"':""}>${icon("file",18)}</button>${saveBtn()}<button class="icon-btn" title="打印本页" aria-label="打印本页" data-action="print">${icon("print",18)}</button></div>
 </div>
 <div class="article-head"><small>${isL?course.unit:isE?"题型":refName.slice(0,2)} ${pad(id)}<span class="method"><span> / </span>${obj.en}</span></small>
 <h1>${obj.name}</h1><p class="lead">${inline(obj.lead)}</p>${prompt.length?`<div class="lead">${blocks(prompt)}</div>`:""}${isE?'<div class="links">'+linkSubject+'</div>':""}</div>
 ${isL?`<details class="lesson-toc"><summary>${icon("list",17)} 本讲目录 ${icon("down",16)}</summary><nav aria-label="本讲目录">${toc(obj,kind)}</nav></details>`:""}
 ${figures.length||(isE&&obj.refs)?`<div class="problem-stem">${blocks(figures)}${obj.refs?`<small>${esc(obj.refs)}</small>`:""}</div>`:""}
  ${isE?`<button class="reveal" data-action="reveal" aria-controls="explanation" aria-expanded="true">${icon("down",16)} 收起解答，先自己做</button>`:""}
 <div id="explanation">
 ${obj.sections.map(({title,src,lines},i)=>`<section class="topic" id="s${i}"><h2>${isE?'<span class="stage">'+pad(i+1)+'</span>':""}${title}</h2>${src?`<small class="source-page">${/^\d/.test(src)?chapterCode(id)+" · p. ":""}${src}</small>`:""}${blocks(lines)}</section>`).join("")}
 ${obj.questions.length?quizMarkup(obj):""}
 ${related.length?`<section id="related" class="topic"><h2>相关题型</h2>${related.map(e=>`<a class="related" href="#exam/${e.id}"><span>${icon('pen',16)}${e.name}</span>${icon("next",15)}</a>`).join("")}</section>`:""}
 </div>
 ${isL?`<div class="article-finish">${markBtn(id)}<a class="practice-link" href="practice.html#pick/${courseKey}">本课自测 ${icon("arrow",16)}</a></div>`:""}
 <div class="prevnext">${prev?`<a href="#${kind}/${prev.id}">${icon("left",17)}<span><small>上一${isL?"讲":"项"}</small>${prev.name}</span></a>`:""}
 <a href="#${next?kind+"/"+next.id:isL?"home":kind}"><span><small>${next?"下一"+(isL?"讲":"项"):"返回"}</small>${next?next.name:labels[kind]}</span>${icon("next",17)}</a></div>
 </article>
 <aside class="toc"><h3>本页导航</h3>${toc(obj,kind)}<hr>${isL?markBtn(id):`<a href="#${isE?"exam":"home"}">${icon("left",16)} ${isE?"题型索引":"课程目录"}</a>`}</aside>
 </div>`
}
// Include optional explanations in printouts without changing the reader's choices.
let printNotes=[];
window.addEventListener("beforeprint",()=>{
 for(const note of $$("details:is(.further,.comparison-row):not([open])")){printNotes.push(note);note.open=true}
});
window.addEventListener("afterprint",()=>{
 for(const note of printNotes)note.open=false;
 printNotes=[];
});
function updateToc(){
 const ts=$$(".toc a[data-anchor]");if(!ts.length)return;
 const list=$$(".topic");let i=list.findLastIndex(t=>t.getBoundingClientRect().top<=160);
 if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-10)i=list.length-1;
 ts.forEach((t,j)=>t.classList.toggle("at",j===max(0,i)));
}
function route(){
 if(popup.open)popup.close();
 const [requested,k,anchor]=location.hash.slice(1).split("/");
 const term=searchJump?.hash===location.hash?searchJump.term:"";
 searchJump=null;
 let kind=requested||"home",obj=lists[kind]?.[Number(k)||1],view;
 if(!["l","home","lab","exam","ref","paper"].includes(kind))kind="home";
 if(kind==="l"&&!obj)kind="home";
 if(obj===undefined&&kind==="ref")obj=sheets[1];
 if(kind==="exam"&&(!k||!Number(k)))obj=null;
 if(!lists[kind]||!obj?.sections)obj=null;
 if(obj&&current===kind+"/"+obj.id&&$(".reading")){
  if(anchor){$("#explanation").hidden=false;setReveal();goToAnchor(anchor,term)}
  else scrollTo(0,0);
  return;
 }
 stopLabs();writtenPractice.leave();disposeHero();disposeHero=()=>{};
 current=obj?kind+"/"+obj.id:kind+(k?"/"+k:"");
 if(obj){
  if(kind==="l"){last=obj.id;save("last",last)}
  view=article(kind,obj);
 }else if(kind==="exam")view=examIndex(k);
 else if(kind==="paper")view=writtenPractice.view(k);
 else if(kind==="lab")view=labs[k]?.lesson?labPage(labs[k]):labIndex(k);
 else view=home();
 tableWatcher.disconnect();main.innerHTML=view;$$(".table-scroll").forEach(e=>tableWatcher.observe(e));
 if(kind==="exam"&&obj){
  $("#explanation").hidden=!anchor&&loadState("promptFirst",false);
  setReveal()
 }
 if($("#prompt-first"))$("#prompt-first").onchange=e=>save("promptFirst",e.target.checked);
 document.title=(obj?obj.name:kind==="lab"&&labs[k]?.lesson?labs[k].title:kind==="home"?course.name:kind==="paper"?$(".paper-page h1").textContent:sections.find(x=>x[0]===kind)?.[1])+" · "+course.code+" | Y3S1 Review";
 $$("[data-nav]").forEach(a=>{if(a.dataset.nav===(kind==="l"?"home":kind==="paper"?"exam":kind))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});
 $$(".lab",main).forEach(mountLab);
 if(kind==="paper")writtenPractice.mount();
 if($("#wave-art"))mountHero();
 const nav=$(".side nav"),sel=$(".side nav [aria-current]");
 if(nav&&sel)nav.scrollTop+=sel.getBoundingClientRect().top-nav.getBoundingClientRect().top-nav.clientHeight/2;
 main.focus({preventScroll:true});
 scrollTo(0,0);
 if(anchor||term&&kind==="lab")goToAnchor(anchor,term);
 updateToc();
}
function goToAnchor(a,term){
 const section=a?document.getElementById(a):$(".lab-page");
 if(!section||a&&!section.classList.contains("topic"))return;
 // A search result may live only in a closed note or the other diagram view.
 let target=section;
 if(term){
  const hit=$$("h2,h3,p,li,aside,td,.further,.comparison-row,.lab-head,.guide",section)
   .find(el=>normalize(el.textContent).includes(term));
  if(hit?.matches(".further,.comparison-row")){
   hit.open=true;
   target=hit;
  }else if(hit?.classList.contains("guide")){
   target=hit.closest(".lab");
   if(hit.hidden){
    const view=hit.classList.contains("alt-guide")?1:0;
    $('.lab-views [data-option="'+view+'"]',target).click();
   }
  }
 }
 if(!a&&target===section)return;
 const move=()=>{if(target.isConnected)target.scrollIntoView({block:"start"})};
 move();document.fonts.ready.then(move)
}

function modal(title,content,styles=""){
 popup.className=styles;popup.innerHTML=`<div class="modal-head"><h2 id="dialog-title">${title}</h2><button aria-label="关闭" class="icon-btn" data-action="close">${icon("close",21)}</button></div><div class="modal-in">${content}</div>`;
 if(!popup.open)popup.showModal();
}
function bookmarks(){
 const rows=[...saved].reverse().map(s=>{
  const [kind,n]=s.split("/"),o=lists[kind]?.[n];
  return o?`<div class="bookmark-row"><a href="#${s}"><small>${labels[kind]} · ${kind==="l"?chapterCode(+n):pad(n)}</small>${o.name}</a><button class="icon-btn" aria-label="移除收藏" data-remove="${s}">${icon("close",16)}</button></div>`:""
 });
 modal(course.code+" · 我的收藏",rows.join("")||`<div class="empty">${icon("mark",31)}<p>还没有收藏</p>在讲次、题型或速查页点击书签，就能在这里找到它。</div>`)
}
function normalize(str){
 return str.toLowerCase().replace(/[\s\-–_，。·]/g,"").replaceAll("傅立叶","傅里叶").replaceAll("拉普拉斯变换","拉普拉斯").replaceAll("拉氏","拉普拉斯").replaceAll("卷积和","卷积")
}
function search(){
 modal(course.code+" · 搜索知识点",`<label class="query">${icon("search",21)}<input type="search" autocomplete="off" spellcheck="false" placeholder="输入中文、英文术语或讲次，如 ${course.hint}" aria-label="搜索课程"></label>
 <div class="suggestions">${course.queries.map(s=>`<button data-query="${s}">${s}</button>`).join("")}</div>
 <div id="results"></div>`,"finder");
 const input=$("input",popup);input.focus();
 // The same diagram can appear in an article and as a standalone demonstration.
 const figures=Object.fromEntries(Object.values(labs).map(({id,title,guide,controls})=>{
  const mode=controls[0];
  const rows=mode?.comparison?.flatMap((row,i)=>[mode.values[i],...row])||[];
  return [id,[title,guide,mode?.alternate?.guide,...rows].join(" ")];
 }));
 const searchable=lines=>lines.map(line=>line.startsWith("~")?figures[line.slice(1)]:line).join(" ");
 function list(){
  const q=normalize(input.value.trim()),results=[];
  const ref=q.match(/^(week|lecture|w|l|第)(\d+)(讲|周)?$/);
  const byNumber=ref&&(ref[1]==="第"||ref[1]===course.unit.toLowerCase()||ref[1]===course.short.toLowerCase());
  for(const [kind,arr] of Object.entries(lists)){
   for(const o of arr.filter(Boolean)){
    if(byNumber){
     if(kind==="l"&&o.id===Number(ref[2]))results.push({score:0,href:"l/"+o.id,name:o.name,extra:chapterCode(o.id)+" · "+o.en,icon:"book"});
     continue;
    }
    const fields=[o.name,o.en,kind==="l"?chapterCode(o.id)+" "+course.unit+pad(o.id)+" "+course.unit+o.id+" 第"+o.id+course.unitZh+" "+o.tags:"",o.lead];
    if(o.intro.length)fields.push(searchable(o.intro));
    const at=fields.findIndex(f=>normalize(f).includes(q));
    const idx=o.sections.findIndex(s=>normalize(s.title).includes(q));
    const body=o.sections.findIndex(s=>normalize(searchable(s.lines)).includes(q));
    if(at<0&&idx<0&&body<0)continue;
    const dest=at===0?-1:idx!==-1?idx:body;
    results.push({score:at===0?0:idx>=0?1:at>0?2:3,href:kind+"/"+o.id+(dest<0?"":"/s"+dest),name:o.name,extra:(kind==="l"?chapterCode(o.id):labels[kind])+" · "+(dest<0?o.en:o.sections[dest].title),icon:kind==="l"?"book":kind==="exam"?"pen":"sum"});
   }
  }
  if(q&&!byNumber)for(const l of experiments)if(normalize(figures[l.id]).includes(q))results.push({score:1,href:"lab/"+l.id,name:l.title,extra:"交互演示 · "+chapterCode(l.lesson),icon:"wave"});
  $("#results").innerHTML=results.sort((a,b)=>a.score-b.score).map(r=>`<a href="#${r.href}">${icon(r.icon)}<span>${esc(r.name)}<small>${esc(r.extra)}</small></span>${icon("next",16)}</a>`).join("")||'<div class="empty">没有找到匹配项，试试缩短关键词。</div>';
  $("#results").scrollTop=0;
 }
 list();input.oninput=list;
 $$(".suggestions button").forEach(b=>b.onclick=()=>{input.value=b.dataset.query;list();input.focus()});
 input.onkeydown=e=>{
  if(e.key==="Enter")$("#results a")?.click();
  if(e.key==="ArrowDown"){e.preventDefault();$("#results a")?.focus()}
 };
}
function setReveal(){
 const b=$(".reveal");if(!b)return;
 const open=!$("#explanation").hidden;
 b.innerHTML=icon(open?"down":"next",16)+(open?"收起解答，先自己做":"展开分步解答");
 b.setAttribute("aria-expanded",open);$(".toc").hidden=!open;
 $(".article-head .method").hidden=!open;
 const print=$('[data-action="print"]');
 print.title=open?"打印题目与解答":"仅打印题目";
 print.setAttribute("aria-label",print.title);
}
function updateProgress(n){
 if(done.has(n))done.delete(n);else done.add(n);
 save("done",[...done]);
 $$(".progress").forEach(e=>e.outerHTML=progress());
 $$("[data-done]").forEach(b=>{if(+b.dataset.done===n)b.outerHTML=b.classList.contains("master")?markBtn(n):completion(n)});
 if($(".actions .primary"))$(".actions .primary").outerHTML=startButton();
 $$(".chapter-head").forEach((el,i)=>{const g=groups[i];el.href="#l/"+(g.ids.find(n=>!done.has(n))||g.ids[0])});
 const row=$('.side [aria-current]');if(row){$("svg",row)?.remove();if(done.has(n))row.insertAdjacentHTML("beforeend",icon("check",16))}
 notice(`${chapterCode(n)} ${done.has(n)?"已标记掌握":"已取消掌握"} · ${done.size}/${all.length}`)
}
function answer(b){
 const quiz=b.closest(".quiz"),obj=lessons[last],q=obj.questions[+quiz.dataset.id],correct=q[1],right=b.dataset.choice===correct;
 if(quiz.dataset.answered)return;
 quiz.dataset.answered="true";
 progressStore.record(courseKey,last,q,Number(b.dataset.choice));
 $$("[data-choice]",quiz).forEach(c=>{
  c.disabled=true;
  c.classList.toggle("yes",c.dataset.choice===correct);c.classList.toggle("no",c===b&&!right);
  c.setAttribute("aria-pressed",c===b)
 });
 const e=$(".feedback",quiz);
 e.innerHTML=`<b>${right?"答对了。":`正确答案是 ${choiceLetter(correct)}。`}</b>${inline(q.at(-1))}${right?"":` <a href="practice.html#wrong/${courseKey}">已加入错题</a>`}`;
 e.className="feedback "+(right?"right":"wrong");
 const nav=$(".quiz-nav",quiz);
 $("button:last-child",nav).disabled=false;
 nav.scrollIntoView({block:"nearest"})
}
function turnQuizPage(b){
 const page=b.closest(".quiz"),action=b.dataset.quiz;
 if(action==="restart"){
  $("#test").outerHTML=quizMarkup(lessons[last]);
 }else{
  const target=action==="prev"?page.previousElementSibling:page.nextElementSibling;
  page.hidden=true;
  target.hidden=false;
 }
 const active=$("#test .quiz:not([hidden])");
 $("h3",active).focus({preventScroll:true});
 active.scrollIntoView({block:"nearest"})
}
document.addEventListener("click",e=>{
 const action=e.target.closest("button[data-action]")?.dataset.action;
 const a=e.target.closest("a");
 if(a){
  if(a.closest("#results")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   searchJump={hash:a.hash,term:normalize($(".query input",popup).value.trim())};
  }
  if(popup.open)popup.close();
  const local=a.closest(".lesson-toc");
  if(local)local.open=false;
  if(a.classList.contains("skip")){e.preventDefault();main.focus();return}
  if(a.getAttribute("href")?.startsWith("#")&&a.hash===location.hash&&a.hash){e.preventDefault();route()}
 }
 const target=e.target.closest("button"),d=target?.dataset||{};
 if(d.done)updateProgress(+d.done);
 if(d.choice!==undefined)answer(target);
 if(d.quiz)turnQuizPage(target);
 if(d.layout){
  layout=d.layout;save("layout",layout);$(".chapters").className="chapters "+layout;
  $$("[data-layout]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.layout===layout))
 }
 if(d.remove){saved.delete(d.remove);save("saved",[...saved]);bookmarks();if($(".save"))$(".save").outerHTML=saveBtn()}
 if(action==="save"){
  if(saved.has(current))saved.delete(current);else saved.add(current);
  save("saved",[...saved]);$(".save").outerHTML=saveBtn();
  notice(saved.has(current)?"已加入收藏":"已移除收藏")
 }
 if(action==="menu"){
  const [kind,n]=current.split("/");
  modal(labels[kind],`<nav class="mobile-nav">${sideNav(kind,+n)}</nav>`);
  $(".mobile-nav [aria-current]")?.scrollIntoView({block:"center"})
 }
 if(action==="close")popup.close();
 if(action==="resources"){
  modal(course.code+" · 课件与考纲",materialMenu(+d.lesson),"resource-dialog");
  $(".modal-in",popup).scrollTop=0
 }
 if(action==="print")window.print();
 if(action==="reveal"){$("#explanation").hidden=!$("#explanation").hidden;setReveal()}
});
popup.addEventListener("click",e=>{if(e.target===popup&&e.clientX&&!(e.clientX>=popup.getBoundingClientRect().left&&e.clientX<=popup.getBoundingClientRect().right&&e.clientY>=popup.getBoundingClientRect().top&&e.clientY<=popup.getBoundingClientRect().bottom))popup.close()});
document.addEventListener("keydown",e=>{
 if(((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k")||(e.key==="/"&&!popup.open)){e.preventDefault();search()}
 if(popup.open&&e.target.closest("#results")&&["ArrowDown","ArrowUp"].includes(e.key)){
  e.preventDefault();
  if(e.key==="ArrowDown")e.target.nextElementSibling?.focus();
  else (e.target.previousElementSibling||$(".query input")).focus()
 }
});
history.scrollRestoration="manual";
window.addEventListener("hashchange",route);
window.addEventListener("scroll",updateToc,{passive:true});
topbar();route();
