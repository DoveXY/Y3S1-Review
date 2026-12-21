"use strict";
// Preserve COS202 bookmarks from the original single-course index.
function legacyCourseLink(){
 if(/^#(?:home|l|lab|exam|paper|ref)(?:\/|$)/.test(location.hash))location.replace(courses.cos202.page+location.search+location.hash);
}
legacyCourseLink();
window.addEventListener("hashchange",legacyCourseLink);
function cover(key){
 let art="";
 for(let x=-25;x<360;x+=20)art+=line(x,0,x,208,"#d2f8ff",.65);
 for(let y=4;y<208;y+=20)art+=line(-25,y,372,y,"#d2f8ff",.65);
 art=`<g opacity=".14">${art}</g>`;
 const c="#a8eaff",t="#7af5d1",z="#ffd29c";
 if(["eee201","cos203","mth201","practice"].includes(key)){
  art+=subjectArt(key);
 }else if(key==="eee211"){
  const trace=ps=>poly(ps,c,1.9);
  art+=trace([[120,68],[120,160],[204,114],[120,68]])+trace([[120,97],[93,97],[93,40],[131,40],[135,35],[143,45],[151,35],[159,45],[167,35],[171,40],[228,40],[228,114]]);
  art+=trace([[120,131],[92,131],[92,171]])+trace([[80,171],[104,171]])+trace([[84,176],[100,176]])+trace([[88,181],[96,181]]);
  art+=label(134,103,"−",c,"middle",19)+label(134,137,"+",c,"middle",18);
  art+=poly([[204,114],[252,114]],z,2)+poly([[15,97],[37,97],[41,92],[49,102],[57,92],[65,102],[73,92],[77,97],[93,97]],t,2);
  art+=dot(93,97,t,3)+dot(228,114,z,3)+dot(15,97,t,3)+dot(252,114,z,3);
  art+=poly(dots(0,77,96).map(x=>[252+x,114+35*sin(x*.12)]),z,2.45);
  art+=poly(dots(-59,0,80).map(x=>[15+x,97-12*sin(x*.12)]),t,2.45);
 }else{
  const f=(x,k)=>105+2.3*k-67*exp(-(((x-170-2*k)/108)**2))*sin(.055*x+.16*k);
  for(let k=-17;k<=17;k++)art+=`<g opacity="${k===0?1:.4}">${poly(dots(-24,346,168).map(x=>[x,f(x,k)]),k<0?c:t,k?1.2:2.65)}</g>`;
  art+=line(12,105,335,105,"#87c4ca",1);
  for(let x=42;x<338;x+=23)art+=line(x,105,x,f(x,0),c,1)+dot(x,f(x,0),c,2.5)
 }
 return `<svg viewBox="0 0 340 208" aria-hidden="true">${art}</svg>`
}
function renderCatalog(){
 const dark=loadTheme(),toggle=$("#theme");
 document.documentElement.dataset.theme=dark?"dark":"light";
 toggle.innerHTML=icon(dark?"sun":"moon",20);
 toggle.title=dark?"切换到浅色":"切换到深色";toggle.setAttribute("aria-label",toggle.title);
 toggle.onclick=()=>{storeTheme(!dark);renderCatalog()};
 $("#courses").innerHTML=Object.entries(courses).map(([key,c])=>{
  const gs=courseGroups(c),ids=gs.flatMap(g=>g.ids);
  let list=[],last=0;
  try{
   list=JSON.parse(localStorage.getItem("y3s1.2627."+key+".done")||"[]");
   last=Number(localStorage.getItem("y3s1.2627."+key+".last"));
  }catch{}
  const done=new Set(ids.filter(i=>Array.isArray(list)&&list.includes(i))),n=done.size;
  const resume=resumeId(ids,last,done);
  const destination=ids.includes(last)&&n<ids.length?`<a href="${c.page}#l/${resume}">继续学习 · ${c.short}${pad(resume)} ${icon("arrow",15)}</a>`:`<span>${gs.length} 个模块 · ${ids.length} 讲</span>`;
  return `<section class="course-card" data-class="${key}">
  <a class="cover" href="${c.page}" aria-label="${c.code} ${c.name} 课程目录">
    ${cover(key)}<small>${c.code}</small><h2>${c.name}</h2>
    <span>课程目录 ${icon("arrow",18)}</span>
  </a>
  <div class="card-overview">${destination}
   <div class="progress"><div class="track" role="progressbar" aria-label="已掌握讲数" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${ids.length}"><i style="width:${n*100/ids.length}%"></i></div><span>已掌握 ${n} / ${ids.length}</span></div>
  </div>
  <nav aria-label="${c.code} 快捷入口">${[["lab","wave","交互演示"],["exam","pen","题型精讲"],["ref","sum",c.refName||"公式速查"]].map(([hash,ic,title])=>`<a href="${c.page}#${hash}">${icon(ic,17)}${title}</a>`).join("")}</nav>
  </section>`
 }).join("")+practiceCard();
}
function practiceCard(){
 const counts=practiceCounts();
 const route=counts.pending?"practice.html#resume":"practice.html";
 return `<section class="course-card" data-class="practice">
  <a class="cover" href="${route}" aria-label="五科自测与错题回练">${cover("practice")}<small>PRACTICE</small><h2>考前自测</h2>
   <span>${counts.pending?"继续上一组":"选择练习范围"} ${icon("arrow",18)}</span>
  </a>
  <div class="card-overview"><span>已练 ${counts.total} 题</span><a href="practice.html#wrong">待复习 ${counts.wrong} 题 ${icon("arrow",15)}</a></div>
  <nav aria-label="练习快捷入口"><a href="practice.html">${icon("pen",17)}分科练习</a><a href="practice.html#wrong">${icon("reset",17)}错题回练</a><a href="practice.html#data">${icon("file",17)}进度备份</a></nav>
 </section>`
}
$("#top .tools").innerHTML=siteTools;
renderCatalog();
window.addEventListener("pageshow",e=>{if(e.persisted)renderCatalog()});
window.addEventListener("storage",renderCatalog);
