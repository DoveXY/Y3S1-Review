"use strict";
function loopPicture(a="A",b="β",t=["Sᵢ","Sε","Sₒ","Sꜰᵦ"]){
 let s=arrow(13,63,89,63,A)+ring(109,63,19,K)+txt(109,68,"Σ",K,"middle",17)+txt(79,54,"+",A)+txt(94,98,"−",C)+arrow(128,63,225,63,A);
 s+=poly([[226,31],[292,63],[226,95],[226,31]],B,1.75,false,paper)+txt(249,67,a,B)+arrow(292,63,433,63,A)+node(353,63,A);
 s+=poly([[353,63],[353,152],[289,152]],C,1.75)+arrow(316,152,287,152,C)+block(190,132,97,40,b,C)+line(190,152,109,152,C,1.7)+arrow(109,152,109,83,C);
 s+=txt(43,35,t[0],A)+txt(169,43,t[1],B)+txt(373,35,t[2],A)+txt(110,176,t[3],C);
 return schematic(454,194,"负反馈回路的输入、误差、输出与返回量",s)
}
define("fb-loop",7,"负反馈中的输入、反馈与误差信号","外部输入固定为 10 mV。沿箭头看一圈，放大器先把误差电压放大 A 倍，反馈网络再把输出的 β 倍送回输入端。减小 A，比较实际闭环增益与近似值 1/β 的差距。",[rg("开环增益",1,5,.1,5,v=>fmt(pow10(v),0)),rg("反馈比例",.01,.2,.005,.02)],(w,l,b)=>{
 const a=pow10(l),d=1+a*b,y=10*a/d;
 return loopPicture(l===5?"10⁵":fmt(a,0),fmt(b,3),["10 mV",eng(.01/d,"V",3),eng(y/1e3,"V",3),eng(y*b/1e3,"V",3)])+readout(`环路增益 T = ${fmt(a*b)}　反馈深度 D = ${fmt(d)}　闭环增益 <b>${fmt(a/d,4)}</b>　高增益近似 1/β = ${fmt(1/b,3)}`)
});
define("sensitivity",7,"闭环增益变化的近似值与精确值","横轴表示开环增益的变化百分比，纵轴表示闭环增益的变化百分比。蓝色虚线把开环变化除以 1 + T，绿色曲线按闭环增益公式重新计算。把橙点从原点移到左端，看看开环增益下降一半时，近似值与精确值相差多少。",[rg("起始环路增益 T",0,300,1,9),rg("开环变化",-50,50,1,-15,"%")],(w,t,d)=>{
 const exact=x=>x/(1+t*(1+x/100)),linear=x=>x/(1+t),m=abs(exact(-50))*1.1;
 const p=plot(w,200,[-50,50],[-m,m],[-50,-25,0,25,50],[-.8*m,0,.8*m],"%","开环变化百分比与闭环变化百分比");
 p.curve(exact,A);p.curve(linear,B,1.65,true);p.dot(d,exact(d),C,4);
 return legend(["闭环变化的精确值",A],["小变化近似",B,true])+p.end()+readout(`开环变化 ${fmt(d)}%　闭环精确变化 <b>${fmt(exact(d),4)}%</b>　灵敏度线性近似 ${fmt(linear(d),4)}%`)
});
define("distort-fb",7,"负反馈对非线性失真的抑制","开环曲线的三段斜率分别为 1000、500、250。增大反馈系数 β，观察三段斜率怎样逐渐接近。为了比较两条曲线的形状，图中把各自的最大输入和最大输出都标成 1。下方读数给出归一化之前的实际斜率。",[rg("β",0,.1,.001,.099)],(w,b)=>{
 const f=x=>x<1?1000*x:x<2?1000+500*(x-1):1500+250*(x-2);
 const p=plot(w,190,[0,1],[0,1.05],[0,.25,.5,.75,1],[0,.5,1],"输入","反馈前后的归一化静态传输曲线");
 const pt=(x,z)=>[(x+z*f(x))/(3+z*1750),f(x)/1750];
 p.path([0,1,2,3].map(x=>pt(x,0)),B,1.75,true);p.path([0,1,2,3].map(x=>pt(x,b)),A);
 for(let i=1;i<=2;i++)p.dot(...pt(i,b),A);
 return legend(["开环",B,true],["闭环",A])+p.end()+readout("三段实际闭环斜率依次为　<b>"+[1000,500,250].map(x=>fmt(x/(1+x*b),2)).join(" → ")+"</b>")
});
define("fb-band",7,"开环与闭环增益及带宽的比较","开环低频增益为 10000，单极点频率为 100 Hz，橙点标出两条曲线各自的 −3 dB 位置。调节反馈深度 D，比较两个截止点的频率和两条曲线在低频处的增益。",[rg("反馈深度 D",1,500,1,200)],(w,d)=>{
 const p=plot(w,220,[0,7],[-25,85],decadeTicks(0,7,w<465?2:1),[-20,0,20,40,60,80],"Hz","单极点放大器的负反馈带宽变化");
 for(const [k,c] of [[1,B],[d,A]]){
  const f=x=>db20(1e4/k/hypot(1,pow10(x)/(100*k))),u=Math.log10(100*k);
  p.curve(f,c,2.2,k===1&&d>1);p.seg(u,-25,u,f(u),C,1,true);p.dot(u,f(u),C,3.5)
 }
 return legend(["开环 dB",B,true],["闭环 dB",A])+p.end()+readout(`闭环低频增益 <b>${fmt(1e4/d)}</b>　闭环带宽 <b>${eng(100*d,"Hz")}</b>　增益带宽积 = 1 MHz（恒定）`)
});
define("mix-sense",7,"用负载短路法判断反馈的取样方式","两种接法都从集电极取得反馈电压，负载接在不同的位置。将小信号图中的负载短接，比较反馈电压是否降到零。图中省略偏置电路，耦合电容在中频视为短路。",[opt("负载位置",["接在集电极","接在发射极"]),opt("负载状态",["接入负载","短接负载"])],(w,k,short)=>{
 const y=k?138:74,off=short&&!k;
 let s=bjt(211,106,"Q")+rail(211,25,"Vᴄᴄ",B)+vR(211,25,74,"Rᴄ")+vR(211,138,219,"Rᴇ",K,-10)+gnd(211,219);
 s+=term(161,106,"输入",A,-23,5)+wire(211,y,250,y)+node(211,y)+hCap(250,317,y,"C")+vR(317,y,219,"Rʟ",short?D:K,-12)+gnd(317,219)+term(317,y,short?"Vₒ = 0":"Vₒ",A);
 s+=node(211,74)+arrow(211,74,32,74,off?D:C)+txt(111,59,off?"反馈电压为零":k?"由 Rᴄ 压降测电流":"取集电极输出电压",off?D:C);
 if(k)s+=arrow(193,28,193,66,A)+txt(173,43,"Iᴄ",A);
 if(short)s+=poly([[317,y],[389,y],[389,219],[317,219]],A,2.7)+node(317,219,A)+arrow(389,y+9,389,200,A)+txt(375,201,"Iₒ",A,"end");
 return schematic(416,242,"短接交流负载后对比反馈取样点的电压",s)+readout(k?(short?"短接使发射极的交流电压为零，短路电流仍流过负载支路。集电极电流仍可改变 Rᴄ 上的压降，因此这是串联电流取样。":"输出在发射极，反馈取自集电极。集电极电阻 Rᴄ 上的压降随集电极电流变化。"):(short?"短路线把集电极接到交流地，反馈电压与输出电压一起降到零，因此这是并联电压取样。":"反馈支路与负载都接在集电极，取得相同的交流电压。"))
});
const fbTypes=[
 ["串–并","Aᵥ","V/V","V/V",true,true],
 ["并–串","Aᵢ","A/A","A/A",false,false],
 ["串–串","Aɡ","S","Ω",true,false],
 ["并–并","Aᴢ","Ω","S",false,true]
];
function topologyView(k){
 const [t,ab,unit,bu,vIn,vOut]=fbTypes[k],xi=vIn?"V":"I",xo=vOut?"V":"I";
 let s=block(145,44,167,76,ab+"   "+unit,B,17)+block(145,188,167,53,"β   "+bu,C,16);
 s+=txt(231,24,"基本放大器",B)+txt(228,263,"反馈网络",C)+arrow(114,71,145,71,A)+wire(312,71,419,71)+vR(419,71,155,"Rʟ",K,-12)+wire(419,155,374,155)+txt(375,51,xo+"ₒ",A);
 if(vIn){
  s+=voltage(40,71,225,"Vᵢ",A,-18,true)+wire(40,71,114,71)+poly([[145,101],[108,101],[108,201],[145,201]],C,1.9)+wire(40,225,145,225)+txt(86,57,"Vᵢ",A)+txt(79,165,"Vꜰᵦ",C)+txt(125,91,"Vε",K);
 }else{
  s+=sourceI(40,147,71,"Iᵢ",A,-18)+wire(40,71,114,71)+wire(40,147,119,147,119,101,145,101)+gnd(40,147)+poly([[86,71],[86,201],[145,201]],C,1.9)+node(86,71)+arrow(86,158,86,190,C)+line(145,225,112,225,C,1.7)+gnd(112,225,C)+txt(54,188,"Iꜰᵦ",C)+txt(120,58,"Iε",A)
 }
 if(vOut){
  s+=wire(312,101,338,101,338,155,374,155)+poly([[374,71],[374,201],[312,201]],C,1.9)+node(374,71)+poly([[338,155],[338,225],[312,225]],C,1.9)+node(338,155)+txt(405,185,"电压",C)+arrow(373,201,322,201,C)
 }else{
  s+=poly([[374,155],[374,225],[312,225]],C,1.9)+poly([[312,201],[339,201],[339,101],[312,101]],C,1.9)+arrow(374,164,374,216,C)+txt(403,202,"电流",C)
 }
 return schematic(461,277,t+"负反馈拓扑示意图，交叉无点的导线不相连",s)
}
define("fb-topology",7,"四种两端口反馈拓扑","绿色表示外加信号，橙色表示反馈网络。导线交叉时，圆点表示两线相连。基本放大器的输入电阻为 10 kΩ，输出电阻为 20 Ω。切换四种接法，比较反馈深度加倍时两个电阻分别怎样变化。",[opt("输入与输出",fbTypes.map(a=>a[0])),rg("反馈深度",1,2000,1,100)],(w,k,d)=>{
 const [t,a,u,b,x,y]=fbTypes[k];
 return topologyView(k)+readout(`${t}负反馈：输入${x?"串联（电压相减）":"并联（电流相减）"}，输出${y?"并联（取输出电压）":"串联（取输出电流）"}。<b>Rᵢꜰ = ${eng(1e4*(x?d:1/d))}　Rₒꜰ = ${eng(20*(y?1/d:d))}</b>`)
});

define("fb-test",7,"保持闭环，用测试源测输出电阻","求闭环输出电阻时将外部输入置零，在输出端加测试源且保持反馈环路闭合。基本放大器用受控源和开环输出电阻 Rₒ 表示，橙色虚线表示由测试源激发的反馈量。",[opt("输出取样",["并联 · 测电压","串联 · 测电流"])],(w,k)=>{
 let s=block(131,175,142,43,k?"Iε = −βIₓ":"Vε = −βVₓ",C)+wire(100,139,372,139)+gnd(232,139);
 if(k){
  s+=sourceI(100,47,139,"Aᵢ Iε",B,-22,true)+wire(100,47,372,47)+vR(230,47,139,"Rₒ")+node(230,47)+sourceI(372,139,47,"Iₓ",C)+node(230,139)+txt(324,98,"Vₓ",K);
 }else{
  s+=wire(100,47,100,69)+poly([[100,69],[122,93],[100,117],[78,93],[100,69]],B,1.7,false,paper)+txt(100,88,"+",B)+txt(100,108,"−",B)+txt(44,98,"Aᵥ Vε",B)+wire(100,117,100,139)+hR(100,290,47,"Rₒ")+wire(290,47,372,47)+voltage(372,47,139,"Vₓ",C)
 }
 s+=arrow(350,32,302,32,A)+txt(326,23,"Iₓ",A)+poly([[372,158],[372,197],[287,197]],C,1.6,true)+arrow(300,197,274,197,C)+poly([[131,197],[60,197],[60,137]],C,1.6,true)+arrow(60,158,60,126,C);
  return schematic(432,236,"闭环输出端口测试，虚线为反馈关系",s)+readout(k?"串联取样时，负反馈抑制输出电流的变化。要注入同样的测试电流，测试源就要提供更高的电压 Vₓ = (1+T)IₓRₒ，所以 Rₒꜰ = (1+T)Rₒ。":"并联取样时，负反馈抵消输出电压的变化。要维持同样的测试电压，测试源就要提供更大的电流 Iₓ = (1+T)Vₓ/Rₒ，所以 Rₒꜰ = Rₒ/(1+T)。")
});
function nonInvCircuit(o={}){
 const x=171,y=93,v=x+80;
 let s=op(x,y,o.a||"",true,B)+wire(48,y-18,x,y-18)+term(48,y-18,o.in||"Vᵢ",A)+wire(x,y+18,108,y+18,108,170)+wire(v,y,378,y)+term(378,y,o.out||"Vₒ",A)+wire(322,y,322,170)+node(322,y)+hR(108,322,170,o.rf||"R₂",C)+node(108,170)+vR(108,170,236,o.r||"R₁")+gnd(108,236)+txt(90,152,o.mid||"Vꜰᵦ",C,"end");
 if(o.rl)s+=vR(378,y,236,o.rl)+gnd(378,236);
 return schematic(o.rl?459:417,263,"同相放大器的电阻分压反馈",s)
}
function currentFbCircuit(){
 let s=op(191,115,"Aᵥ",false,B)+wire(48,97,191,97)+wire(191,133,168,133,168,151)+gnd(168,151)+sourceI(48,212,97,"Iᵢ",A,-19)+vR(106,97,212,"Rₛ")+node(106,97)+wire(48,212,106,212)+gnd(48,212);
 s+=wire(150,97,150,37)+node(150,97)+hR(150,394,37,"Rꜰ",C)+wire(394,37,394,115)+hR(271,394,115,"Rʟ",K)+vR(394,115,212,"R₁")+gnd(394,212)+term(394,115,"Vₒ′",A,26,4)+arrow(244,56,313,56,C)+txt(279,74,"Iꜰᵦ",C)+arrow(363,135,301,135,B)+txt(332,153,"Iₒ",B)+arrow(375,200,375,156,B)+txt(358,183,"I₁",B)+txt(156,87,"Vε")+arrow(154,109,188,109,B)+txt(180,124,"Iε",B)+arrow(110,86,145,86,A)+txt(126,78,"Iᵢ′",A);
 return schematic(454,238,"电流反馈电路，输出定义在串联的负载支路",s)
}
define("fb-resistors",7,"电压反馈与电流反馈的取样电路","切换两种电路，沿着反馈支路看信号怎样回到输入端。电压反馈取输出电压的一部分，电流反馈则看反馈支路电流与负载电流的关系。",[opt("应用",["电压串–并","电流并–串"])],(w,k)=>(k?currentFbCircuit():nonInvCircuit({a:"Aᵥ"}))+readout(k?"按图中箭头，电流 I₁ 从地流向 Vₒ′，所以 I₁ = (0 − Vₒ′)/R₁。它与反馈电流 Iꜰᵦ 在 Vₒ′ 处汇合后流过负载 Rʟ，因此 Iₒ = Iꜰᵦ + I₁。":"R₂ 和 R₁ 对输出电压 Vₒ 分压。运放把分压得到的反馈电压送到反相端，与同相端的输入电压比较。"));

// A stable all-pole low-pass loop. Frequencies are in Hz. Phase is unwrapped.
function lagDeg(f,ps){return ps.reduce((a,b)=>a+180/PI*Math.atan(f/b),0)}
function roll(f,ps){return ps.reduce((a,b)=>a*hypot(1,f/b),1)}
function crossing(ps,fn,target){
 let lo=-10,hi=Math.log10(max(...ps))+10;
 for(let i=0;i<64;i++){const m=(lo+hi)/2;if(fn(pow10(m),ps)<target)lo=m;else hi=m}
 return pow10((lo+hi)/2)
}
function loopStats(t,ps){
 const fc=t>1?crossing(ps,roll,t):0,f180=ps.length>=3?crossing(ps,lagDeg,180):null;
 return {fc,f180,pm:180-lagDeg(fc,ps),gm:f180?db20(roll(f180,ps)/t):null}
}
function bodeView(w,t,ps,lo,hi,opts={}){
 const {fc,f180,pm,gm}=loopStats(t,ps),xmin=lo,xmax=hi;
 const gain=x=>db20(t/roll(pow10(x),ps)),phase=x=>-lagDeg(pow10(x),ps);
 const xt=decadeTicks(lo,hi,Math.ceil((hi-lo)/(w<430?4:8))),span=ps.length*90;
 const top=opts.top??max(10,Math.ceil(db20(t)/20)*20+5),bt=opts.bottom??-60,step=top-bt>120?40:20;
 const yt=range(Math.floor((top-1)/step)-Math.ceil(bt/step)+1,Math.ceil(bt/step)).map(x=>x*step);
 const a=plot(w,196,[lo,hi],[bt,top],xt,yt,"Hz","环路增益 dB 与 0 dB 交越");
 const b=plot(w,173,[lo,hi],[-span-6,6],xt,range(ps.length*(ps.length>2?1:2)+1).map(x=>-x*(ps.length>2?90:45)),"Hz","连续相位，单位度");
 function pair(t,ps,c,dash){
  const fun=x=>db20(t/roll(pow10(x),ps));
  let l=xmin,r=xmax;
  if(fun(xmax)<bt){for(let i=0;i<45;i++){let m=(l+r)/2;if(fun(m)<bt)r=m;else l=m}}
  a.curve(fun,c,dash?1.6:2.35,dash,xmin,r);
  b.curve(x=>-lagDeg(pow10(x),ps),c,dash?1.6:2.35,dash);
 }
 if(opts.original)pair(t,opts.original,D,true);
 if(opts.asym){
  const points=[lo,...ps.map(x=>Math.log10(x)),hi].map(x=>[x,db20(t)-ps.reduce((v,k)=>v+20*max(0,x-Math.log10(k)),0)]);
  a.path(points,D,1.45,true);
 }
 pair(t,ps,A,false);
 if(ps.length>=2)b.seg(lo,-180,hi,-180,C,1.2,true);
 if(opts.cursor){
  const x=Math.log10(opts.cursor);
  a.seg(x,bt,x,top,B,1.25,true);a.dot(x,gain(x),B,3.6);b.seg(x,-span,x,5,B,1.25,true);b.dot(x,phase(x),B,3.6)
 }else if(fc){
  const x=Math.log10(fc);
  a.seg(x,bt,x,top,B,1,true);a.dot(x,0,B,3.5);
  b.seg(x,-180,x,pm-180,B,3.5);b.dot(x,pm-180,B,3.6);
  if(f180){
   const y=Math.log10(f180);a.seg(y,-gm,y,0,C,3.3);a.dot(y,-gm,C,3.5);b.seg(y,0,y,-span,C,1,true);b.dot(y,-180,C,3.5);
  }
 }
 return txtAxis("增益 / dB")+a.end()+txtAxis("相位 / °")+b.end()
}
define("gain-stages",9,"共射级输入节点与级间节点的极点","在这个共射级模型中，输入电容 C₁ 与输入电阻并联，形成第一个极点。切换到两级电路，找出与 C₂ 并联的两只电阻。两只电容都计入了米勒效应。图中输出电流 Iₒ 的正方向在单级图中向上，在两级图中向下。",[opt("共射电路",["一级","两级"])],(w,k)=>{
 let s=sourceI(36,172,54,"Iᵢ",A,-20)+wire(36,54,151,54)+vR(96,54,172,k?"Rπ₁":"Rπ",K,-11)+vCap(151,54,172,"C₁",C)+node(96,54)+txt(122,39,k?"Vπ₁":"Vπ",A);
 if(!k)s+=sourceI(246,54,172,"gₘVπ",B,-22,true)+wire(246,54,409,54)+vR(323,54,172,"Rᴄ")+vR(409,54,172,"Rʟ")+node(323,54)+arrow(388,137,388,81,A)+txt(385,69,"Iₒ",A)+wire(36,172,409,172)+node(323,172);
 else s+=sourceI(244,54,172,"",B,22,true)+wire(244,54,389,54)+txt(244,40,"gₘ₁Vπ₁",B)+vR(317,54,172,"",K)+node(317,54)+node(317,172)+txt(318,198,"Rʟ₁ ∥ Rπ₂",K)+vCap(389,54,172,"C₂",C,-15)+txt(377,39,"Vπ₂",A)+sourceI(460,54,172,"",B,21,true)+wire(460,54,547,54)+txt(469,40,"gₘ₂Vπ₂",B)+vR(547,54,172,"Rʟ₂")+arrow(530,76,530,144,A)+txt(526,68,"Iₒ",A)+wire(36,172,547,172)+node(389,172)+node(460,172);
 s+=node(151,172)+node(96,172)+node(k?244:246,172)+gnd(k?244:246,172);
  return schematic(k?595:465,215,k?"两级共射的级间负载和第二极点":"电流源驱动一级共射的等效模型",s)+readout(k?"级间电容 C₂ 与 Rʟ₁、Rπ₂ 并联。第二级输入电阻 Rπ₂ 既影响级间增益，也影响第二个极点的频率。":"输入电容 C₁ 与电阻 Rπ 决定了输入极点。右侧受控源所需的电流分别由 Rᴄ 和 Rʟ 两条支路提供。")
});
define("pole-count",9,"极点数量对幅频斜率与相位的影响","三个转折频率依次为 1 kHz、100 kHz 和 10 MHz。频率越过一个转折点后，幅频渐近线的斜率就再降低 20 dB/dec。拖动蓝点，对照同一频率下的增益和相位，观察每个极点带来的相位滞后如何逐渐接近 90°。",[opt("极点数",["一极点","二极点","三极点"],1),rg("频率",2,8,.1,5,x=>eng(pow10(x),"Hz"),true)],(w,k,l)=>{
 const ps=[1e3,1e5,1e7].slice(0,k+1),f=pow10(l);
 return bodeView(w,1e3,ps,2,8,{cursor:f,asym:true,bottom:-130})+readout(`当前频率处增益 <b>${fmt(db20(1e3/roll(f,ps)))} dB</b>，相位 <b>−${fmt(lagDeg(f,ps),1)}°</b>　高频最终斜率 −${20*(k+1)} dB/dec`)
});
// Place the three-pole phase crossover on the nearest step of the log slider.
const nyquistFrequency=logHz=>logHz===5.25?sqrt(3)*1e5:pow10(logHz);
define("nyquist",9,"奈奎斯特图与临界点 −1","横轴是环路增益 T 的实部，纵轴是虚部。箭头指向频率升高的方向，蓝色空心点对应当前频率。开环低频增益为 100，各极点的转折频率均为 100 kHz。选三个极点，把 β 从 0.02 调到 0.2，观察轨迹何时穿过橙色的临界点 −1。",[opt("模型",["两个相同极点","三个相同极点"],1),rg("反馈系数 β",.02,.2,.005,.08),rg("频率",3,7,.05,5.25,x=>eng(nyquistFrequency(x),"Hz"),true)],(w,k,b,l)=>{
 const n=k+2,t=100*b,ox=166,oy=184,sc=209,at=(z,d=1)=>{
  const r=pow10(z-5),f=-n*Math.atan(r)*d,m=sc/hypot(1,r)**n;
  return [ox+m*cos(f),oy-m*sin(f)]
 };
 let s=arrow(13,oy,412,oy,D)+arrow(ox,355,ox,11,D)+txt(405,205,"Re",D)+txt(182,19,"Im",D)+txt(ox+sc,oy+19,fmt(t),D);
 s+=ring(ox,oy,sc/t,D,"none",.85);
 for(const d of [-1,1])s+=poly(dots(1,10,500).map(z=>at(z,d)),d===1?A:B,d===1?2.3:1.6,d<0)+arrow(...at(4.5-.02*d,d),...at(4.5+.02*d,d),d===1?A:B,2,9);
 const [u,v]=at(Math.log10(nyquistFrequency(l)));
 const re=(u-ox)*t/sc,im=(oy-v)*t/sc;
 s+=line(ox,oy,u,v,B,1.2,true)+dot(ox-sc/t,oy,C,3.5)+txt(ox-sc/t-8,oy-10,"−1",C,"end")+ring(u,v,5.5,B,"none",1.8);
 const state=k===0||t<8?"稳定":abs(t-8)<.0001?"临界稳定":"不稳定";
 return legend(["正频率轨迹",A],["负频率轨迹",B,true],["临界点 −1",C])+schematic(426,369,"Nyquist 轨迹、单位圆与负实轴临界点",s)+readout(`当前环路增益 T ≈ ${fmt(re,3)}${abs(im)<.0005?"":(im<0?" − j":" + j")+fmt(abs(im),3)}（灰色单位圆满足 |T| = 1）。${k?`在 173.21 kHz 处相位为 −180°，此时 T = −100β/8 = ${fmt(-t/8,4)}，${t===8?"恰好穿过临界点 −1":t<8?"落在临界点 −1 右侧（未包围）":"落在临界点 −1 左侧（包围临界点）"}。`:"两极点模型只在幅值趋零时才接近 −180°，不会包围临界点。"}闭环<b>${state}</b>。`)
});
define("stability",9,"从波特图读取相位裕度与增益裕度","开环低频增益为 100，三个极点的转折频率都是 100 kHz。在上图找到增益为 0 dB 的蓝点，往下读相位与 −180° 相差多少。再从下图相位为 −180° 的橙点往上读增益与 0 dB 相差多少。两条竖线重合时，两个裕度都为零。",[rg("反馈系数 β",.02,.2,.005,.02)],(w,b)=>{
 const ps=[1e5,1e5,1e5],t=b*100,{fc,f180,pm,gm}=loopStats(t,ps);
 return legend(["环路响应",A],["增益交越",B],["相位交越",C])+bodeView(w,t,ps,3,6,{bottom:-60})+readout(`增益交越频率 f꜀ = ${eng(fc,"Hz")}　相位交越频率 f₁₈₀ = ${eng(f180,"Hz")}<br>相位裕度 PM = <b>${fmt(pm)}°</b>　增益裕度 GM = <b>${fmt(gm)} dB</b>　状态：<b>${abs(pm)<.01?"临界稳定":pm>0?"稳定":"不稳定"}</b>`)
});
define("pm-design",9,"给定相位裕度，反求反馈系数","开环低频增益为 1000，三个极点为 1 kHz、50 kHz、1 MHz。先在下图中找到相位等于目标相位裕度 PM 减 180° 的频率（蓝点），再反求让环路增益在该频率恰好跌到 0 dB 所需的反馈系数 β。",[rg("目标 PM",20,75,1,45,"°")],(w,pm)=>{
 const ps=[1000,5e4,1e6],fc=crossing(ps,lagDeg,180-pm),t=roll(fc,ps);
 return bodeView(w,t,ps,2,7,{bottom:-90})+readout(`增益交越频率 f꜀ = ${eng(fc,"Hz",3)}　所需反馈系数 β = <b>${fmt(t/1000,6)}</b>　对应闭环低频增益 Aꜰ₀ = ${fmt(1000/(1+t),3)}`)
});
define("dominant",9,"主极点补偿对交越频率的影响","原环路的低频增益为 1000，三个转折频率是 10 kHz、5 MHz 和 100 MHz。加入一个频率更低的主极点（dominant pole）后，蓝线标出的增益交越频率向左移。把新增极点从 14.14 Hz 调到 14 Hz，观察相位裕度能否达到 45°。",[rg("新增极点",2,30,.01,14.14," Hz")],(w,fd)=>{
 const ps=[1e4,5e6,1e8],next=[fd,...ps],{fc,pm,gm}=loopStats(1000,next);
 return legend(["补偿前",D,true],["补偿后",A])+bodeView(w,1000,next,0,9,{original:ps,bottom:-120})+readout(`补偿后 f꜀ = ${eng(fc,"Hz",3)}　PM = <b>${fmt(pm,3)}°</b>　GM = ${fmt(gm)} dB（${pm>=45?"已达到 45° 目标":"尚未达到 45° 目标"}）`)
});
define("comp-miller",9,"反相级的米勒补偿电容","反相级输入节点的等效电阻为 500 kΩ，忽略原有的寄生电容。图中实线表示实际接入的跨接电容，虚线表示它在输入端的等效电容。保持目标频率不变，增大增益幅值，观察实际需要跨接的电容怎样变化。",[rg("中间级增益幅值",100,2000,50,1000),rg("目标主极点",5,100,5,10," Hz")],(w,a,f)=>{
 const cm=1/(TAU*5e5*f),cf=cm/(1+a);
 const s=block(13,84,92,48,"差分级",A)+arrow(105,108,184,108,B)+poly([[184,68],[271,108],[184,148],[184,68]],B,1.8,false,paper)+txt(215,113,"−A",B)+arrow(271,108,351,108,B)+block(351,84,90,48,"输出级",A)+wire(143,108,143,36)+hCap(143,308,36,"Cꜰ",C)+wire(308,36,308,108)+node(143,108)+node(308,108)+vCap(143,108,187,"Cᴍ",C)+gnd(143,187)+txt(260,174,"输入侧等效",C);
 return schematic(456,213,"三级放大器与跨接在第二级两端的米勒补偿电容",s.replace(vCap(143,108,187,"Cᴍ",C),'<g opacity=".72" stroke-dasharray="4 3">'+vCap(143,108,187,"Cᴍ",C)+'</g>'))+readout(`目标等效电容 Cᴍ = ${eng(cm,"F")}　实际跨接电容 Cꜰ = <b>${eng(cf,"F")}</b>（虚线电容仅为输入侧等效值，无需另接）`)
});

staticFig("fb-connect","单管与差分对的输入混合方式","绿色箭头表示输入，橙色箭头表示反馈。差分对用两只管的基极电压作比较，单管也可以用基极与发射极的电压作比较。",()=>{
 function mix(series){
  let s=bjt(147,72)+wire(147,40,147,22,206,22)+term(206,22,"C",K,15,5);
  s+=wire(19,72,97,72)+term(19,72,series?"Vᵢ":"",A)+txt(100,59,"B")+txt(159,102,"E");
  s+=vR(147,104,154,"Rᴇ",K,-13)+gnd(147,154);
  if(series){
   s+=arrow(32,72,76,72,A)+arrow(212,106,149,106,C)+node(147,106,C)+txt(193,95,"反馈",C);
   s+=txt(107,91,"+",B)+txt(107,113,"−",B)+txt(86,104,"Vʙᴇ",B);
  }else{
   s+=arrow(26,72,54,72,A)+txt(39,56,"Iᵢ",A)+node(60,72)+arrow(62,72,89,72,B)+txt(75,56,"Iʙ",B)+arrow(60,74,60,145,C)+txt(80,125,"反馈",C);
  }
  return svg(235,175,s,series?"信号加在基极，反馈加在发射极，比较两点电压":"信号和反馈在基极节点按电流相减");
 }
  let pair=bjt(121,108,"Q₁")+bjt(211,108,"Q₂",false,true)+vR(121,24,76,"Rᴄ",K,-11)+vR(211,24,76,"Rᴄ")+wire(121,24,211,24)+txt(166,16,"Vᴄᴄ",B)+wire(121,140,211,140)+node(166,140)+sourceI(166,140,200,"Iǫ",K)+gnd(166,200);
  pair+=arrow(18,108,71,108,A)+txt(45,95,"Vᵢ",A)+arrow(314,108,261,108,C)+txt(288,95,"Vꜰᵦ",C);
  return figurePanels(["单管的串联混合",mix(true),"信号接基极，反馈接发射极，基射电压是两者之差。"],["单管的并联混合",mix(false),"信号和反馈都接到基极节点，基极电流是两者之差。"],["差分对的串联混合",schematic(332,219,"信号和反馈分别接在两只晶体管的基极",pair),"两只管的发射极相连，基射电压之差就是输入电压与反馈电压之差。"]);
});

staticFig("nyquist-trio","三个相同极点下的稳定、临界和不稳定状态","三幅图都放大了正频率轨迹与负实轴相交的区域。箭头指向频率升高的方向。随着反馈系数增大，交点从橙色临界点 −1 的右侧移到左侧。",()=>{
 function near(beta,caption){
  const scale=57,x0=184,y0=86;
  // theta is the phase lag of one pole, swept from 0 to pi/2.
  const at=theta=>{const r=scale*100*beta*cos(theta)**3;return [x0+r*cos(3*theta),y0+r*sin(3*theta)]};
  let s=arrow(7,y0,208,y0,D,1.2,5)+arrow(x0,155,x0,11,D,1.2,5);
  s+=txt(169,18,"Im",D)+txt(202,104,"Re",D)+txt(193,75,"0",D)+txt(x0-scale,108,"−1",K);
  const pts=dots(0,PI/2,800).map(at);
  const start=pts.findLastIndex(([x,y])=>x<5||x>210||y<6||y>156);
  s+=poly(pts.slice(start+1),A,2.4)+arrow(...at(PI/3-.026),...at(PI/3+.014),A,1.9,6);
  s+=ring(x0-scale,y0,5,C,"none",2.4);
  return ["β = "+fmt(beta),svg(218,163,s,caption),caption];
 }
 return figurePanels(near(.02,"−0.25 在 −1 右侧，稳定。"),near(.08,"通过 −1，临界稳定。"),near(.2,"−2.5 在 −1 左侧，不稳定。"));
});
