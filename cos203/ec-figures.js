"use strict";
(()=>{
 const {paper,axis,soft,deg,log,log10,round,atan,acos,tan,pow,F,signed,scalar,rect,phase,polar,div,mul,turn,rad,X,R,O,frame,group,stroke,wire,ellipse,ring,tint,solid,arrow,arc,txt,head,badge,normal,axisXY,dial,bars,answer,field,simple,chart,device,node,port,plate,branch,schematic,second}=cos203Art;
 const tr=(v,d=2)=>F(v,d)+"°",sweep=X(R("log₁₀(ω / ωc)",-2,2,.05,0,v=>F(10**v,3)+" ωc",true),-2,-1,0,1,2);
 const phasor=(x,y,r,ang,c=A,width=2.5)=>arrow(x,y,...rad(x,y,r,ang),c,width);
 const powerUnit=(p,unit="W")=>abs(p)>=1000?F(p/1000,3)+" k"+unit:F(p,2)+" "+unit;
 const tScale=R("观察时刻",0,5,.05,1," s",true);
 const timeCtrl=R("相位 ωt",0,360,3,45,"°",true);
 const sctrl=R("独立源",0,12,.5,10," V");
 const damping=X(R("α / ω₀",0,2,.05,.5),0,.5,1,1.5,2);
 const tauCtrl=X(R("时间 t / τ",0,5,.05,1,"",true),0,1,2,3,4,5);
 const ztext=(x,y)=>rect(x,y)+" Ω";
 const dotsAt=(...ps)=>ps.map(v=>node(...v)).join("");
 const ranges=(n)=>dots(0,n,4);
 const source=(x,y,e,v,kind="V",c=B)=>device(x,y,x,e,kind,c)+txt(x-21,(y+e)/2+5,v,c,13,"end");
 const barRLC=(ser,V="",r="R",l="L",c="C")=>{
  let s=V?source(78,55,186,V,ser?"V":"I"):(ser?line(78,55,78,186,K,1.75):"");
  if(ser)s+=branch(78,55,249,55,"R",r,163,32)+branch(249,55,413,55,"L",l,330,27,A)+branch(413,55,413,186,"C",c,451,125,C)+wire([413,186],[78,186])+arrow(160,87,223,87,B,1.8)+txt(190,108,"i",B);
  else s+=wire([V?78:190,55],[413,55])+wire([V?78:190,186],[413,186])+branch(190,55,190,186,"R",r,156,125)+branch(296,55,296,186,"L",l,260,125,A)+branch(413,55,413,186,"C",c,454,125,C)+dotsAt([190,55],[190,186],[296,55],[296,186])+(V?arrow(85,42,157,42,B,1.9)+txt(123,30,"iₛ",B):"");
  return s+txt(434,85,"+",C,17)+txt(434,168,"−",C,17);
 };
 const logFilterPlot=(w,gains,pos,top=1.15,yt=[0,.5,1])=>{
  const p=plot(w,210,[-2,2],[-.04*top,top],[[-2,".01"],[-1,".1"],[0,"1"],[1,"10"],[2,"100"]],yt,"  ω/ωc","对数频率坐标上的幅度响应");
  for(const [fn,c,dotted=false] of gains)p.curve(x=>fn(10**x),c,2.3,dotted);
  p.seg(pos,0,pos,top,C,1.3,true);for(const [fn,c] of gains)p.dot(pos,fn(10**pos),c,3.5);
  return p.end();
 };
 const plotSecond=(w,res,T,time,title,xf=0)=>{
  const x=res.x(time);
  return chart(w,{title,xmax:T,curves:[[res.x,A],[()=>xf,D,1.3,true]],markers:[[time,x,C]],unit:"s",h:205,n:360})+legend(["状态量 x",A],["常值特解",D,true],["时刻",C])+answer(res.kind,field("x",F(x,3)),field("x′",F(res.v(time),3)));
 };
 define("ec-impedance",10,"在复平面拼出串联阻抗","R = 30 Ω、L = 40 mH、C = 50 μF。激励为 10 V RMS。手动扫描频率后切到谐振点，查看两项电抗怎样抵消。",[
  O("频率","手动扫描","谐振点"),whenMode([0],R("角频率 ω",200,1800,10,1000," rad/s",true))],(w,m,t)=>{
  const f=m?1/sqrt(.04*50e-6):t,l=.04*f,c=-2e4/f,x=l+c,z=hypot(30,x),k=min(3.1,96/max(l,abs(x)));
  let s=axisXY(117,123,99,"Re","Im")+arrow(117,123,117+30*k,123,K,2.2)+arrow(117+30*k,123,117+30*k,123-l*k,B,2.5)+arrow(123+30*k,123-l*k,123+30*k,123-x*k,C,2.5)+arrow(117,123,117+30*k,123-x*k,A,2.7);
  s+=head(363,54,"阻抗 · Ω")+txt(363,91,"Xᴸ  "+F(l),B)+txt(363,122,"Xᶜ  "+F(c),C)+txt(363,155,"Z = "+rect(30,x),A)+badge(363,193,x>1e-8?"感性":x<-1e-8?"容性":"谐振",K,94);
  return frame(244,s,"电阻和正负电抗的矢量和")+legend(["R",K],["电感电抗",B],["电容电抗",C],["合阻抗",A])+answer(field("ω",F(f,3),"rad/s"),field("|Z|",F(z),"Ω"),field("∠Z",tr(phase(30,x))),field("|I|",F(10/z,3),"A"));
 });
 define("ec-db",10,"绝对增益与相对截止","增益用幅值比计算。把增益写成分贝后，两个通带增益不同的低通曲线在截止处都下降约 3 dB。",[
  R("通带增益 K",.5,5,.25,2),sweep],(w,k,t)=>{
  const db=x=>20*log10(k/hypot(1,10**x)),base=20*log10(k);
  const p=plot(w,217,[-2,2],[-50,18],[[-2,".01"],[-1,".1"],[0,"1"],[1,"10"],[2,"100"]],[-40,-30,-20,-10,0,10],"  ω/ωc","一阶低通增益的分贝刻度");
  p.curve(db,A);p.curve(x=>db(x)-base,B,1.8,true);p.seg(-2,db(0),0,db(0),C,1.6,true);p.seg(t,-50,t,db(t),C,1.5,true);p.dot(t,db(t),C,3.6);
  return p.end()+legend(["实际增益 dB",A],["相对通带 dB",B,true])+answer(field("当前幅值",F(k/hypot(1,10**t),3)),field("增益",F(db(t)),"dB"),field("相对通带",F(db(t)-base),"dB"));
 });
 define("ec-filter",10,"同一对元件，换输出就换滤波器","选择元件、串并联和测量对象。串联比较元件电压，并联比较支路电流。两条曲线均以各自通带归一化。",[
  O("接法","串联 RC","串联 RL","并联 RC","并联 RL"),O("测量对象","电阻","储能元件"),sweep],(w,m,o,t)=>{
  const low=(m===1||m===2)!==!!o,x=10**t,lp=r=>1/hypot(1,r),hp=r=>r/hypot(1,r),g=low?lp(x):hp(x),a=(low?0:90)-atan(x)/deg,s=(m<2?"V":"I")+(o?(m%2?"ᴸ":"ᶜ"):"ᴿ");
  let diagram=source(79,35,143,m<2?"Vᵢ":"Iᵢ",m<2?"V":"I");
  if(m<2)diagram+=branch(79,35,378,35,"R","R",227,19,o?D:A)+branch(378,35,378,143,m?"L":"C",m?"L":"C",414,95,o?A:D)+wire([378,143],[79,143]);
  else diagram+=wire([79,35],[378,35])+wire([79,143],[378,143])+branch(219,35,219,143,"R","R",182,95,o?D:A)+branch(378,35,378,143,m%2?"L":"C",m%2?"L":"C",414,95,o?A:D)+dotsAt([219,35],[219,143]);
  return frame(164,diagram,"测量元件与选定输出的实线同色")+logFilterPlot(w,[[low?lp:hp,A],[low?hp:lp,B,true]],t)+legend(["选定输出 "+s,A],["另一输出",B,true])+answer(low?"低通":"高通",field("|H|",F(g,4)),field("相位",tr(a)));
 });
 define("ec-load",10,"负载怎样移动 RC 低通的截止点","固定串联电阻 2 kΩ，电容 50 nF。横轴为相对空载截止角频率的倍数。",[
  R("并联负载 Rᴸ",.5,20,.5,2," kΩ"),sweep],(w,r,t)=>{
  const k=r/(r+2),g=x=>k/hypot(1,k*x),ref=x=>1/hypot(1,x);
  return logFilterPlot(w,[[ref,B,true],[g,A]],t)+legend(["未接负载",B,true],["接负载",A])+answer(field("直流增益",F(k,3)),field("新 ωc",F(10/k,2),"krad/s"),field("当前 |H|",F(g(10**t),4)));
 });
 define("ec-resonance",10,"串联阻抗最低，并联阻抗最高","设 L = 10 mH，C = 100 μF，谐振角频率为 1000 rad/s。图中电压源或电流源均为固定 RMS 值。",[
  O("电路","串联 RLC","并联 RLC"),R("电阻 R",2,40,1,10," Ω"),X(R("频率比 ω / ω₀",.2,3,.02,1,"",true),.2,1,2,3)],(w,m,r,u)=>{
  const z=x=>m?1/hypot(1/r,(x-1/x)/10):hypot(r,10*(x-1/x)),q=m?r/10:10/r;
  return frame(207,barRLC(!m,m?"1 A":"1 V",r+" Ω","10 mH","100 μF"),"串联电压源或并联电流源驱动的 RLC 网络")+chart(w,{xmin:.2,xmax:3,xt:[.2,.5,1,1.5,2,2.5,3],curves:[[z,A]],markers:[[u,z(u),C]],title:"总阻抗模值与相对频率",unit:"ω/ω₀"})+legend(["|Z| · Ω",A],["当前频率",C])+answer(field("|Z|",F(z(u)),"Ω"),field("Q",F(q)),field("带宽",F(1000/q),"rad/s"));
 });
 define("ec-halfpower",10,"两个半功率点的几何平均","实线表示归一化电阻功率。把 Q 降低，比较半功率点的算术平均和真实谐振频率。",[
  X(R("品质因数 Q",.5,10,.25,2),.5,2,5,10),O("并联激励","恒流源","恒压源")],(w,q,m)=>{
  const a=.5/q,h=hypot(1,a),l=h-a,u=h+a,fn=x=>m?1:1/(1+(q*(x-1/x))**2);
  const p=plot(w,223,[0,2.7],[0,1.12],[0,.5,1,1.5,2,2.5],[0,.5,1],"ω/ω₀","归一化电阻功率的半功率频率");
  p.seg(0,.5,2.7,.5,D,1.2,true);p.curve(fn,A,2.3,false,.0001,2.7,600);
  if(!m){p.rect(l,u,0,.5,B,.11);for(const x of [l,u]){p.seg(x,0,x,.5,B,1.4);p.dot(x,.5,B,3.5)}p.seg(h,0,h,.5,C,1.6,true)}
  return p.end()+legend(["P / Pₘ",A],["半功率线",D,true])+answer(...(m?["恒幅电压已固定电阻功率，没有对应的两个半功率点。"]:[field("ω₁ / ω₀",F(l,3)),field("ω₂ / ω₀",F(u,3)),field("算术均值 / ω₀",F(h,3))]));
 });
 define("ec-switch",11,"同一只开关，三个关键时刻","换路前接 12 V，经过 6 Ω 与储能元件串联。换路后改接 3 V 和 3 Ω。切换时刻看直流等效模型。",[
  O("元件","电容","电感"),O("时刻","0⁻","0⁺","∞")],(w,m,j)=>{
  const v=j===0?12:3,r=j===0?6:3,i=m?(j===2?1:2):(j===1?-3:0),u=m?v-i*r:(j===2?3:12);
  let s=source(99,61,183,v+" V")+branch(99,61,370,61,"R",r+" Ω",237,37)+wire([370,183],[99,183])+arrow(142,89,208,89,A,1.9)+txt(176,113,"i",A);
  if(j===1)s+=device(370,m?183:61,370,m?61:183,m?"I":"V",C);
  else if(m)s+=line(370,61,370,183,C,2.4);
  else s+=wire([370,61],[370,109])+wire([370,135],[370,183])+port(370,109,C)+port(370,135,C);
  s+=txt(425,126,j===1?(m?"2 A":"12 V"):(m?"短路":"开路"),C)+txt(348,88,"+",D,16)+txt(348,165,"−",D,16);
  return frame(215,s,"换路前后电容和电感的等效表示")+answer(field("支路 i",F(i),"A"),field("元件上正下负电压",F(u),"V"),m?"电流跨过开关保持连续":"电压跨过开关保持连续");
 });
 define("ec-thevenin",11,"从储能元件的端口向内看","两个电阻分别接到源和地。置零独立电压源，观察两只电阻现在共享哪两个节点。",[
  O("视图","实际电路","置零求 Rₜₕ"),R("R₁",1,12,1,6," kΩ"),R("R₂",1,12,1,3," kΩ")],(w,m,r,s)=>{
  const eq=r*s/(r+s);
  let d=(m?line(82,54,82,181,C,2.4)+txt(45,122,"短路",C):source(82,54,181,"9 V"))+branch(82,54,268,54,"R",r+" kΩ",175,31,A)+wire([268,54],[417,54])+wire([82,181],[417,181])+branch(268,54,268,181,"R",s+" kΩ",227,122,B)+dotsAt([268,54],[268,181]);
  d+=m?port(417,54)+port(417,181)+arrow(455,118,354,118,C,2.3)+txt(407,99,"Rₜₕ",C):branch(417,54,417,181,"C","5 μF",457,122,C);
  return frame(213,d,"电容端口的等效电阻计算")+answer(field("直流终值",F(9*s/(r+s)),"V"),field("Rₜₕ",F(eq,3),"kΩ"),field("τ",F(5*eq),"ms"));
 });
 define("ec-first",11,"一阶响应只看初值、终值与时间常数","横轴按时间常数归一化。虚线是终值，竖线表示观察时刻。换成负初值，波形仍会单调逼近终值。",[
  R("初值 x₀",-6,12,1,1),R("终值 x∞",-6,12,1,10),tauCtrl],(w,a,b,t)=>{
  const f=x=>b+(a-b)*exp(-x);
  return chart(w,{xmax:5,xt:[0,1,2,3,4,5],unit:"t/τ",title:"一阶完整响应和最终值",curves:[[f,A],[()=>b,D,1.5,true]],markers:[[t,f(t),C]]})+answer(field("x(t)",F(f(t),3)),field("距终值",F(abs(f(t)-b),3)),a===b?"初终值相同":field("剩余差比例",F(100*exp(-t),2)+"%"));
 });
 define("ec-discharge",11,"放电支路由 KCL 互相校验","初始 9 V 的 10 μF 电容经两条支路放电。三支箭头都取从上到下，电容电流为负。",[
  R("左支 R",2,12,1,6," kΩ"),tauCtrl],(w,r,t)=>{
  const eq=3*r/(3+r),v=9*exp(-t),l=v/r,o=v/3;
  let s=wire([82,47],[404,47])+wire([82,198],[404,198])+branch(82,47,82,198,"R",r+" kΩ",40,128,A)+branch(240,47,240,198,"C","10 μF",193,128,C)+branch(404,47,404,121,"R","1 kΩ",454,90,B)+branch(404,121,404,198,"R","2 kΩ",454,164,B)+dotsAt([240,47],[240,198],[404,121]);
  for(const [u,c,z] of [[110,A,"i₁"],[267,C,"iᶜ"],[368,B,"i₂"]])s+=arrow(u,68,u,111,c,2.3)+txt(u,135,z,c);
  return frame(221,s,"三个向下为正的支路电流和放电电容")+answer(field("τ",F(eq*10),"ms"),field("i₁",F(l,3),"mA"),field("i₂",F(o,3),"mA"),field("iᶜ",F(-l-o,3),"mA"),field("2 kΩ 电压",F(2*o,3),"V"));
 });
 define("ec-threshold",11,"阈值在终值的哪一侧","初始电压 1 V，最终电压 9 V，时间常数 5 ms。将阈值移到区间外，再检查是否有有限正时间解。",[
  R("目标电压",0,10,.25,7," V")],(w,t)=>{
  const f=x=>9-8*exp(-x/5),r=(9-t)/8,ok=r>0&&r<=1,u=ok?-5*log(r):0;
  return chart(w,{xmax:25,xt:[0,5,10,15,20,25],yt:[0,2,4,6,8,10],limits:[0,10],curves:[[f,A],[()=>t,B,1.7,true],[()=>9,D,1.3,true]],markers:ok?[[u,t,C]]:[],unit:"ms",title:"一阶响应与目标电压的交点"})+legend(["电压 V",A],["目标",B,true],["终值",D,true])+answer(field("剩余比例",F(r,4)),ok?field("首次达到",F(u,3),"ms"):r===0?"仅在无限时间趋近":"在 t ≥ 0 时不可达");
 });
define("ec-states",12,"相同的电容初值，不同的电感电流","无源串联 RLC，R = 2 Ω、L = 1 H、C = 0.1 F。两条曲线共享电容初值，只有第二条的初始电流可调。",[
  R("vᶜ(0)",-5,5,.5,2," V"),R("第二条 iᴸ(0)",-2,2,.1,.8," A")],(w,x,i)=>{
  const a=second(1,sqrt(10),x,0),b=second(1,sqrt(10),x,10*i);
  return chart(w,{xmax:5,xt:[0,1,2,3,4,5],curves:[[a.x,D,1.75,true],[b.x,A]],unit:"s",title:"相同电容电压和不同电流产生的两条自然响应"})+legend(["iᴸ(0) = 0",D,true],["可调 iᴸ(0)",A])+answer(field("第二条初斜率",F(i*10),"V/s"),field("初始储能",F(.05*x*x+.5*i*i,3),"J"));
 });
 define("ec-initial",12,"换路瞬间从原电路求斜率","L = 1 H、C = 0.25 F。两图的电容都上正下负。串联电流向右，并联电感电流向下。",[
  O("拓扑","无源并联","无源串联"),R("R",1,10,1,4," Ω"),R("vᶜ(0)",-6,6,.5,2," V"),R("iᴸ(0)",-2,2,.25,-.5," A")],(w,m,r,v,i)=>{
  let s=barRLC(!!m,"",r+" Ω","1 H","0.25 F");
  if(!m)s+=arrow(329,78,329,150,A,2.3)+txt(330,173,"iᴸ",A);
  const a=m?i*4:-4*(i+v/r),b=m?-v-r*i:v;
  return frame(213,s,"换路瞬间的无源串联或并联网络")+answer(field("dvᶜ/dt",F(a,3),"V/s"),field("diᴸ/dt",F(b,3),"A/s"),m?"iᶜ = iᴸ":"iᶜ = −v / R − iᴸ");
 });
 define("ec-poles",12,"在复平面移动两个自然极点","设 $\\omega_0=2$ rad/s。拖动衰减常数与自然频率之比，观察两个根相遇后怎样分开。",[
  damping],(w,q)=>{
  const a=q*2,d=a*a-4,u=sqrt(abs(d)),roots=d>=0?[[-a+u,0],[-a-u,0]]:[[-a,u],[-a,-u]];
  const p=plot(w,Math.round((w-73)*.5)+41,[-8.5,1.5],[-2.5,2.5],[-8,-6,-4,-2,0,1],[-2,-1,0,1,2],"Re","复平面中一对 RLC 自然极点，纵轴为虚部");
  p.path(dots(PI/2,PI*1.5,120).map(t=>[2*cos(t),2*sin(t)]),D,1.4,true);
  for(const [x,y] of roots){const x1=p.X(x),y1=p.Y(y);p.add(line(x1-5,y1-5,x1+5,y1+5,A,2.8)+line(x1-5,y1+5,x1+5,y1-5,A,2.8))}
  if(!d)p.dot(-a,0,C,9,true);
  const res=second(a,2,1,0);
  return p.end()+legend(["极点 · 纵轴 Im",A],["共轭根轨迹",D,true])+answer(res.kind,field("s₁,₂",res.roots),field("α",F(a),"s⁻¹"));
 });
 define("ec-natural",12,"同一组初值跨过临界阻尼","自然角频率 2 rad/s，初值为 1。聚焦临界阻尼附近，比较重根、两个不同实根和一对共轭复根。",[
  damping,R("初始斜率",-4,4,.25,0),tScale],(w,q,d,t)=>plotSecond(w,second(2*q,2,1,d),5,t,"不同阻尼条件的自然响应"));
 define("ec-energy",12,"电容与电感之间的能量交换","无源串联电路，L = 1 H、C = 0.25 F，初始电压 4 V，电流为零。将 R 调为 0 看总能量。",[
  R("串联电阻 R",0,6,.25,1," Ω"),tScale],(w,r,t)=>{
  const res=second(r/2,2,4,0),we=u=>.125*res.x(u)**2,wm=u=>.5*(.25*res.v(u))**2,tot=u=>we(u)+wm(u);
  return simple(w,{xlim:[0,5],ylim:[-.08,2.12],xt:[0,1,2,3,4,5],yt:[0,.5,1,1.5,2],unit:"s",title:"电能、磁能和两者之和",lines:[[we,B],[wm,C],[tot,A,2.45,true]],marks:[[t,tot(t),A]]})+legend(["电能 J",B],["磁能 J",C],["总储能 J",A,true])+answer(field("Wᶜ",F(we(t),3),"J"),field("Wᴸ",F(wm(t),3),"J"),field("已耗散",F(2-tot(t),3),"J"));
 });
 define("ec-offset",13,"把终值从完整响应中减掉","方程为 $x''+2x'+10x=10x_\\infty$，初始斜率为 0。对比完整响应和会衰减的偏差。",[
  R("初始值",-2,6,.5,2),R("终值",0,10,.5,6)],(w,x,y)=>{
  const r=second(1,sqrt(10),x,0,y);
  return chart(w,{xmax:5,xt:[0,1,2,3,4,5],curves:[[r.x,A],[t=>r.x(t)-y,B,2.2,true],[()=>y,C,1.4,true]],unit:"s",title:"完整响应、自然偏差与直流终值"})+legend(["x",A],["x − x∞",B,true],["x∞",C,true])+answer(field("初始偏差",F(x-y)),field("正弦项系数",F((x-y)/3,3)));
 });
 define("ec-current-step",13,"并联电流阶跃的电压脉冲","初始无储能，L = 1 H、C = 0.25 F。观察电压从零出发再回到零，同时电感接管全部稳态电流。",[
  R("电流源",.5,4,.5,2," A"),X(R("并联电阻",.5,5,.25,1," Ω"),.5,1,2,3,4,5),tScale],(w,i,r,t)=>{
  const il=second(2/r,2,0,0,i),v=il.v;
  return chart(w,{xmax:5,xt:[0,1,2,3,4,5],curves:[[v,A],[il.x,B,2.1,true]],markers:[[t,v(t),A],[t,il.x(t),B]],unit:"s",title:"并联网络中的端电压与电感电流"})+legend(["电压 V",A],["电感电流 A",B,true])+answer(il.kind,field("初始 dv/dt",F(4*i),"V/s"),field("v",F(v(t),3),"V"),field("iᴸ",F(il.x(t),3),"A"));
 });
 define("ec-step",13,"串联阶跃的过冲与峰值时间","L = 1 H、C = 0.1 F，初始无储能。R 增大时观察峰值降低、振荡消失以及上升速度改变。",[
  R("电压阶跃",1,15,1,12," V"),R("串联 R",.5,14,.25,2," Ω"),tScale],(w,v,r,t)=>{
  const a=r/2,z=second(a,sqrt(10),0,0,v),tp=a<sqrt(10)?PI/sqrt(10-a*a):0;
  return chart(w,{xmax:5,xt:[0,1,2,3,4,5],curves:[[z.x,A],[()=>v,B,1.5,true]],markers:[[t,z.x(t),C]],unit:"s",title:"电容阶跃响应和源电压"})+legend(["vᶜ",A],["Vₛ",B,true])+answer(z.kind,field("vᶜ",F(z.x(t),3),"V"),field("i",F(.1*z.v(t),3),"A"),tp?field("过冲",F(100*exp(-a*tp),2)+"%"):"无过冲",...(tp?[field("峰值时间",F(tp,3),"s")]:[]));
 });
 const mixedNet=(R1,R2,L,C1,V)=>{
  let s=source(64,54,188,V)+branch(64,54,179,54,"R",R1,121,31)+branch(179,54,287,54,"L",L,234,26,A)+wire([287,54],[417,54])+wire([64,188],[417,188])+branch(300,54,300,188,"R",R2,262,126,B)+branch(417,54,417,188,"C",C1,454,126,C)+dotsAt([300,54],[300,188])+arrow(118,90,184,90,A,2.2)+txt(151,115,"i",A)+txt(398,84,"+",C,16)+txt(398,168,"−",C,16);
  return s;
 };
 define("ec-mixed",13,"混合拓扑直接读方程系数","零初始，10 V 阶跃，L = 1 H，C = 1 F。改变任一电阻，留意常数项与终值也在改变。",[
  R("串联 Rₛ",.5,6,.5,4," Ω"),R("并联 Rₚ",.5,6,.5,1," Ω")],(w,r,p)=>{
  const a=r+1/p,b=1+r/p,y=10/b,res=second(a/2,sqrt(b),0,0,y);
  return frame(210,mixedNet(r+" Ω",p+" Ω","1 H","1 F","10 V"),"电源与串联电阻、电感驱动并联 RC 节点")+chart(w,{xmax:10,xt:[0,2,4,6,8,10],curves:[[res.x,A],[()=>y,D,1.5,true]],unit:"s",title:"混合拓扑下的节点电压和终值"})+answer("v″ + "+F(a,3)+"v′ + "+F(b,3)+"v = 10",field("v∞",F(y,3),"V"),res.kind);
 });
const net=(z11,z12,z21,z22,mode=0,left="",right="")=>{
  let s=box(140,44,219,135,A,.09,12)+stroke([[140,44],[359,44],[359,179],[140,179],[140,44]],A,1.45)+head(249,76,"Z  /  Ω",A)+txt(205,113,z11,K,15)+txt(292,113,z12,K,15)+txt(205,147,z21,K,15)+txt(292,147,z22,K,15)+wire([180,91],[168,91],[168,155],[180,155])+wire([312,91],[326,91],[326,155],[312,155]);
  for(const x of [65,435]){
   const leftside=x===65,u=leftside?140:359,m=leftside?1:-1,c=leftside?B:C;
   s+=wire([x,61],[u,61])+wire([x,164],[u,164])+port(x,61)+port(x,164)+txt(x+m*21,86,"+",D)+txt(x+m*21,149,"−",D);
   if(mode===0||mode===m||mode===2)s+=arrow(x+3*m,47,u-5*m,47,c,1.9)+txt((x+u)/2,33,leftside?"I₁":"I₂",c);
   else s+=txt((x+u)/2,36,leftside?"I₁ = 0":"I₂ = 0",D,13);
   s+=txt(x+m*37,119,leftside?"V₁":"V₂",c);
  }
  if(left)s+=device(65,61,65,164,"V",B)+txt(37,202,left,B,13,"start");
  if(right)s+=device(435,61,435,164,"R",C)+txt(463,202,right,C,13,"end");
  return s;
 };
 define("ec-ztest",14,"开路测试一次读一列","两个端口电流都朝网络内。选定注入端，另一个保持开路。改变电流并观察两端电压怎样同时变化。",[
  O("注入端","端口 1","端口 2"),R("测试电流",10,100,5,20," mA")],(w,m,i)=>{
  const a=m?15:50,b=m?40:15,s=net("50","15","15","40",m?-1:1)+txt(250,207,m?"V₁ / I₂ = z₁₂　·　V₂ / I₂ = z₂₂":"V₁ / I₁ = z₁₁　·　V₂ / I₁ = z₂₁",A);
  return frame(228,s,"双端口阻抗矩阵及激励电流方向")+answer(field("V₁",F(i*a/1000,3),"V"),field("V₂",F(i*b/1000,3),"V"),field("第 "+(m+1)+" 列","["+a+", "+b+"]","Ω"));
 });
 const tnet=(a,b,c)=>branch(53,64,250,64,"R",a,151,39,B)+branch(250,64,447,64,"R",b,349,39,C)+branch(250,64,250,181,"R",c,287,130,A)+wire([53,181],[447,181])+dotsAt([250,64],[250,181])+port(53,64)+port(447,64)+port(53,181)+port(447,181)+arrow(61,91,123,91,B,1.9)+arrow(439,91,377,91,C,1.9)+txt(92,119,"I₁",B)+txt(408,119,"I₂",C)+arrow(208,93,208,151,A,1.9)+txt(170,128,"I₁ + I₂",A,13);
 define("ec-tnet",14,"T 形网络的自阻抗与互阻抗","观察左右串联电阻和公共支路分别改变矩阵中的哪些项。令左右相等，再检查对称性。",[
  R("左臂",1,20,1,8," Ω"),R("右臂",1,20,1,12," Ω"),R("中间臂",1,20,1,5," Ω")],(w,a,b,c)=>{
  return frame(214,tnet(a+" Ω",b+" Ω",c+" Ω"),"T 形双端口及公共支路的电流方向")+answer(field("z₁₁",a+c,"Ω"),field("z₂₂",b+c,"Ω"),field("z₁₂ = z₂₁",c,"Ω"),a===b?"互易、对称":"互易、非对称");
 });
 define("ec-ymatrix",14,"从 π 网络填导纳矩阵","每支路采用 mS。改变桥接导纳，观察它怎样同时进入对角项和非对角项。",[
  R("左对地",1,20,1,4," mS"),R("右对地",1,20,1,6," mS"),R("桥接",0,16,1,2," mS")],(w,a,b,c)=>{
  const det=(a+c)*(b+c)-c*c;
  let s=wire([49,58],[144,58])+(c?branch(144,58,356,58,"R",c+" mS",250,33,A):port(144,58)+port(356,58)+txt(250,55,"开路",A))+wire([356,58],[451,58])+branch(144,58,144,186,"R",a+" mS",95,128,B)+branch(356,58,356,186,"R",b+" mS",407,128,C)+wire([49,186],[451,186])+dotsAt([144,58],[144,186],[356,58],[356,186])+port(49,58)+port(451,58)+port(49,186)+port(451,186);
  s+=txt(250,112,"Y  /  mS",K)+txt(250,139,(a+c)+"　　 "+F(-c),A)+txt(250,165,F(-c)+"　　 "+(b+c),A);
  return frame(210,s,"π 形双端口的导纳矩阵")+answer(field("det Y",det,"mS²"),field("z₁₁",F(1000*(b+c)/det),"Ω"),field("z₁₂",F(1000*c/det),"Ω"));
 });
 define("ec-zload",14,"负载电流与 I₂ 方向相反","左端为 16 V 理想源。右端接纯电阻，或改成开路。对照端口 2 的电压与 I₂ 的符号。",[
  O("端口 2","接负载","开路"),whenMode([0],R("负载阻值",0,30,.5,2," Ω"))],(w,m,r)=>{
  const z=m?10:10-16/(6+r),i=16/z,j=m?0:4*i/(6+r),v=m?4*i:j*r;
  let s=net("10","4","4","6",m?1:2,"16 V",m?"":r+" Ω");
  if(!m)s+=arrow(473,87,473,145,A,2.15)+txt(473,171,"Iᴸ",A);
  return frame(225,s,"带源与负载的双端口及流入网络电流方向")+answer(field("Zᵢₙ",F(z,3),"Ω"),field("I₁",F(i,3),"A"),field("I₂",F(-j,3),"A"),field("Iᴸ",F(j,3),"A"),field("V₂",F(v,3),"V"));
 });
 define("ec-cascade",14,"交换两级顺序，输入阻抗不同","末端接 20 Ω。用同样一只串联电阻和一支并联电导，调换顺序，计算 ABCD 矩阵与输入阻抗。",[
  O("顺序","先串后并","先并后串"),R("串联 Z",1,30,1,10," Ω"),R("并联 Y",10,100,5,50," mS")],(w,m,z,g)=>{
  const y=g/1000,a=m?1:1+z*y,d=m?1+z*y:1,b=z,c=y,u=m?117:326;
  let s=branch(117,61,326,61,"R",z+" Ω",221,38,B)+wire([46,61],[117,61])+wire([326,61],[441,61])+wire([46,180],[441,180])+branch(u,61,u,180,"R",g+" mS",u+(m?49:-49),125,A)+dotsAt([u,61],[u,180])+branch(441,61,441,180,"R","20 Ω",403,125,C)+port(46,61)+port(46,180)+txt(45,125,"输入",D);
  return frame(210,s,"串联阻抗与并联导纳的两种级联次序")+answer(field("A",F(a)),field("B",F(b),"Ω"),field("C",F(c,3),"S"),field("D",F(d)),field("Zᵢₙ",F((a*20+b)/(c*20+d)),"Ω"));
 });
 const phases=(x,y,r,p,m)=>range(3).map(j=>phasor(x,y,r,p-j*(m?-1:1)*TAU/3,[A,B,C][j])).join("");
 const phaseDiagram=(m,p,delta)=>{
  const x=137,y=120,r=54,k=m?-1:1,a=p*deg,base=a+(delta?k*TAU/3:-k*TAU/3),u=rad(x,y,r,a),v=rad(x,y,r,base),target=a+(delta?-1:1)*k*PI/6,h=rad(x,y,r*sqrt(3),target);
  let s=axisXY(x,y,102,"Re","Im")+ring(x,y,r,G)+line(...v,...u,D,1.6,true)+line(...u,...h,D,1.3,true)+arrow(x,y,...u,B,2.6)+arrow(x,y,...v,C,2.6)+arrow(x,y,...h,A,3.1)+arc(x,y,33,a,target,A,1.7);
  s+=head(380,47,delta?"Iᴬ = Iᴬᴮ − Iᶜᴬ":"Vₐᵦ = Vₐₙ − Vᵦₙ")+txt(380,86,(delta?"Iᴬᴮ":"Vₐₙ")+"　"+tr(p),B)+txt(380,121,(delta?"Iᶜᴬ":"Vᵦₙ")+"　"+tr(base/deg),C)+txt(380,157,(delta?"Iᴬ":"Vₐᵦ")+"　"+tr(target/deg),A)+badge(380,198,"线量 / 相量 = √3",A,156);
  return frame(245,s,"两个相差一百二十度的相量相减，幅值为根号三倍");
 };
 define("ec-sequence",15,"正序与负序的三相波形","三相峰值都按 1 归一化，水平虚线是三相相加的结果。切换相序，再播放时间。",[
  O("相序","abc","acb"),timeCtrl],(w,m,t)=>{
  const f=i=>x=>cos(TAU*(x-(m?-1:1)*i/3)),u=t/360;
  let s=dial(136,122,87)+phases(136,122,87,t*deg,m)+bars(range(3).map(i=>[["a","b","c"][i],f(i)(u),[A,B,C][i],F(f(i)(u),3)]),{left:300,right:428,top:68,gap:53,lim:1});
  return frame(245,s,"三个等幅相量和它们在实轴上的投影")+simple(w,{title:"正序或负序的三相时间波形",unit:"t/T",xt:[0,.25,.5,.75,1],lines:[[f(0),A],[f(1),B],[f(2),C],[()=>0,K,1.4,true]],marks:range(3).map(i=>[u,f(i)(u),[A,B,C][i]])})+legend(["a 相",A],["b 相",B],["c 相",C],["三相之和",K,true]);
 });
 define("ec-linevoltage",15,"线电压的 30° 从何而来","长箭头表示两个相电压的差。切换正序与负序，观察线电压相对于 a 相是超前还是滞后。",[
  O("相序","abc","acb"),R("a 相角",-120,120,5,10,"°",true),R("相电压",100,250,10,220," V")],(w,m,p,v)=>phaseDiagram(m,p,false)+answer(field("Vₐₙ",v+" ∠ "+tr(p),"V"),field("Vₐᵦ",F(v*sqrt(3))+" ∠ "+tr(p+(m?-30:30)),"V")));
 define("ec-delta",15,"三角形节点的电流相减","令 AB、BC、CA 为依次绕行的支路电流。改变 AB 相角后观察 A 线电流，注意相量相减的方向。",[
  O("相序","abc","acb"),R("AB 支路相角",-120,120,5,20,"°",true),R("每支电流",1,30,1,10," A")],(w,m,p,i)=>phaseDiagram(m,p,true)+answer(field("Iᴬᴮ",i+" ∠ "+tr(p),"A"),field("Iᴬ",F(i*sqrt(3))+" ∠ "+tr(p+(m?30:-30)),"A")));
 const singlePhase=(sourceV,zline,load,name)=>{
  return source(102,57,183,sourceV)+branch(102,57,258,57,"Z",zline,180,33,B)+wire([258,57],[393,57])+branch(393,57,393,183,"Z",load,330,125,A)+wire([393,183],[102,183])+arrow(264,38,336,38,C,2)+txt(302,25,"Iₐ",C)+txt(441,125,name,A,13)+txt(393,37,"A",D)+txt(393,206,"N",D);
 };
 define("ec-perphase",15,"先把三角形变成星形，再加线阻抗","正序电源线电压角为 30°。三角形负载每支为 15 + j9 Ω，每根线的电抗为 1 Ω。",[
  R("源线电压",240,480,10,360," V"),R("每根线电阻",0,5,.25,1," Ω")],(w,v,r)=>{
  const e=v/sqrt(3),i=div(e,0,5+r,4),u=mul(...i,5,3),l=turn(...u,PI/6).map(x=>sqrt(3)*x);
  return frame(222,singlePhase(F(e,1)+" V",ztext(r,1),"5 + j3 Ω","Zᵧ"),"平衡三相负载的单相等效连接，方框用等效阻抗表示")+answer(field("Iₐ",polar(...i),"A"),field("Vᴬᴺ",polar(...u),"V"),field("负载 Vᴬᴮ",polar(...l),"V"));
 });
 define("ec-neutral",15,"悬浮星点怎样偏移","相电压 120 V，b、c 相负载各 12 Ω，忽略线阻抗。只改变 a 相电阻，再切换中性线。",[
  O("星点","悬浮","接中性线"),R("a 相电阻",3,30,1,12," Ω")],(w,m,r)=>{
  const n=m?0:120*(1/r-1/12)/(1/r+2/12),curr=[(120-n)/r,hypot(-60-n,60*sqrt(3))/12],j=m?(120/r-10):0;
  let s=ring(137,120,88,G,1.3,paper,true);
  const x=137+n*88/120;
  for(const [i,c] of [A,B,C].entries()){
   const p=rad(137,120,88,-i*TAU/3);s+=line(137,120,...p,D,1.2,true)+arrow(x,120,...p,c,2.6);
  }
  s+=dot(137,120,K,3,true)+dot(x,120,C,3.8)+txt(137,19,"星点位移示意",D,13)+bars([["Ia",curr[0],A,F(curr[0])+" A"],["Ib",curr[1],B,F(curr[1])+" A"],["Ic",curr[1],C,F(curr[1])+" A"]],{left:300,right:417,top:64,gap:55});
  return frame(230,s,"星形负载中性点和三个相电流幅值")+answer(field("Vᴺₙ",F(n),"V"),field("中性线电流幅值",F(abs(j)),"A"),m?"星点电势固定":"三相线电流之和为零");
 });
const phiCtrl=X(R("相位差 φ",-90,90,5,30,"°",true),-90,-60,0,60,90);
 define("ec-acpower",16,"一周期内哪些时刻在回送功率","电压、电流均取 1 RMS。正的相位差对应电流滞后。将夹角调到 90°，观察正负面积相抵。",[
  phiCtrl],(w,p)=>{
  const f=x=>sqrt(2)*cos(TAU*x),g=x=>sqrt(2)*cos(TAU*x-p*deg),s=x=>f(x)*g(x),m=cos(p*deg);
  const q=plot(w,231,[0,1],[-2.1,2.1],[0,.25,.5,.75,1],[-2,-1,0,1,2],"t/T","电压、电流和两倍频瞬时功率");
  for(const sign of [-1,1])q.add(solid(dots(0,1,220).map(t=>q.F(t,sign*max(0,sign*s(t)))).concat([q.F(1,0),q.F(0,0)]),sign>0?A:C,.11));
  q.curve(f,B,1.45,true);q.curve(g,C,1.45,true);q.curve(s,A,2.5);q.seg(0,m,1,m,K,1.45,true);
  return q.end()+legend(["v / V",B,true],["i / A",C,true],["p / W",A],["P / W",K,true])+answer(field("P",F(m,3),"W"),field("Q",F(sin(p*deg),3),"var"),p>0?"电流滞后":p<0?"电流超前":"同相");
 });
 define("ec-triangle",16,"从功率三角形读出 P、Q 与视在功率","正无功向上，负无功向下。固定视在功率改变相角，比较有功功率和功率因数。",[
  R("视在功率",1,20,.5,5," kVA"),phiCtrl],(w,u,p)=>{
  const a=u*cos(p*deg),b=u*sin(p*deg),x=90,y=123,t=y-105*sin(p*deg);
  // The triangle uses the same scale in x and y.
  const l=105,xx=x+l*cos(p*deg);
  let s=arrow(37,y,253,y,axis,1.25)+arrow(x,235,x,10,axis,1.25)+solid([[x,y],[xx,y],[xx,t]],A,.1)+line(x,y,xx,y,B,3)+line(xx,y,xx,t,C,3)+arrow(x,y,xx,t,A,2.9)+arc(x,y,30,0,p*deg,D);
  s+=head(365,43,"复功率 S")+txt(365,82,"P = "+F(a,3)+" kW",B)+txt(365,116,"Q = "+F(b,3)+" kvar",C)+txt(365,150,"|S| = "+F(u)+" kVA",A)+badge(365,190,"pf = "+F(cos(p*deg),3),A,126);
  return frame(250,s,"相同刻度的有功功率、无功功率和复功率三角形")+legend(["P",B],["Q",C],["S",A])+answer(field("负载性质",p>0?"感性 · 滞后":p<0?"容性 · 超前":"纯有功"));
 });
 define("ec-lineloss",16,"三根导线损耗怎样随电流变化","负载总有功固定为 12 kW，保持负载端线电压，三相平衡。观察供电线电流和损耗的关系。",[
  R("负载端线电压",200,480,10,400," V"),R("功率因数",.4,1,.05,.8),R("每根线电阻",.1,1,.1,.5," Ω")],(w,v,p,r)=>{
  const i=x=>12000/(sqrt(3)*v*x),loss=x=>3*r*i(x)**2;
  return chart(w,{xmin:.4,xmax:1,xt:[.4,.5,.6,.7,.8,.9,1],curves:[[loss,A]],markers:[[p,loss(p),C]],unit:"pf",title:"功率因数变化时的三根导线总损耗"})+legend(["线路总损耗 W",A])+answer(field("线电流",F(i(p)),"A"),field("线路损耗",F(loss(p)),"W"),field("送出功率",F(12+loss(p)/1000,3),"kW"));
 });
 define("ec-correction",16,"同样的补偿容量，Y 与 Δ 每只差三倍","三相总有功 12 kW，原功率因数 0.8 滞后，负载端 400 V 线电压、50 Hz。让目标功率因数逐步接近 1。",[
  O("电容接法","Δ","Y"),R("目标功率因数",.8,1,.01,1)],(w,m,p)=>{
  const q=12*tan(acos(p)),qc=9-q,v=400/(m?sqrt(3):1),c=qc*1e9/(3*TAU*50*v*v);
  const s=bars([["负载 Q",9,C,"9 kvar"],["补偿容量",qc,B,F(qc)+" kvar"],["电源 Q",q,A,F(q)+" kvar"]],{top:41,left:106,right:374,gap:53,lim:9})+txt(250,201,(m?"Y · 相电压":"Δ · 线电压")+"  "+F(v)+" V / 支",K);
  return frame(220,s,"负载无功由电容与电源分别提供")+answer(field("每只 C",F(c),"μF"),field("线电流",F(12000/(sqrt(3)*400*p)),"A"),field("三相总补偿",F(qc,3),"kvar"));
 });
 define("ec-wattmeters",16,"什么时候一只瓦特表会反偏","正序三相平衡，线电压 400 V、线电流 10 A。W₁ 用 ab、a，W₂ 用 cb、c。保留负读数。",[
  phiCtrl],(w,p)=>{
  const a=4*cos((30+p)*deg),b=4*cos((30-p)*deg),q=sqrt(3)*(b-a);
  const s=bars([["W₁",a,A,F(a,3)+" kW"],["W₂",b,B,F(b,3)+" kW"],["总有功",a+b,K,F(a+b,3)+" kW"],["总无功",q,C,F(q,3)+" kvar"]],{top:38,left:90,right:372,gap:49,lim:7});
  return frame(220,s,"两只瓦特表的带符号读数与总有功、总无功")+answer(field("pf",F(cos(p*deg),3)),p>60?"W₁ 反偏":p< -60?"W₂ 反偏":abs(p)===60?"一只读数为零":"两只读数均为正");
 });
 define("ec-matching",16,"可调复阻抗和纯电阻的最优值","戴维南源电压 20 V RMS，内阻抗 3 + j4 Ω。让电抗抵消或保持纯电阻，观察最大功率点移动。",[
  O("负载","共轭消除电抗","纯电阻","自选电抗"),X(R("负载电阻",0,15,.1,3," Ω",true),0,3,5,10,15),whenMode([2],R("负载电抗",-8,8,.5,-2," Ω"))],(w,m,r,x)=>{
  const y=[-4,0,x][m],f=t=>400*t/((t+3)**2+(y+4)**2),p=hypot(3,4+y);
  return chart(w,{xmax:15,xt:[0,3,5,10,15],curves:[[f,A]],markers:[[r,f(r),C],[p,f(p),B]],unit:"Ω",title:"平均负载功率随负载实部的变化"})+legend(["Pᴸ / W",A],["当前",C],["最大值",B])+answer(field("当前 P",F(f(r)),"W"),field("最优 Rᴸ",F(p,3),"Ω"),field("最大 P",F(f(p)),"W"));
 });
 const coupled=(d1,d2,s1,s2,left="L₁",right="L₂",core=false)=>{
  let s=branch(185,43,185,189,"L",left,142,124,B)+branch(315,189,315,43,"L",right,359,124,C)+wire([55,43],[185,43])+wire([55,189],[185,189])+wire([315,43],[445,43])+wire([315,189],[445,189]);
  for(const [x,d,dir,c] of [[185,d1,s1,B],[315,d2,s2,C]]){
   const sign=x<250?-1:1,a=x+sign*103,b=x+sign*38;
   s+=dot(x-sign*22,d?163:69,K,4)+arrow(dir?b:a,27,dir?a:b,27,c,2.2)+txt(x+sign*70,18,x<250?"i₁":"i₂",c,12)+txt(x+sign*69,76,dir?"−":"+",c,17)+txt(x+sign*69,169,dir?"+":"−",c,17)+port(x+sign*130,43)+port(x+sign*130,189);
  }
  s+=core?line(244,61,244,170,K,2.4)+line(256,61,256,170,K,2.4):arc(250,112,28,PI*.15,PI*1.85,A,1.6,true)+txt(250,118,"M",A);
  return s;
 };
 define("ec-dots",17,"固定点端，改变参考电流","两支路均采用被动符号。L₁ = 4 mH、L₂ = 9 mH、M = 2 mH，电流斜率分别为 300、100 A/s。",[
  O("一次电流","流入上端","流出上端"),O("二次电流","流入上端","流出上端"),O("二次点端","上","下")],(w,x,y,d)=>{
  const m=x===(y^d)?1:-1;
  return frame(216,coupled(0,d,x,y),"互感线圈的点端、电流方向和电压参考极性")+answer(m===1?"互感项取正":"互感项取负",field("v₁",F(1.2+m*.2),"V"),field("v₂",F(.9+m*.6),"V"));
 });
 define("ec-coupling",17,"耦合强度限制了等效电感和储能","L₁ = 9 mH、L₂ = 4 mH，i₁ = 1 A、i₂ = 2 A。调节 k，对比顺接与反接等效电感。",[
  O("储能符号","同时入点","一进一出"),R("耦合系数 k",0,1,.05,.5)],(w,m,k)=>{
  const a=6*k,w0=12.5,d=(m?-1:1)*2*a;
  let s=bars([["L 顺接",13+2*a,A,F(13+2*a)+" mH"],["L 反接",13-2*a,B,F(13-2*a)+" mH"]],{left:89,right:370,top:41,gap:49,lim:25})+line(32,120,469,120,G)+bars([["自感项",w0,K,F(w0)+" mJ"],["互感项",d,C,F(d)+" mJ"]],{left:89,right:370,top:148,gap:48,lim:12.5});
  return frame(228,s,"顺反两种接法的等效电感和互感能量贡献")+answer(field("M",F(a),"mH"),field("总能量",F(w0+d),"mJ"),field("L顺 − L反",F(4*a),"mH"));
 });
 define("ec-linear-transformer",17,"二次侧的阻抗怎样反射到一次侧","角频率 1000 rad/s。一次侧 1 Ω、10 mH，二次侧 2 Ω、6 mH，负载为纯电阻。",[
  R("互感 M",0,7.5,.25,5," mH"),R("负载 Rᴸ",0,30,.5,6," Ω"),O("点端","同侧","异侧")],(w,m,r,d)=>{
  const z=div(m*m,0,r+2,6),i=div(0,d?m:-m,r+2,6),s=coupled(0,d,0,0,"L₁","L₂")+device(445,43,445,189,"R",A)+txt(445,214,r+" Ω",A,13);
  return frame(232,s,"二次回路接负载的有限耦合线圈，绕组电阻计入计算")+answer(field("附加项",ztext(...z)),field("Zᵢₙ",ztext(1+z[0],10+z[1])),field("I₂ / I₁",polar(...i,3)));
 });
 define("ec-transformer",17,"电压按匝比，阻抗按匝比平方","一次侧 120 V RMS，二次侧为纯电阻。两绕组电流均取流入点端，二次负载电流方向与 I₂ 相反。",[
  R("N₁",100,600,50,300," 匝"),R("N₂",50,600,50,100," 匝"),R("Rᴸ",5,100,5,20," Ω")],(w,a,b,r)=>{
  const n=b/a,v=120*n,i=v/r,s=coupled(0,0,0,0,a+" 匝",b+" 匝",true)+device(445,43,445,189,"R",A)+txt(445,215,r+" Ω",A,13)+device(55,43,55,189,"V",B)+txt(55,215,"120 V",B,13);
  return frame(231,s,"理想变压器和二次侧纯电阻负载")+answer(field("V₂",F(v),"V"),field("I₁",F(n*i,3),"A"),field("I₂",F(-i,3),"A"),field("Zᵢₙ",F(r/n**2),"Ω"),field("两侧功率",powerUnit(v*i)));
 });
 define("ec-autotransformer",17,"从抽头位置读实际匝比","总计 100 匝，同向串接。输入电压 120 V，负载电流 4 A。改变抽头位置，看哪一段被输入与输出共同使用。",[
  O("连接","输入跨公共段","输入跨全绕组"),R("公共段",20,90,5,80," 匝")],(w,m,n)=>{
  const ratio=m?n/100:100/n,y=204-1.76*n,y1=m?28:y,y2=m?y:28,tap=252+13*abs(sin(n*PI/10));
  let s=stroke(dots(0,10*PI,190).map(t=>[252+13*abs(sin(t)),28+t*176/(10*PI)]),K,2)+wire([75,y1],[m?252:tap,y1])+wire([m?tap:252,y2],[425,y2])+wire([75,204],[425,204])+node(tap,y)+node(252,204)+device(75,y1,75,204,"V",B)+device(425,y2,425,204,"R",C)+line(289,y,289,204,A,2.5)+txt(327,(y+204)/2+5,n+" 匝",A)+txt(75,228,"120 V",B)+txt(425,228,"负载 4 A",C)+txt(254,18,"100 匝",D,12);
  return frame(242,s,"输入与输出共享绕组的理想自耦变压器")+answer(field("Vₒ / Vᵢ",F(ratio,3)),field("Vₒ",F(120*ratio),"V"),field("Iᵢ",F(4*ratio),"A"),field("公共段电流大小",F(4*abs(ratio-1)),"A"));
 });
// Each problem diagram fixes the same reference polarities as its accompanying stem.
 const Q=(id,title,h,s,guide)=>schematic(title,h,s,guide,"qec-"+id);
 const polarity=(x,y,t,c=C)=>txt(x,y-32,"+",c,17)+txt(x,y,t,c)+txt(x,y+39,"−",c,17);
 Q(13,"输出端接有负载的 RC 电路",216,
  source(74,58,185,"Vᵢ")+branch(74,58,242,58,"R","3 kΩ",159,33)+wire([242,58],[425,58])+wire([74,185],[425,185])+branch(242,58,242,185,"R","6 kΩ",198,127,B)+branch(355,58,355,185,"C","0.1 μF",309,127,A)+dotsAt([242,58],[242,185],[355,58],[355,185])+port(425,58)+port(425,185)+polarity(426,125,"Vₒ"),
  "输出电压为并联两支路的共同端电压，输入和输出共用下端参考点。");
 Q(14,"恒幅电流源驱动的并联网络",210,
  barRLC(false,"0.1 A","200 Ω","50 mH","5 μF"),
  "三条支路端电压相同，电流源由下向上注入电流。题目最后一问改为恒幅电压源。");
 Q(15,"电容从充电支路切换到放电支路",237,
  source(69,62,207,"12 V")+branch(69,62,186,62,"R","5 kΩ",127,38)+wire([69,207],[405,207])+device(238,102,238,207,"C",C)+wire([290,62],[405,62])+branch(405,62,405,207,"R","10 kΩ",450,140,B)+node(238,207)+line(238,102,186,62,A,2.8)+line(238,102,290,62,D,1.5,true)+port(186,62,A)+port(290,62,B)+node(238,102)+txt(186,43,"a",A)+txt(290,43,"b",B)+txt(185,161,"20 μF",C)+polarity(272,160,"vᶜ")+arrow(316,121,316,179,A,1.9)+txt(334,155,"iᶜ",A),
  "实线为 0 到 0.20 s 的位置 a，之后改接虚线位置 b。两个位置不会同时闭合。");
 Q(16,"电感换路前与换路后的两张图",228,
  head(127,27,"换路前 · 直流稳态",B)+head(369,27,"换路后 · 无独立源",A)+line(248,21,248,211,G,1.3,true)+source(59,76,196,"18 V")+branch(59,76,186,76,"R","6 Ω",122,58)+branch(186,76,186,196,"L","3 H",153,142,A)+wire([59,196],[186,196])+arrow(213,100,213,158,A,1.8)+txt(213,180,"iᴸ",A)+wire([295,76],[448,76])+wire([295,196],[448,196])+branch(295,76,295,196,"L","3 H",325,142,A)+branch(372,76,372,196,"R","4 Ω",372,58)+branch(448,76,448,196,"R","12 Ω",448,58,C)+dotsAt([372,76],[372,196])+arrow(272,99,272,156,A,1.8)+txt(272,180,"iᴸ",A)+polarity(478,140,"v"),
  "两张图中向下的电感电流采用同一参考方向，右图电阻电流也都向下为正。");
 Q(17,"无独立源的并联 RLC",213,
  group(-56,0,barRLC(false,"","0.8 Ω","1 H","0.25 F")+arrow(330,81,330,142,A,1.9)+txt(330,166,"iᴸ",A)),
  "端电压取上正下负，电感电流的参考箭头朝下。初始值的负号由题干给出。");
 Q(18,"串联 RL 驱动并联 RC",212,
  mixedNet("3 Ω","2 Ω","1 H","0.5 F","15 V"),
  "换路后的电路中，电感电流流到输出节点后分给电阻和电容。");
 Q(19,"双端口开路测试后的带载电路",221,
  net("?", "?", "?", "?",2,"19 V","20 Ω")+arrow(473,84,473,137,A,1.9)+txt(473,163,"Iᴸ",A),
  "实测的 Z 矩阵待求。I₂ 指入双端口，负载电流沿电阻向下。");
 const sourceBlock=(top,bottom)=>box(19,top-18,82,bottom-top+36,B,.09,5)+stroke([[19,top-18],[101,top-18],[101,bottom+18],[19,bottom+18],[19,top-18]],B,1.5)+head(60,(top+bottom)/2-11,"正序",B)+txt(60,(top+bottom)/2+20,"abc",B);
 const abc=(ys,ends,impedance=false)=>ys.map((y,i)=>{
  const x=ends[i],kind=impedance?branch(101,y,290,y,"Z","1 + j2 Ω",196,y-16)+wire([290,y],[x,y]):wire([101,y],[x,y]);
  return kind+txt(114,y-9,"abc"[i],B)+port(101,y,B)+node(x,y,A);
 }).join("");
 Q(20,"三相线路接平衡三角形负载",262,
  sourceBlock(55,209)+abc([55,132,209],[423,297,423],true)+device(423,55,297,132,"Z",A)+device(297,132,423,209,"Z",A)+device(423,209,423,55,"Z",A)+txt(442,59,"A",A)+txt(293,154,"B",A)+txt(441,215,"C",A)+txt(374,137,"ZΔ",A)+txt(353,250,"每支 21 + j12 Ω",A)+arrow(260,37,331,37,C,2)+txt(293,23,"Iₐ",C),
  "端点 A、B、C 属于负载侧，三个方框沿三角形各占一支。每根输电线的阻抗相同。");
 const watt=(n,x,y,t)=>{
  const s=t===1?A:C;
  return line(x,y,x,127,s,1.7)+node(x,127,s)+ring(x,y,20,s,2,paper)+head(x,y+5,"W"+n,s)+txt(x+18,y+t*34,t===1?"Vab":"Vcb",s,13)+arrow(x-68,y-15,x-26,y-15,s,1.9)+txt(x-47,y-26,t===1?"Iₐ":"Iᶜ",s,13);
 };
 Q(21,"三线制中两只表的参考方向",244,
  sourceBlock(57,197)+abc([57,127,197],[391,391,391])+watt("₁",226,57,1)+watt("₂",294,197,-1)+box(391,39,90,176,A,.08,6)+stroke([[391,39],[481,39],[481,215],[391,215],[391,39]],A,1.6)+head(435,119,"平衡",A)+txt(435,147,"负载",A),
  "两个电压参考的负端均接 b 线，电流参考均由左向右。圆圈标示对应的功率测量。");
 Q(22,"戴维南等效源带复负载",223,
  source(77,67,192,"50 V")+branch(77,67,274,67,"Z","8 + j6 Ω",178,37,B)+wire([274,67],[391,67])+wire([77,192],[391,192])+branch(391,67,391,192,"Z","R + jX",444,135,A)+port(274,67)+port(274,192)+line(274,81,274,178,D,1.3,true)+arrow(296,43,366,43,C,1.9)+txt(331,27,"I",C)+txt(176,135,"等效源",B)+txt(329,135,"负载",A),
  "端口左侧含源内阻抗。右侧负载先允许调实部和虚部，再限制虚部为零。");
 const coilNet=(ideal=false)=>{
  let s=device(58,61,58,197,"V",B)+branch(58,61,184,61,"R",ideal?"5 Ω":"2 Ω",120,91,B)+branch(184,61,184,197,"L",ideal?"N₁":"25 mH",142,135,B)+wire([58,197],[184,197])+branch(316,197,316,61,"L",ideal?"N₂":"16 mH",363,135,C)+wire([316,197],[442,197])+device(442,61,442,197,"R",A);
  s+=dot(206,78,K,4.2)+dot(294,78,K,4.2)+arrow(86,38,155,38,B,2.1)+arrow(414,38,345,38,C,2.1)+txt(120,25,"I₁",B)+txt(379,25,"I₂",C)+txt(70,222,ideal?"60 V":"5 + j21 V",B)+txt(441,222,ideal?"45 Ω":"8 Ω",A);
  s+=ideal?wire([316,61],[442,61])+line(244,75,244,183,K,2.3)+line(256,75,256,183,K,2.3):branch(316,61,442,61,"R","4 Ω",379,91,C)+arc(250,125,29,PI*.15,PI*1.85,A,1.7,true)+txt(250,131,"M",A);
  return s;
 };
 Q(23,"有绕组电阻的两只互感线圈",240,coilNet(),"两处实心圆点表示同名端。二次回路中 4 Ω 为绕组电阻，8 Ω 为外接负载。");
 Q(24,"带源内阻的理想双绕组变压器",240,coilNet(true),"5 Ω 串在电源内部，45 Ω 接在二次侧。图示为前两问的双绕组结构。");
})();
