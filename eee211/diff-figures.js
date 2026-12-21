"use strict";
staticFig("noise-pair","差分接收对共模干扰的抑制","上图的单端放大器把信号 s 和干扰 n 一起放大。下图的两根线分别传输 s/2 和 −s/2。若两根线都拾取了同样的干扰 n，相减后 n 抵消，而信号合成为完整的 s。",w=>{
 let s=block(10,38,76,45,"传感器",A)+arrow(86,60,276,60,B)+block(276,38,64,45,"放大",B)+arrow(340,60,425,60,B)+txt(387,47,"A(s+n)",B);
 s+=txt(188,45,"s + n",K)+arrow(137,12,137,54,C)+txt(152,19,"n",C);
 s+=block(10,167,76,60,"传感器",A)+op(276,197,"",true,B)+arrow(356,197,436,197,B);
 for(let d of [-1,1])s+=poly(dots(0,1,140).map(t=>[86+190*t,197+d*18*cos(t*4*PI)]),d<0?A:B,1.9);
 s+=txt(183,160,"n + s/2",A)+txt(183,238,"n − s/2",B)+txt(399,181,"Aᴅ s",B)+arrow(128,123,128,166,C)+arrow(232,123,232,166,C)+txt(180,132,"共同干扰 n",C);
 s+=line(10,104,438,104,G,1.5);
 return schematic(452,252,"单端接收与双绞线差分接收的干扰对比",s)
});
define("cm-reject",5,"共模抑制比与输出误差","差模增益固定为 +200，共模增益取负。条形向右表示正电压，向左表示负电压。保持两路输入不变，把 CMRR 提高 20 dB，比较橙色误差条和下方的误差读数。",[rg("差模电压", -5,5,.1,2," mV"),rg("共模电压",-4,4,.1,3," V"),rg("CMRR",40,120,5,80," dB")],(w,d,v,c)=>{
 const ac=-200/pow10(c/20),a=200*d,b=1000*v*ac,z=max(abs(a),abs(b),abs(a+b),1);
 let s=op(183,58,"",true)+wire(104,40,183,40)+wire(104,76,183,76)+wire(263,58,312,58)+txt(96,44,fmt(v+d/2000,5)+" V",A,"end")+txt(96,80,fmt(v-d/2000,5)+" V",B,"end")+txt(322,62,fmt(a+b,2)+" mV",K,"start")+line(239,105,239,219,D,1.3);
 for(const [i,n,x,col] of [[0,"差模贡献",a,A],[1,"共模误差",b,C],[2,"实际输出",a+b,B]]){
  const y=127+36*i;
  s+=txt(71,y+4,n,col,"end")+box(239+min(0,x/z*143),y-9,abs(x/z)*143,18,col,.89,3);
 }
 return schematic(425,230,"差模贡献与共模误差分别对输出电压的影响",s)+readout(`共模增益 Aᴄᴍ = ${fmt(ac,6)}　输出 = 差模 ${fmt(a)} mV + 共模误差 (${fmt(b,3)} mV) = <b>${fmt(a+b,3)} mV</b>`)
});
function diffPairDiagram(lab={},active=false){
 const m=active?98:0,x=124,z=314,y=125+m,mid=(x+z)/2;
 let s=rail(mid,29,"V⁺",B)+wire(x,29,z,29)+node(mid,29);
 for(const [i,u,t,c] of [[1,x,-1,A],[2,z,1,B]]){
  s+=bjt(u,y,"Q"+i,false,i===2,c)+wire(u,y-32,u,y-44)+term(u,y-44,"",K);
  if(active){
   s+=wire(u,29,u,47)+bjt(u,79,"Q"+(i+2),true,i===1,C)+wire(u,111,u,y-44);
  }else s+=vR(u,29,y-44,lab.rc||"Rᴄ",K,t*12);
  s+=wire(u+50*t,y,u+79*t,y)+term(u+79*t,y,lab["b"+i]||"v"+i,c,0,-10);
  if(!active)s+=txt(u+t*14,y-40,lab["o"+i]||"vᴄ"+i,c,t>0?"start":"end");
 }
 s+=wire(x,y+32,x,y+52,z,y+52,z,y+32)+node(mid,y+52)+sourceI(mid,y+52,y+115,lab.tail||"Iǫ",C)+rail(mid,y+115,"V⁻",B,true);
 if(!active){
  s+=txt(mid,y+42,lab.e||"E",K);
  for(const [i,u,c,d] of [[1,x,A,1],[2,z,B,-1]])s+=arrow(u+20*d,40,u+20*d,80,c,lab["w"+i]||2,7)+txt(u+28*d,65,lab["i"+i]||"Iᴄ"+i,c,i===1?"start":"end");
 }else{
  s+=wire(x+50,79,z-50,79)+wire(mid,79,mid,130,x,130)+node(x,130)+node(mid,79)+node(z,151)+wire(z,151,395,151)+term(395,151,"vₒ",A);
  s+=arrow(286,106,286,144,A)+arrow(286,193,286,155,B)+txt(270,121,"+Δi",A,"end")+txt(270,183,"+Δi",B,"end");
  s+=arrow(152,144,152,189,A)+txt(165,168,"+Δi",A,"start")+arrow(332,139,383,139,C)+txt(357,127,"2Δi",C);
 }
 return schematic(440,y+145,active?"PNP 电流镜负载的差分放大器":"两个匹配 NPN 共用一个尾电流源",s)
}
define("diff-split",5,"差分对的发射极电位与支路电流","电源为 ±10 V，尾电流为 1 mA，忽略基极电流。共模输入时每侧 Rᴄ 为 10 kΩ，调节两端的平均电压，看哪个节点的电位不变。切换到差模输入后，每侧 Rᴄ 改为 5 kΩ。改变两端的压差，比较左右两侧的电流。",[opt("输入方式",["共模与工作点","差模与电流分配"]),whenMode([0],rg("基极平均电压",-5,5,.1,0," V")),whenMode([1],rg("左基极电压减右基极电压",-100,100,2,0," mV",true))],(w,k,cm,dm)=>{
 const v=k?0:cm,d=k?dm:0,rc=k?5:10;
 const a=1/(1+exp(-d/26)),b=1-a,h=v-.7+.026*Math.log(Math.cosh(d/52));
 return diffPairDiagram({rc:rc+" kΩ",i1:fmt(a,3)+" mA",i2:fmt(b,3)+" mA",w1:1+3*a,w2:1+3*b,b1:fmt(v+d/2000,3)+" V",b2:fmt(v-d/2000,3)+" V",o1:fmt(10-rc*a,3)+" V",o2:fmt(10-rc*b,3)+" V",e:"E ≈ "+fmt(h,3)+" V",tail:"1 mA"})+readout(k?`左右集电极电流分别为 ${fmt(a,3)} mA 与 ${fmt(b,3)} mA。电流越大，集电极电阻压降越大，集电极电位越低。<br>双端输出 Vᴄ₂ − Vᴄ₁ ${d?"≈":"="} <b>${fmt(rc*(a-b),3)} V</b>（指数模型取 Vₜ = 26 mV，电流相等时 Vʙᴇ = 0.7 V）。`:`两管各分得 0.5 mA，10 kΩ 电阻上各降 5 V，集电极电位保持在 5 V。公共发射极随基极同步升降，集射电压 Vᴄᴇ = 5 V − (${fmt(h)} V) = <b>${fmt(5-h)} V</b>。${v===5?"此时基极与集电极等电位，BC 结零偏。":""}`)
});
define("diff-curve",5,"差分对的电流转移曲线与线性区","先看两侧各分到多少尾电流。再切到“差分电流 · 局部”，比较归一化电流差（绿线）和原点处的切线（虚线）。阴影表示相对误差约在 1% 以内的范围。图中热电压为 26 mV。",[opt("范围",["两支电流","差分电流 · 局部"]),rg("差模电压",-100,100,1,9," mV",true)],(w,k,d)=>{
 const x=abs(d)/52,t=Math.tanh(x),f=z=>Math.tanh(z/52),l=k?max(24,Math.ceil(abs(d)/8)*8):100;
 const p=plot(w,216,[-l,l],k?[-1.07,1.07]:[-.07,1.07],[-l,-l/2,0,l/2,l],k?[-1,-.5,0,.5,1]:[0,.25,.5,.75,1],"mV","差分对电流转移特性");
 if(!k){
  p.curve(z=>(1+f(z))/2,A);p.curve(z=>(1-f(z))/2,B,2.3,true);p.dot(d,(1+f(d))/2,A,4);p.dot(d,(1-f(d))/2,B,4);
 }else{
  p.rect(-9,9,-1.07,1.07,A,.08);p.curve(f,A);p.curve(z=>z/52,B,1.9,true,max(-l,-55),min(l,55));p.dot(d,f(d),A,4);
 }
 p.seg(d,k?-1:0,d,1,C,1,true);
 const error=d?`用原点切线估算电流差，相对误差为 <b>${fmt(100*(x/t-1),3)}%</b>。`:"两侧电流相等，实际电流差和切线估计值都为零。";
 return legend([k?"电流差 / 尾电流":"左侧比例",A],[k?"原点切线":"右侧比例",B,true])+p.end()+readout(`左侧占尾电流 ${fmt(50*(1+f(d)),1)}%，右侧占 ${fmt(50*(1-f(d)),1)}%。${error}`)
});
define("half-diff",5,"差模与共模半电路的对称轴处理","图中的虚线把电路分成左右两半。切换输入方式，对照公共发射极 E 的电位变化和半电路中发射极的接法。",[opt("激励",["完整模型","纯差模","纯共模"])],(w,k)=>{
 let s=wire(147,39,302,39)+gnd(225,39)+txt(225,24,"交流地",D);
 for(const [x,d,c,i] of [[147,-1,A,1],[302,1,B,2]]){
  s+=vR(x,39,103,"Rᴄ",K,-12*d)+sourceI(x,103,181,"gₘvπ"+i,c,-20*d,true)+term(x,103,"vₒ"+i,c,24*d,4)+wire(x,181,x+67*d,181)+vR(x+67*d,103,181,"rπ",c,11*d)+hR(x+67*d,x+124*d,103,"Rʙ",K);
  s+=term(x+124*d,103,"",c)+txt(x+109*d,74,k===1?(i===1?"+Vᴅ/2":"−Vᴅ/2"):k?"Vᴄᴍ":"Vᵦ"+i,c);
  if(k===1)s+=gnd(x,181)+txt(x,218,"交流虚地",c);
  if(k===2)s+=vR(x,181,241,"2Rᴛ",C)+gnd(x,241)
 }
 if(!k)s+=wire(147,181,302,181)+node(147,181)+node(302,181)+node(225,181)+vR(225,181,241,"Rᴛ",C)+gnd(225,241)+txt(225,169,"E");
 else s+=line(225,62,225,245,D,1,true);
 return schematic(450,265,"差分对的完整小信号图和两种半电路",s)+readout(["两个信号源分别接在两侧基极。公共发射极 E 通过尾电流源的小信号电阻 Rᴛ 接到交流地。","两侧发射极电流一增一减，增量在 E 点抵消。流过 Rᴛ 的电流不变，因此 E 点的交流电压为零。","两侧电流同时增加相同的量，流过 Rᴛ 的电流增量是单侧的两倍。半电路中只有单侧电流，电阻要取 2Rᴛ 才能得到相同的电压变化。"][k])
});
define("tail-cmrr",5,"尾电流源输出电阻与共模抑制比","从右侧集电极取输出，Rᴄ = 12 kΩ，β = 100，Rʙ = 0，Vₜ = 26 mV。先保持尾电流不变，增大尾电流源的输出电阻 Rᴛ，观察差模和共模增益各自怎样变化。再调节尾电流，看达到 80 dB 所需的电阻怎样变化。",[rg("尾源电阻",-1.4,2.6,.05,0,v=>eng(25000*pow10(v))),rg("尾电流",.2,1.2,.1,.8," mA")],(w,z,i)=>{
  z+=Math.log10(25000);
 const r=5200/i,ad=6e5/r,ac=-12e5/(r+202*pow10(z)),f=x=>db20(.5+101*pow10(x)/r);
 const p=plot(w,183,[3,7],[0,115],decadeTicks(3,7),[0,20,40,60,80,100],"Ω","共模抑制比 dB 和尾源输出电阻");
 p.seg(3,80,7,80,C,1.5,true);p.curve(f,A);p.dot(z,f(z),B,4);p.seg(z,0,z,f(z),B,1,true);
 return legend(["共模抑制比（dB）",A],["目标 80 dB",C,true],["当前工作点",B])+p.end()+readout(`差模增益 Aᴅ = ${fmt(ad)}　共模增益 Aᴄᴍ = ${fmt(ac,5)}　CMRR = <b>${fmt(f(z))} dB</b>。达到 80 dB 约需尾源电阻 ${eng(9999.5*r/101)}。`)
});
staticFig("diff-resistance","差模与共模输入电阻的测试接法","差模测试把电压源跨接在两基极之间，电流依次经过两只 rπ。共模测试把两基极连在一起，测试电流分成两路。每路都要先把 2Rᴛ 折算到基极，再把两路的输入电阻并联。",w=>{
 let a=txt(142,22,"差模 · 同一电流",A)+wire(47,67,47,158,123,158)+wire(160,158,236,158,236,67)+hR(47,142,67,"rπ",A)+hR(142,236,67,"rπ",B)+term(47,67,"B₁",K,-15,4)+term(236,67,"B₂",K,15,4)+node(142,67)+gnd(142,67)+ring(142,158,18,C)+txt(134,162,"+",C)+txt(150,162,"−",C)+txt(142,193,"Vᴅ",C)+arrow(36,142,36,97,A)+txt(143,222,"Rᵢᴅ = 2rπ");
 let b=txt(142,22,"共模 · 电流均分",B)+voltage(40,60,184,"V",C,-20)+wire(40,60,229,60)+wire(40,184,229,184)+vR(111,60,184,"Zᵦ",A)+vR(229,60,184,"Zᵦ",B)+term(111,60,"B₁",A)+term(229,60,"B₂",B)+node(111,184)+gnd(170,184)+txt(142,222,"Zᵦ = rπ + 2(1+β)Rᴛ");
 return panels(w,schematic(282,235,"双端差模测量",a),schematic(282,235,"并接共模测量",b))
});

function mirrorDiagram(opt={}){
 const {wid=false,multi=false,ref="R₁",em="Rᴇ",lo="V⁻",hi="V⁺"}=opt;
 const xs=multi?[69,222,338,454]:[115,302],x=xs[0],y=151,lastX=xs.at(-1),mid=(x+lastX)/2;
 let s=rail(x,28,hi,B)+vR(x,28,108,ref,K,-12)+wire(x,108,x,119)+node(x,108)+wire(x,108,x+65,108,x+65,y)+node(x+65,y)+(multi?wire(x+50,y,x+65,y,x+65,89,lastX-50,89)+node(x+65,108):wire(x+50,y,lastX-50,y))+wire(x,240,lastX,240)+rail(mid,240,lo,B,true)+node(mid,240);
 s+=arrow(x+17,44,x+17,94,A)+txt(x+30,72,"Iʀᴇꜰ",A,"start");
 for(const [j,u] of xs.entries()){
  const c=j?B:A;
  s+=bjt(u,y,j?"Q"+(j+1):"Q₁",false,!j,c);
  if(j){
   s+=term(u,60,multi?"Iₒ"+j:"输出",c)+wire(u,60,u,119)+arrow(u+15,78,u+15,113,c)+txt(u+25,101,"Iₒ",c,"start");
   if(multi){s+=wire(u-50,89,u-50,y);if(j<xs.length-1)s+=node(u-50,89)}
  }
  if(!j||!wid)s+=wire(u,183,u,240);
  else s+=vR(u,183,240,em,C);
  if(j&&j<xs.length-1)s+=node(u,240)
 }
 if(!multi)s+=txt(205,173,"共用基极",D)+txt(94,128,"B=C",A,"end");
 return schematic(lastX+78,268,wid?"带发射极退化的 Widlar 电流源":multi?"一个参考管和三个输出管":"基本 NPN 电流镜",s)
}
define("mirror-base",6,"电流镜参考电流的分配","电源为 5 V，Vʙᴇ = 0.7 V，R₁ = 4.3 kΩ，所以参考电流是 1 mA。两管匹配，忽略 Early 效应。调小 β，看看两个基极合计分走多少电流，输出电流还剩多少。",[rg("两管电流增益 β",20,250,5,100)],(w,b)=>{
 const i=1000/(1+2/b),j=i/b;
 const s=box(12,34,376,24,G,.85,4)+box(12,34,376*i/1000,24,A,.9,4)+box(12+376*i/1000,34,376*j/1000,24,B,.9)+box(388-376*j/1000,34,376*j/1000,24,C,.9)+txt(200,22,"参考支路 1000 μA",K);
 return mirrorDiagram({ref:"4.3 kΩ",hi:"5 V",lo:"0 V"})+schematic(400,67,"参考电流分为参考管集电极电流和两股基极电流",s)+legend(["参考管集电极 Iᴄ₁",A],["参考管基极 Iʙ₁",B],["输出管基极 Iʙ₂",C])+readout(`参考支路分配：1000 μA ≈ 集电极 ${fmt(i)} + 两管基极 (${fmt(j)} + ${fmt(j)}) μA　<b>镜像输出 Iₒ = ${fmt(i)} μA</b>`)
});
define("mirror-early",6,"Early 效应与电流镜的输出特性","参考管 Q₁ 的基极与集电极相连，集射电压为 0.7 V。输出管 Q₂ 的集射电压也为 0.7 V 时，输出为 1 mA。增大 Vᴄᴇ₂，观察电流偏离虚线的程度。纵轴只画出 1 mA 附近的一小段。",[rg("输出管集射电压 Vᴄᴇ₂",.7,10,.1,5," V"),rg("Early 电压 Vᴀ",50,200,5,80," V")],(w,x,va)=>{
 const f=v=>1000*(va+v)/(va+.7),p=plot(w,188,[0,10.2],[985,1200],[0,2,4,6,8,10],[1000,1050,1100,1150,1200],"V","电流镜的输出伏安特性，电流为 μA");
 p.rect(0,.7,985,1200,C,.09);p.seg(.7,1000,10,1000,D,1.8,true);p.curve(f,A,2.4,false,.7,10);p.dot(x,f(x),C,4);p.seg(x,985,x,f(x),C,1,true);
 return legend(["输出 μA",A],["理想恒流",D,true])+p.end()+readout(`输出电流 Iₒ ≈ <b>${fmt(f(x))} μA</b>　相对基准增加 ${fmt((f(x)-1000)/10)}%　输出电阻 rₒ = ${fmt(va+.7)} kΩ`)
});
define("multi-mirror",6,"多路电流镜的结面积比与输出电流比","把参考管的发射结面积看作 1，三只输出管的面积分别为 1、2 和 m。各管都在放大区，参考电流为 1 mA。先改变 m，比较三路输出的比例。再减小 β，看各路基极一共分走了多少电流。",[rg("第三路面积比 m",.5,5,.5,3),rg("β",25,250,5,100)],(w,m,b)=>{
 const i=1000/(1+(4+m)/b);
 return mirrorDiagram({multi:true})+readout(`参考管集电极 Iᴄ₁ = ${fmt(i)} μA　<b>三路输出依次为 ${[i,2*i,m*i].map(x=>fmt(x)).join("、")} μA</b>，所有基极合计分走 ${fmt(1000-i)} μA。`)
});
function widlarCurrent(ref,re,vt=.026){
 let l=0,h=ref;
 for(let j=0;j<60;j++){const m=(l+h)/2;if(m*re>vt*Math.log(ref/m))h=m;else l=m}
 return (l+h)/2
}
define("widlar",6,"Widlar 电流源的基射压差与输出电流","参考电流为 1 mA，热电压为 26 mV，忽略基极电流。横轴按对数刻度标出输出电流。绿线表示发射极电阻上的压降，蓝线表示两管基射电压之差。初始交点在 10 μA 附近。增大 Rᴇ，交点会移向更小的电流。",[rg("发射极电阻 Rᴇ",0,30,.25,12," kΩ")],(w,r)=>{
 const q=widlarCurrent(.001,1000*r),x=Math.log10(q*1e6),p=plot(w,185,[0,3],[0,200],[[0,"1"],[1,"10"],[2,"100"],[3,"1000"]],[0,50,100,150,200],"μA","Widlar 方程图解，纵轴电压 mV");
 p.curve(x=>26*Math.log(1000/pow10(x)),B);
 p.curve(x=>r*pow10(x),A,2.4,false,0,r?min(3,Math.log10(200/r)):3);p.dot(x,1e6*q*r,C,4);
 return mirrorDiagram({wid:true,ref:"9.3 kΩ",hi:"+5 V",lo:"−5 V",em:fmt(r)+" kΩ"})+legend(["Iₒ Rᴇ / mV",A],["Vᴛ ln(Iʀᴇꜰ / Iₒ) / mV",B])+p.end()+readout(`输出电流 Iₒ ≈ <b>${eng(q,"A",3)}</b>　电阻压降（即两管 Vʙᴇ 之差）为 ${fmt(1e6*q*r)} mV。`)
});
staticFig("widlar-test","Widlar 电流源的输出电阻测试电路","第一幅图保留受控电流源与 rₒ₂ 的并联支路。第二幅图把它们换成受控电压源与 rₒ₂ 串联的戴维南等效电路。受控电流源的参考方向由 C₂ 指向 E₂，所以电压源的正端朝向 E₂。",w=>{
 const s=wire(102,48,341,48)+term(102,48,"C₂")+sourceI(102,48,137,"gₘ₂ vπ₂",B,-20,true)+vR(235,48,137,"rₒ₂",C)+node(235,48)+wire(102,137,235,137)+node(169,137)+txt(169,127,"E₂",K)+vR(102,137,224,"rπ₂",A,-11)+vR(235,137,224,"Rᴇ",A)+node(102,137)+node(235,137)+wire(102,224,341,224)+node(235,224)+voltage(341,48,224,"Vₓ",C)+gnd(169,224)+txt(102,252,"B₂ · 交流地",D)+arrow(320,34,270,34,C)+txt(295,25,"Iₓ",C);
 let t=wire(106,48,341,48)+term(106,48,"C₂")+vR(106,48,108,"rₒ₂",C,-14);
 t+=wire(106,108,106,172)+poly([[106,118],[122,138],[106,158],[90,138],[106,118]],B,1.7,false,paper)+txt(106,135,"−",B)+txt(106,149,"+",B)+txt(131,143,"gₘ₂ rₒ₂ vπ₂",B,"start");
 t+=node(106,172)+txt(88,176,"E₂",K)+vR(106,172,224,"R′ᴇ",A)+wire(106,224,341,224)+voltage(341,48,224,"Vₓ",C)+gnd(106,224)+arrow(320,34,270,34,C)+txt(295,25,"Iₓ",C)+txt(215,250,"R′ᴇ = Rᴇ ∥ rπ₂",A);
 return panels(w,schematic(378,265,"测试电流在受控源和输出电阻之间分流",s),schematic(378,265,"受控电压源的正端朝向发射极，测试电流沿单个回路流动",t))
});
staticFig("active-pair","电流镜负载下两支路电流增量的叠加","左侧 Q₁ 的电流增加 Δi，电流镜就向右侧输出节点多送入 Δi。右下的向上箭头表示 Q₂ 向下抽取的电流减少了 Δi，直流电流仍向下。两种变化都让输出节点多得到电流，合起来是 2Δi。",w=>diffPairDiagram({},true));
define("active-gain",6,"外接电阻对镜像负载差分级增益的影响","尾电流为 0.2 mA，平衡时每管约分到 0.1 mA。取热电压 26 mV、Early 电压 100 V，输出节点处的两只管子各有约 1 MΩ 的输出电阻，并联后为 500 kΩ。让负载电阻接近 500 kΩ，观察带载增益与空载增益的比值。",[rg("负载电阻",4,8,.1,5,v=>eng(pow10(v)))],(w,z)=>{
 const s=wire(42,52,391,52)+wire(42,165,391,165)+sourceI(42,165,52,"",B,20,true)+sourceI(132,165,52,"",B,20,true)+txt(42,36,"gₘvᴅ / 2",B)+txt(132,36,"gₘvᴅ / 2",B)+vR(229,52,165,"rₒ₂")+vR(307,52,165,"rₒ₄")+vR(391,52,165,"Rʟ",C)+term(391,52,"vₒ",A)+gnd(229,165)+[132,229,307].map(x=>node(x,52)+node(x,165)).join("");
 const gm=.0001/.026,r=5e5,f=x=>gm*par(r,pow10(x)),p=plot(w,170,[4,8],[0,2050],decadeTicks(4,8),[0,500,1000,1500,2000],"Ω","有源负载带载差模增益");
 p.curve(f,A);p.seg(4,gm*r,8,gm*r,D,1.5,true);p.dot(z,f(z),C,4);
 return schematic(438,193,"两支增量电流源与输出电阻及外接负载并联",s)+legend(["带载增益",A],["空载增益",D,true])+p.end()+readout(`空载增益 ${fmt(gm*r,1)} V/V　带载增益 <b>${fmt(f(z),1)} V/V</b>（保留原增益的 ${fmt(f(z)*100/(gm*r),1)}%）`)
});

staticFig("diff-degen","退化电阻和尾电阻的位置不同","纯差模输入时，两股电流增量到达公共节点后正好抵消，尾电阻上的压降没有变化。每侧的退化电阻 Rᴇ 位于汇合点之前，流过它的电流仍在变化，所以差模半电路中要保留 Rᴇ。",w=>{
 const half=withR=>{
  let s=bjt(178,107,"Q₂",false,false,B)+rail(178,28,"交流地",D)+vR(178,28,75,"Rᴄ",K,-14)+term(178,75,"vₒ₂",B,29,5)+term(47,107,"−vᴅ / 2",B)+wire(47,107,128,107);
  s+=(withR?vR(178,139,211,"Rᴇ",C,-13):wire(178,139,178,211))+gnd(178,211)+txt(130,248,withR?"每侧各有 Rᴇ":"发射极直连",withR?C:A);
  return schematic(261,260,"差模右侧半电路，"+(withR?"保留发射极电阻":"发射极接交流地"),s,292)
 };
 return panels(w,half(false),half(true))
});

staticFig("cm-levels","两路输入同时升高时的差模电压与共模电压","两组输入共用同一把微伏刻度尺。线段的中点表示共模电压。把两个端点同时提高 50 μV，中点也提高 50 μV，差模电压 $v_1-v_2$ 仍为 100 μV。",w=>{
 const left=40,right=w-36,X=v=>left+(v+50)/150*(right-left);
 let s="";
 for(const v of [-50,0,50,100])s+=line(X(v),10,X(v),118,G);
 for(const [a,b,y] of [[-50,50,34],[0,100,104]]){
  const m=(a+b)/2;
  s+=line(X(a),y,X(b),y,D,2)+dot(X(b),y,A,4)+dot(X(a),y,B,4)+dot(X(m),y,C,4);
  for(const v of [a,m,b])s+=txt(X(v),y-11,fmt(v),K);
 }
 return legend(["输入 v₁",A],["输入 v₂",B],["共模电压",C])+svg(w,128,s,"两组输入分别为正负五十微伏和一百、零微伏，两段长度相等，中点分别为零和五十微伏");
});

staticFig("tail-kcl","差模与共模下流过尾电阻的电流","箭头只表示相对静态电流的交流增量（幅度记作 $i_e$，箭头向上表示该管向下的总电流减少了 $i_e$）。在公共发射极节点对两路增量做 KCL 叠加，即可解释差模虚地与共模 $2R_T$ 的由来。",()=>{
 function tail(cm){
  const c=cm?A:B;
  let s=wire(42,22,42,72,192,72,192,22)+term(42,22,"E₁",K,-22,5)+term(192,22,"E₂",K,22,5);
  s+=arrow(42,28,42,64,A)+txt(59,49,"iₑ",A)+arrow(192,cm?28:64,192,cm?64:28,c)+txt(175,49,"iₑ",c);
  s+=node(117,72)+vR(117,72,144,"Rᴛ",K,-13)+gnd(117,144);
  s+=cm?arrow(142,89,142,128,A)+txt(153,114,"2iₑ",A,"start"):txt(139,114,"0",B);
  s+=txt(117,60,cm?"iₑ + iₑ":"iₑ − iₑ",K);
  return svg(234,166,s,cm?"两个同向增量相加，尾电阻电流增加两倍的支路增量":"支路增量一入一出，尾电流增量为零");
 }
 return figurePanels(["差模 · 一增一减",tail(false),"两路增量抵消，流过 $R_T$ 的交流电流为零，故 $V_e=0$（交流虚地）。"],["共模 · 同时增加",tail(true),"两路增量叠加得 $V_e=2i_e R_T$，拆成半电路时单侧等效为 $2R_T$。"]);
});

staticFig("widlar-emitter","共用基极时的两段基射电压","以负电源轨为 0 V，两管的基极电位都是 0.70 V。输出管的发射极电位被电阻抬高到 0.12 V，所以它的基射电压只有 0.58 V。对照两段竖线，基射电压相差的 0.12 V 正好等于电阻上的压降。",()=>{
 let s=txt(18,16,"V",D)+line(36,24,36,169,D,1.4);
 for(const [v,y] of [["0.70",29],["0.12",140],["0",163]])s+=txt(29,y+4,v,D,"end",12)+line(36,y,335,y,G,1.2,true);
 s+=line(57,29,307,29,K,2)+txt(180,18,"两管基极 B",K);
 for(const [x,y,col,n] of [[87,163,A,1],[235,140,B,2]]){
  s+=arrow(x,33,x,y-3,col)+txt(x+10,90,n===1?"0.70 V":"0.58 V",col,"start");
  s+=dot(x,y,col,3.5)+txt(x+10,y-7,"E"+(n===1?"₁":"₂"),col,"start");
 }
 s+=line(235,141,235,163,C,3)+txt(261,158,"0.12 V","var(--gold)","start");
 return schematic(347,182,"基极都是 0.70 伏，发射极分别为 0 伏和 0.12 伏，所以基射电压分别为 0.70 伏和 0.58 伏",s);
});

staticFig("active-slope","有源负载的直流压降与小信号电阻","两种负载在工作点 Q 的压降都是 2 V，电流都是 1 mA。把电压提高 1 V，对照两幅图上的电流变化。变化越小，曲线就越平缓，斜率的倒数即小信号电阻也越大。",()=>{
 function branch(active){
  const p=plot(249,155,[0,4],[0,2.25],[0,1,2,3,4],[0,1,2],"V",active?"有源负载在工作点附近斜率很小":"两千欧电阻的电流和电压成正比");
  const f=x=>1+(x-2)/50;
  if(active){
   p.curve(x=>f(x)*(1-exp(-x/.073))/(1-exp(-2/.073)),A);
  }else p.curve(x=>x/2,B);
  p.seg(2,0,2,1,C,1.4,true);p.dot(2,1,C,3.5);p.text(2,1.34,"Q",K);
  return p.end();
 }
 return figurePanels(["电阻负载 · mA",branch(false),"2 kΩ 电阻的电流与电压成正比。电压升高 1 V，电流增加 0.5 mA。"],["有源负载 · mA",branch(true),"若 $r_o=50\\,\\mathrm{k\\Omega}$，电压升高 1 V，电流仅增加约 0.02 mA。"]);
});

staticFig("mirror-output","负载电阻与电流镜的输出电压","参考管固定了 Q₂ 的基极电位。当负载电阻变小时，负载压降减小，留给输出管的集射电压 $V_{CE2}$ 增大。把放大区内的输出管等效为理想电流源 $I_0$ 并联电阻 $r_o$，就能看出 $V_{CE2}$ 增大导致电流额外增加的原因。",()=>{
 function view(model){
  let s=rail(131,24,"+5 V")+vR(131,24,87,"负载",K,-14)+node(131,87);
  s+=term(213,87,"输出",A)+wire(131,87,209,87);
  if(model){
   s+=wire(131,87,65,87,65,101)+wire(131,87,169,87);
   s+=sourceI(65,101,177,"I₀",B,-21)+vR(169,87,177,"rₒ",A,12);
   s+=wire(65,177,169,177)+gnd(131,177)+node(131,177);
  }else{
   s+=wire(131,87,131,101)+bjt(131,133,"Q₂",false,false,A);
   s+=wire(31,133,81,133)+term(31,133,"",B)+txt(51,119,"固定电位",B);
   s+=wire(131,165,131,177)+gnd(131,177);
  }
  return svg(242,199,s,model?"并联电阻使输出电压增大时的电流也增大":"输出晶体管的集电极经负载接正电源，发射极接地");
 }
 return figurePanels(
  ["电流镜的输出支路",view(false),"输出端对地电压就是输出管的集射电压 $V_{CE2}$。"],
  ["放大区内的线性近似",view(true),"$I_0$ 是直线在零电压处的截距。$V_{CE2}$ 每增加 $\\Delta V$，电流增加 $\\Delta V/r_o$。"]
 );
});
