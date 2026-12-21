"use strict";
// A series/parallel switch tree is the single source for both connectivity and logic values.
const chipGate=(()=>{
 const {pic,text,tile,arrow,card,bar,row,join,ring,axis,paper,soft,xy,lim,steps,state,axes,cursor}=chipDraw;
 const series=(...nodes)=>({series:true,nodes}),parallel=(...nodes)=>({series:false,nodes});
 const dual=o=>typeof o==="string"?o:{series:!o.series,nodes:o.nodes.map(dual)};
 const evalTree=(o,inputs,p=false)=>typeof o==="string"?(p?!inputs[o]:!!inputs[o]):o.nodes[o.series?"every":"some"](n=>evalTree(n,inputs,p));
 const dims=(o,vert)=>typeof o==="string"?1:o.series===vert?o.nodes.reduce((v,n)=>v+dims(n,vert),0):max(...o.nodes.map(n=>dims(n,vert)));
 const NAND=series("A","B"),NOR=dual(NAND),AOI=parallel(series("A","B"),"C"),OAI=dual(AOI);
 function transistor(x,y,t,p,closed=null){
  const color=closed===null?K:closed?p?C:B:D;
  let s=line(x,y-15,x-10,y-15,color,2)+line(x-10,y-16,x-10,y+16,color,2.7,closed===false)+line(x-10,y+15,x,y+15,color,2);
  s+=line(x-16,y-13,x-16,y+13,color,2)+line(x-34,y,x-(p?24:16),y,color,1.8);
  if(p)s+=ring(x-20,y,4,color);
  s+=text(x-39,y+5,t,color,13,"end");
  return s;
 }
 function tree(o,x,top,bot,p,inputs,step=94){
  const c=p?C:B,active=inputs===null?K:evalTree(o,inputs,p)?c:axis;
  if(typeof o==="string"){
   const y=(top+bot)/2;
   return line(x,top,x,y-15,active,2)+line(x,y+15,x,bot,active,2)+transistor(x,y,o,p,inputs===null?null:evalTree(o,inputs,p));
  }
  if(o.series){
   let y=top;
   return join(o.nodes,a=>{
    const next=y+(bot-top)*dims(a,true)/dims(o,true),seg=tree(a,x,y,next,p,inputs,step);
    y=next;return seg
   });
  }
  let start=x-step*dims(o,false)/2,ps=[];
  let s=join(o.nodes,a=>{
   const d=step*dims(a,false),cx=start+d/2;start+=d;ps.push(cx);
   return tree(a,cx,top+5,bot-5,p,inputs,step)
  });
  [top+5,bot-5].forEach(y=>s+=line(ps[0],y,ps.at(-1),y,active,2)+dot(x,y,active,2.5));
  return s+line(x,top,x,top+5,active,2)+line(x,bot-5,x,bot,active,2);
 }
 function cmos(o,inputs=null,stem="Y"){
  const x=188,pun=dual(o),y=37+53*dims(pun,true),bot=y+53*dims(o,true),high=inputs&&evalTree(pun,inputs,true),low=inputs&&evalTree(o,inputs);
  let s=tree(pun,x,37,y-5,true,inputs)+tree(o,x,y+5,bot,false,inputs);
  s+=line(x-27,29,x+27,29,K,2.4)+text(x,18,"VDD",K,13)+line(x,29,x,37,K,2)+line(x,y-5,x,y+5,K,2)+line(x,y,340,y,K,2)+dot(x,y,K,3.2);
  s+=line(x,bot,x,bot+9,K,2)+row(3,i=>line(x-15+5*i,bot+9+i*5,x+15-5*i,bot+9+i*5,K,1.9));
  s+=tile(340,y-16,84,32,inputs?stem+" = "+Number(!low):stem,inputs?(high?C:B):K);
  s+=text(380,54,inputs?"PUN "+(high?"通":"断"):"PUN",inputs?(high?C:D):D,13)+text(380,bot-9,inputs?"PDN "+(low?"通":"断"):"PDN",inputs?(low?B:D):D,13);
  return pic(435,bot+32,s,"互补 CMOS 门的上拉、下拉晶体管与公共输出节点")
 }
 function network(o,v){
  const d=evalTree(o,v);
  return cmos(o,v)+legend(["导通 pMOS",C],["导通 nMOS",B],["关断",D])+readout(`输入 ${Object.keys(v).join("")} = ${Object.values(v).join("")}，${d?"下拉路径接地":"上拉路径接电源"}，输出 <b>Y = ${d?0:1}</b>。`);
 }
 const via=(x,y,c=K,size=10)=>card(x-size/2,y-size/2,size,size,c,1,paper)+box(x-size*.27,y-size*.27,size*.54,size*.54,c,1);
 const metal=(x,y,u,v,c=A)=>line(x,y,u,v,c,9);
 const over=() => legend(["有源区",A],["栅线",C],["金属",B]);
 // One row, alternating active regions and polysilicon gates. Contacts are explicit.
 function ribbon(nodes,gates,x,y,width,contact=[],height=40,hideNames=false){
  const d=width/(nodes.length-1),g=max(9,min(18,d*.19));
  let s=box(x-24,y-height/2,width+48,height,A,.24,3);
  gates.forEach((name,i)=>{
   const u=x+(i+.5)*d;
   s+=box(u-g/2,y-height/2-14,g,height+28,C,.77,2)+text(u,y-height/2-23,name,C,14)
  });
  nodes.forEach((n,i)=>{
   const u=x+d*i;
   if(contact.includes(i))s+=via(u,y,K,12);
   if(!hideNames)s+=text(u,y+height/2+27,n,K,13)
  });
  return s;
 }
 // Top view of a 2-transistor diffusion and a physical section on the same horizontal scale.
 function pairSection(nor,blind=false,cut="A"){
  const xl=62,xm=221,xr=380,gates=["A","B"],points=[xl,xm,xr],names=nor?["GND","Y","GND"]:["Y","X","GND"],contacts=nor?[0,1,2]:[0,2];
  let s=ribbon(names,gates,xl,72,xr-xl,contacts,42,blind);
  if(nor)s+=metal(xl,72,xl,9,B)+metal(xl,9,xr,9,B)+metal(xr,9,xr,72,B)+metal(xm,72,xm,96,B);
  contacts.forEach(i=>s+=via(points[i],72));
  s+=line(22,72,420,72,K,1,true)+text(13,77,cut,K,12)+text(433,77,cut+"′",K,12);
  if(blind)return pic(448,124,s,"切线穿过三个扩散段和两根多晶硅的俯视图");
  s+=line(16,144,430,144,G,1.2)+text(222,166,"沿 "+cut+"–"+cut+"′ 的剖面",D,13);
  s+=box(26,231,390,94,C,.13,4)+text(221,302,"p 型衬底",C,14);
  [[38,132],[151,291],[310,404]].forEach(([l,r])=>s+=box(l,231,r-l,33,B,.28,3)+text((l+r)/2,253,"n⁺",B,14));
  [141.5,300.5].forEach((x,i)=>s+=box(x-9.5,206,19,19,C,.76,1)+box(x-9.5,225,19,6,A,.75)+text(x,198,gates[i],C));
  contacts.forEach(i=>s+=box(points[i]-7,202,14,29,axis,.83)+box(points[i]-19,192,38,10,B,.74,2)+text(points[i],185,names[i],B,12));
  return pic(448,335,s,"两管的俯视图、接触位置和对应的源漏方向剖面");
 }
 return {series,parallel,dual,evalTree,NAND,NOR,AOI,OAI,transistor,tree,cmos,network,via,metal,over,ribbon,pairSection};
})();

(()=>{
 const {pic,text,tile,arrow,card,bar,row,join,ring,axis,paper,soft,xy,lim,steps,state,axes,cursor}=chipDraw;
 const {NAND,NOR,AOI,OAI,network,via,metal,over,ribbon,pairSection,cmos}=chipGate;
 // Lecture 7.
 define("gate-truth",7,"同一组输入，五种门输出","选择 A、B 的值。高亮行同时显示 AND、OR、NAND、NOR 的结果，最后一栏给出异或。",[state("A",1),state("B",0)],(w,a,b)=>{
  const heads=["A","B","AND","OR","NAND","NOR","XOR"],xs=[32,81,147,214,288,365,430];
  let s=join(heads,(v,i)=>text(xs[i],24,v,D,13));
  for(let j=0;j<4;j++){
   const u=j>>1,v=j&1,chosen=u===a&&v===b,y=56+37*j,vals=[u,v,u&v,u|v,1-u*v,1-(u|v),u^v];
   if(chosen)s+=box(6,y-21,451,33,A,.13,6);
   s+=join(vals,(z,i)=>text(xs[i],y,z,chosen?(z?A:K):D,chosen?17:14));
  }
  return pic(463,189,s,"两输入门的四行真值表及选定输入")+readout(`输入 ${a}${b}，A ⊕ B = <b>${a^b}</b>。NAND 与 AND、NOR 与 OR 的结果分别互补。`);
 });
 define("gate-dual",7,"在 NAND 与 NOR 之间交换串并联","观察 pMOS 栅端的小圆圈。输入低时该管导通。沿每个网络找一条从输出到电源或地的完整通路。",[opt("门类型",["NAND","NOR"]),state("A",1),state("B",0)],(w,m,a,b)=>network(m?NOR:NAND,{A:a,B:b}));
 define("gate-complex",7,"给复合门寻找导通路径","切换 AOI21 与 OAI21。分别测试 ABC = 110 和 001，判断哪条支路能单独决定输出。",[opt("复合门",["AOI21","OAI21"]),state("A",1),state("B",1),state("C",0)],(w,m,a,b,c)=>network(m?OAI:AOI,{A:a,B:b,C:c}));
 define("gate-share",7,"用一整条扩散带画串联或并联","两管在几何上相邻。切换连接方式，看中间是否引出、两端是否需要用金属短接。",[opt("连接",["串联","并联"]),opt("栅顺序",["A、B","B、A"])],(w,m,rev)=>{
  const points=[78,215,352],names=m?["X","Y","X"]:["X","M","Y"];
  let s=ribbon(names,rev?["B","A"]:["A","B"],78,88,274,m?[0,1,2]:[0,2]);
  if(m)s+=metal(78,88,78,18,B)+metal(78,18,352,18,B)+metal(352,18,352,88,B)+metal(215,88,215,116,B);
  (m?[0,1,2]:[0,2]).forEach(i=>s+=via(points[i],88));
  return pic(428,152,s,"两根栅穿过同一扩散带，金属改变节点连接")+over()+readout(m?"两端的 X 已短接，中间的 Y 引出。<b>有一只导通就能连通 X 与 Y。</b>":"中间 M 是内部节点，不需要接触孔。<b>两只同时导通才能连通 X 与 Y。</b>");
 });
 define("gate-stack",7,"串联通路和并联支路的等效电阻","假设每只导通 nMOS 的电阻都为 1 kΩ。比较 N 管串联与 N 管并联，尝试只关断其中一只。",[rg("输入个数",2,6,1,4,""),opt("输入状态",["全部为 1","一只为 0","只有一只为 1"])],(w,n,m)=>{
  const on=[n,n-1,1][m],d=344/n;
  let s=text(212,21,"串联 PDN · NAND",D,14)+text(22,61,"Y")+text(405,61,"0");
  s+=row(n,i=>{const x=40+d*i;return line(x-5,56,x+5,56,axis,1.8)+tile(x+5,41,d-10,30,i<on?"通":"断",i<on?B:D,.19,13)})+line(379,56,389,56,axis,1.8);
  s+=text(212,112,"并联 PDN · NOR",D,14)+line(40,131,384,131,K,2)+line(40,203,384,203,K,2)+text(22,136,"Y")+text(405,208,"0");
  s+=row(n,i=>{const x=40+d*(i+.5);return line(x,131,x,151,axis,2)+line(x,183,x,203,axis,2)+tile(x-20,151,40,32,i<on?"通":"断",i<on?B:D,.16,13)});
  return pic(430,221,s,"上下比较 N 只串联或并联 nMOS 的通断状态")+readout(`串联通路 <b>${on===n?n+" kΩ":"断开"}</b>，并联通路 <b>${fmt(1/on,3)} kΩ</b>。电阻仅用于解释拓扑。`);
 });

 // Lecture 8.
 define("inv-switch",8,"反相器的上拉与下拉","切换输入，先看哪一只管截止，再跟踪两个漏极共用的输出节点。",[state("A",0)],(w,v)=>network("A",{A:v}));
 define("inv-rc",8,"比较上升与下降延迟","理想输入阶跃下，虚线标出半电源位置。调节两侧等效电阻与输出负载，比较曲线穿过虚线的时间。",[rg("Rₚ",2,15,.5,8," kΩ"),rg("Rₙ",2,15,.5,5," kΩ"),rg("Cᴸ",5,40,1,18," fF")],(w,rp,rn,c)=>{
  const a=rp*c,b=rn*c,m=Math.ceil(max(a,b)*3/30)*30,p=axes(w,190,[0,m],[0,1.04],[0,m/3,2*m/3,m],[0,.25,.5,.75,1],"t / ps","Vₒ / VDD","反相器充电和放电响应与半电压延迟");
  p.curve(x=>1-exp(-x/a),C,2.6);p.curve(x=>exp(-x/b),B,2.6);p.seg(0,.5,m,.5,D,1.3,true);
  cursor(p,a*Math.LN2,.5,0,C);cursor(p,b*Math.LN2,.5,0,B);
  return p.end()+legend(["输出上升",C],["输出下降",B])+readout(`t<sub>pLH</sub> = <b>${fmt(a*Math.LN2,1)} ps</b>，t<sub>pHL</sub> = <b>${fmt(b*Math.LN2,1)} ps</b>。平均延迟 ${fmt((a+b)*Math.LN2/2,1)} ps。`);
 });
 define("inv-size",8,"调宽 pMOS，让两侧导通能力相等","两只管的沟道长都为 2λ，阈值幅值相同。拖动宽度直到下方的强度比接近 1。",[rg("μₙ / μₚ",1.5,3,.25,2.5),rg("Wₙ",4,10,1,4," λ"),rg("Wₚ",4,30,1,10," λ")],(w,r,n,p)=>{
  const ratio=r*n/p;
  let s="";
  [[p,"pMOS",C],[n,"nMOS",B]].forEach(([width,name,c],i)=>{
   const h=4.7*width,x=112+221*i;
   s+=box(x-72,104-h/2,144,h,c,.24,3)+box(x-4.7,104-h/2-12,9.4,h+24,A,.77,2)+text(x,16,name,c,15)+text(x,207,"W = "+width+"λ",c);
   s+=row(2,i=>via(x+(i?.67:-.67)*72,104,K,10))
  });
  return pic(445,223,s,"两条等栅长、不同沟道宽度的 pMOS 和 nMOS 有源带")+readout(`kₙ/kₚ = <b>${fmt(ratio,3)}</b>，${abs(ratio-1)<1e-8?"两侧等强":ratio>1?"nMOS 较强":"pMOS 较强"}。当前目标 Wₚ = ${fmt(r*n)}λ。`);
 });
 define("inv-chain",8,"给两级反相器选中间级尺寸","一级输出只驱动第二级的栅。第二级驱动固定外部负载。用简化模型寻找两级总延迟最小的尺寸。",[rg("第二级倍宽 s",1,10,.25,3," 倍"),rg("外部负载 F",2,36,1,16," 单位")],(w,s,F)=>{
  const total=x=>x+F/x,optimum=sqrt(F),M=Math.ceil(max(total(1),total(10))/4)*4,p=axes(w,194,[1,10],[0,M],[1,3,5,7,10],[0,M/4,M/2,.75*M,M],"s","归一化延迟","两级延迟的反向变化及总和的最小点");
  p.curve(x=>x,B,1.8,true);p.curve(x=>F/x,C,1.8,true);p.curve(total,A,2.6);cursor(p,s,total(s));p.dot(optimum,total(optimum),A,4,true);
  return p.end()+legend(["第一级 s",B,true],["第二级 F/s",C,true],["总和",A])+readout(`当前总延迟 <b>${fmt(total(s))}</b>。忽略寄生与布线时，连续最优 s = √F = ${fmt(optimum)}，总延迟 ${fmt(total(optimum))}。`);
 });
 define("inv-path",8,"把四种门归一到参考反相器","参考反相器宽度取 Wₙ = 1，Wₚ = 2，迁移率比为 2。比较最坏通路电阻在尺寸补偿前后的变化。",[opt("逻辑门",["NAND2","NOR2","NAND3","NOR3"],1),opt("尺寸",["沿用反相器","补偿串联"])],(w,m,match)=>{
  const num=m<2?2:3,nor=m%2,ns=nor?1:num,ps=nor?num:1,wn=match?ns:1,wp=match?2*ps:2;
  let s=bar(110,48,273,"最坏上拉",ps*2/wp/3,C)+bar(110,110,273,"最坏下拉",ns/wn/3,B)+line(201,27,201,142,D,1.3,true)+text(201,17,"参考 R",D,13)+text(402,61,fmt(ps*2/wp)+"R",C)+text(402,123,fmt(ns/wn)+"R",B);
  return pic(438,157,s,"串联管数对最坏上拉与下拉电阻的影响")+readout(`每只 nMOS 宽度 <b>${wn}</b>，每只 pMOS 宽度 <b>${wp}</b>。最坏上拉串 ${ps} 只，最坏下拉串 ${ns} 只。`);
 });

 // Lecture 9. Drawn shapes are teaching sketches, intentionally independent of a foundry PDK.
 const masks=["n-well","active","poly","n-select","p-select","contact","metal1"];
 function inverterLayers(stage,focus=-1){
  const dotsAt=[[116,82],[274,82],[116,218],[274,218],[59,82],[59,218],[156,150]];
  const active=(x,y,W,H,c)=>box(x,y,W,H,c,.24,3);
  const p=box(24,40,300,87,B,.10,8)+text(310,56,"井",B,12);
  const a=active(90,61,205,42,A)+active(90,200,205,36,A)+active(42,61,34,42,A)+active(42,200,34,36,A);
  const polyGate=box(184,50,18,197,C,.76,2)+box(146,139,49,22,C,.76,2);
  const nSel=box(82,192,221,52,B,.15,3)+box(34,53,50,58,B,.15,3);
  const pSel=box(82,53,221,58,C,.15,3)+box(34,192,50,52,C,.15,3);
  const edges=[
   metal(22,20,329,20,B)+metal(116,20,116,82,B)+metal(59,20,59,82,B),
   metal(22,278,329,278,B)+metal(59,218,59,278,B)+metal(116,218,116,278,B),
   metal(274,82,274,218,B)+metal(274,150,330,150,B),
   metal(23,150,156,150,B)
  ];
  const metalLayer=join(edges,(d,i)=>`<g opacity="${focus===-1||focus===i?1:.19}">${d}</g>`);
  const contact=join(dotsAt,([x,y],i)=>via(x,y,K,13));
  const layers=[p,a,polyGate,nSel,pSel,contact,metalLayer];
  let s=layers.slice(0,min(stage+1,5)).join("")+(stage===6?metalLayer:"")+(stage>=5?contact:"");
  if(stage===6)s+=text(345,25,"VDD",B,13,"start")+text(345,283,"GND",B,13,"start")+text(345,155,"Y",B,14,"start")+text(21,137,"A",B,14);
  if(focus===-1)s+=join(masks,(name,i)=>tile(394,12+i*40,98,32,name,i>stage?D:i===stage?A:K,i===stage?.17:.06,13));
  return pic(focus===-1?503:395,295,s,"逐层构建的 CMOS 反相器及衬底、阱接触");
 }
 define("lay-layers",9,"从七张掩膜叠出反相器","逐层显示简化版图。选择掺杂层规定可注入的区域，接触孔在金属出现前先单独标出。",[steps("可见图层",masks,6)],(w,k)=>inverterLayers(k)+readout(["上方标有“井”的区域为 n 阱，在这里做 pMOS。","先分出两条器件有源带和左侧两只体接触。","竖直栅线穿过两条有源带，两只晶体管共用输入。","n-select 覆盖下方 nMOS 与上方 n 阱接触。","p-select 覆盖上方 pMOS 与下方衬底接触。","方框标出接触孔。中央还有一只接在 poly 上的输入孔。","左侧两个源端分别接电源和地，右侧公共漏端接输出 Y。"][k]));
 define("lay-connect",9,"沿网络逐条核对电源、地和信号","选中一个网络，高亮粗线显示该网络的第一层金属。比较源端、体接触和栅接触的位置。",[opt("高亮网络",["VDD","GND","输出 Y","输入 A"],2)],(w,k)=>inverterLayers(6,k)+readout(["VDD 同时接上排 pMOS 的 p⁺ 源端与左边 n⁺ 阱接触。","GND 同时接下排 nMOS 的 n⁺ 源端与左边 p⁺ 衬底接触。","两只漏极经各自的接触孔连接到公共输出。","输入通过中间接触孔接到多晶硅，沿栅线控制两只管。"][k]));
 define("lay-rules",9,"接触孔能否放进指定宽度","按示例规则，孔边 2λ、孔间距 2λ、两端各需 1λ 包围。每孔允许 1 mA，检查所需电流与实际几何是否同时满足。",[rg("目标电流",.5,4,.1,2.3," mA"),rg("有源带宽",3,18,1,10," λ")],(w,i,b)=>{
  const n=Math.ceil(i),need=4*n,possible=Math.floor(b/4),ok=b>=need;
  const y=119-5*b;
  let s=box(28,y,205,10*b,A,.25,4)+box(160,y-19,20,10*b+38,C,.75,2);
  s+=row(n,j=>via(83,119+40*(j-(n-1)/2),ok?B:C,20));
  s+=line(248,y,248,y+10*b,K,1.5)+line(241,y,255,y,K,1.5)+line(241,y+10*b,255,y+10*b,K,1.5)+text(261,124,b+"λ",K,13,"start");
  s+=tile(298,42,130,37,"需要 "+n+" 孔",D)+tile(298,101,130,37,"可放 "+possible+" 孔",B)+tile(298,160,130,37,ok?"满足示例规则":"宽度不足",ok?A:C,.15,14);
  return pic(441,240,s,"一列接触孔所需总宽度与有源区实际宽度比较")+readout(`所需最小宽度 <b>${need}λ</b>。${ok?"满足接触孔数及边缘包围约束。":"若不改变排布，至少再增加 "+(need-b)+"λ。"}`);
 });
 define("lay-cross",9,"同样两根栅，为什么一个串联一个并联","沿虚线 A–A′ 向下看截面。注意上图金属接到的节点，只有沿切线经过的接触孔才会出现在剖面上。",[opt("下行 nMOS",["NAND2","NOR2"])],(w,m)=>pairSection(m)+readout(m?"中间 Y 引出，左右两端被金属接地。两只管分别连接 Y 与 GND。":"中央 X 只连接两只管，未开接触孔。Y 到 GND 要依次经过两只管。"));
 const edges={n:{A:["Y","N"],B:["N","GND"],C:["Y","GND"]},p:{A:["P","VDD"],B:["P","VDD"],C:["P","Y"]}};
 function traverse(order,e){
  for(const start of e[order[0]]){
   let path=[start];
   for(const a of order){
    const next=e[a].find(n=>n!==path.at(-1));
    if(!e[a].includes(path.at(-1)))break;
    path.push(next)
   }
   if(path.length===4)return path
  }
  return null
 }
 define("lay-euler",9,"给 AOI21 找共同栅顺序","切换 A、B、C 的排列。每排都要沿相邻节点走完三只管，重复出现的同名节点还需通过互连合并。",[opt("栅顺序",["ABC","ACB","BAC","BCA","CAB","CBA"])],(w,k)=>{
  const order=["ABC","ACB","BAC","BCA","CAB","CBA"][k].split(""),up=traverse(order,edges.p),down=traverse(order,edges.n);
  const one=(arr,y,t)=>text(27,y+5,t,D,13)+(arr?ribbon(arr,order,82,y,301,[],37):tile(60,y-20,349,40,"该顺序不能连续走完本排",C));
  return pic(440,239,one(up,63,"pMOS")+one(down,180,"nMOS"),"AOI21 上下两排的欧拉路径及相邻扩散节点")+readout(up&&down?"<b>两排均可连续排列。</b> 上排的 P 和下排的 N 是不同的内部节点，Y 是两排公共输出。":"<b>无法共用该顺序。</b> 上排的 C 通往支路端点 Y，只能放在路径两端。");
 });
 define("lay-sizing",9,"最坏通路与同时翻转对应不同宽度","以单只 nMOS 电阻为 1。切换输入条件，再调整同类 pMOS 的宽度，比较上下拉电阻。",[opt("门类型",["NAND2","NOR2"],1),opt("并联网络",["一支导通","两支导通"]),rg("迁移率比",1.5,3,.5,2),rg("Wₚ / Wₙ",.25,12,.125,4)],(w,isNor,m,r,x)=>{
  const n=m+1,rn=isNor?1/n:2,rp=isNor?2*r/x:r/(x*n),target=isNor?2*r*n:r/(2*n),maxR=max(2.5,rn,rp)*1.04;
  let s=bar(91,28,271,"上拉 Rₚ",rp/maxR,C)+bar(91,86,271,"下拉 Rₙ",rn/maxR,B)+text(401,42,fmt(rp,3),C)+text(401,100,fmt(rn,3),B);
  return pic(443,130,s,"当前开关组合下的上拉与下拉等效电阻")+readout(`匹配条件　Wₚ/Wₙ = <b>${fmt(target,3)}</b>。当前${abs(rn-rp)<1e-7?"两侧匹配。":rn<rp?"上拉较慢，可增宽 pMOS。":"下拉较慢，pMOS 可适当缩窄。"}`);
 });
})();

(()=>{
 const {series,parallel,cmos,tree,via,metal,pairSection}=chipGate;
 const {pic,text,tile,card,axis,soft,paper,row}=chipDraw;
 staticFig("case-fab","俯视图及切线","引往 VDD、Y 的粗线为第一层金属，小方框为接触孔。虚框内为 n 阱，P 为跨过有源区的多晶硅栅。",()=>{
  let s=poly([[25,42],[430,42],[430,194],[25,194],[25,42]],D,1.4,true);
  s+=box(43,75,64,85,B,.17,4)+box(137,75,267,85,C,.17,4)+box(54,87,42,61,A,.23)+box(149,87,243,61,A,.23);
  s+=box(258,62,25,111,C,.72,2)+text(270,56,"P",C);
  s+=metal(75,117,75,22,B)+metal(75,22,179,22,B)+metal(179,22,179,117,B)+metal(358,117,445,117,B);
  s+=text(129,14,"VDD",B,12)+text(443,102,"Y",B,12);
  [75,179,358].forEach(x=>s+=via(x,117));
  s+=line(18,117,449,117,K,1.2,true)+text(8,122,"A",K,13)+text(462,122,"A′",K,13)+text(75,182,"n-select",B,13)+text(354,182,"p-select",C,13);
  return pic(474,209,s,"n 阱内的有源区、栅、三只接触孔、金属及切线")
 });
 staticFig("case-fab-solution","成品剖面核对","井接触和源端在切线外用金属相连，图中各画一段经过切线的金属。",()=>{
  let s=box(12,111,446,125,C,.13,5)+box(26,111,418,90,B,.15,5)+text(235,183,"n 阱",B)+text(235,225,"p 型衬底",C);
  s+=box(51,111,48,37,B,.38,4)+box(148,111,110,37,C,.31,4)+box(283,111,110,37,C,.31,4)+box(108,95,30,31,axis,.37,3);
  s+=box(258,105,25,6,A,.8)+box(258,77,25,28,C,.81,1)+text(270,63,"P",C);
  [[75,"VDD","n⁺"],[179,"VDD","p⁺"],[358,"Y","p⁺"]].forEach(([x,t,d])=>{
   s+=box(x-9,61,18,50,axis,.78)+box(x-30,47,60,14,B,.76,2)+text(x,37,t,B)+text(x,135,d,K,15)
  });
  s+=box(25,34,419,77,D,.055);
  return pic(468,247,s,"n 阱中的 n⁺ 井接触和 pMOS 的 p⁺ 源漏以及薄栅氧")
 });
 const o=parallel(series("A",parallel("B","C")),"D");
 staticFig("case-pdn","下拉网络","图中只给出输出节点至地的部分。PUN 需要自行设计。",()=>{
  let s=tree(o,220,37,188,false,null)+line(220,19,220,37,K,2.2)+dot(220,19,K,3.5)+text(238,24,"Y",K,15,"start")+row(3,i=>line(204+i*5,188+i*5,236-i*5,188+i*5,K,2));
  return pic(410,213,s,"A 串接 B 与 C 的并联组合，再和 D 并联形成下拉网络");
 });
 staticFig("case-cmos","对偶网络核对","上排管的栅端带小圆圈。逐只核对 A、B、C、D 各自在两侧的连接。",()=>cmos(o));
 staticFig("case-layout","两排扩散带与金属连接","带方框的位置有接触孔。切线 S–S′ 穿过整个下排。顶部和底部各有一条电源轨。",()=>{
  let s=box(48,60,332,45,A,.18,3)+box(48,188,332,45,A,.18,3);
  [139,285].forEach((x,i)=>s+=box(x-10,48,20,196,C,.71,2)+text(x,40,i?"B":"A",C,15));
  s+=metal(43,17,382,17,B)+metal(43,282,382,282,B)+metal(71,17,71,82,B)+metal(71,211,71,282,B)+metal(357,211,357,282,B);
  s+=metal(357,82,357,147,B)+metal(213,147,412,147,B)+metal(213,147,213,211,B);
  [[71,82],[357,82],[71,211],[213,211],[357,211]].forEach(([x,y])=>s+=via(x,y,K,13));
  s+=text(393,22,"VDD",B,14,"start")+text(393,287,"GND",B,14,"start")+text(422,152,"Y",B,14,"start")+line(28,211,402,211,K,1.3,true)+text(18,216,"S",K)+text(418,216,"S′",K);
  return pic(446,305,s,"由两根共用栅和带接触孔的两排扩散带组成的未知门")
 });
 staticFig("case-layout-solution","核对下排剖面","沿 S–S′ 从左到右，对齐三处接触孔和两个栅。",()=>pairSection(true,false,"S"));
})();
