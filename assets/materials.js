"use strict";
// Only public resource identifiers from the course catalog. The school handles access.
const resources={
 eee201:{
  core:937,summary:"2 小时 · 期末占 70% · 课程手册 p. 5",
  tip:"先用阈值电压和端电压判区，再算电流。画图时把逻辑门、版图和晶体管导通状态逐一对应。L12 另附 NAND Flash 补充页。",
  common:[["课程手册",26643],["期末公式表",65772],["补充练习",37843],["MOSFET 练习",49146],["习题答疑",55843]],
  extras:{3:[["作业 1 · 器件",37879]],9:[["SCMOS 设计规则",55842],["作业 2 · 逻辑与版图",62274]],12:[["高带宽存储器阅读",65358]]},
  notes:[null,28417,29030,35227,38435,44174,47354,47355,52859,[52861,53752],[59410,59411],[60684,60688],[62271,67622],63245]
 },
 eee211:{
  core:938,summary:"3 小时 · 期末占 60% · 课程手册 p. 3",
  tip:"按三份复习课回看六个模块。复习运放可先做 W12 有限增益、压摆率与失调。速查中的旧表仅供对照，本届随卷资料以实际发放为准。",
  common:[["课程手册",22041],["器件与放大器复习",66278],["差分与反馈复习",66360],["多级与运放复习",66514]],
  notes:[null,28153,31406,34967,38730,42525,45855,49031,null,55668,58835,61625,64043],
  practice:{1:28154,2:31410,3:34968,4:38731}
 },
 cos203:{
  core:755,summary:"3 小时 · 期末占 70% · 课程手册 p. 3、L20 pp. 3, 8",
  tip:"闭卷笔试，无选择题。电磁场占一半，电路部分的 Q3、Q4 各占四分之一。先攻电路可从 L10 开始，再回 L01 学静态场。",
  common:[["课程手册",25951],["期末公式表",65587],["EM 总结",65397],["L19 电路复习",65678],["L20 例题",67140],["W08 练习",54379],["W08 解答",56499],["W09 练习",59577],["W09 解答",59578]],
  notes:[null,29601,30223,30224,34441,[37399,40983],40984,44530,44531,47230,53579,54809,58191,58262,59903,60812,63258,65361],
  practice:{2:33856,3:34443,4:40985,5:[40988,44539],6:44540,7:47231,8:47232}
 },
 cos202:{
  core:754,summary:"3 小时 · 期末占 70% · 课程手册 p. 3、L23 p. 3",
  tip:"闭卷，提供公式表。L01–12、L13–18、L19–22 分别对应 3、2、1 道题。课件中的公式若显示不清，可对照图版。L19、L20 和 L22 使用预览版。",
  common:[["课程手册",22083],["期末公式表",66024],["L23 连续复习",66023],["L24 离散复习",66841],["期中复习",48864],["录音系统阅读",14834],["建模示例",14835]],
  extras:{2:[["习题图版",34894]],3:[["习题图版",34894]],4:[["习题图版",34895]],5:[["习题图版",34895]],6:[["习题图版",36931]],13:[["期中复习图版",48865],["期中公式表",40367]]},
  notes:[null,25357,14849,14850,32988,32992,36784,38906,38913,41879,41886,45822,46647,52211,54445,56302,57797,58658,60859,61287,62126,63778,64870],
  figures:[null,26668,28085,31214,32989,32993,36786,38907,38914,41880,41887,45823,46648],
  sets:[[2,3,14856,32417],[4,5,32991,34896],[6,6,36796,36932],[7,8,38908,38909],[9,10,41894,41895],[11,12,45738,45740],[13,15,57118,57119],[16,18,58998,59000],[19,21,64724,65881]]
 },
 mth201:{
  core:1162,summary:"3 小时 · 期末占 70% · 课程手册 p. 4",
  tip:"向量分析题先标方向和积分区域。微分方程题先写初始、边界条件，求得解后逐项代回。公式附录按旧卷对照，考试以本届安排为准。",
  common:[["课程手册",19090],["Final Review",65993]],
  notes:[null,39942,39943,39944,39945,42294,46097,48459,51799,55020,58517,61219],
  supplements:{2:34747,3:35347,4:38649,5:41432,7:51761,8:55023,9:56643,10:59413,11:63329},
  practice:{1:29496,2:39948,3:34965,4:38848,5:41751,7:53598,8:57538,9:60370,10:61323,11:63363}
 }
};
function materialMenu(id){
 const r=resources[courseKey];
 const forum={eee201:5274,eee211:5278,cos203:4546,cos202:4542,mth201:6174};
 const external=(label,id,path="mod/resource/view")=>`<a class="source-link" target="_blank" rel="noopener noreferrer" href="https://core.xjtlu.edu.cn/${path}.php?id=${id}">${esc(label)} ${icon("arrow",13)}</a>`;
 const links=(ids,label)=>!ids?"":Array.isArray(ids)?ids.map((value,i)=>external(label+" "+(i+1),value)).join(""):external(label,ids);
 const lectureLinks=n=>{
  const set=r.sets?.find(([a,b])=>a<=n&&b>=n);
  const extra=(r.extras?.[n]||[]).map(([label,id])=>external(label,id)).join("");
  return links(r.notes[n],"课件")+links(r.figures?.[n],"图版")+links(r.supplements?.[n],"笔记")+links(r.practice?.[n],courseKey==="cos203"?"概念与解答":"Tutorial")+(set?links(set[2],"习题")+links(set[3],"解答"):"")+extra
 };
 const selection=id&&lessons[id]?[lessons[id]]:lessons.filter(Boolean);
 return `<section class="materials">
  <p class="source-summary">${r.summary}</p>
  <p>${r.tip}</p>
  <div class="resource-links">${external("CORE 课程",r.core,"course/view")}${external("课程公告",forum[courseKey],"mod/forum/view")}${r.common.map(([label,n])=>external(label,n)).join("")}</div>
  <p class="source-note">校内资料在新标签页打开，可能需要登录 CORE。讲义页码按 PDF 或对应幻灯片标注。</p>
  ${selection.map(o=>`<section class="resource-row"><a href="#l/${o.id}"><b>${chapterCode(o.id)}</b> ${esc(o.name)}</a>
   <small>${esc(o.refs)}</small><div class="resource-links">${lectureLinks(o.id)}</div></section>`).join("")}
  ${id?'<button class="master" data-action="resources">查看全课资料</button>':""}
 </section>`
}
