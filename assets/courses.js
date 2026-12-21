"use strict";
// Course and module order is also used in the catalog and the practice selector.
const courses = {
 eee201:{
  page:"eee201.html",code:"EEE201",name:"CMOS 数字集成电路",en:"CMOS Digital Integrated Circuits",
  unit:"LECTURE",short:"L",unitZh:"讲",figure:"CMOS 反相器的 PMOS 与 NMOS 交替导通，输入和输出逻辑电平相反",
  groups:[
   {name:"硅与 PN 结",lo:1,hi:3,color:"#078a72"},
   {name:"MOS 器件与工艺",lo:4,hi:6,color:"#5868d4"},
   {name:"逻辑门与物理版图",lo:7,hi:9,color:"#c47428"},
   {name:"反相器传输特性",lo:10,hi:11,color:"#237bb1"},
   {name:"存储与动态逻辑",lo:12,hi:13,color:"#9960c3"}
  ],
  questionBands:["硅与 PN 结","MOS 器件与工艺","逻辑门与版图","反相器 VTC","存储与动态逻辑"],
  papers:[[2,4,6,9,13,16,20],[3,5,8,10,14,17,19],[1,7,11,12,15,18,21]],
  paperGuide:"先画器件或逻辑网络，注明采用的模型和单位。求出电压以后，回到端电压检查工作区。",
  band:e=>e.id<=3?0:e.id<=8?1:e.id<=12?2:e.id<=15?3:4,
  queries:["费米势","耗尽层","MOSFET","欧拉路径","噪声容限","DRAM"],hint:"VTC、阈值电压、L12"
 },
 eee211:{
  page:"eee211.html",code:"EEE211",name:"电子电路与系统",en:"Electronic Circuits and Systems",
  unit:"WEEK",short:"W",unitZh:"周",figure:"反相运算放大器的输入、反馈支路与反相放大的输出",
  groups:[
   {name:"二极管与 BJT 偏置",ids:[1,2],color:"#117b9c"},
   {name:"放大器与频率响应",ids:[3,4],color:"#5868d4"},
   {name:"差分与电流源",ids:[5,6],color:"#078a72"},
   {name:"负反馈与稳定性",ids:[7,9],color:"#b66c26"},
   {name:"多级放大器",ids:[10],color:"#9255b6"},
   {name:"理想与非理想运放",ids:[11,12],color:"#bb4b67"}
  ],
  questionBands:["晶体管与频响","差分与电流源","负反馈与稳定性","多级与理想运放","非理想运放"],
  papers:[[1,4,7,10,17],[2,5,8,11,14],[3,6,9,12,18],[15,20,16,13,19]],
  paperGuide:"直流与交流分别画图，写清增益定义和负载条件。最后核对相位、输出摆幅或非理想误差。",
  band:e=>[0,0,0,1,1,1,2,2,2,3,3,3,3,4,0,2,4,4,4,4][e.id-1],
  queries:["静态工作点","共射","米勒效应","电流镜","反馈","压摆率"],hint:"BJT、差分、W11"
 },
 cos203:{
  page:"cos203.html",code:"COS203",name:"高等电路与电磁场",en:"Advanced Electrical Circuits and Electromagnetics",
  unit:"LECTURE",short:"L",unitZh:"讲",figure:"沿传播方向前进的平面电磁波，电场和磁场同相且彼此垂直",
  groups:[
   {name:"静电场、静磁场与材料",lo:1,hi:4,color:"#ae4364"},
   {name:"边界、电流与无源元件",lo:5,hi:6,color:"#147b88"},
   {name:"时变场、电磁波与传输线",lo:7,hi:9,color:"#6251b7"},
   {name:"频率响应与暂态",lo:10,hi:13,color:"#b16319"},
   {name:"双端口、三相与互感",lo:14,hi:17,color:"#2474ad"}
  ],
  questionBands:["静态场与材料","时变场与传输线","频响与暂态","网络、功率与互感"],
  papers:[[1,8,13,19],[2,9,14,20],[3,10,15,21],[4,11,16,22],[5,12,17,23],[6,7,18,24]],
  paperGuide:"每套两道电磁场题、两道电路题。画出场的方向、法向或电流参考方向，再列方程。",
  band:e=>e.id<=7?0:e.id<=12?1:e.id<=18?2:3,
  queries:["高斯定律","边界条件","反射系数","谐振","双端口","互感"],hint:"RLC、Poynting、L15"
 },
 cos202:{
  page:"cos202.html",code:"COS202",name:"信号与系统",en:"Continuous and Discrete Time Signals and Systems",
  unit:"LECTURE",short:"L",unitZh:"讲",figure:"连续波形及等间距离散采样点",
  groups:[
   {name:"信号、系统与卷积",lo:1,hi:5,color:"#078a72"},
   {name:"连续时间傅里叶分析",lo:6,hi:8,color:"#5868d4"},
   {name:"拉普拉斯变换与系统",lo:9,hi:12,color:"#c47428"},
   {name:"离散时间傅里叶分析",lo:13,hi:15,color:"#237bb1"},
   {name:"Z 变换与系统实现",lo:16,hi:18,color:"#9960c3"},
   {name:"滤波、采样与 DFT",lo:19,hi:22,color:"#d25c5b"}
  ],
  questionBands:["信号与卷积","傅里叶与连续系统","离散系统","滤波、采样与 DFT"],
  papers:[[1,3,6,7,8,10],[2,4,5,9,16,11],[12,14,15,17,22,19],[13,21,18,23,24,20]],
  paperGuide:"每套前三题从信号与连续系统切入，接着两题练离散系统，最后一题练采样、重建或 DFT。注明单位、下标和收敛域。",
  band:e=>[0,0,1,1,1,1,2,2,2,3,3,0,0,1,1,2,2,3,3,3,1,2,2,2][e.id-1],
  queries:["卷积","CTFT","ROC","初始条件","采样","DFT"],hint:"ROC、卷积、L11"
 },
 mth201:{
  page:"mth201.html",code:"MTH201",name:"工程数学 III",en:"Engineering Mathematics III",
  unit:"WEEK",short:"W",unitZh:"周",figure:"边界固定的方形薄膜以不同本征模态振动",
  groups:[
   {name:"向量与微分算子",lo:1,hi:2,color:"#a45e23"},
   {name:"线面积分与积分定理",lo:3,hi:5,color:"#147b88"},
   {name:"守恒建模与傅里叶级数",lo:6,hi:7,color:"#675ac9"},
   {name:"特征线与波动方程",lo:8,hi:9,color:"#b64b64"},
   {name:"热方程与拉普拉斯方程",lo:10,hi:11,color:"#2474ad"}
  ],
  questionBands:["向量与微分算子","积分与定理","建模与傅里叶","输运与波动","热与拉普拉斯"],
  papers:[[1,5,11,14,18,20],[2,6,12,15,19,21],[3,7,9,16,24,22],[4,8,10,13,17,23]],
  paperGuide:"先判定方向、积分区域或边界类型，再展开运算。最后代回原方程或用另一种积分方法复核。",
  band:e=>e.id<=4?0:e.id<=9?1:e.id<=13?2:e.id<=17?3:4,
  queries:["方向导数","Stokes","特征线","傅里叶级数","波动方程","分离变量"],hint:"散度、Fourier、W11"
 }
};
const courseKey=document.documentElement.dataset.course;
const course=courses[courseKey];
const courseGroups=c=>c.groups.map(g=>({...g,ids:g.ids||range(g.hi-g.lo+1,g.lo)}));
const groups=course?courseGroups(course):[];
const chapterCode=id=>course.short+pad(id);
const stateBase="y3s1.2627.";
function resumeId(ids,last,done){
 return ids.includes(last)&&!done.has(last)?last:ids.find(n=>!done.has(n))??ids[0]
}
function loadTheme(){
 try{return localStorage.getItem(stateBase+"dark")==="true"}catch{return false}
}
function storeTheme(on){try{localStorage.setItem(stateBase+"dark",JSON.stringify(on))}catch{}}
function practiceCounts(){
 let total=0,wrong=0,pending=false;
 try{
  for(const key of Object.keys(courses)){
   const rows=JSON.parse(localStorage.getItem(stateBase+key+".answers")||"{}");
   for(const item of Object.values(rows))if(item&&item.attempts){total++;if(!item.right)wrong++}
  }
  const session=JSON.parse(localStorage.getItem(stateBase+"practice")||"null");
  pending=!!session?.ids?.length&&!session.finished;
 }catch{}
 return {total,wrong,pending}
}
