"use strict";
staticFig("stage-map","沿信号路径找输入级、增益级和输出级","沿横向箭头看，差分级提取两个输入的电压差，中间级放大电压，输出级驱动负载。下方的电流镜向各级提供偏置电流。计算交流增益时，只沿信号经过的路径相乘。",w=>{
 let s=block(22,55,116,63,"差分输入",A)+block(180,55,114,63,"电压增益",B)+block(336,55,116,63,"输出缓冲",A)+block(157,182,160,47,"参考源与电流镜",C);
 s+=arrow(138,87,180,87,K)+arrow(294,87,336,87,K)+txt(78,37,"比较两端电压",A)+txt(237,37,"CE / 达林顿",B)+txt(394,37,"CC",A);
 s+=line(237,183,237,151,C,1.7)+line(80,151,394,151,C,1.7)+node(237,151,C);
 for(const x of [80,237,394])s+=arrow(x,151,x,118,C);
 return schematic(474,244,"运放中的信号与直流偏置路径",s)
});
define("loading-chain",10,"级间负载对两级放大器总增益的影响","第一级空载增益为 −40，输出电阻为 10 kΩ。第二级空载增益为 −10，输出电阻为 2 kΩ。输入从第一级端口算起。先改变第二级输入电阻，再改变末端负载，观察两次分压各损失了多少增益。",[rg("第二级输入电阻",1,100,1,10," kΩ"),rg("末端负载",1,50,1,8," kΩ")],(w,a,b)=>{
 const s=block(12,58,99,47,"−40 Vᵢ",A)+hR(111,208,82,"10 kΩ")+vR(208,82,173,fmt(a)+" kΩ",C,-12)+gnd(208,173)+node(208,82)+arrow(208,82,249,82,B)+block(249,58,81,47,"−10 V₂",B)+hR(330,429,82,"2 kΩ")+vR(429,82,173,fmt(b)+" kΩ",C,-12)+gnd(429,173)+term(429,82,"Vₒ",K,0,-27)+txt(221,63,"V₂",B);
 return schematic(471,202,"级间分压和输出分压",s)+readout(`两级空载增益相乘为 400。级间分压和负载分压后，总增益为 400 × ${fmt(a/(a+10),3)} × ${fmt(b/(b+2),3)} ≈ <b>${fmt(400*a*b/((a+10)*(b+2)))} V/V</b>。`)
});
// Transistor-level drawings keep the node labels and stage boundaries of Week 10.
// On small screens, choosing a stage zooms to the corresponding part of the full circuit.
function fullCircuit(w,W,H,name,s,part){
 let x=0,width=W;
 if(part){
  const [left,right,c,start,end]=part;
  s=box(left,48,right-left,H-96,c,.085,8)+s;
  // Crop between complete component labels when isolating a stage on a narrow screen.
  if(w<630 && start!=null){x=start;width=end-start}
 }
 return schematic(W,H,name,s,840).replace('viewBox="0 0 '+W+' '+H+'"','viewBox="'+x+' 0 '+width+' '+H+'"')
}
function tripleNetwork(w,k=0){
 const W=800,H=466;
 let s=wire(43,36,732,36)+rail(379,36,"+10 V",B)+wire(43,425,732,425)+rail(379,425,"−10 V",B,true);
 for(const x of [145,275,427,622])s+=node(x,36);
 for(const x of [210,622])s+=node(x,425);
 // Q7, Q8 and Q9 set the tail and level-shifter currents.
 s+=vR(43,36,267,"19.3 kΩ",K)+wire(43,267,43,291)+bjt(43,323,"Q₇",false,true,C)+wire(43,355,43,425)+wire(43,267,111,267,111,323)+node(43,267)+node(111,267)+node(111,323)+wire(93,323,160,323)+wire(111,267,111,251,204,251)+`<path d="M204 251a6 6 0 0 1 12 0" stroke="${K}" stroke-width="1.7" fill="none"/>`+wire(216,251,285,251,285,323,572,323);
 s+=bjt(210,323,"Q₈",false,false,C)+vR(210,355,425,"59.6 Ω",K)+bjt(622,323,"Q₉",false,false,C)+vR(622,355,425,"59.6 Ω");
 s+=txt(26,124,"R₁",D)+txt(189,396,"R₂",D)+txt(601,396,"R₃",D);
 // Two matched NPN devices feeding the Darlington stage.
 s+=bjt(145,187,"Q₁",false,false,A)+bjt(275,187,"Q₂",false,true,A)+wire(145,219,145,235,275,235,275,219)+node(210,235)+wire(210,235,210,291)+term(95,187,"v₁",A)+term(325,187,"v₂",A);
 for(const x of [145,275])s+=vR(x,36,131,"20 kΩ",K)+wire(x,131,x,155);
 s+=node(275,131)+wire(275,131,343,131)+txt(309,119,"Vₒ₂",A)+arrow(225,259,225,284,C)+txt(240,278,"Iǫ",C);
 // Direct-coupled Darlington, with Q4 emitter AC bypassed.
 s+=bjt(393,131,"Q₃",false,false,B)+bjt(462,205,"Q₄",false,false,B)+wire(393,163,393,205,412,205)+wire(393,99,393,97,462,97,462,173)+vR(427,36,97,"5 kΩ")+node(427,97);
 s+=wire(462,97,572,97)+node(462,97)+txt(520,84,"Vₒ₃",B)+vR(462,237,290,"11.5 kΩ",K,-12)+gnd(462,290)+wire(462,237,523,237)+node(462,237)+vCap(523,237,290,"Cᴇ",B)+gnd(523,290)+txt(406,243,"R₄",D)+txt(405,69,"R₅",D);
 // Q5, R6 and Q9 shift the DC level. Q6 drives R7.
 s+=bjt(622,97,"Q₅",false,false,A)+wire(622,36,622,65)+vR(622,129,211,"16.5 kΩ",K,-12)+wire(622,211,622,291)+node(622,211)+wire(622,211,682,211)+txt(649,172,"R₆",D);
 s+=bjt(732,211,"Q₆",false,false,A)+wire(732,36,732,179)+wire(732,243,732,269)+vR(732,269,425,"5 kΩ",K,-12)+term(732,269,"vₒ",A,28,4)+txt(754,350,"R₇",D);
 if(k===1)s+=arrow(24,152,24,236,C)+arrow(185,380,185,416,C)+arrow(597,380,597,416,C);
 if(k===2)s+=txt(196,175,"0.2 mA",A)+txt(309,149,"6 V",A);
 if(k===3)s+=txt(519,119,"8 V",B)+txt(512,225,"4.6 V",B);
 if(k===4)s+=txt(650,231,"0.7 V",A)+txt(750,291,"≈ 0 V",A);
 return fullCircuit(w,W,H,"九管三级放大器完整电路",s,[null,[12,683,C],[76,345,A,0,350],[337,559,B,201,561],[551,791,A,497,800]][k])
}
define("three-stage",10,"九管三级放大器","先选“偏置”，找到下方共用基极的 Q₇、Q₈、Q₉。再沿交流信号经过的路径，依次选择差分输入级、达林顿增益级和输出级。比较每一级的直流电位，看看输出级怎样把电平移回 0 V。",[opt("分级",["全图","偏置","差分输入","达林顿","输出级"])],(w,k)=>tripleNetwork(w,k)+readout(["两条电源轨分别为 +10 V 和 −10 V。先沿橙色支路求出参考电流。","Q₇ 建立 1 mA 的参考电流。Q₈ 和 Q₉ 各接一只 59.6 Ω 的发射极电阻，形成两路 Widlar 电流源，每路约 0.4 mA。","Q₁、Q₂ 平分 0.4 mA 尾电流，每只 20 kΩ 电阻的压降为 4 V，所以 Q₃ 基极电位为 6 V。","从 Q₃ 的基极到 Q₄ 的发射极经过两个 BE 结，电位从 6 V 降到 4.6 V。R₄ 中约有 0.4 mA 电流，R₅ 上约有 2 V 压降，第二级输出为 8 V。","Q₅ 的 BE 结和 R₆ 分别降压 0.7 V 和 6.6 V，所以 Q₆ 基极电位约为 8 − 0.7 − 6.6 = 0.7 V。再减去 Q₆ 的基射压降，静态输出就回到约 0 V。"][k]));
define("chain-signs",10,"三级放大器各级输出的振幅与相位","输入为正弦波，三级的电压增益依次为 +75.8、−38.5 和约 +1。三行共用同一条相位轴，第一行的纵轴范围是 ±16 mV，后两行是 ±0.64 V。移动竖线，比较同一时刻各级交流电压的正负。再调高输入峰值，观察各级输出的振幅怎样变化。",[rg("输入差模峰值",.01,.2,.01,.1," mV"),goPhase()],(w,d,z)=>{
 const a=75.8*d,b=-38.5*a/1000,u=z/360;
 let s="";
 for(const [i,t,v,c,unit] of [[0,"差分级右端",a,A,"mV"],[1,"共射增益级",b,B,"V"],[2,"输出跟随级",b,C,"V"]]){
  const y=49+95*i,limit=i ? 0.64 : 16;
  const f=x=>y-35*v/limit*sin(x*TAU),value=v*sin(TAU*u);
  s+=txt(7,y-18,t,c,"start",14)+txt(7,y+4,fmt(value,3)+" "+unit,K,"start",14)+txt(7,y+25,"峰值 "+fmt(abs(v),3)+" "+unit,D,"start",12);
  for(const k of [-1,1])s+=line(142,y-35*k,426,y-35*k,G)+txt(135,y-35*k+4,fmt(k*limit),D,"end",12);
  s+=txt(135,y+4,"0",D,"end",12);
  for(const x of [0,.5,1])s+=line(142+284*x,y-37,142+284*x,y+37,G);
  s+=line(142,y,426,y,"var(--axis)")+poly(dots(0,1,120).map(x=>[142+x*284,f(x)]),c,2.4)+line(142+284*u,y-37,142+284*u,y+37,D,1.3,true)+dot(142+284*u,f(u),c,3.7);
 }
 for(const a of [0,90,180,270,360])s+=txt(142+284*a/360,298,a+"°",D);
 return schematic(448,310,"输入每转一圈，第二级输出与第一级反相，第三级跟随第二级",s)+readout(`当前差模输入为 ${fmt(d*sin(TAU*u),3)} mV。末级的峰值约为 ${fmt(d)} mV × 75.8 × 38.5 ≈ <b>${fmt(abs(b),3)} V</b>。`)
});

function fiveNetwork(w,k=0){
 const W=821,H=478;
 let s=rail(390,32,"+15 V",B)+wire(48,32,745,32)+wire(48,433,745,433)+rail(390,433,"−15 V",B,true);
 for(const x of [244,484,607])s+=node(x,32);
 for(const x of [158,330,484,607])s+=node(x,433);
 // PNP mirror Q1, Q2 (Widlar) and Q9. The bridge crosses Q7's collector lead.
 s+=bjt(48,108,"Q₁",true,true,C)+wire(48,32,48,76)+wire(48,140,48,165,110,165,110,108)+node(48,165)+node(110,108)+vR(48,165,433,"45 kΩ");
 s+=wire(98,108,194,108)+bjt(244,108,"Q₂",true,false,C)+vR(244,32,76,"Rᴇ");
 s+=node(110,153)+wire(110,153,238,153)+`<path d="M238 153a6 6 0 0 1 12 0" stroke="${K}" stroke-width="1.7" fill="none"/>`+wire(250,153,478,153)+`<path d="M478 153a6 6 0 0 1 12 0" stroke="${K}" stroke-width="1.7" fill="none"/>`+wire(490,153,531,153,531,108,557,108);
 s+=bjt(607,108,"Q₉",true,false,C)+wire(607,32,607,76);
 // PNP input pair and low-side mirror.
 s+=wire(244,140,244,172)+wire(158,172,330,172)+node(244,172)+wire(158,172,158,189)+wire(330,172,330,189)+bjt(158,221,"Q₃",true,false,A)+bjt(330,221,"Q₄",true,true,A)+term(108,221,"v₁",A)+term(380,221,"v₂",A);
 s+=wire(158,253,158,328)+wire(330,253,330,328)+bjt(158,360,"Q₅",false,true,A)+bjt(330,360,"Q₆",false,false,A)+wire(158,392,158,433)+wire(330,392,330,433);
 s+=wire(158,291,244,291,244,360)+wire(208,360,280,360)+node(244,360)+node(158,291);
 // Q7 follower, Q8 gain stage and Q10 output follower.
 s+=wire(330,282,434,282)+node(330,282)+bjt(484,282,"Q₇",false,false,B)+wire(484,32,484,250)+wire(484,314,484,338,557,338)+node(484,338)+vR(484,338,433,"50 kΩ",K,-12);
 s+=bjt(607,338,"Q₈",false,false,B)+wire(607,140,607,306)+wire(607,370,607,433)+wire(607,217,695,217)+node(607,217);
 s+=bjt(745,217,"Q₁₀",false,false,A)+wire(745,32,745,185)+wire(745,249,745,282)+vR(745,282,433,"5 kΩ",K,-12)+term(745,282,"vₒ",A,32,4);
 const flows=[[48,"I₁",.653],[244,"I₂",.1],[484,"I₄",.012],[607,"I₅",.653],[745,"I₇",3]];
 for(const [x,t,i] of flows){const u=x+(x===244?38:17);s+=arrow(u,47,u,89,k===1?C:D,k===1?2.3:1.6)+txt(u+7,71,k===1?fmt(i,3):t,k===1?C:K,"start")}
 s+=arrow(625,236,625,284,B)+txt(642,264,"I₆",B)+arrow(314,274,314,314,A)+txt(297,299,"I₃",A);
 return fullCircuit(w,W,H,"五级十管放大器与正电源各支路",s,[null,null,[85,404,A,46,425],[411,535,B,278,561],[548,667,C,419,694],[676,806,A,530,821]][k])
}
define("five-stage",10,"十管五级放大器","电源为 ±15 V，导线上的拱桥表示交叉处没有电气连接。选“电源电流”，沿上方电源线数一数有几条支路取电。再沿信号路径从差分级看到末级 Q₁₀，比较两条路径经过的晶体管。",[opt("观察对象",["全图","电源电流","差分级","Q₇","Q₈、Q₉","Q₁₀"])],(w,k)=>fiveNetwork(w,k)+readout(["PNP 管 Q₁、Q₂、Q₉ 共用基极。Q₁ 建立参考电流，Q₂ 给差分级供电，Q₉ 是 Q₈ 的有源负载。","橙色数值的单位是 mA。直接从正电源取电的五条支路合计 0.653 + 0.1 + 0.012 + 0.653 + 3 ≈ 4.42 mA。","Q₃ 和 Q₄ 组成 PNP 差分对。下方的 NPN 电流镜 Q₅、Q₆ 把两侧的电流变化合并到右侧输出。","Q₇ 是射极跟随器，它的发射极负载是 50 kΩ 电阻与 Q₈ 输入电阻的并联值。","Q₈ 反相放大，Q₉ 提供直流偏置和高阻负载。I₅ 在这里分成两路，一路流入 Q₈ 的集电极，一路流入 Q₁₀ 的基极。","Q₁₀ 降低了整机输出电阻。静态输出为零时，接至 −15 V 的 5 kΩ 电阻两端有 15 V 压差，流过它的电流是 3 mA。"][k]));

define("op-core",11,"运放的内部结构、符号与等效电路","在电路符号中，“+”标出同相输入端，“−”标出反相输入端。切换到等效电路，受控电压源放大的是两端的电压差 $v_{id}=v_p-v_n$。只有内部结构图画出了电源引脚。",[opt("观察层次",["内部功能","电路符号","小信号等效"])],(w,k)=>{
 let s="";
 if(k===0){
  s=poly([[98,22],[413,142],[98,262],[98,22]],B,2)+wire(33,111,123,111)+wire(33,174,123,174)+term(33,111,"vₙ",C)+term(33,174,"vₚ",A)+txt(110,99,"−",C)+txt(110,196,"+",A);
  s+=block(123,95,67,95,"差分",A)+arrow(190,142,212,142,B)+block(212,109,68,66,"增益",B)+arrow(280,142,296,142,B)+block(296,123,55,38,"缓冲",A)+wire(351,142,445,142)+term(445,142,"vₒ",A)+line(226,71,226,34,C,1.8)+line(226,213,226,252,C,1.8)+rail(226,34,"V⁺",C)+rail(226,252,"V⁻",C,true);
  return schematic(471,282,"差分输入、电压增益和缓冲输出组成运放",s)
 }
 if(k===1)s=op(169,110,"",false,B)+wire(89,92,169,92)+wire(89,128,169,128)+wire(249,110,363,110)+term(89,92,"反相 vₙ",C)+term(89,128,"同相 vₚ",A,0,22)+term(363,110,"vₒ",B);
 else s=term(35,49,"vₙ",C)+term(35,153,"vₚ",A)+wire(35,49,102,49)+wire(35,153,102,153)+vR(102,49,153,"Rᵢ",A,-12)+txt(120,66,"−")+txt(124,103,"vᵢᴅ",B)+txt(120,146,"+")+controlledV(264,49,167,"Aₒʟ vᵢᴅ",-28)+gnd(264,167)+hR(264,411,49,"Rₒ")+term(411,49,"vₒ",B)+txt(231,213,"vᵢᴅ = vₚ − vₙ",K);
 return schematic(447,229,k===1?"运放的正负输入端和输出端":"输入电阻、受控电压源与串联输出电阻",s)
});
staticFig("op-substitute","同相放大器与运放等效模型","信号源内阻 Rɡ、分压电阻 R₁、R₂ 和负载 Rʟ 在两幅图中的接法相同。第二幅图把三角形内的运放换成输入电阻 Rᵢ、受控电压源和输出电阻 Rₒ。",w=>{
 const supply=voltage(45,49,175,"vɡ",A,-20,true)+gnd(45,175)+hR(45,131,49,"Rɡ")+term(131,49,"vₚ",A);
 function external(y){
  return vR(324,y,126,"R₂",C)+vR(324,126,190,"R₁",C)+gnd(324,190)+node(324,126,C)+vR(409,y,190,"Rʟ")+gnd(409,190)+wire(324,y,409,y)+node(324,y)+term(409,y,"vₒ",B);
 }
 const a=supply+wire(131,49,175,49)+op(175,67,"",true,B)+wire(175,85,131,85,131,126,324,126)+term(131,126,"vₙ",C,-16,4)+wire(255,67,324,67)+external(67);
 const b=supply+vR(131,49,126,"Rᵢ",A,-13)+wire(131,126,324,126)+term(131,126,"vₙ",C,-16,4)+controlledV(229,49,100,"",-23)+gnd(229,100)+txt(207,80,"Aₒʟ vᵢᴅ",B,"end")+hR(229,324,49,"Rₒ")+external(49)+txt(180,170,"vᵢᴅ = vₚ − vₙ",B);
 return schematic(460,215,"同相放大器的原电路与反馈电阻分压器",a)+schematic(460,215,"输入电阻跨接在同相端与反相端之间，输出电阻与受控源串联",b)
});
define("virtual",11,"开环增益与输出饱和对虚短的影响","这个同相放大器将输出电压的十分之一送回反相端。先增大开环增益，观察两输入端的压差。再把输入调到 1.5 V，看看输出达到 10 V 的上限后，反相端电压还能否跟上输入。",[rg("开环增益",1,6,.1,3,x=>fmt(pow10(x),0)),rg("输入",-1.5,1.5,.05,.75," V")],(w,l,x)=>{
 const a=pow10(l),f=t=>a*t/(1+.1*a),g=t=>min(10,max(-10,f(t))),v=g(x);
 const p=plot(w,189,[-1.5,1.5],[-16,16],[-1.5,-1,0,1,1.5],[-15,-10,0,10,15],"V","同相输入与带输出限幅的响应（V）");
 p.curve(t=>10*t,B,1.6,true);p.curve(g,A,2.5);p.dot(x,v,C,4);
 return nonInvCircuit({a:"A",r:"1 kΩ",rf:"9 kΩ",in:"vₚ",mid:"vₙ"})+legend(["实际输出 V",A],["无限增益且不限幅",B,true])+p.end()+readout(`vₚ = ${fmt(x)} V　vₙ = ${fmt(.1*v,6)} V　两输入端压差 <b>${eng(x-.1*v,"V",3)}</b><br>实际输出 ${fmt(v,4)} V　${abs(f(x))>10?"输出已饱和。反馈电路仍把输出的十分之一送回反相端，但输出无法继续变化来减小压差，虚短近似不再成立。":"运放工作在线性区。开环增益越大，两输入端的电压越接近。"}`)
});
function invCircuit(o={}){
 const x=200,y=126,r=o.r||"R₁",rf=o.rf||"Rꜰ",m=140;
 let s=op(x,y,"",false,B)+wire(m,y-18,x,y-18)+node(m,y-18)+wire(m,y-18,m,41)+wire(x+80,y,386,y)+wire(344,41,344,y)+node(344,y)+term(386,y,o.out||"vₒ",A);
 if(o.plusRes)s+=wire(x,y+18,165,y+18)+vR(165,y+18,226,o.plusRes,A,-13)+gnd(165,226);
 else s+=wire(x,y+18,165,y+18,165,178)+gnd(165,178);
 const el=(type,a,b,y,t,c)=>type==="cap"?hCap(a,b,y,t,c):type==="diode"?diode(a,b,y,t,c):hR(a,b,y,t,c);
 if(o.input==="current"){
  s+=wire(43,y-18,m,y-18)+sourceI(43,221,y-18,"iₛ",A,-18)+vR(95,y-18,221,"Rₛ",K,-12)+node(95,y-18)+wire(43,221,95,221)+gnd(66,221)
 }else s+=term(31,y-18,o.in||"vᵢ",A)+el(o.input,31,m,y-18,r,A);
 if(o.feedback==="parallel")s+=wire(140,41,140,78)+wire(344,41,344,78)+hR(140,344,78,rf,C)+hCap(140,344,41,o.cap||"C",B)+node(140,78)+node(344,78);
 else s+=el(o.feedback,m,344,41,rf,C);
 if(o.rl)s+=vR(386,126,226,o.rl,K,12)+gnd(386,226);
 s+=txt(151,95,o.n||"0 V",D);
 return schematic(o.rl?477:417,o.rl||o.plusRes||o.input==="current"?254:210,"反相接法的输入与反馈元件",s)
}
function followerCircuit(rl="Rʟ"){
 const s=op(177,98,"",true,B)+wire(41,80,177,80)+term(41,80,"vᵢ",A)+wire(177,116,122,116,122,166,310,166,310,98)+wire(257,98,387,98)+node(310,98)+term(387,98,"vₒ",A)+vR(387,98,206,rl)+gnd(387,206);
 return schematic(466,233,"电压跟随器及负载",s)
}
define("op-basic",11,"同相、反相与跟随电路的输出电流","外接负载为 2 kΩ。把流出运放的电流记为正，流入的记为负。把输入电压从正值调到负值，观察电流方向的变化。切换三种接法，对照读数，看哪种接法下运放的总输出电流等于负载电流。",[opt("接法",["同相","跟随","反相"]),rg("输入",-1,1,.05,.4," V"),whenMode([0,2],rg("反馈电阻",1,10,.5,4," kΩ"))],(w,k,x,r)=>{
 const v=[1+r,1,-r][k]*x,n=k===2?0:x,il=v/2,ifb=k===1?0:(v-n)/r;
 const s=[nonInvCircuit({r:"1 kΩ",rf:fmt(r)+" kΩ",rl:"2 kΩ",mid:"vₙ"}),followerCircuit("2 kΩ"),invCircuit({r:"1 kΩ",rf:fmt(r)+" kΩ",rl:"2 kΩ"})][k];
 return s+readout(`反相端 vₙ = ${fmt(n)} V　输出 vₒ = <b>${fmt(v)} V</b><br>负载 ${fmt(il,3)} mA + 反馈 ${fmt(ifb,3)} mA = 运放总输出 <b>${fmt(il+ifb,3)} mA</b>。${k===1?"电压跟随器直接回接反相端，反馈支路电流为零。":""}`)
});
function sumCircuit(r=["R₁","R₂","R₃"],rf="Rꜰ"){
 let s=op(232,134,"",false,B)+wire(232,152,211,152,211,201)+gnd(211,201)+wire(312,134,430,134)+term(430,134,"vₒ",A)+wire(377,134,377,36)+node(377,134)+hR(166,377,36,rf,C)+wire(166,36,166,206)+wire(166,116,232,116)+node(166,116)+txt(191,102,"0 V");
 for(const [i,y] of [76,141,206].entries())s+=term(31,y,"v"+(i+1),A)+hR(31,166,y,r[i],A)+arrow(113,y-13,150,y-13,B)+(i<2?node(166,y):"");
 return schematic(455,232,"三个输入电阻在反相虚地汇流",s)
}
define("sum-op",11,"反相求和电路的支路电流与权重","反相端是虚地，输入电压除以各自的电阻就得到三路电流。它们的代数和流过 20 kΩ 的反馈电阻。把三个输入调成同一个值，比较 10、20、40 kΩ 的输入电阻各自对输出的影响。",[1,2,3].map((n,i)=>rg("输入 "+n,-2,2,.1,[1,-.5,1][i]," V")),(w,a,b,c)=>{
 const v=[-2*a,-b,-.5*c];
 return sumCircuit(["10 kΩ","20 kΩ","40 kΩ"],"20 kΩ")+readout(`各路输入分别乘以权重再相加，输出 vₒ = ${v.map(x=>x<0?"("+fmt(x)+")":fmt(x)).join(" + ")} = <b>${fmt(v.reduce((p,z)=>p+z))} V</b>。`)
});
function subCircuit(o={}){
 let s=op(212,139,"",false,B)+wire(292,139,416,139)+term(416,139,"vₒ",A)+wire(357,139,357,40)+node(357,139)+hR(142,357,40,o.rf||"R₂",C)+wire(142,40,142,121,212,121)+node(142,121)+hR(32,142,121,o.r||"R₁",A)+term(32,121,o.in1||"v₁",A);
 s+=hR(32,142,193,o.r3||"R₃",B)+term(32,193,o.in2||"v₂",B)+wire(142,193,142,157,212,157)+vR(142,193,262,o.r4||"R₄",B)+node(142,193)+gnd(142,262);
 s+=txt(185,106,"vₙ",C)+txt(185,177,"vₚ",B);
 return schematic(443,288,"四电阻差动放大器",s)
}
define("difference-op",11,"差动放大器的电阻匹配与共模抑制","选“同为 1 V”时，两路输入的电压差为零。此时 $R_4=40\\,\\mathrm{k\\Omega}$ 使 $R_4/R_3=R_2/R_1$，输出也为零。调大或调小 $R_4$，看看电阻比失配后，同样的共模输入会产生多大的输出电压。",[opt("输入",["v₁ = 1，v₂ = 1.05","同为 1 V","只保留 v₁","只保留 v₂"]),rg("R₄",30,50,.5,40," kΩ")],(w,k,r)=>{
 const a=k===3?0:1,b=[1.05,1,0,1.05][k],v=b*r/(10+r);
 return subCircuit({r:"10 kΩ",rf:"40 kΩ",r3:"10 kΩ",r4:fmt(r)+" kΩ"})+readout(`vₚ = vₙ = ${fmt(v,4)} V　vₒ = ${fmt(-4*a)} V + ${fmt(5*v,4)} V = <b>${fmt(5*v-4*a,4)} V</b>`)
});
define("calculus-op",11,"积分器与微分器的电路及输出波形","上图是输入电压，下图是输出电压，一个周期为 4 ms。移动竖线，观察同一时刻的两个读数。积分器的输出从 0 V 开始，等于蓝色正面积与橙色负面积之和除以 −RC。微分器的输出等于橙色切线的斜率乘以 −RC。",[opt("电路",["方波积分","三角波微分","正弦积分","正弦微分"]),rg("时间常数 RC",.5,2,.1,1," ms"),rg("观察时刻 t",0,4,.05,1," ms",true)],(w,k,r,t)=>{
 const diff=k%2,sine=k>=2;
 const vin=x=>sine?sin(PI*x/2):diff?1-abs(x-2):x<2?1:-1;
 const slope=x=>sine?PI/2*cos(PI*x/2):x<2?1:-1;
 const area=x=>sine?(1-cos(PI*x/2))*2/PI:2-abs(x-2);
 const vo=x=>diff?-r*slope(x):-area(x)/r;
 const xt=[0,1,2,3,4],ticks=diff?[-3,-2,-1,0,1,2,3]:[-4,-3,-2,-1,0];
 const input=plot(w,152,[0,4],[-1.4,1.4],xt,[-1,0,1],"ms",diff?"输入电压及所选时刻的切线":"输入电压与从零时刻到所选时刻的有符号面积");
 const output=plot(w,174,[0,4],diff?[-3.45,3.45]:[-4.35,.35],xt,ticks,"ms","反相运算后的输出电压");
 let note;
 const corner=k===1&&t%2===0;
 if(diff){
  if(corner){
   const left=t===2?1:-1;
   note=`拐点处没有唯一的斜率。拐点前后，斜率从 ${fmt(left)} V/ms 变为 ${fmt(-left)} V/ms，输出由 ${fmt(-r*left)} V 跳到 ${fmt(r*left)} V。`;
  }else{
   note=`输入斜率为 ${fmt(slope(t),3)} V/ms。输出电压 = −${fmt(r)} ms × (${fmt(slope(t),3)} V/ms) ≈ <b>${fmt(vo(t),3)} V</b>。`;
  }
 }else{
  // Split at the zero crossing so the two signed contributions stay visible.
  for(const [lo,hi,sign] of [[0,min(t,2),1],[2,t,-1]]){
   if(hi<=lo)continue;
   const points=dots(lo,hi,64).map(x=>input.F(x,sine?vin(x):sign));
   input.add(`<g opacity=".24">`+poly([input.F(lo,0),...points,input.F(hi,0)],"none",0,false,sign>0?B:C)+"</g>");
  }
  const sum=t>2?`${fmt(area(2),4)} − ${fmt(area(2)-area(t),4)} ≈ `:"";
  note=`输入的有符号面积为 ${sum}${fmt(area(t),3)} V·ms。输出从 0 V 开始，当前电压 = ${fmt(area(t),3)} V·ms ÷ (−${fmt(r)} ms) ≈ <b>${fmt(vo(t),3)} V</b>。`;
 }
 if(k===0)input.path([[0,1],[2,1],[2,-1],[4,-1]],B);
 else input.curve(vin,B);
 if(diff&&!corner){
  const lo=max(0,t-.48),hi=min(4,t+.48),tangent=x=>vin(t)+slope(t)*(x-t);
  input.seg(lo,tangent(lo),hi,tangent(hi),C,3);
  input.dot(t,vin(t),C);
 }
 if(k===1){
  output.seg(0,-r,2,-r,A,2.4);output.seg(2,r,4,r,A,2.4);
  output.seg(2,-r,2,r,A,1.6,true);
 }else output.curve(vo,A);
 input.seg(t,-1.4,t,1.4,D,1.3,true);
 output.seg(t,diff?-3.45:-4.35,t,diff?3.45:.35,D,1.3,true);
 if(corner){output.dot(t,-r,A,3,true);output.dot(t,r,A,3,true)}
 else output.dot(t,vo(t),A,3.5);
 const key=diff?legend(["输入电压 (V)",B],["切线",C]):legend(["输入电压 (V)",B],["负面积",C]);
 return invCircuit(diff?{input:"cap",r:"C₁",rf:"R₂"}:{r:"R₁",feedback:"cap",rf:"C₂"})+key+input.end()+legend(["输出电压 (V)",A])+output.end()+readout(note)
});
define("nonlinear-op",11,"对数与指数运算电路的输入输出曲线","二极管在反馈支路时，电路对输入取对数。在输入支路时，电路按指数规律放大。横轴是输入电压，纵轴是输出电压，单位都是 V。图中取 $R=10\\,\\mathrm{k\\Omega}$、$I_S=1\\,\\mathrm{pA}$、$V_T=26\\,\\mathrm{mV}$，理想因子为 1。",[opt("电路",["对数","指数"]),rg("输入",.01,.5,.005,.35," V")],(w,k,x)=>{
 const f=v=>k?-1e-8*Math.expm1(v/.026):-.026*Math.log1p(v/1e-8),p=plot(w,178,[0,.5],k?[-2.4,.1]:[-.51,.04],[0,.1,.2,.3,.4,.5],k?[-2,-1,0]:[-.5,-.25,0],"V","非线性运算的输出电压与输入电压");
 p.curve(f,A,2.3,false,0,.5,700);probe(p,x,f(x));
 return invCircuit(k?{input:"diode",r:"D",rf:"10 kΩ"}:{r:"10 kΩ",feedback:"diode",rf:"D"})+p.end()+readout(`输入 ${fmt(x,3)} V　输出 <b>${eng(f(x),"V",3)}</b>。${k?"当正向电流远大于 1 pA 时，输入电压每增加约 60 mV，电流就约为原来的十倍。":"对数电路中，输入越大，输出曲线越平缓。"}`)
});

function vToICircuit(){
 let s=op(202,113,"",false,B)+hR(32,134,95,"R₁",A)+wire(134,95,202,95)+term(32,95,"vᵢ",A)+wire(134,95,134,32)+node(134,95)+hR(134,357,32,"Rꜰ",C)+wire(357,32,357,113,282,113)+node(357,113);
 s+=wire(357,113,411,113)+term(411,113,"vₒ",B)+vR(357,113,196,"R₃",K)+wire(202,131,154,131,154,196,357,196)+node(357,196)+node(154,196)+vR(154,196,272,"R₂",A)+gnd(154,272)+vR(357,196,272,"Zʟ",B)+gnd(357,272)+txt(319,185,"vʟ",B)+arrow(398,206,398,259,B)+txt(413,240,"iʟ",B);
 return schematic(444,300,"带接地负载的电压转电流电路",s)
}
define("convert-op",11,"跨阻放大器与压控恒流源","选“电流转电压”时，输入电流为 2 μA。改变反馈电阻，观察输出电压。选“电压转电流”时，输入为 −1 V，四只固定电阻均为 10 kΩ。假设运放没有饱和，改变负载电阻，比较负载电流和运放输出电压各自怎样变化。",[opt("电路",["电流转电压","电压转电流"],1),whenMode([0],rg("反馈电阻 Rꜰ",1,100,1,100," kΩ")),whenMode([1],rg("负载电阻 Zʟ",1,100,1,10," kΩ"))],(w,k,rf,rl)=>{
 const r=k?rl:rf;
 return (k?vToICircuit():invCircuit({input:"current",rf:fmt(r)+" kΩ"}))+readout(k?`当前负载 Zʟ = ${r} kΩ，负载电流 iʟ = <b>0.1 mA</b>，负载压降 vʟ = ${fmt(.1*r)} V。为维持这个电流，运放需输出 ${fmt(1+.2*r)} V。`:`当前反馈电阻 Rꜰ = ${r} kΩ，输出电压 vₒ = −iₛRꜰ = <b>${fmt(-2*r)} mV</b>。`)
});
define("t-bridge",11,"T 型反馈网络的等效电阻与闭环增益","输入为 50 mV，$R_1=50\\,\\mathrm{k\\Omega}$，$R_2=R_3=400\\,\\mathrm{k\\Omega}$。虚地与节点 x 之间的电流为 1 μA，因此 x 点电位是 −0.4 V。电流从地经 $R_4$ 流向 x，与这 1 μA 一同流过 $R_3$。调小 $R_4$，观察维持虚地所需的输出电压。",[rg("R₄",20,200,.1,38.1," kΩ")],(w,r)=>{
 const s=op(204,192,"",false,B)+term(26,174,"vᵢ",A)+hR(26,125,174,"R₁",A)+wire(125,174,204,174)+node(125,174)+wire(125,174,125,39)+hR(125,255,39,"R₂",C)+hR(255,388,39,"R₃",C)+node(255,39)+txt(255,26,"x",C)+vR(255,39,117,"R₄",C)+gnd(255,117)+wire(388,39,388,192,284,192)+term(388,192,"vₒ",B,26,4)+wire(204,210,163,210,163,231)+gnd(163,231);
 const g=-8*(2+400/r);
 return schematic(441,255,"三电阻 T 形反馈反相放大器",s)+readout(`中点电位 vₓ = −0.4 V　等效反馈电阻 ${eng(-5e4*g)}　闭环增益 <b>${fmt(g,2)}</b>　输出 ${fmt(.05*g,3)} V`)
});
function instrumentCircuit(o={}){
 const rg=o.rg||"Rɢ",rf=o.rf||"R₂",ri=o.ri||"R₃",ro=o.ro||"R₄";
 let s=op(116,74,"1",true,A)+op(116,272,"2",false,A)+op(402,173,"3",false,B)+term(25,56,"v₁",A)+wire(25,56,116,56)+term(25,290,"v₂",A)+wire(25,290,116,290);
 s+=wire(116,92,73,92,73,131)+wire(116,254,73,254,73,215)+vR(73,131,215,rg,C,-13)+node(73,131)+node(73,215);
 for(const [y,yr,yo,i] of [[74,131,155,1],[272,215,191,2]]){
  s+=wire(196,y,248,y)+wire(216,y,216,yr)+hR(73,216,yr,rf,A,i===1?18:-10)+node(216,y)+hR(248,358,y,ri,K)+wire(358,y,358,yo,402,yo)+node(358,yo)+txt(216,i===1?y-11:y+19,i===1?"vₒ₁":"vₒ₂",A)
 }
 s+=wire(358,155,358,106)+hR(358,526,106,ro,B)+wire(526,106,526,173,482,173)+term(526,173,"vₒ",B,24,4)+wire(358,191,358,272)+vR(358,272,327,ro,B)+gnd(358,327);
 return schematic(572,348,"两只高输入电阻放大器和一只差动放大器组成仪表放大器",s)
}
define("instrument",11,"仪表放大器的跨接电阻与差模增益","两路输入分别为 1.000 V 和 1.010 V。调小跨接电阻 $R_G$，观察前级两路输出的差值怎样变化。图中 $R_2=R_3=10\\,\\mathrm{k\\Omega}$、$R_4=20\\,\\mathrm{k\\Omega}$，末级把这个差值再放大两倍。",[rg("Rɢ",.5,10,.5,2," kΩ")],(w,r)=>{
 const g=1+20/r;
 return instrumentCircuit({rg:fmt(r)+" kΩ"})+readout(`前级上支路 vₒ₁ = ${fmt(1-.1/r,4)} V，下支路 vₒ₂ = ${fmt(1.01+.1/r,4)} V<br>总差模增益 ${fmt(2*g,3)}　最终输出 vₒ = <b>${fmt(.02*g,4)} V</b>`)
});
define("analog-computer",11,"用反馈积分器求解一阶微分方程","这个模拟计算电路（analog computer）的输入是 $2\\sin(\\omega t)$，输出 $x$ 满足 $x'+10x=-2\\sin(\\omega t)$。调节初始输出，比较 $t=0$ 和 $t=0.1$ s 时两条曲线的高度差。橙色线段越短，暂态项的绝对值越小。",[rg("输入角频率 ω",2,25,1,10," rad/s"),rg("初始输出",-.2,.2,.02,-.1," V")],(w,b,v)=>{
 const steady=t=>2*(b*cos(b*t)-10*sin(b*t))/(100+b*b);
 const delta=v-steady(0),offset=t=>delta*exp(-10*t),f=t=>steady(t)+offset(t);
 const p=plot(w,190,[0,1.5],[-.23,.23],w<410?[0,.5,1,1.5]:[0,.1,.5,1,1.5],[-.2,-.1,0,.1,.2],"s","模拟计算机的输出电压、稳态响应与两者的差值");
 p.curve(f,A);p.curve(steady,B,1.7,true);
 for(const t of [0,.1]){
  p.seg(t,steady(t),t,f(t),C,2.5);
  p.dot(t,f(t),A,2.8);p.dot(t,steady(t),B,2.8,true);
 }
 const digits=abs(delta)<.005?5:3;
 const note=abs(delta)<1e-9?"初始输出恰好等于稳态响应的起始值，两条曲线从一开始就重合，暂态项为零。":
  `初始偏差为 ${fmt(v)} − ${fmt(steady(0),digits)} ≈ <b>${fmt(delta,digits)} V</b>。经过 0.1 s，偏差约为 <b>${fmt(offset(.1),digits)} V</b>，只剩原来的 36.8%。经过 0.5 s，偏差已小于最初的 1%。`;
 return invCircuit({feedback:"parallel",r:"1 MΩ",rf:"0.1 MΩ",cap:"1 μF"})+legend(["输出 (V)",A],["稳态响应 (V)",B,true],["暂态分量",C])+p.end()+readout(note)
});

define("finite-gain",12,"有限开环增益下的输入压差与输出误差","输入电压为 −0.4 V，$R_1=1\\,\\mathrm{k\\Omega}$。假设运放的输入电阻为无穷大，输出电阻为零。开环增益 A 有限时，运放需要 $v_o/A$ 的输入压差才能维持输出。调小 A 或调大反馈电阻，比较实际输出与理想输出的幅值。",[opt("接法",["反相","同相"]),rg("开环 A",100,20000,100,5000),rg("R₂",1,30,1,22," kΩ")],(w,k,a,r)=>{
 const ideal=(k?r+1:-r)*-.4,v=ideal/(1+(1+r)/a),vn=(k?-.4:0)-v/a,params={r:"1 kΩ",rf:r+" kΩ",in:"vᵢ",mid:"vₙ",n:"vₙ"};
 return (k?nonInvCircuit(params):invCircuit(params))+readout(`vₚ = ${k?"−0.4 V":"0 V"}　vₙ = ${eng(vn,"V",5)}　两输入端压差 ${eng(v/a,"V",3)}<br>理想输出 ${fmt(ideal,4)} V　实际输出 <b>${fmt(v,5)} V</b>　幅值损失 ${fmt((1+r)/(a+1+r)*100,3)}%`)
});
define("finite-r",12,"用测试源测量运放的闭环输入与输出电阻","将测试电压除以流入端口的电流，就能求出该端口的电阻。测反相端时，保留 2 MΩ 的输入电阻和 2 kΩ 的负载。测输出端时，忽略输入电流并移除负载。图中 $R_1=1\\,\\mathrm{k\\Omega}$、$R_2=22\\,\\mathrm{k\\Omega}$，运放的开环输出电阻为 75 Ω。",[opt("测量",["输入节点","输出端口"]),rg("开环 A",100,20000,100,5000)],(w,k,a)=>{
 const h=(1/22000-a/75)/(1/75+1/22000+1/2000),ri=par(2e6,22000/(1-h)),ro=par(75/(1+a/23),23000);
 let s=hR(127,415,35,"R₂",C)+wire(127,35,127,106)+wire(415,35,415,106)+node(127,106)+node(415,106)+controlledV(283,106,222,k?"−Avₙ":"−Avₓ") +gnd(283,222)+hR(283,415,106,"Rₒ",B);
 if(!k)s+=wire(51,106,127,106)+voltage(51,106,222,"vₓ")+gnd(51,222)+arrow(62,95,101,95,A)+txt(82,84,"iₓ",A)+vR(127,106,222,"Rᵢ")+gnd(127,222)+vR(415,106,222,"Rʟ")+gnd(415,222)+txt(435,98,"vₒ",B);
 else s+=vR(127,106,222,"R₁")+gnd(127,222)+txt(109,98,"vₙ",C)+voltage(484,106,222,"vₓ",A,21)+gnd(484,222)+wire(415,106,484,106)+arrow(476,94,428,94,A)+txt(452,83,"iₓ",A);
 return schematic(k?527:469,250,k?"反馈分压与受控源共同决定输出电阻":"测试信号注入反相端，R₂ 将电流送至输出",s)+readout(k?`测试电压经 R₂ 和 R₁ 分压，反相端电位 vₙ = vₓ / 23。接入负反馈后，输出电阻从 75 Ω 降至 <b>${fmt(ro,4)} Ω</b>。`:`反相端的测试电压 vₓ 使输出电压变为 vₒ = ${fmt(h,2)} vₓ。从反相端测得的电阻为 <b>${eng(ri,"Ω",3)}</b>。接回 R₁ 后，从信号源一侧测得的输入电阻为 ${fmt(1000+ri,3)} Ω。`)
});
function rcPulseCircuit(high){
 const c=high?C:A;
 const s=term(29,44,"vᵢ",B)+(high?hCap(29,164,44,"C",c):hR(29,164,44,"R",c))+wire(164,44,222,44)+node(164,44)+term(222,44,"vₒ",c)+(high?vR(164,44,114,"R",c):vCap(164,44,114,"C",c))+gnd(164,114)+txt(75,101,high?"高通":"低通",c);
 return schematic(247,141,high?"高通 RC 取电阻电压":"低通 RC 取电容电压",s)
}
define("pulse-rc",12,"脉冲的上升时间与平顶下垂","输入为 1 V 矩形脉冲。低通滤波（上限 fʜ）会拖慢边沿形成上升时间（rise time），高通滤波（下限 fʟ）会使平顶逐渐下垂（tilt / sag）。选择两级串联时，假设级间有理想缓冲、彼此不加载。",[opt("通路",["低通","高通","两级串联"],2),whenMode([0,2],rg("上限 fʜ",20,500,10,100," kHz")),whenMode([1,2],rg("下限 fʟ",.1,10,.1,2," kHz")),rg("脉宽",10,100,5,50," μs")],(w,k,fh,fl,t)=>{
 const tr=1e3/(TAU*fh),td=1e3/(TAU*fl),step=u=>u<0?0:k===0?1-exp(-u/tr):k===1?exp(-u/td):td/(td-tr)*(exp(-u/td)-exp(-u/tr));
 const p=plot(w,199,[-t*.14,t*1.86],[-1.05,1.14],[0,t/2,t,1.5*t],[-1,-.5,0,.5,1],"μs","脉冲的上升沿、下降沿与平顶下垂");
 p.path([[-t*.14,0],[0,0],[0,1],[t,1],[t,0],[1.86*t,0]],B,1.9,true);
 p.path([[-t*.14,0],[0,0],...dots(0,t,500).map(x=>[x,step(x)]),...dots(t,1.86*t,450).map(x=>[x,step(x)-step(x-t)])],A,2.4);
 return (k===2?'<div class="pair-plot">'+rcPulseCircuit(false)+rcPulseCircuit(true)+'</div>':rcPulseCircuit(k))+legend(["输入 V",B,true],["输出 V",A])+p.end()+readout((k!==1?`单独看低通，时间常数 τᵣ = ${fmt(tr,3)} μs，阶跃从 10% 升到 90% 用 ${fmt(Math.log(9)*tr,3)} μs。`:"")+(k!==0?`高通 τᵈ = ${fmt(td,2)} μs，单独作用时平顶下降 ${fmt(100*(1-exp(-t/td)),2)}%。`:"")+`下降沿前一刻的输出为 <b>${fmt(step(t),4)} V</b>。`)
});
define("step-slew",12,"压摆率对阶跃响应的限制","蓝色虚线表示只受带宽限制时的输出。起初它上升得最快。如果所需的初始斜率超过压摆率（slew rate，SR），实际输出就只能先沿直线以 SR 上升。橙色区域标出这段时间。",[rg("输出阶跃",5,200,5,100," mV"),rg("上截止频率 fʜ",1,20,1,10," MHz"),rg("压摆率 SR",.1,5,.1,1," V/μs")],(w,v,f,sr)=>{
 const tau=1e3/(TAU*f),z=max(0,v/sr-tau),crit=tau*sr,tmax=z+5*tau;
 const p=plot(w,205,[0,tmax],[-v*.07,1.09*v],dots(0,tmax,4).map(x=>[x,fmt(x,1)]),[0,v/2,v],"ns","带宽限制和压摆率限制下的阶跃响应");
 if(z)p.rect(0,z,0,v,C,.1);
 p.curve(t=>v*(1-exp(-t/tau)),B,2,true);
 p.curve(t=>t<z?sr*t:v-(v-sr*z)*exp(-(t-z)/tau),A,2.3);
 if(z)p.dot(z,z*sr,C);
 return legend(["仅带宽限制 mV",B,true],["加入压摆率限制 mV",A])+p.end()+readout(`不触发限速的临界阶跃 ${fmt(crit,3)} mV　当前所需初始斜率 ${fmt(v/tau,3)} V/μs。<b>${z?`前 ${fmt(z,2)} ns 受 SR 限制（匀速上升）`:"全程未超 SR，服从指数响应"}</b>。`)
});
// Compare instantaneous demand with the fixed slew-rate limit. TI Precision Labs, SBOU173 p. 71.
define("sine-slew",12,"正弦输出所需的压摆率与波形失真","蓝虚线是目标正弦，绿实线是只受压摆率 SR 限制的实际输出，横轴以周期 T 为单位。正弦波在过零点变化最快（斜率峰值 $2\\pi f V_m$），橙色区间内目标变化速率超过 SR，输出跟不上而产生压摆率失真（slew-rate limiting）。",[
 studyView("输出波形","过零点的斜率","上图的橙色短线是目标正弦在当前时刻的切线，下图画出同一时刻的斜率绝对值，超过压摆率 SR 虚线的区间标成橙色。点击 $0.25T$（波峰）和 $0.5T$（过零点）对照变化速率。","BV1zx411m7Le",825),
 whenMode([1],{...rg("周期内的时刻 t",0,1,.01,.5,u=>fmt(u)+" T",true),ticks:[0,.25,.5,.75,1]}),
 rg("目标输出峰值",1,15,.5,10," V"),rg("频率",1,100,1,25," kHz"),rg("压摆率 SR",.1,10,.1,1," V/μs")
],(w,detail,t,v,f,sr)=>{
 const req=TAU*f*v/1000,limit=1000*sr/(TAU*v),target=x=>v*sin(TAU*x);
 // x = t/T. The tangent is drawn per cycle, while the derivative readout is in V/μs.
 const slope=x=>req*cos(TAU*x);
 const rate=x=>fmt(x,fmt(abs(x),4)===fmt(sr)?7:4);
 const shade=(p,cycles,low,high)=>{
  if(req<=sr)return;
  const halfWidth=Math.acos(sr/req)/TAU;
  for(let i=0;i<=2*cycles;i++)p.rect(max(0,i/2-halfWidth),min(cycles,i/2+halfWidth),low,high,C,.13);
 };
 if(detail){
  const ticks=[0,.25,.5,.75,1],M=max(req,sr),d=slope(t),value=target(t),over=abs(d)>sr;
  const p=plot(w,148,[0,1],[-1.25*v,1.25*v],ticks,[-v,0,v],"t/T","目标正弦与选中时刻的切线",50);
  const q=plot(w,123,[0,1],[0,1.15*M],ticks,[0,M],"t/T","斜率绝对值超过水平虚线的部分需要更高的压摆率",50);
  shade(p,1,-1.25*v,1.25*v);shade(q,1,0,1.15*M);
  p.curve(target,B);
  p.seg(t,-1.25*v,t,1.25*v,D,1.25,true);
  p.curve(x=>value+TAU*v*cos(TAU*t)*(x-t),C,2.6,false,max(0,t-.082),min(1,t+.082),1);
  p.dot(t,value,C,3.6);
  q.curve(x=>abs(slope(x)),A);q.seg(0,sr,1,sr,K,1.7,true);
  q.seg(t,0,t,abs(d),D,1.25,true);q.dot(t,abs(d),C,3.6);
  const point=t===.25?"波峰":t===.75?"波谷":Number.isInteger(2*t)?"过零点":"所选时刻";
  return legend(["目标电压 (V)",B],["切线",C])+p.end()+legend(["斜率绝对值 (V/μs)",A],["SR",K,true])+q.end()+
   readout(`${point}的电压为 ${fmt(value,2)} V，斜率为 <b>${rate(d)} V/μs</b>。${abs(d)<1e-10?"此刻切线水平，电压变化最慢。":`斜率的绝对值${over?"超过":"未超过"} SR（${fmt(sr)} V/μs）。`}`);
 }
 const n=400,inc=1000*sr/(n*f),samples=range(n).map(i=>target(i/n));
 const advance=(y,i)=>y+max(-inc,min(inc,samples[i%n]-y));
 // A fixed warm-up can leave a spurious DC offset under heavy limiting.
 // The half-cycle map is nondecreasing, so solve y(T/2) = -y(0) by bisection.
 let y=0;
 if(req>sr){
  let lo=-v,hi=v;
  for(let k=0;k<24;k++){
   const start=(lo+hi)/2;
   let end=start;
   for(let j=1;j<=n/2;j++)end=advance(end,j);
   if(end+start>0)hi=start;else lo=start;
  }
  y=(lo+hi)/2;
 }
 const ps=[[0,y]];
 for(let j=1;j<=2*n;j++){y=advance(y,j);ps.push([j/n,y])}
 const p=plot(w,201,[0,2],[-v*1.14,v*1.14],[0,.5,1,1.5,2],[-v,0,v],"t/T","压摆率限幅引起的正弦波形失真");
 shade(p,2,-v*1.14,v*1.14);
 p.curve(target,B,2,true);p.path(ps,A,2.35);
 return legend(["目标电压 (V)",B,true],["限速后 (V)",A])+p.end()+readout(`目标波形的最大斜率为 ${rate(req)} V/μs，不失真的全功率带宽（full-power bandwidth）上限为 <b>${fmt(limit,2)} kHz</b>。${req>sr?"波形在过零处最陡导致输出落后，离开橙色区间后仍需一段时间才能追上目标。":"整个周期的斜率都在 SR 允许范围内，输出无失真、与目标重合。"}`)
});

function offsetDrawing(r,mode=0,dir=1){
 const a=mode===0||mode===1?A:D,b=mode===0||mode===2?B:D,c=mode===0||mode===3?C:D;
 let s=op(308,134,"",false,K)+wire(308,116,130,116,130,38)+hR(130,444,38,"R₂",C)+wire(444,38,444,134,388,134)+term(444,134,"vₒ",B,23,4)+hR(49,130,116,"R₁")+node(130,116)+wire(49,116,49,135)+gnd(49,135);
 s+=wire(130,152,308,152)+vR(130,152,241,r,A,-12)+gnd(130,241)+ring(266,152,17,a)+txt(259,156,"−",a)+txt(273,156,"+",a)+txt(266,189,"Vₒₛ",a);
 s+=txt(151,103,"vₙ",C)+txt(150,176,"vₚ",B);
 for(const [y,color,labelText] of [[116,c,"Iʙₙ"],[152,b,"Iʙₚ"]]){
  s+=arrow(dir>0?179:227,y,dir>0?227:179,y,color,2.4,9)+txt(203,y+(y===152?24:-12),labelText,color)
 }
 return schematic(489,263,"信号置零后，用两个输入电流和同相端串联电压源表示失调",s)
}
define("offset-model",12,"运放输入偏置电流与失调电流的关系","两只输入引脚的电流取平均，得到输入偏置电流。两者之差的绝对值是输入失调电流。用 741C 的参数算出两路电流的大小，再切换输入级，比较箭头方向。读数以流入引脚为正。",[opt("输入级",["NPN","PNP"]),opt("规格",["典型值","上限组合"]),opt("电流绝对值较大的一路",["同相端","反相端"])],(w,k,lim,swap)=>{
 const avg=lim?500:80,delta=lim?200:20,d=swap?-delta:delta,sign=k?-1:1;
 return offsetDrawing("Rₚ",0,sign)+readout(`同相端 Iʙₚ = ${fmt(sign*(avg+d/2))} nA　反相端 Iʙₙ = ${fmt(sign*(avg-d/2))} nA<br>有符号平均偏置电流 ${fmt(sign*avg)} nA　输入失调电流 <b>${delta} nA</b>`)
});
define("offset-sum",12,"补偿电阻对输出失调电压的影响","外部输入为零时，运放自身的失调电压和两路偏置电流仍会产生输出。图中 $R_1=10\\,\\mathrm{k\\Omega}$、$R_2=100\\,\\mathrm{k\\Omega}$，平均偏置电流为 80 nA。把同相端从直接接地改为经 $R_1\\parallel R_2$ 接地，观察哪两项误差能互相抵消。",[opt("误差源",["全部","只看电压","只看同相电流","只看反相电流"]),opt("同相端电阻",["短路","配平","20 kΩ"],1),whenMode([0,1],rg("Vₒₛ",-3,3,.1,1," mV")),whenMode([0,2,3],rg("Iʙₙ − Iʙₚ",-40,40,2,20," nA"))],(w,k,j,v,d)=>{
 const rp=[0,100/11,20][j],p=80-d/2,n=80+d/2,parts=[11*v,-11*p*rp/1000,n/10].map((x,i)=>k===0||k===i+1?x:0);
 const s=parts.reduce((u,x)=>u+x,0);
 return offsetDrawing(eng(1000*rp),k)+readout(`Vₒₛ 引起 ${fmt(parts[0],3)} mV　同相电流项 ${fmt(parts[1],3)} mV　反相电流项 ${fmt(parts[2],3)} mV<br>总输出误差 <b>${fmt(s,3)} mV</b>。${j===1&&k===0?`电阻配平后，两股偏置电流的净贡献降至 ${fmt(parts[1]+parts[2],3)} mV。`:""}`)
});
define("offset-chain",12,"两级运放中失调电压的传递与叠加","输入为 10 mV。第一级把输入及自身的失调一同放大 11 倍；第二级对前级输出的增益是 −5，对自身失调的增益则是 +6。先保持第一级的失调电压为 +3 mV，把第二级从 −3 mV 调到 +3 mV。观察两级误差在输出端如何从相加变成部分抵消。",[rg("第一级 Vₒₛ",-3,3,.1,3," mV"),rg("第二级 Vₒₛ",-3,3,.1,-3," mV")],(w,a,b)=>{
 const v1=11*(10+a),v2=-5*v1+6*b;
 let s=op(87,112,"1",true,A)+op(400,130,"2",false,B)+term(28,94,"vᵢ",A)+wire(28,94,87,94)+wire(87,130,55,130,55,177)+hR(55,213,177,"100 kΩ",A)+node(55,177)+vR(55,177,246,"10 kΩ",K)+gnd(55,246)+wire(167,112,213,112,213,177)+node(213,112)+txt(209,98,"vₒ₁",A);
 s+=hR(213,340,112,"10 kΩ",B)+node(340,112)+wire(340,112,400,112)+wire(340,112,340,39)+hR(340,526,39,"50 kΩ",B)+wire(526,39,526,130,480,130)+term(526,130,"vₒ₂",B,24,4)+wire(400,148,363,148,363,182)+gnd(363,182);
 const p=plot(w,108,[-760,-340],[-1,1],[-733,-550,-367],[],"mV","两级输出在最坏情况区间内的位置");
 p.seg(-733,0,-367,0,B,4);p.dot(-550,0,D,4,true);p.dot(v2,0,C,5);
 return schematic(582,273,"同相增益十一倍后接反相五倍的级联运放",s)+legend(["第二级输出范围",B],["无失调值",D],["当前输出",C])+p.end()+readout(`第一级输出为 ${fmt(v1,2)} mV，经过第二级反相放大后得到 ${fmt(-5*v1,2)} mV。再加上第二级自身引起的 ${fmt(6*b,2)} mV 误差，最终输出为 <b>${fmt(v2,2)} mV</b>，相对理想值 −550 mV 的偏差为 ${fmt(v2+550,2)} mV。`)
});

staticFig("last-output","用测试电压求末级射随器的输出电阻","左侧 Rₛ′ 代表前一级的输出电阻，5 kΩ 是末级自身的发射极偏置电阻，右侧移去外接负载并接入测试电压源 vₓ。由此可求得前级电阻经射随器折小后的总输出电阻。",w=>{
 let s=wire(61,80,107,80)+hR(107,223,80,"rπ₁₀",A)+wire(223,80,537,80)+node(223,80)+vR(61,80,208,"Rₛ′",B)+vR(223,80,208,"5 kΩ",K,-11)+vR(304,80,208,"rₒ₁₀",K,-11)+sourceI(420,208,80,"gₘ₁₀vπ",B,-22,true)+voltage(537,80,208,"vₓ",C,-21)+wire(61,208,537,208)+gnd(304,208);
 for(const x of [304,420])s+=node(x,80)+node(x,208);
 s+=node(223,208)+term(107,80,"B₁₀",A)+txt(233,63,"E₁₀",A)+txt(121,106,"+",A)+txt(165,106,"vπ",A)+txt(208,106,"−",A)+arrow(522,66,467,66,C)+txt(495,52,"iₓ",C);
 return schematic(564,233,"把前一级看成信号源内阻，用测试源测 Q₁₀ 的输出电阻",s)
});
staticFig("bias-source","电阻偏置和电流源偏置","两种电路都用 $R_B$ 把基极接地。基极电流在 $R_B$ 上产生压降，使基极电位低于 0 V。增大 $R_B$ 时，电阻偏置电路的发射极电流会减小。换成理想恒流源后，只要晶体管还在放大区，发射极电流就保持为 $I_Q$。",w=>{
 const part=constant=>{
  let s=bjt(203,108,"Q",false,false,A)+vR(203,24,76,"Rᴄ",K)+rail(203,24,"V⁺",B)+wire(104,108,153,108)+node(104,108)+hR(27,104,108,"Rʙ")+wire(27,108,27,139)+gnd(27,139)+term(104,108,"B",A)+term(203,76,"vₒ",B,32,5)+rail(203,220,"V⁻",B,true);
  s+=constant?sourceI(203,140,220,"Iǫ",C,-22):vR(203,140,220,"Rᴇ",C,-12);
  s+=txt(84,203,constant?"电流源定电流":"电阻定电流",C);
  return schematic(275,248,constant?"电流源偏置":"发射极电阻偏置",s,310)
 };
 return panels(w,part(false),part(true))
});

staticFig("pair-stage","达林顿增益级的两条集电极支路","交流信号由 Q₁ 基极输入，经蓝线所示的第一管发射极电流直接驱动 Q₂ 基极（$i_{B2}=i_{E1}$）；两只管的集电极电流在上方绿色支路汇合为 $i_{C1}+i_{C2}$，共同流过等效集电极负载 $R_C'$。",()=>{
 let s=bjt(103,110,"Q₁")+bjt(218,160,"Q₂")+wire(103,78,103,60,218,60,218,128)+wire(20,110,53,110)+term(20,110,"输入",A,3,-14);
 s+=poly([[103,142],[103,160],[168,160]],B,2.2)+arrow(114,160,151,160,B)+txt(137,181,"iʙ₂ = iᴇ₁",B)+gnd(218,192);
 s+=vR(161,16,60,"Rᴄ′",A)+wire(161,16,161,9,210,9,210,21)+gnd(210,21)+node(161,60)+wire(218,60,323,60)+node(218,60)+term(323,60,"输出",A,-6,-14);
 s+=arrow(103,60,103,79,A)+txt(79,77,"iᴄ₁",A)+arrow(218,69,218,113,A)+txt(239,96,"iᴄ₂",A)+txt(128,42,"iᴄ₁ + iᴄ₂",A,"end");
 return schematic(353,218,"第二管基极电流等于第一管发射极电流，两个集电极的电流之和经过共同的交流负载",s);
});

// The same two nodes stay fixed as the input and feedback elements change.
function opComparison(kind){
 const follow=kind==="follow",positive=follow||kind==="noninv";
 function part(a,b,y,what,c){
  if(what==="C")return hCap(a,b,y,kind==="int"?"C₂":"C₁",c);
  if(what==="D")return diode(a,b,y,"D",c);
  return hR(a,b,y,what,c);
 }
 let s=op(108,98)+wire(188,98,224,98)+term(224,98,"输出",A,-7,22)+wire(108,80,84,80,84,30)+wire(202,30,202,98)+node(202,98);
 if(follow)s+=line(84,30,202,30,A,2);
 else{
  const input=kind==="diff"?"C":kind==="exp"?"D":"R₁";
  const feedback=kind==="int"?"C":kind==="log"?"D":kind==="noninv"||kind==="diff"?"R₂":"Rꜰ";
  s+=part(84,202,30,feedback,A)+part(16,84,80,input,positive?K:B)+node(84,80);
  s+=positive?gnd(16,80):term(16,80,"输入",B,9,24);
 }
 s+=positive?wire(42,116,108,116)+term(42,116,"输入",B,0,19):wire(108,116,84,116,84,129)+gnd(84,129);
 const names={follow:"输出直接接回反相端",noninv:"信号接同相端，反馈分压接反相端",inv:"信号经电阻接反相端，同相端接地",int:"电容放在反馈支路",diff:"电容放在输入支路",log:"二极管放在反馈支路",exp:"二极管放在输入支路"};
 return svg(241,151,s,names[kind]);
}
staticFig("amp-inputs","同相、跟随和反相电路的接线区别","先沿蓝线找到信号接入的引脚，再沿绿色反馈支路看输出怎样接回反相端。同相放大器只送回一部分输出电压，电压跟随器则把全部输出电压送回反相端。",()=>figurePanels(
 ["同相放大",opComparison("noninv"),"信号接同相端，$A_v=1+R_2/R_1$。"],
 ["电压跟随",opComparison("follow"),"输出直连反相端，$A_v=1$。"],
 ["反相放大",opComparison("inv"),"信号经 $R_1$ 接反相端，$A_v=-R_F/R_1$。"]
));
staticFig("amp-reactive","电容位置决定积分或微分","积分器的电容接在反馈支路，流入的电荷逐渐积累，因而输出取决于此前的输入。微分器的电容接在输入支路，电流与输入电压的变化率成正比。",()=>figurePanels(
 ["积分器 · 反馈电容",opComparison("int"),"$V_o/V_i=-1/(sR_1 C_2)$"],
 ["微分器 · 输入电容",opComparison("diff"),"$V_o/V_i=-sR_2 C_1$"]
));
staticFig("amp-diode","二极管位置决定对数或指数运算","输入为正，二极管 D 正向导通。反相端接近 0 V，二极管的另一端接在哪里，就决定了哪一个电压出现在二极管的指数方程里。",()=>figurePanels(
 ["对数放大器",opComparison("log"),"$v_D=-v_o$，由输入电流的对数得到输出电压。"],
  ["指数放大器",opComparison("exp"),"$v_D=v_i$，二极管电流随输入电压按指数规律变化，反馈电阻把这股电流转换成输出电压。"]
));

staticFig("pulse-limits","低通拖慢上升沿，高通使平顶下垂","输入为单位高度的矩形脉冲，横轴以各自时间常数归一化，纵轴为输出电压与脉冲高度之比。左图展示高频受限造成的上升时间（rise time），右图展示低频受限造成的平顶下垂（tilt）。",()=>{
 function edge(low){
  const p=plot(252,146,[-.25,low?4:2.5],[-.07,1.14],low?[0,1,2,3,4]:[0,1,2],low?[.1,.5,.9]:[0,.5,1],low?"t/τᵣ":"t/τd",low?"低通输出的百分之十和百分之九十读数":"高通输出在一个时间常数后降至初始值的百分之三十七");
  p.path([[-.25,0],[0,0],[0,1],[low?4:2.5,1]],D,1.6,true);
  if(low){
   p.curve(t=>1-exp(-t),A,2.4,false,0,4);
   for(const y of [.1,.9]){
    const x=-Math.log(1-y);
    p.seg(x,0,x,y,C,1.3,true);p.dot(x,y,C);
   }
  }else{
   p.curve(t=>exp(-t),B,2.4,false,0,2.5);p.seg(1,0,1,1,C,1.3,true);p.dot(1,1/Math.E,C);p.dot(1,1,C);
  }
  return p.end();
 }
 return legend(["输入平顶",D,true],["低通输出",A],["高通输出",B])+figurePanels(["上升时间",edge(true),"从 10% 升至 90% 约需 $2.2\\tau_r$。"],["平顶下垂",edge(false),"经过 $\\tau_d$ 后，输出只剩初值的 36.8%。"]);
});

staticFig("offset-balance","两路偏置电流引起的输出误差与抵消条件","把外部输入和失调电压都置零，分别计算两路偏置电流引起的输出。两路电流都流入运放，一路使输出降低，另一路使输出升高。如果电流大小相等，取 $R_p=R_1\\parallel R_2$ 就能让它们的影响恰好抵消。",()=>{
 function error(plus){
  const c=plus?B:A,y=plus?115:79;
  let s=op(108,97)+wire(188,97,223,97)+term(223,97,"输出",K,-9,23)+wire(108,79,33,79,33,31)+hR(33,204,31,"R₂",A)+wire(204,31,204,97)+node(204,97);
  s+=vR(33,79,154,"R₁",K,-10)+gnd(33,154)+node(33,79)+wire(65,115,108,115)+vR(65,115,171,"Rₚ",B)+gnd(65,171);
  s+=arrow(plus?67:47,y,104,y,c,2.1,7)+txt(plus?85:73,y-9,plus?"Iʙₚ":"Iʙₙ",c);
  return svg(239,190,s,plus?"流入同相端的偏置电流使同相端电位变负":"反馈电阻为反相端提供电流，输出电压为正");
 }
  return figurePanels(["只保留同相端电流",error(true),"电流从地经 $R_p$ 流入同相端，使它的电位降到 $-I_{Bp}R_p$。同相增益为 $N=1+R_2/R_1$，所以输出为 $-N I_{Bp}R_p$。"],["只保留反相端电流",error(false),"反相端是虚地，$R_1$ 两端的电位相等。输出端要经 $R_2$ 提供全部电流 $I_{Bn}$，因此输出为 $+I_{Bn}R_2$。"]);
});

staticFig("stage-reflect","从末级负载向前求两级射随器的输入电阻","在交流等效电路中，直流电源接交流地，理想偏置电流源开路。先从 Q₆ 的基极看进去，把发射极负载 R₇ 折算成输入电阻 Rᵢ₆。Q₅ 的发射极负载就是 R₆ 与 Rᵢ₆ 串联的结果。再折算一次，就得到从 Q₅ 基极看进去的电阻 Rᵢ₃。",()=>{
 let s=bjt(122,61,"Q₅",false,false,A)+bjt(319,161,"Q₆",false,false,B);
 s+=wire(122,29,122,16,161,16)+gnd(161,16)+wire(319,129,319,116,358,116)+gnd(358,116);
 s+=wire(29,61,72,61)+term(29,61,"B₅",A);
 s+=vR(122,93,161,"R₆ = 16.5 kΩ",K,-11)+wire(122,161,269,161)+node(122,161);
 s+=vR(319,193,267,"R₇ = 5 kΩ",K,-12)+gnd(319,267)+wire(319,193,386,193)+term(386,193,"vₒ",K,16,4)+node(319,193);
 s+=arrow(32,78,77,78,A)+txt(53,99,"Rᵢ₃",A)+arrow(210,145,265,145,B)+txt(238,132,"Rᵢ₆",B);
 s+=block(11,193,181,37,"①　由 R₇ 求 Rᵢ₆",B,14)+block(11,241,181,37,"②　由 R₆ + Rᵢ₆ 求 Rᵢ₃",A,14);
 return schematic(420,292,"两级共集电路，Q₅ 发射极串联 R₆ 后接 Q₆ 基极，Q₆ 发射极接 R₇",s);
});

staticFig("offset-null","用外加电压抵消运放的输入失调","两只输入引脚都接地时，假设运放内部的同相端比反相端高 2 mV。为了让输出回到 0 V，需要在同相端外加 −2 mV。这个例子忽略了两路输入偏置电流。",()=>{
 function stage(cancel){
  let s=op(127,71)+wire(207,71,231,71)+term(231,71,"vₒ",K);
  s+=wire(127,53,43,53,43,61)+gnd(43,61)+txt(43,40,"0 V");
  s+=wire(16,89,127,89)+ring(79,89,15,A)+txt(72,94,"−",A)+txt(86,94,"+",A);
  s+=term(16,89,"",B)+txt(6,112,cancel?"−2 mV":"0 V",B,"start");
  s+=txt(79,128,"+2 mV",A)+node(112,89)+line(112,93,112,144,D,1.1,true);
  s+=txt(112,162,cancel?"内部同相端为 0 V":"内部同相端为 +2 mV",K);
  return svg(245,174,s,cancel?"同相端加负二毫伏，与失调电压相抵，内部差分输入为零":"外部两输入均为零，内部同相端仍有二毫伏偏差");
 }
 return figurePanels(["两输入端均接地",stage(false),"外部两输入虽为 0 V，内部同相端仍有 +2 mV 净电压差。"],["同相端施加 −2 mV",stage(true),"外加 −2 mV 抵消内部失调，内部电压差归零，输出回到 0 V。"]);
});
