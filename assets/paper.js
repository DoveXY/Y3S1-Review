"use strict";
// Written practice shares the original problem data. The self-assessment belongs
// to the problem, so the same mark follows it into the review queue.
const writtenPractice=(()=>{
 let stopClock=()=>{};
 const letter=n=>String.fromCharCode(65+n);
 const loadMarks=()=>{
  const value=loadState("written",{});
  return value&&typeof value==="object"&&!Array.isArray(value)?value:{}
 };
 const reviewIds=db=>cases.filter(e=>db[e.id]?.level==="review").map(e=>e.id);
 const markButtons=(id,level)=>`<div class="self-mark" role="group" aria-label="自行核对题型 ${pad(id)}">
   <button type="button" data-level="done" aria-pressed="${level==="done"}">${icon("check",16)} 做对了</button>
   <button type="button" data-level="review" aria-pressed="${level==="review"}">${icon("reset",15)} 需重练</button>
  </div>`;
 function view(k){
  const marks=loadMarks(),retry=reviewIds(marks);
  const n=k==="retry"?-1:Number.isInteger(+k)&&course.papers[+k-1]?+k-1:0;
  const list=n<0?retry:course.papers[n],name=n<0?"重练":letter(n)+" 卷";
  const links=course.papers.map((_,i)=>`<a href="#paper/${i+1}" ${n===i?'aria-current="page" class="chosen"':""}>${letter(i)} 卷</a>`).join("");
  const qlist=list.map((id,i)=>{
   const obj=examples[id];
   return `<section class="paper-item topic" data-problem="${id}" id="q${i+1}">
    <h2><span class="stage">${pad(i+1)}</span>${esc(obj.name)}</h2>
    <div class="paper-prompt"><p>${inline(obj.lead)}</p>${blocks(obj.intro)}</div>
    <details class="written-solution">
     <summary>${icon("down",16)} <span class="open-answer">查看分步解答</span><span class="close-answer">收起分步解答</span></summary>
     <div class="solution-body">
      <small>题型 ${pad(id)} · ${esc(obj.refs)}</small>
      ${obj.sections.map(({title,lines})=>`<h3>${esc(title)}</h3>${blocks(lines)}`).join("")}
      <nav aria-label="第 ${i+1} 题相关讲解">${obj.tags.split(",").map(x=>`<a href="#l/${x}">${chapterCode(+x)} ${esc(lessons[x].name)}${icon("arrow",14)}</a>`).join("")}</nav>
     </div>
    </details>
    ${markButtons(id,marks[id]?.level)}
   </section>`
  }).join("");
  return `<div class="wrap index-page paper-page" data-set="${n<0?"retry":n+1}">
   <div class="paper-crumb"><a href="#exam">${icon("left",15)} 题型精讲</a></div>
   ${pageTitle("笔试套练 · "+name)}
   <nav class="tabs" aria-label="选择笔试套题">${links}
    <a class="retry-link ${n<0?"chosen":""}" href="#paper/retry" ${n<0?'aria-current="page"':""}>重练 ${retry.length}</a>
   </nav>
   ${list.length?`<p class="paper-intro">共 ${list.length} 题，选自本站题型精讲。${n<0?"本页列出上次标记为需重练的题目。":course.paperGuide}</p>
   <div class="paper-actions">
    <div class="timer-row">
     <time class="time-value" aria-label="本卷用时">00:00</time>
     <button type="button" data-watch="start">开始计时</button>
     <button type="button" data-watch="clear" title="计时归零" aria-label="计时归零">${icon("reset",16)}</button>
    </div>
    <div class="paper-print">
     <button type="button" data-print-set="prompts">${icon("print",16)} 只印题目</button>
     <button type="button" data-print-set="solutions">含解答打印</button>
    </div>
   </div>
   <div class="paper-tally" role="status"></div>
   <article class="paper-questions">${qlist}</article>
   <nav class="paper-end"><a href="#exam">${icon("left",15)} 题型索引</a><a href="#paper/${(n+1)%course.papers.length+1}">${n<0?"返回 A 卷":"下一套"} ${icon("arrow",15)}</a></nav>`:
   `<div class="empty"><p>还没有待重练的笔试题。</p>每道题下方都可以标记“需重练”。重新做对后，点击“做对了”即可移出。<p><a class="green-link" href="#paper/1">从 A 卷开始 ${icon("arrow",16)}</a></p></div>`}
  </div>`
 }
 function mount(){
  const el=$(".paper-page");
  if(!el||!$(".timer-row",el))return;
  const problems=$$(".paper-item",el);
  const timerKey="paperClock."+el.dataset.set;
  let elapsed=Math.max(0,Number(loadState(timerKey,0))||0),start=0,interval=0;
  const actual=()=>elapsed+(interval?Math.max(0,Date.now()-start):0);
  function tick(){
   const s=Math.floor(actual()/1000),h=Math.floor(s/3600);
   $(".time-value",el).textContent=(h?pad(h)+":":"")+pad(Math.floor(s/60)%60)+":"+pad(s%60);
  }
  function pause(){
   if(!interval)return;
   elapsed=actual();clearInterval(interval);interval=0;
   save(timerKey,elapsed);tick();$('[data-watch="start"]',el).textContent="继续计时";
  }
  function status(){
   const db=loadMarks(),rows=problems.map(e=>db[e.dataset.problem]?.level);
   const right=rows.filter(v=>v==="done").length,redo=rows.filter(v=>v==="review").length;
   $(".retry-link",el).textContent="重练 "+reviewIds(db).length;
   $(".paper-tally",el).textContent=right+redo?"已核对 "+(right+redo)+" / "+rows.length+"　·　做对 "+right+"　·　需重练 "+redo:"先在纸上完成，再展开解答自行核对。";
  }
  function update(item,level){
   const id=item.dataset.problem,db=loadMarks();
   const next=db[id]?.level===level?"":level;
   db[id]={level:next,at:Date.now()};
   save("written",db);
   for(const b of $$("[data-level]",item))b.setAttribute("aria-pressed",String(next===b.dataset.level));
   status();
  }
  function printSet(solutions){
   pause();
   const open=[];
   if(solutions){
    el.classList.add("include-solutions");
    for(const d of $$(".written-solution:not([open])",el)){open.push(d);d.open=true}
   }
   function restore(){
    for(const d of open)d.open=false;
    el.classList.remove("include-solutions");
    window.removeEventListener("afterprint",restore);
   }
   window.addEventListener("afterprint",restore);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(el.isConnected)window.print();else restore()
   }))
  }
  el.onclick=e=>{
   const b=e.target.closest("button");if(!b)return;
   const {level,watch,printSet:print}=b.dataset;
   if(level)update(b.closest(".paper-item"),level);
   if(print)printSet(print==="solutions");
   if(watch==="start"){
    if(interval)pause();
    else{start=Date.now();interval=setInterval(tick,300);b.textContent="暂停计时"}
   }
   if(watch==="clear"){
    pause();elapsed=0;save(timerKey,0);tick();
    $('[data-watch="start"]',el).textContent="开始计时";
   }
  };
  el.addEventListener("toggle",e=>{if(e.target.classList.contains("written-solution")&&e.target.open)pause()},true);
  if(elapsed)$('[data-watch="start"]',el).textContent="继续计时";
  tick();status();
  window.addEventListener("pagehide",pause);
  stopClock=()=>{pause();window.removeEventListener("pagehide",pause)};
 }
 return {view,mount,leave(){stopClock();stopClock=()=>{}}};
})();
