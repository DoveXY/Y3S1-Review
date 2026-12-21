"use strict";
// Long-channel square-law models. V is the supply, tn and tp are threshold magnitudes.
const chipVTC=(()=>{
 const {current}=chipDraw;
 function resist(R=20,k=.2,V=3,tn=.6){
  const a=1/(k*R),xB=tn-a+sqrt(a*a+2*a*V),vm=tn-a+sqrt(a*a+2*a*(V-tn));
  const out=x=>{
   const u=x-tn;
   if(u<=0)return V;
   if(x<=xB)return V-u*u/(2*a);
   return u+a-sqrt(max(0,(u+a)**2-2*a*V));
  };
  return {V,tn,k,R,a,xB,vm,lo:out(V),il:tn+a,ih:tn+2*sqrt(2*a*V/3)-a,out};
 }
 function complementary(r=1,V=2.4,tn=.45,tp=.45){
  const vm=(sqrt(r)*tn+V-tp)/(1+sqrt(r));
  const left=x=>{const u=max(0,x-tn),d=V-x-tp;return u===0?V:V-d+sqrt(max(0,d*d-r*u*u))};
  const right=x=>{const u=x-tn,d=max(0,V-x-tp);return d===0?0:u-sqrt(max(0,u*u-d*d/r))};
  const out=x=>abs(x-vm)<1e-9?vm:x<vm?left(x):right(x);
  const amp=x=>min(current(x-tn,V,r),current(V-x-tp,V));
  return {V,r,tn,tp,vm,left,right,out,amp}
 }
 // The two residuals are continuous and strictly increasing on their respective branches.
 function zero(lo,hi,f){
  for(let i=0;i<54;i++){
   const mid=(lo+hi)/2;
   if(f(mid)<0)lo=mid;else hi=mid;
  }
  return (lo+hi)/2;
 }
 function boundaries(d){
  const {V,tn,tp,vm,r,left,right}=d;
  const il=zero(tn,vm,x=>r*(x-tn)-(V-x-tp)+2*(V-left(x)));
  const ih=zero(vm,V-tp,x=>r*(x-tn-2*right(x))-(V-x-tp));
  return {il,ih};
 }
 return {resist,complementary,boundaries,zero}
})();
(()=>{
 const {pic,text,tile,arrow,card,bar,row,join,ring,axis,paper,soft,xy,lim,steps,state,axes,cursor,current,sign}=chipDraw;
 const {resist,complementary}=chipVTC;
 const V=2.4;
 const rlR=()=>rg("负载 Rᴸ",10,60,1,20," kΩ");
 const rlPlot=(w,r,title)=>{
  const p=axes(w,210,[0,r.V],[0,r.V+.06],[0,1,2,3],[0,1,2,3],"Vᵢₙ / V","Vₒᵤₜ / V",title);
  p.curve(r.out,A,2.6);
  return p;
 };
 const tick24=[0,.6,1.2,1.8,2.4];
 const cmPlot=(w,d,title)=>{
  const p=axes(w,212,[0,d.V],[0,d.V+.045],tick24,tick24,"Vᵢₙ / V","Vₒᵤₜ / V",title);
  p.curve(d.left,A,2.6,false,0,d.vm,220);
  p.curve(d.right,A,2.6,false,d.vm,d.V,220);
  p.seg(d.vm,d.vm-d.tn,d.vm,d.vm+d.tp,A,2.6);
  return p;
 };
 function tangent(p,x,y,V,c){
  const len=V*.105,l=min(len,x,V-y),r=min(len,V-x,y);
  p.seg(x-l,y+l,x+r,y-r,c,2.2);p.seg(x,0,x,y,c,1.2,true);p.dot(x,y,c,4);
 }
 // Lecture 10. The quoted margins use the output values at the rail inputs.
 define("rl-margins",10,"电平加上一点噪声，还能识别吗","取 3 V 电源、阈值 0.6 V、kₙ = 0.2 mA/V²。让低电平向上受扰或高电平向下受扰，比较读入电压和输入界限。",[rlR(),opt("发送电平",["低","高"]),rg("向内扰动",0,2,.05,.4," V",true)],(w,R,m,d)=>{
  const a=resist(R),X=v=>30+392*v/3,start=m?3:a.lo,v=start+(m?-d:d),margin=m?3-a.ih:a.il-start,recv=v<=a.il+1e-8?0:v>=a.ih-1e-8?1:-1;
  let s=box(30,75,X(a.il)-30,46,B,.17,5)+box(X(a.il),75,X(a.ih)-X(a.il),46,D,.14,5)+box(X(a.ih),75,422-X(a.ih),46,C,.17,5);
  s+=text((X(a.il)+30)/2,103,"低",B)+text((X(a.il)+X(a.ih))/2,103,"未定义",D,13)+text((X(a.ih)+422)/2,103,"高",C);
  s+=line(X(v),58,X(v),128,A,2.4)+text(X(v),42,fmt(v,2)+" V",A,14)+dot(X(start),58,K,3.5);
  if(d>.05)s+=arrow(X(start),58,X(v),58,A,2.2);
  [[0,"0"],[a.il,"Vᵢₗ"],[a.ih,"Vᵢₕ"],[3,"3 V"]].forEach(([x,t])=>s+=line(X(x),124,X(x),133,D)+text(X(x),151,t,D,13));
  s+=text(226,188,`NMᴸ = ${fmt(a.il-a.lo,3)} V　　 NMᴴ = ${fmt(3-a.ih,3)} V`,K);
  return pic(451,205,s,"低输入、未定义、高输入范围和受扰后的电压")+readout(`这一侧的容限为 <b>${fmt(margin,3)} V</b>。${recv<0?"受扰信号落在未定义区。":recv===m?"信号仍可正确识别。":"接收端会识别成相反电平。"}`);
 });
 define("rl-load",10,"用负载线求稳态漏电压","横轴为输出，电阻线的斜率是 −1/Rᴸ。固定 VDD = 3 V，阈值 0.6 V，kₙ = 0.2 mA/V²，观察交点如何移动。",[rg("Vᵢₙ",0,3,.025,1.5," V",true),rlR()],(w,x,R)=>{
  const r=resist(R),y=r.out(x),i=(3-y)/R,maxI=Math.ceil(max(3/R,current(x-.6,3,.2))*10+.05)/10;
  const p=axes(w,202,[0,3],[0,maxI],[0,1,2,3],[0,maxI/2,maxI],"Vₒᵤₜ / V","电流 / mA","电阻负载线与 nMOS 输出特性的交点");
  p.curve(v=>(3-v)/R,B,2.4);p.curve(v=>current(x-.6,v,.2),A,2.6);cursor(p,y,i);
  return p.end()+legend(["电阻负载线",B],["nMOS",A],["交点",C])+readout(`<b>Vₒᵤₜ = ${fmt(y,3)} V</b>，Iᴅ = ${fmt(1000*i,2)} μA。nMOS ${x<=.6?"截止":x<r.xB?"饱和":"在线性区"}。`);
 });
 define("rl-slope",10,"从 VTC 同时找负一斜率点和翻转点","取 VDD = 3 V、Vᴛₙ = 0.6 V、kₙ = 0.2 mA/V²。改变 Rᴸ，两段带色切线表示斜率 −1，对角线表示输入等于输出。",[rlR()],(w,R)=>{
  const r=resist(R),p=rlPlot(w,r,"电阻负载反相器 VTC 的两个斜率点与翻转点");
  p.seg(0,0,3,3,D,1.4,true);tangent(p,r.il,r.out(r.il),3,B);tangent(p,r.ih,r.out(r.ih),3,C);p.dot(r.vm,r.vm,K,4);
  return p.end()+legend(["Vᵢₗ",B],["Vᵢₕ",C],["Vᴍ",K])+readout(`Vᵢₗ = ${fmt(r.il,3)} V，Vᵢₕ = ${fmt(r.ih,3)} V，<b>Vᴍ = ${fmt(r.vm,3)} V</b>。Vₒₗ = ${fmt(r.lo,3)} V。`);
 });
 define("rl-power",10,"低态功耗与上拉速度的交换","保持负载电容 20 fF、3 V 电源、0.6 V 阈值与 kₙ = 0.2 mA/V²。三行分别看残余电压、低态电源功率和上拉 RC 延迟。",[rlR(),rg("低输出占比",0,100,5,50,"%")],(w,R,pct)=>{
  const r=resist(R),power=3000*(3-r.lo)/R,delay=Math.LN2*R*20;
  let s=bar(110,25,215,"低电平",r.lo/.65,C)+bar(110,79,215,"低态功耗",power/900,B)+bar(110,133,215,"上拉延迟",delay/840,A);
  s+=text(344,39,fmt(r.lo,3)+" V",C,14,"start")+text(344,93,fmt(power,1)+" μW",B,14,"start")+text(344,147,fmt(delay,1)+" ps",A,14,"start");
  return pic(441,178,s,"三个量各自在固定刻度下随负载变化的长度")+readout(`平均静态功率 <b>${fmt(power*pct/100,2)} μW</b>。延迟按输出由 0 V 充至半电源估算，各行刻度独立。`);
 });

 // Lecture 11. At the exact switching input the ideal model has a vertical VTC segment.
 const cRatio=()=>rg("kₙ / kₚ",.25,4,.125,1);
 const cVIN=()=>rg("输入",0,V,.025,1.2," V",true);
 const cVt=(s)=>rg(s,.3,.8,.05,.45," V");
 define("cmos-cross",11,"把 pMOS 曲线反向，找两管电流交点","取 VDD = 2.4 V、阈值幅值各 0.45 V、kₚ = 100 μA/V²。改变输入和驱动比，横轴始终表示输出电压。",[cVIN(),cRatio()],(w,x,r)=>{
  const d=complementary(r),y=d.out(x),i=d.amp(x)*100,u=x-d.tn,v=V-x-d.tp;
  const a=z=>current(u,z,r*100),b=z=>current(v,V-z,100),maxI=max(20,Math.ceil(max(a(V),b(0))/20)*20);
  const p=axes(w,196,[0,V],[0,maxI*1.05],tick24,[0,maxI/2,maxI],"Vₒᵤₜ / V","电流 / μA","同一输出坐标上的 nMOS 与 pMOS 电流");
  p.curve(a,B,2.5);p.curve(b,C,2.5);cursor(p,y,i,0,A);
  const coincident=abs(x-d.vm)<1e-8;
  if(coincident)p.seg(x-d.tn,i,x+d.tp,i,A,3.5,true);
  return p.end()+legend(["nMOS 吸收",B],["pMOS 提供",C])+readout(`I = <b>${fmt(i,2)} μA</b>。${coincident?`理想曲线平台重合，输出可在 ${fmt(x-d.tn)} 至 ${fmt(x+d.tp)} V，圆点取对角线交点。`:`交点给出 Vₒᵤₜ = ${fmt(y,3)} V。`}`);
 });
 define("cmos-regions",11,"沿 VTC 逐段判别两只管的工作区","两条虚线来自 y = x − Vᴛₙ 和 y = x + |Vᴛₚ|。取两管阈值幅值 0.45 V，先判断截止，再对照虚线。",[cVIN(),cRatio()],(w,x,r)=>{
  const d=complementary(r),y=d.out(x),p=cmPlot(w,d,"CMOS 反相器的 VTC 和两条区域分界线");
  p.seg(d.tn,0,V,V-d.tn,B,1.65,true);p.seg(0,d.tp,V-d.tp,V,C,1.65,true);cursor(p,x,y,0,K);
  const i=x<=d.tn?0:x>=V-d.tp?4:abs(x-d.vm)<1e-8?2:x<d.vm?1:3;
  return p.end()+legend(["nMOS 边界",B,true],["pMOS 边界",C,true])+readout(`<b>${"ABCDE"[i]} 区</b>　nMOS ${["截止","饱和","饱和","线性","线性"][i]}，pMOS ${["线性","线性","饱和","饱和","截止"][i]}。输出 ${fmt(y,3)} V${i===2?"，取对角线交点":""}。`);
 });
 define("cmos-trip",11,"用尺寸比把翻转点移向目标","固定等长、同一栅氧和 μₙ/μₚ = 2.25。先手调宽度比，使交点接近电源中点 1.2 V，再切换到按目标反求。",[opt("宽度设置",["手动选择","按目标反求"]),cVt("Vᴛₙ"),cVt("|Vᴛₚ|"),{...rg("Wₚ / Wₙ",.25,12,.125,2.25),visible:([mode])=>!mode}],(w,m,n,v,b)=>{
  const target=2.25*((V/2-n)/(V/2-v))**2;
  const d=complementary(2.25/(m?target:b),V,n,v),p=cmPlot(w,d,"随阈值和沟道宽度变化的 CMOS 翻转点");
  p.seg(0,0,V,V,D,1.6,true);p.seg(1.2,0,1.2,V,B,1.3,true);cursor(p,d.vm,d.vm);
  return p.end()+legend(["翻转点",C],["目标 1.2 V",B,true])+readout(`kᴿ = ${fmt(d.r,4)}，<b>Vᴍ = ${fmt(d.vm,4)} V</b>。居中要求 Wₚ/Wₙ ≈ ${fmt(target,4)}。${m?"已按未舍入的目标比值计算。":""}`);
 });
 define("cmos-slope",11,"输入边界和噪声容限一定对称吗","先让两管等强、阈值幅值相等。再分别设置两只管的阈值和强度比，观察两个斜率点与翻转点怎样移动。",[opt("条件",["两管对称","分别设置"]),rg("nMOS 阈值",.2,.95,.025,.4," V",true),{...cVt("|Vᴛₚ|"),visible:([m])=>m===1},{...rg("kₙ / kₚ",.25,4,.0625,1),visible:([m])=>m===1}],(w,m,n,v,r)=>{
  const d=complementary(m?r:1,V,n,m?v:n),{il:l,ih:h}=chipVTC.boundaries(d),p=cmPlot(w,d,"CMOS 反相器的两个负一斜率点、翻转点和未定义输入区间");
  p.rect(l,h,0,V,D,.10);tangent(p,l,d.out(l),V,B);tangent(p,h,d.out(h),V,C);p.dot(d.vm,d.vm,A,4);
  return p.end()+legend(["Vᵢₗ",B],["Vᵢₕ",C],["翻转点",A],["未定义带",D])+readout(`Vᵢₗ = ${fmt(l,4)} V，Vᵢₕ = ${fmt(h,4)} V，Vᴍ = ${fmt(d.vm,4)} V。<b>NMᴸ = ${fmt(l,4)} V，NMᴴ = ${fmt(V-h,4)} V</b>。${m?"按各自的电流平衡式与斜率条件数值求解。":"pMOS 阈值幅值与 nMOS 同步，kᴿ = 1。"}`);
 });
 define("cmos-icc",11,"输入停在中间时的直通电流","固定 VDD = 2.4 V、阈值幅值 0.45 V、kₚ = 100 μA/V²。扫描稳态输入，只考虑上下管同时导通的供电电流。",[cVIN(),cRatio()],(w,x,r)=>{
  const d=complementary(r),peak=d.amp(d.vm)*100,p=axes(w,190,[0,V],[0,peak*1.14],tick24,[0,peak/2,peak],"Vᵢₙ / V","Iᴅᴅ / μA","两管共同导通时的电源电流及峰值");
  p.rect(d.tn,V-d.tp,0,peak*1.14,B,.075);p.curve(z=>100*d.amp(z),A,2.6);
  p.dot(d.vm,peak,B,4.5,true);cursor(p,x,d.amp(x)*100);
  return p.end()+legend(["工作点",C],["最大值",B])+readout(`直通电流 <b>${fmt(d.amp(x)*100,3)} μA</b>，功率 ${fmt(d.amp(x)*100*V,2)} μW。峰值输入为 ${fmt(d.vm,3)} V，未计泄漏及电容充放电。`);
 });

 // Lecture 12. Distinguish cell state, readout and array selection.
 define("mem-array",12,"从行列地址选出一个单元","阵列有 8 行、8 列，每个单元存 1 bit。行地址控制字线，列地址决定哪条位线接到读出端。",[rg("行号",0,7,1,3,n=>n.toString(2).padStart(3,"0"),true),rg("列号",0,7,1,5,n=>n.toString(2).padStart(3,"0"),true)],(w,r,c)=>{
  const X=i=>102+i*35,Y=i=>43+i*25,bin=i=>i.toString(2).padStart(3,"0");
  let s=box(9,25,48,206,B,.1,5)+text(33,113,"行",B)+text(33,135,"译",B)+text(33,157,"码",B);
  s+=row(8,j=>line(57,Y(j),365,Y(j),j===r?B:G,j===r?2:1)+text(72,Y(j)-4,j,j===r?B:D,12));
  s+=row(8,i=>line(X(i),23,X(i),246,i===c?C:G,i===c?2:1)+text(X(i),17,i,i===c?C:D,12));
  s+=row(8,j=>row(8,i=>dot(X(i),Y(j),i===c&&j===r?A:j===r?B:i===c?C:axis,i===c&&j===r?7:3.3,i!==c||j!==r)));
  s+=tile(83,246,282,28,"列选择　"+bin(c),C,.13,13)+text(408,Y(r)+5,"WL"+r,B,13);
  return pic(445,284,s,"行译码与列选择分别激活字线和位线，交点为被选单元")+readout(`地址 <b>${bin(r)} ${bin(c)}</b>，按行优先从零数是第 ${8*r+c} 号单元。阵列容量共 64 bit。`);
 });
 const capSymbol=(x,y,name,c)=>line(x,y-23,x,y-4,c,2)+line(x-17,y-4,x+17,y-4,c,2.5)+line(x-17,y+4,x+17,y+4,c,2.5)+line(x,y+4,x,y+27,c,2)+row(3,i=>line(x-12+i*4,y+27+i*4,x+12-i*4,y+27+i*4,K,1.6))+text(x+26,y+5,name,c,13,"start");
 function dramPicture(stage,Vs,Vb,blind=false){
  const active=stage>0,wire=active?A:axis;
  let s=line(94,88,182,88,B,2.6)+line(244,88,332,88,C,2.6)+line(94,88,94,126,B,2)+line(332,88,332,126,C,2)+capSymbol(94,149,"Cᵦ",B)+capSymbol(332,149,"Cₛ",C);
  s+=dot(182,88,wire,3)+dot(244,88,wire,3)+line(182,88,active?244:240,active?88:65,wire,2.6);
  s+=line(213,39,213,61,D,1.4,true)+text(213,28,blind?"WL":active?"WL = 1":"WL = 0",K);
  s+=text(94,57,"BL",B)+text(332,57,"存储节点",C)+dot(94,88,B,3)+dot(332,88,C,3);
  if(!blind)s+=tile(22,203,144,33,fmt(Vb,4)+" V",B)+tile(260,203,144,33,fmt(Vs,4)+" V",C);
  return pic(433,blind?201:248,s,"访问开关控制存储电容和位线电容之间的连接")
 }
 define("mem-dram",12,"从电荷共享到读出恢复","电源 1 V，位线先预充至 0.5 V。依次选择预充、共享和恢复，观察位线电容较大时的微小变化。",[state("存储位",1),rg("Cᵦ / Cₛ",1,30,1,9,""),opt("读出步骤",["预充","共享","恢复"],1)],(w,b,r,i)=>{
  const vf=(b+.5*r)/(r+1),s=i===1?vf:b,bl=[.5,vf,b][i];
  return dramPicture(i,s,bl)+readout([ "WL 低，已写入的单元与预充位线隔离。",`WL 高，共享使 BL 变化 <b>${sign((vf-.5)*1000,2)} mV</b>，单元电压也被扰动。`,"理想读出放大器把电平拉回逻辑轨，WL 尚高时完成回写。"][i]);
 });
 define("mem-decay",12,"漏电会给刷新留下多长时间","初始电压 1 V，最低可读电压 0.7 V。比较恒流泄漏与等效电阻模型，调节泄漏强度和单元电容。",[opt("模型",["恒定漏电流","等效电阻"]),rg("存储电容",10,50,5,25," fF"),rg("初始漏电流",.25,2,.25,.5," pA")],(w,m,c,i)=>{
  const t=c/i,limit=m?-t*Math.log(.7):.3*t,f=x=>m?exp(-x/t):max(0,1-x/t),hi=Math.ceil(.8*t);
  const p=axes(w,197,[0,hi],[0,1.07],[0,hi/2,hi],[0,.35,.7,1],"t / ms","存储电压 / V","电容泄漏造成的电压下降和最低可读电平");
  p.rect(limit,hi,0,1.06,C,.09);p.seg(0,.7,hi,.7,C,1.6,true);p.curve(f,A,2.7);cursor(p,limit,.7);
  return p.end()+legend(["单元电压",A],["最低可读电压",C,true])+readout(`理论上限为 <b>${fmt(limit,3)} ms</b>。${m?"R 由 1 V 除以初始漏电流得到，电流随电压下降。":"允许损失的电荷为 "+fmt(.3*c)+" fC。"} 实际刷新间隔还需留裕量。`);
 });
 function latchDiagram(bit,mode,blind=false){
  const high=bit?A:B,low=bit?B:A,enabled=mode!==0,sw=enabled?C:axis;
  let s=tile(169,13,116,31,blind?"WL":enabled?"WL = 1":"WL = 0",sw)+line(66,55,388,55,sw,1.8,true)+line(227,44,227,55,sw,1.8);
  const vlabel=(n,c)=>blind?n:`${n} = ${c===A?1:0}`;
  [0,1].forEach(i=>{
   const bl=27+400*i,x=133+188*i,g=77+300*i,c=blind?K:(i?low:high);
   s+=line(bl,77,bl,245,axis,2)+text(bl,66,i?"BL̅":"BL",K,14)+line(g,55,g,125,sw,1.7,true);
   s+=line(bl,146,g-22*(i?-1:1),146,c,2)+line(x,146,g+22*(i?-1:1),146,c,2);
   s+=dot(g-22,146,sw,3)+dot(g+22,146,sw,3)+line(g-22,146,g+22,enabled?146:130,sw,2)+dot(x,146,c,3.4);
   s+=line(x,92,x,200,c,2.2)+text(x+(i?-11:11),129,vlabel(i?"Q̅":"Q",c),c,14,i?"end":"start");
  });
  const inv=(y,dir,c1,c2)=>{
   const x=227;
   return line(x-94*dir,y,x-26*dir,y,blind?K:c1,2.3)+poly([[x-26*dir,y-21],[x-26*dir,y+21],[x+20*dir,y],[x-26*dir,y-21]],K,2,false,paper)+ring(x+25*dir,y,5,K)+line(x+30*dir,y,x+94*dir,y,blind?K:c2,2.3)
  };
  s+=inv(92,1,high,low)+inv(200,-1,low,high)+text(227,252,"交叉耦合　2 × CMOS INV",D,13);
  return pic(454,269,s,"两只交叉耦合反相器和由同一字线控制的两个访问开关")
 }
 define("mem-sram",12,"沿 6T SRAM 的反馈环读写","每个三角反相符号代表两只管，两侧开关代表访问管。切换保持、读和写，观察 Q、反相节点与位线的关系。",[state("初始 Q",1),opt("模式",["保持","读","写 0","写 1"],1)],(w,b,m)=>{
  const final=m<2?b:m-2;
  return latchDiagram(final,m)+readout([`WL 低，两侧断开。只要继续供电，反馈保持 <b>Q = ${b}</b>。`,`位线对先预充至相同电位。打开 WL 后，<b>BL ${b?"高于":"低于"} BL̅</b>，读出 Q = ${b}。`,"驱动 BL = 0、BL̅ = 1，打开 WL，图中显示写入后的稳定状态。","驱动 BL = 1、BL̅ = 0，打开 WL，图中显示写入后的稳定状态。"][m]);
 });
 define("mem-latch",12,"两只反相器为何有两个稳定状态","用平滑的归一化 VTC 近似每只反相器。S 形曲线表示经过两次反相后返回到 Q 的电压，阶梯线表示迭代过程。",[rg("初始 Q",.05,.95,.025,.525," V"),rg("反馈轮数",0,6,1,3,"",true)],(w,start,n)=>{
  const f=x=>1/(1+exp(12*(x-.5))),F=x=>f(f(x));
  const p=axes(w,224,[0,1],[0,1],[0,.25,.5,.75,1],[0,.25,.5,.75,1],"Q / V","返回 Q / V","交叉耦合反相器的两次反相传输曲线、对角线及反馈阶梯图");
  p.curve(F,B,2.6);p.seg(0,0,1,1,D,1.6,true);
  let x=start,y=0;
  for(let i=0;i<n;i++){const z=F(x);p.seg(x,y,x,z,C,1.75);p.seg(x,z,z,z,C,1.75);x=z;y=z}
  p.dot(x,y,C,4);
  return p.end()+legend(["两次反相",B],["固定点条件",D,true],["反馈迭代",C])+readout(`第 ${n} 轮后 Q ≈ <b>${fmt(x,4)} V</b>。${start===.5?"恰在不稳定中点，稍加扰动就会离开。":"由初始值决定向低态或高态收敛。"} 此处只演示反馈稳定性。`);
 });
 define("mem-fg",12,"浮栅电子把转移曲线向右推","以 C꜀ = 2 fF、低阈值 0.5 V 为例。设阈值增加量为储存电子电荷幅值除以 C꜀。选读电压以区分两种状态。",[rg("电子电荷幅值",.4,4,.1,2.4," fC"),rg("读栅压",0,3,.05,1.25," V")],(w,q,v)=>{
  const h=.5+q/2,fn=(x,t)=>max(0,x-t)**2/2;
  const p=axes(w,190,[0,3],[0,3.25],[0,.5,1,1.5,2,2.5,3],[0,1,2,3],"Vɢ / V","Iᴅ · 归一化","两种浮栅状态的转移曲线和可选的读电压范围");
  p.rect(.5,h,0,3.2,A,.09);p.curve(x=>fn(x,.5),B);p.curve(x=>fn(x,h),C);
  p.seg(v,0,v,3.2,D,1.75,true);p.dot(v,fn(v,.5),B,3.8);p.dot(v,fn(v,h),C,3.8);
  return p.end()+legend(["低阈值",B],["注入电子后",C],["读电压",D,true])+readout(`高阈值 <b>${fmt(h,2)} V</b>。${v>.5+1e-8&&v<h-1e-8?"读栅压在两阈值之间，一只开、一只关。":"请把读栅压置于两阈值之间，并留出噪声余量。"}`);
 });
 define("mem-flash",12,"NOR 并联与 NAND 串联的读路径","高亮为选中的一行。假定选中读电压处于两种阈值之间。切换未选单元的通过电压，观察 NAND 整串电流是否中断。",[opt("阵列",["NOR","NAND"],1),rg("选中行",0,3,1,1,""),opt("目标单元",["低阈值","高阈值"]),{...rg("NAND 未选字线",0,1,1,0,n=>n?"0 V":"通过电压"),visible:([m])=>m===1}],(w,m,target,b,pass)=>{
  const all=!b&&(!m||!pass),c=all?A:D;
  let s=text(216,17,"BL",K,14)+line(216,22,216,35,c,2.3)+line(216,231,216,245,c,2.3)+text(216,263,"源线",K,14);
  if(!m)s+=line(216,35,216,205,axis,2)+line(349,58,349,231,axis,2)+line(349,231,216,231,axis,2);
  for(let i=0;i<4;i++){
   const selected=i===target,on=selected?!b:m&&!pass,y=58+i*49,color=selected?C:on?A:D;
   s+=tile(11,y-15,131,30,"WL"+i+"  "+(selected?"读":m&&!pass?"通过":"0 V"),color,.11,13)+(m?line(142,y,191,y,color,1.5,true):poly([[142,y],[177,y],[177,y-18],[279,y-18],[279,y-14]],color,1.4,true));
   if(m)s+=line(216,y-24,216,y-14,c,2)+line(216,y+14,216,y+26,c,2)+tile(191,y-14,50,28,on?"开":"关",color,.19,13);
   else s+=line(216,y,249,y,on?A:axis,2)+line(316,y,349,y,on?A:axis,2)+dot(216,y,on?A:axis,3)+dot(349,y,on?A:axis,3)+tile(249,y-14,67,28,on?"开":"关",color,.18,13);
  }
  if(m)s+=text(336,114,"串联路径",D,14)+text(336,150,all?"导通":"中断",all?A:C,17);
  return pic(431,276,s,"NOR 的并联支路或 NAND 串中四个存储单元的选通状态")+readout(m?(pass?"未选字线置零，假定各单元阈值均为正，其他单元关断，<b>无法有效读出目标</b>。":all?"各未选单元均可通过，目标低阈值，<b>整串导通</b>。":"串中目标单元截止，<b>整串无明显电流</b>。"):"等效并联读路径中，未选行关闭，目标单元"+(b?"截止。":"导通。"));
 });

 // Lecture 13. In every waveform the horizontal scale is a teaching time axis.
 define("dyn-count",13,"相同下拉功能，器件数相差多少","下拉网络需要 N 只数据管，互补上拉也需要 N 只。比较晶体管总数，Domino 一栏另计末端静态反相器。",[rg("数据管数 N",1,12,1,4," 只",true)],(w,n)=>{
  let s="";
  [2*n,n+1,n+2,n+4].forEach((v,i)=>{
   const y=15+46*i;
   s+=bar(124,y,267,["互补 CMOS","伪 nMOS","带底管动态门","Domino"][i],v/24,[A,B,C,K][i])+text(417,y+14,v,K,15)
  });
  return pic(443,193,s,"互补 CMOS、伪 nMOS、带底管动态门和 Domino 的器件数对比")+readout(`动态门计 N + 2 = <b>${n+2}</b> 只。${n===2?"此时与互补 CMOS 数量相同。":n<2?"此时比静态反相器多一只管。":"此时比互补 CMOS 少 "+(n-2)+" 只。"} 未计时钟缓冲和保持器。`);
 });
 define("dyn-pseudo",13,"伪 nMOS 的低态代价","VDD 与输入均为 1.8 V。先用电阻分压估计，再以 MOS 平方律求交点。两组参数独立，比较增大上拉强度的趋势。",[opt("负载模型",["等效电阻","MOS 平方律"]),{...rg("上拉 Rₚ",3,30,.5,15," kΩ"),visible:([m])=>!m},{...rg("上拉 kₚ",40,360,10,100," μA/V²"),visible:([m])=>m===1},rg("接收端 Vᵢₗ",.2,.8,.05,.45," V")],(w,m,r,k,l)=>{
  if(m){
   const down=y=>current(1.4,y,400),up=y=>current(1.4,1.8-y,k);
   const y=chipVTC.zero(0,1.8,v=>down(v)-up(v)),i=up(y);
   const p=axes(w,189,[0,1.8],[0,410],[0,.4,.9,1.4,1.8],[0,100,200,300,400],"Vₒ / V","电流 / μA","伪 nMOS 反相器上拉和下拉电流的平衡点");
   p.curve(down,B,2.5);p.curve(up,C,2.5);p.seg(.4,0,.4,400,D,1.5,true);cursor(p,y,i,0,A);
   return p.end()+legend(["nMOS 下拉",B],["pMOS 上拉",C],["pMOS 分区",D,true])+readout(`两管阈值幅值均为 0.4 V，kₙ = 400 μA/V²。nMOS 线性，pMOS ${y<=.4?"饱和":"线性"}。<b>Vₒₗ = ${fmt(y,3)} V，NMᴸ = ${sign(l-y,3)} V</b>。低态供电功率 ${fmt(1.8*i,2)} μW。`);
  }
  const low=x=>1.8*1.5/(x+1.5),p=axes(w,189,[3,30],[0,.85],[3,10,20,30],[0,.2,.4,.6,.8],"Rₚ / kΩ","电压 / V","上拉电阻与低输出电压及接收门低电平界限");
  p.curve(low,A);p.seg(3,l,30,l,B,1.7,true);cursor(p,r,low(r));
  return p.end()+legend(["Vₒₗ",A],["Vᵢₗ",B,true])+readout(`取 Rₙ = 1.5 kΩ，负载 20 fF。Vₒₗ = ${fmt(low(r),3)} V，<b>NMᴸ = ${sign(l-low(r),3)} V</b>。低态供电功率 ${fmt(3240/(r+1.5),1)} μW，上拉 RC 延迟约 ${fmt(20*r*Math.LN2,1)} ps。`);
 });
 function dynamicCircuit(foot,phi,conduct,blind=false){
  const x=207,stage=phi?1:0,conflict=!phi&&!foot&&conduct,c=conflict?C:phi&&conduct?B:A;
  const stateBox=(y,t,on,p=false)=>tile(x-58,y-16,116,32,t,blind?K:on?p?C:B:D,on&&!blind?.17:.08,13);
  let s=text(x,17,"VDD",K)+line(x-23,26,x+23,26,K,2)+line(x,26,x,37,K,2)+stateBox(53,"预充 pMOS",!phi,true)+line(x,69,x,115,K,2)+stateBox(131,"数据 PDN",conduct)+line(x,147,x,202,K,2);
  if(foot)s+=stateBox(218,"底部 nMOS",phi)+line(x,234,x,249,K,2);
  else s+=line(x,202,x,249,K,2);
  s+=row(3,i=>line(x-15+i*5,249+i*5,x+15-i*5,249+i*5,K,1.7))+dot(x,91,K,3.5)+line(x,91,342,91,K,2)+line(342,91,342,127,K,2)+capSymbol(342,150,"Cᴸ",D);
  s+=text(342,76,blind?"X":conflict?"X 争用":phi?conduct?"X → 0":"X 保持":"X → 1",blind?K:c);
  s+=line(63,53,143,53,K,1.7)+ring(145,53,4,K)+text(63,37,blind?"φ":"φ = "+stage,K);
  if(foot)s+=line(63,53,63,218,K,1.7)+line(63,218,149,218,K,1.7);
  s+=text(100,120,blind?"D":conduct?"导通":"断开",blind?K:conduct?B:D,13)+line(89,131,149,131,blind?K:conduct?B:D,1.6);
  if(!blind&&(!phi||conduct))s+=arrow(279,phi?115:31,279,phi?228:77,c,2.7);
  return pic(425,271,s,"动态门预充晶体管、数据网络、可选求值底管与负载电容");
 }
 define("dyn-foot",13,"预充时为什么需要底管","任意切换时钟、下拉输入和底管。求值从此前已正确预充的高电平开始。观察没有底管时的争用。",[opt("底管",["有","无"]),opt("时钟 φ",["0 · 预充","1 · 求值"]),opt("数据 PDN",["断开","导通"],1)],(w,nof,phi,d)=>{
  const msg=phi?d?"预充管关，下拉路径导通，<b>动态节点放电</b>。":"两侧都没有完整路径，<b>节点靠电容保持此前的电位</b>。":nof&&d?"<b>产生争用。</b> 预充管与 PDN 同时导通，可能无法充到完整高电平。":"预充管开，接地通路断开，<b>输出充向电源</b>。";
  return dynamicCircuit(!nof,phi,d)+readout(msg);
 });
 // A waveform is an ordered list of [time, level] pairs. There is no implicit recharging.
 function timing(rows,t,desc,breaks=[2,8],hideNode=false){
  let s="";
  const X=x=>76+x*38,Y=(i,n)=>64+51*i-26*n,h=rows.length*51+42;
  s+=box(X(0),19,76,h-34,B,.065)+box(X(2),19,228,h-34,A,.05)+box(X(8),19,76,h-34,B,.065);
  s+=text(X(1),14,"预充",B,12)+text(X(5),14,"求值",A,12)+text(X(9),14,"预充",B,12);
  rows.forEach(([name,events,c],i)=>{
   let ps=[[X(0),Y(i,events[0][1])]],v=events[0][1];
   for(const [a,b] of events.slice(1)){ps.push([X(a),Y(i,v)],[X(a),Y(i,b)]);v=b}
   ps.push([X(10),Y(i,v)]);
   const cur=events.filter(([z])=>z<=t+1e-8).at(-1)[1];
   s+=text(53,Y(i,.5)+4,name,c,13,"end")+line(X(0),Y(i,0),X(10),Y(i,0),G);
   if(!hideNode||i<2)s+=poly(ps,c,2.35);
   if(t!==null&&(!hideNode||i<2))s+=dot(X(t),Y(i,cur),c,4);
  });
  breaks.forEach(z=>s+=line(X(z),19,X(z),h-15,D,1.2,true));
  if(t!==null)s+=line(X(t),19,X(t),h-15,K,1.2,true);
  return pic(470,h,s,desc)
 }
 const clock=[[0,0],[2,1],[8,0]];
 define("dyn-timing",13,"求值期间的短脉冲会留下什么","带底管的动态反相器，数据管由 A 控制。比较单调上升、短暂脉冲与保持低三种输入，图中留出示意传播时间。",[opt("输入波形",["0 → 1","0 → 1 → 0","保持 0"],1),rg("观察时刻",0,10,.1,6.5,"",true)],(w,m,t)=>{
  const a=[[[0,0],[3,1],[8.5,0]],[[0,0],[3,1],[5,0]],[[0,0]]][m];
  const x=m===2?[[0,1]]:[[0,1],[3.4,0],[8.4,1]];
  const y=x.map(([a,v])=>[a?a+.25:0,1-v]);
  let msg=t<2?"预充使 X 为高，后接反相器输出为低。":t>=8?"进入新一轮预充，X 会恢复为高。":m===2?"数据管不导通，X 保持高。":t<3.4?"求值已开始，X 尚未完成放电。":m===1&&t>=5?"<b>A 已回到 0，X 仍为 0。</b> 此时无法恢复已丢失的电荷。":"导通路径已经使 X 放低，直至下一次预充。";
  return timing([["φ",clock,D],["A",a,B],["X",x,C],["Y = X̅",y,A]],t,"时钟、数据、动态节点及经过反相器的输出波形")+readout(msg);
 });
 define("dyn-domino",13,"直接级联与 Domino 的不同起点","第一级动态反相器输入在求值前已经为 1。切换两级之间的连接，观察第二级输入 B 在求值时是否先高后低。",[opt("级间连接",["直接级联","插入静态反相器"]),rg("观察时刻",0,10,.1,4,"",true)],(w,m,t)=>{
  const x1=[[0,1],[3.5,0],[8.3,1]],b=m?[[0,0],[3.9,1],[8.7,0]]:x1,x2=m?[[0,1],[4.55,0],[8.4,1]]:[[0,1],[2.7,0],[8.4,1]];
  const msg=m?"插入反相器后 B 预充为 0，求值时只上升。X₂ 只在有效的高输入到达后放电。":"直接级联时 B 先高后低。示例中 X₂ 先被错误放到低电平，B 变低后也无法恢复。";
  return timing([["φ",clock,D],["X₁",x1,C],["B",b,B],["X₂",x2,A]],t,"两级动态门直接相接和插入静态反相器时的时序")+readout(msg+" 两种接法的逻辑极性也不同。");
 });

 // Exam figures show only conditions stated in the problem, so closing a solution hides its answer.
 staticFig("case-dram","读出前的等效电路","字线尚未拉高，两个电容的下极板取相同参考。",()=>dramPicture(0,0,0,true));
 staticFig("case-sram","位线对与交叉反馈","用三角反相符号表示 CMOS 反相器。图中两个访问开关由 WL 同步控制。",()=>latchDiagram(0,0,true));
 staticFig("case-dyn","带底管动态门","D 是数据网络的导通条件，X 为内部动态节点。",()=>dynamicCircuit(true,0,0,true));
 staticFig("case-clock","给定时钟与输入条件","预充结束时进入求值。忽略理想开关延时，自行补出 X 和后置反相器输出 Y。",()=>timing([["φ",clock,D],["D",[[0,0],[3,1],[5.5,0]],B],["X",[[0,0]],C],["Y",[[0,0]],A]],null,"只画出时钟与数据网络导通条件的波形",[2,8],true));
})();

(()=>{
 const {pic,text,tile,axis,paper,row,ring}=chipDraw;
 const {transistor}=chipGate;
 function inverter(mode){
  const pseudo=mode===2,rl=mode===0,x=220;
  let s=text(x,18,["2.5 V","3 V","1.8 V"][mode],K)+line(x-26,28,x+26,28,K,2.3)+line(x,28,x,55,K,2.2)+line(x,85,x,160,K,2.2)+line(x,190,x,216,K,2.2);
  s+=line(x,122,358,122,K,2.2)+dot(x,122,K,3.4)+text(373,127,"Vₒᵤₜ",K,15,"start")+row(3,i=>line(x-15+5*i,216+5*i,x+15-5*i,216+5*i,K,1.8));
  s+=transistor(x,175,"",false)+line(105,175,186,175,K,2)+text(93,180,"Vᵢₙ",K,15,"end")+text(244,180,"nMOS",B,14,"start");
  if(rl){
   s+=poly([[x,55],[x+10,58],[x-10,64],[x+10,70],[x-10,76],[x+10,82],[x,85]],K,2)+text(247,75,"40 kΩ",C,14,"start");
  }else{
   s+=transistor(x,70,"",true)+line(130,70,186,70,K,2)+text(246,75,"pMOS",C,14,"start");
   if(pseudo)s+=line(130,70,130,91,K,2)+row(3,i=>line(115+5*i,91+5*i,145-5*i,91+5*i,K,1.7));
   else s+=line(130,70,130,175,K,2)+dot(130,175,K,3)
  }
  return pic(425,237,s,["电阻上拉的 nMOS 反相器","上下栅极共用输入的互补反相器","上方 pMOS 栅接地的伪 nMOS 反相器"][mode])
 }
 staticFig("case-rl","电阻负载反相器","漏极为输出，栅接输入。源极和体端均接地。",()=>inverter(0));
 staticFig("case-inv","互补反相器","两管各自源体短接，不接额外输出负载。",()=>inverter(1));
 staticFig("case-pseudo","常开上拉结构","pMOS 栅接地，nMOS 栅接输入。两管用指定的等效电阻模型分析。",()=>inverter(2));
 staticFig("case-flash","控制栅、浮栅与一条 NAND 串","左图表示浮栅器件的简化剖面，右图省略串两端的选择管。",()=>{
  let s=box(10,163,224,74,C,.13,4)+box(26,163,42,36,B,.23,4)+box(176,163,42,36,B,.23,4)+text(47,187,"n⁺",B)+text(197,187,"n⁺",B)+text(122,225,"p 型体区",C);
  s+=box(61,52,122,111,D,.12,4)+tile(70,65,104,31,"控制栅",A,.17)+tile(70,116,104,35,"浮栅",B,.21)+text(122,36,"控制栅电位",K)+line(122,42,122,65,K,2);
  s+=text(358,20,"BL",K,14)+text(358,264,"源线",K,14)+line(358,26,358,41,K,2)+line(358,221,358,246,K,2);
  s+=row(4,i=>{
   const y=41+i*48;
   return tile(312,y,92,36,i===1?"目标单元":"未选单元",i===1?C:D,.14,13)+(i<3?line(358,y+36,358,y+48,K,2):"")+line(276,y+18,312,y+18,i===1?C:D,1.6)+text(272,y+22,"WL"+i,D,12,"end")
  });
  return pic(431,277,s,"两层栅结构与四单元 NAND 串的目标字线")
 });
})();
