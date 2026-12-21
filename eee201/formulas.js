"use strict";
// The printed formula source is the two-page EEE201 2026/27 final exam sheet, rv2.
sheet(String.raw`
1¦两页公式表导航¦表内原式、要会推的量与符号约定
核对版本为 EEE201 · 2026/27 Final Exam Formula Sheet rv2，共两页。🟢 表内有原式或常数，🟠 需按定义、条件或电路推得。不同讲次可能重用同一个字母，代入前先检查量纲。
#第 1 页可以直接查什么
|🟢 条目¦能从表中取用的量¦🟠 另需确定
|Constants¦$q,h,m_0,a,E_g,n_i,\varepsilon_0,\varepsilon_r,\varepsilon_{Si}$，室温近似¦把 nm、μm 换到 cm 制，区分 eV 与 J
|Electron and hole concentrations¦$n,p$ 的指数形式，$n_i^2=N_CN_Ve^{-E_g/(kT)}$，$n_0p_0=n_i^2$¦掺杂类型、全电离近似与电中性
|Fermi potential¦$q\phi_F=E_i-E_F$，p 型体势原式¦n 型的符号与能带变化
|Conductivity and current¦电导率、电阻率、漂移和扩散电流、爱因斯坦关系¦由 $R=\rho L/A$ 或 $I=JA$ 换成电路量，核对方向
|Threshold voltages¦零体偏 $V_{Tn},V_{Tp}$，平带电压，单位面积 $C_{ox}$，p 衬底 $x_d,Q_{dep}$¦功函数差、强反型条件、非零体偏修正和 C–V 分区
|Affinities and work functions¦Si 与 SiO₂ 电子亲和能，Al、$p^+$ 与 $n^+$ 多晶硅功函数¦从真空能级到 $E_F$ 的能量差
#第 2 页可以直接查什么
|🟢 条目¦直接查表¦🟠 另外需要
|PN junction¦$V_{bi}$、反偏总耗尽宽度 $W$、$C'_j=\varepsilon_{Si}/W$¦用 $N_Ax_p=N_Dx_n$ 分两侧，乘面积、加侧壁
|n-channel MOSFET¦线性区和饱和区电流¦先判区，pMOS 用正的 $V_{SG},V_{SD},|V_{Tp}|$ 代换
|页末反相器式¦CMOS 的翻转点 $V_{th}$ 与反求 $k_R$¦$k_R=k_n/k_p$，$V_{T0p}$ 带负号。电阻负载反相器要另列式
#本课中容易混淆的符号
|写法¦本页采用的含义¦单位或判据
|$U_T=kT/q$¦热电压，部分教材也写 $V_T$¦室温约 25–26 mV
|$V_{Tn},V_{Tp}$¦单管阈值¦看栅源端，常规增强型 $V_{Tp}<0$
|$V_M=V_{th}$¦整级反相器翻转点¦$V_{in}=V_{out}$
|$k'_n,\ k_n,\ k_R$¦$\mu_nC_{ox}$、$k'_nW_n/L_n$、$k_n/k_p$¦前两者为 A/V²，比值无量纲
|$W$¦结耗尽总宽度或 MOS 沟道宽度¦看讨论的是 PN 结还是管几何
|$\lambda$¦版图长度单位或沟道长度调制参数¦长度或 $\mathrm V^{-1}$
#按题目跳转
[载流子与 PN 结](#ref/2) · [MOS 电容](#ref/3) · [MOSFET](#ref/4) · [组合门与延迟](#ref/5) · [工艺与版图](#ref/6) · [VTC](#ref/7) · [存储](#ref/8) · [动态逻辑](#ref/9) · [量纲与英文表达](#ref/10)
`);

sheet(String.raw`
2¦硅、输运与 PN 结¦从浓度、场强到结电容
以下默认室温硅、非简并统计。掺杂近似还假设杂质充分电离且净掺杂远大于本征浓度。PN 结公式默认使用耗尽近似的突变结。
#多数与少数载流子
🟢 **公式表 p. 1**　$q=1.6\times10^{-19}$ C，$n_i\simeq10^{10}\,\mathrm{cm}^{-3}$，$q/(kT)\simeq40\,\mathrm V^{-1}$，$kT\ln10\simeq60$ meV。
=n_0=n_i e^{(E_F-E_i)/(kT)},\qquad p_0=n_i e^{(E_i-E_F)/(kT)},\qquad n_0p_0=n_i^2
=q\phi_F=E_i-E_F,\qquad \phi_F\simeq0.060\log_{10}(N_A/n_i)\ \mathrm V\quad\text{(p 型)}
🟠 **电中性**　$n_0-p_0=N_D-N_A$。单一施主的多数电子 $n_0\simeq N_D$，单一受主的多数空穴 $p_0\simeq N_A$。n 型 $\phi_F<0$，p 型 $\phi_F>0$。[费米能级图](#lab/si-fermi)
#漂移和扩散
🟢 **公式表 p. 1**
=\sigma=q(n\mu_n+p\mu_p),\qquad \rho=1/\sigma,\qquad D_n/\mu_n=D_p/\mu_p=kT/q
=J_n=qn\mu_n E+qD_n\frac{dn}{dx},\qquad J_p=qp\mu_p E-qD_p\frac{dp}{dx}
两种漂移电流都沿电场。扩散电流中，电子项为正号，空穴项为负号。零净电子电流给出 $E=-(kT/q)(dn/dx)/n$。零净空穴电流给出 $E=(kT/q)(dp/dx)/p$。
#势垒、电荷与宽度
🟢 **公式表 p. 2**　以下约定 $V_R\ge0$ 表示反偏大小。
=V_{bi}=\frac{kT}{q}\ln\frac{N_AN_D}{n_i^2},\qquad W=\sqrt{\frac{2\varepsilon_{Si}}q\left(\frac1{N_A}+\frac1{N_D}\right)(V_{bi}+V_R)}
🟠 **电中性与电场面积**
=x_p=\frac{N_D}{N_A+N_D}W,\qquad x_n=\frac{N_A}{N_A+N_D}W
=|E_{\max}|=\frac{2(V_{bi}+V_R)}W=\frac{qN_Ax_p}{\varepsilon_{Si}}
p 侧负受主离子，n 侧正施主离子，内场从 n 指向 p。正偏时在耗尽近似有效范围内将 $V_{bi}+V_R$ 改为 $V_{bi}-V_F$。
#底面和侧壁分开算
🟢 **公式表 p. 2**　$C'_j=\varepsilon_{Si}/W$。🟠 **L03 p. 40、L05 p. 53**
=C_j=C'_{j,A}A+C_{j,sw}P,\qquad C'(V_R)=C'(0)(1+V_R/V_{bi})^{-m}
突变结 $m=1/2$，线性缓变结 $m=1/3$。若底面和侧壁参数不同，要分别修正。单位长度值不再乘结深。[三边与四边](#lab/pn-side) · [完整数值题](#exam/3)
`);

sheet(String.raw`
3¦MOS 电容与阈值电压¦从能带和氧化层到低频、高频 C–V
先看远离界面的体区，再看表面弯曲。默认 $q>0$，用公式表的 $q\phi_F=E_i-E_F$。以下 $C_{ox},C_{dep}$ 均为单位面积电容。
#功函数与平带
🟢 **公式表 p. 1**　$\chi_{Si}=4.03$ eV，$\chi_{SiO_2}=0.95$ eV，$E_g=1.12$ eV。栅功函数 Al 为 4.28 eV，$p^+$ 多晶硅为 5.15 eV，$n^+$ 多晶硅为 4.03 eV。
=C_{ox}=\varepsilon_{ox}/t_{ox},\qquad V_{FB}=\frac{\Phi_{ms}}q-\frac{Q'_{ss}}{C_{ox}}
🟠 **读能带**　若本征能级在禁带中点，$\Phi_s\simeq\chi_{Si}+E_g/2+q\phi_F$，$\Phi_{ms}=\Phi_m-\Phi_s$。正界面电荷使 $V_{FB}$ 降低。$V_G=0$ 只有在 $V_{FB}=0$ 时才对应平带。
#耗尽宽度、固定电荷与强反型
🟢 **公式表 p. 1 · p 型衬底**
=x_d=\sqrt{\frac{2\varepsilon_{Si}\phi_s}{qN_A}},\qquad Q_{dep}=-qN_Ax_d=-\sqrt{2qN_A\varepsilon_{Si}\phi_s}
🟠 **L04 p. 21–23**　表面势 $\phi_s=\phi_F$ 时表面本征，$\phi_s=2\phi_F$ 时进入强反型。此时 $n_s\simeq N_A$。栅压分为平带、表面势、耗尽电荷在氧化层上的压降。
#两种阈值的符号
🟢 **公式表 p. 1 · 零体偏**
=V_{Tn}=V_{FB}+2\phi_F+\frac{\sqrt{2qN_A\varepsilon_{Si}(2\phi_F)}}{C_{ox}},\quad \phi_F>0
=V_{Tp}=V_{FB}+2\phi_F-\frac{\sqrt{2qN_D\varepsilon_{Si}|2\phi_F|}}{C_{ox}},\quad \phi_F<0
pMOS 根号内取绝对值，单独的 $2\phi_F$ 仍为负。改变掺杂可能同时改变 $\Phi_s,\phi_F,|Q_{dep}|$，不能只改最后一项。
#由 C–V 反推参数
🟠 **L04 p. 25–31**　对 p 型体区，从负偏向正偏依次为积累、耗尽、反型。高频强反型保持在低电容，低频回升。对总电容和面积 $A$，
=t_{ox}=\frac{\varepsilon_{ox}A}{C_{\max}},\qquad C_{dep,\rm tot}=\frac{C_{\min}C_{\max}}{C_{\max}-C_{\min}},\qquad x_{d,\max}=\frac{\varepsilon_{Si}A}{C_{dep,\rm tot}}
[状态示意](#lab/mos-band) · [阈值计算](#exam/4) · [C–V 反推](#exam/5)
`);

sheet(String.raw`
4¦MOSFET 工作区与寄生参数¦判区、尺寸、体效应与电容分配
四个端子都标电位。nMOS 用 $V_{GS},V_{DS}$，pMOS 用 $V_{SG},V_{SD}$ 和阈值幅值。取正向过驱动 $u$ 与正向端电压 $d$，电流表中列幅值。
#长沟道判区
🟢 **公式表 p. 2**　nMOS 线性与饱和式。🟠 **L05 p. 19–38**　判区与 pMOS 幅值代换。
|参数¦nMOS¦pMOS
|过驱动 $u$¦$V_G-V_S-V_{Tn}$¦$V_S-V_G-|V_{Tp}|$
|正向端电压 $d$¦$V_D-V_S$¦$V_S-V_D$
|驱动系数 $k$¦$\mu_n C_{ox}(W/L)_n$¦$\mu_p C_{ox}(W/L)_p$
=|I_D|=\begin{cases}0&u\le0\\ k(ud-d^2/2)&0\le d<u\\ ku^2/2&0<u\le d\end{cases}
饱和反求宽度 $W=2|I_D|L/(\mu C_{ox}u^2)$。边界 $d=u$ 时两条式子相同。$d\ll u$ 时 $R_{on}\simeq1/(ku)$。pMOS 按流入漏极为正时需补负号。
#理想模型外的三个量
🟠 **L05 p. 23–24、29–30、39–42，MOSFET Exercise p. 2–3**
|效应¦关系¦条件
|沟道长度调制¦$|I_D|\simeq(ku^2/2)(1+\lambda d)$¦饱和区一阶修正，题给模型优先
|体效应¦$V_{Tn}=V_{T0}+\gamma(\sqrt{2\phi_F+V_{SB}}-\sqrt{2\phi_F})$¦nMOS，p 型体区，源体结反偏
|亚阈值摆幅¦$I_2/I_1=10^{(V_{G2}-V_{G1})/S}$¦两点在同一弱反型直线段，电压单位须一致
#先分本征栅电容，再加重叠
🟠 **MOSFET Exercise p. 4–6**　$C_0=C_{ox}WL$，每边 $C_{ov}=C_{ox}WL_D$。表中已加两侧重叠。
|工作区¦$C_{gs}$¦$C_{gd}$¦$C_{gb}$
|截止¦$C_{ov}$¦$C_{ov}$¦$C_0$
|线性¦$C_0/2+C_{ov}$¦$C_0/2+C_{ov}$¦0
|饱和¦$2C_0/3+C_{ov}$¦$C_{ov}$¦0
漏区若按三边计，$C_{db}=C'_{j,A}WL_d+C_{j,sw}(2L_d+W)$。底面系数按每面积给，侧壁系数按每长度给。[判区](#exam/6) · [电容分配](#exam/7)
`);

sheet(String.raw`
5¦静态逻辑、尺寸与延迟¦由下拉条件到电气性能
🟠 公式表未单列逻辑规则、RC 延迟与开关能量。以下尺寸关系使用等长、同栅氧、阈值幅值相同及等效电阻近似。精确延迟还取决于内节点电容和波形。
#从逻辑式得到两条网络
令 $D$ 为下拉网络的导通条件，输出 $Y=\overline D$。在 nMOS 网络中串联表示与，并联表示或。上拉网络交换串并联关系，每只 pMOS 栅仍接同名输入。
|门¦PDN 接地条件¦PUN 结构
|NAND2¦$AB$¦A 与 B 并联
|NOR2¦$A+B$¦A 与 B 串联
|AOI21¦$AB+C$¦A 并 B 后串 C
|OAI21¦$(A+B)C$¦A 串 B 后并 C
|AOI22¦$AB+CD$¦A 并 B 与 C 并 D 两组串接
|OAI22¦$(A+B)(C+D)$¦A 串 B 与 C 串 D 两组并接
每组二值输入稳定后应恰有一侧导通。两侧都通有争用，两侧都断输出会悬浮。[复合门](#exam/9)
#按通路电阻求宽度
取 $r=\mu_n/\mu_p$，等长同类等宽时有 $R_p/R_n\simeq rW_n/W_p$。$N$ 表示输入数，每一列给出**单只**管宽比。
|目标¦$N$ 输入 NAND 的 $W_p/W_n$¦$N$ 输入 NOR 的 $W_p/W_n$
|最坏路径匹配¦$r/N$¦$Nr$
|所有输入同步翻转¦$r/N^2$¦$N^2r$
反相器用 $N=1$。若把 NAND 的每只 nMOS 做成参考反相器的 $N$ 倍宽，保持 pMOS 不变，即补偿了最坏下拉。NOR 则补偿串联 pMOS。[比较两种路径](#exam/12)
#传播延迟与能量
=t_{pLH}\simeq0.693R_pC_L,\quad t_{pHL}\simeq0.693R_nC_L,\quad t_p=(t_{pLH}+t_{pHL})/2
=t_{10\to90}\simeq2.20R_pC_L,\qquad t_{90\to10}\simeq2.20R_nC_L
=E_{\rm supply}=C_L V_{DD}^2,\qquad P_{\rm sw}=\alpha C_LV_{DD}^2f
这里按输出方向标记 LH 和 HL。能量式指一次完整充电时电源提供的能量，$\alpha$ 为每周期平均充电次数。另有短路与泄漏功耗。[最小尺寸和延迟](#exam/10)
`);

sheet(String.raw`
6¦工艺、掩膜与版图检查¦从俯视图还原截面和电路
🟠 这些判断来自 L06、L07、L09 与 L09b。图层颜色依工具而异，先读图例。截面按题中切线画，掩膜编号只适用于指定工艺。
#制作步骤与材料
|操作¦用来做什么¦可写的英文词
|热氧化¦把表面硅转化成氧化硅¦thermal oxidation
|光刻¦涂胶、曝光、显影形成临时图案¦photoresist, exposure, development
|刻蚀¦去掉开口中的指定材料¦wet etch, dry etch
|选择掺杂¦注入或扩散，形成阱、源漏和体接触¦ion implantation, diffusion, annealing
|薄膜沉积¦在表面增加介质、多晶硅或金属等薄膜¦PVD, CVD
|自对准源漏¦由已经成形的栅遮住沟道区域¦self-aligned source and drain
单管示例可按 active、poly、contact、metal1、焊盘窗口回忆。n 阱 CMOS 还要区分 well 与两类 select。薄栅氧负责栅耦合，厚场氧或浅槽负责器件隔离，层间介质负责导体绝缘。
#四种掺杂组合
|所在体区¦重掺杂区域¦用途
|p 衬底¦$n^+$¦nMOS 源漏
|p 衬底¦$p^+$¦衬底接触，通常接 GND
|n 阱¦$p^+$¦pMOS 源漏
|n 阱¦$n^+$¦阱接触，通常接 $V_{DD}$
先看 poly 是否穿过 active。接触孔把 metal1 接到下方 active 或 poly，via1 连接 metal1 与 metal2。隔着介质的投影交叉并不自动导通。
#识别串并、走线和尺寸
+沿扩散带跨过每根栅，给两边的扩散区标节点。¦串联示例 $Y-A-X-B-GND$。并联示例 $Y-A-GND-B-Y$，两端 Y 必须已接通。
+把金属短接的同一节点合并，再重画 PDN 与 PUN。¦同一栅次序可帮助减少扩散断点，仍须核实每个重复节点的回接。
+沿源漏方向量 L，垂直于电流方向量 W。¦若 $m$ 孔同列且孔宽 $a$、间距 $s$、包围 $e$，总宽至少 $ma+(m-1)s+2e$。
+切线经过的地方逐段画截面。¦先衬底与阱，再重掺杂与隔离，后栅氧、栅、层间介质、孔和金属。
[叠图层](#lab/lay-layers) · [剖面绘制](#exam/8) · [识别门电路](#exam/11) · [共用栅序](#lab/lay-euler)
`);

sheet(String.raw`
7¦两类反相器的 VTC¦翻转点、负一斜率、噪声容限与功率
记 $x=V_{in}$、$y=V_{out}$、$V=V_{DD}$。$v_n=V_{Tn}>0$，$v_p=|V_{Tp}|>0$。以下按课件在输入电源轨处读取输出电平，采用长沟道、忽略沟道长度调制和体偏的模型。
#共同的三个判据
🟠 **L10a p. 4–5，L10b p. 3**
=V_{OH}=y(0),\quad V_{OL}=y(V),\quad NM_L=V_{IL}-V_{OL},\quad NM_H=V_{OH}-V_{IH}
两个 $dy/dx=-1$ 点从左到右的横坐标分别是 $V_{IL},V_{IH}$。$V_M$ 满足 $x=y$。单只 MOS 的阈值用来判导通，不能直接取作反相器翻转点。
#电阻负载反相器
🟠 **L10b p. 2–13**　令 $a=1/(k_nR_L)$，$u=x-v_n$。电流平衡 $I_D=(V-y)/R_L$。
|工作区¦条件¦输出
|截止¦$u\le0$¦$V_{OH}=V$
|饱和¦$y\ge u>0$¦$y=V-u^2/(2a)$
|线性¦$0\le y<u$¦$y=u+a-\sqrt{(u+a)^2-2aV}$
=V_{IL}=v_n+a,\quad V_{IH}=v_n+2\sqrt{2aV/3}-a,\quad V_M=v_n-a+\sqrt{a^2+2a(V-v_n)}
$V_{OL}$ 由 $x=V$ 代入对应区段。左边界须在饱和区，右边界须在线性区。输出低占比为 $p_L$ 时，$P_{DC}\simeq p_LV(V-V_{OL})/R_L$。[完整算例](#exam/13)
#互补 CMOS 反相器
🟢 **公式表 p. 2 末尾**　表中 $V_{th}=V_M$，$V_{T0p}=-v_p$。
=V_M=\frac{\sqrt{k_R}v_n+V-v_p}{1+\sqrt{k_R}},\qquad k_R=\left(\frac{V-v_p-V_M}{V_M-v_n}\right)^2
🟠 **L11b p. 2–14**　$k_R=k_n/k_p$，$k=\mu C_{ox}(W/L)$。先确认 $v_n<V_M<V-v_p$。从低输入到高输入，n/p 依次为截止/线性、饱和/线性、双饱和、线性/饱和、线性/截止。
|位置¦平衡方程与斜率条件
|左侧 $V_{IL}$¦$k_Ru_n^2/2=u_pz-z^2/2$，$k_Ru_n=u_p-2z$
|右侧 $V_{IH}$¦$k_R(u_ny-y^2/2)=u_p^2/2$，$k_R(u_n-2y)=u_p$
其中 $u_n=x-v_n$，$u_p=V-x-v_p$，$z=V-y$。对称条件 $k_R=1,\ v_n=v_p=v_T$ 下，
=V_M=V/2,\qquad V_{IL}=(3V+2v_T)/8,\qquad V_{IH}=(5V-2v_T)/8
稳定逻辑轨下电源电流理想为零。输入停在 $V_M$ 时 $I_{DD}=k_n(V_M-v_n)^2/2$。[尺寸反推](#exam/14) · [对称边界推导](#exam/15)
`);

sheet(String.raw`
8¦存储单元、读写与寻址¦DRAM、6T SRAM、浮栅与 Flash 阵列
🟠 L12 及 NAND Flash 补页的重点是物理状态、选通路径和读写顺序。下列电荷关系从给定的简化电容模型推出。
#阵列组织
若有 $2^N$ 行、$2^M$ 列，每单元 1 bit，每字 $2^b$ bit，则
=N_{\rm bit}=2^{N+M},\qquad N_{\rm word}=2^{N+M-b}
字地址用 $N+M-b$ 位，行选用 $N$ 位，列组选择用 $M-b$ 位。先核对寻址单位。6T SRAM 的单元内晶体管数是单元数的 6 倍，外围另计。[译码图](#lab/mem-array)
#读、写、保持三种状态
|比较项¦1T1C DRAM¦6T SRAM
|数据载体¦电容上的电荷¦两只反相器的交叉反馈
|字线 WL¦控制一只访问管¦同时控制两只访问管
|读出¦预充位线、共享、检测并恢复¦预充位线对、选行、检测差分
|写入¦驱动位线，打开 WL 给电容充放电¦驱动互补位线，开 WL 改变反馈状态
|保持¦漏电使电荷衰减，须刷新¦供电时无需周期刷新
|断电¦数据丢失¦数据丢失
DRAM 暂时忽略外部驱动，存储电容和位线电容的另一极板电位固定时，
=V_f=\frac{C_sV_s+C_bV_b}{C_s+C_b},\quad \Delta V_b=\frac{C_s(V_s-V_b)}{C_s+C_b}
恒定漏电流给 $t_{\max}=C_s\Delta V/I_{\rm leak}$。等效电阻泄漏给 $t_{\max}=R_{\rm leak}C_s\ln(V_0/V_{\min})$。两式对应不同模型。
#浮栅与阵列电流
加入电子使 n 沟道浮栅器件的控制栅阈值升高。读电压置于两个阈值之间。若其他节点与浮栅电位都固定，控制栅耦合电容为 $C_c$，则 $\Delta V_T=-\Delta Q_f/C_c$。
|NOR Flash¦NAND Flash
|共用位线的支路并联，未选支路关断¦读路径经过串联单元，未选单元须施加通过电压
|可由目标支路直接决定读电流¦共享端部连接有利于提高密度，3D NAND 沿垂直方向堆叠
[DRAM 计算](#exam/16) · [SRAM 读写](#exam/17) · [浮栅读窗](#exam/18)
`);

sheet(String.raw`
9¦比例、动态与 Domino 逻辑¦器件计数、求值相位和错误放电
🟠 L13 的主线是上拉网络怎样工作。设数据下拉网络含 N 只管，导通条件为 D。静态互补实现假设上拉也含 N 只管，不含额外输入反相器。
#先判上拉方式和器件数
|逻辑家族¦上拉与下拉¦数量¦主要约束
|静态 CMOS¦完整互补网络¦$2N$¦稳定输入时两侧互补，理想无直流通路
|伪 nMOS¦一只栅接地的常开 pMOS¦$N+1$¦低输出有争用，电平依赖尺寸
|无底管动态门¦时钟 pMOS 和数据 PDN¦$N+1$¦预充时 PDN 必须断开以避免争用
|带底管动态门¦再串时钟 nMOS¦$N+2$¦内部节点靠电容保持，输入须单调
|带底管 Domino¦动态节点后加静态反相器¦$N+4$¦级间信号从 0 起，只可上升
伪 nMOS 等效电阻近似下 $V_{OL}=V_{DD}R_n/(R_p+R_n)$，$P_{\rm low}=V_{DD}^2/(R_p+R_n)$。增强上拉会加快充电，也会提高低态功耗和 $V_{OL}$。
#带底管的相位表
|时刻¦预充 pMOS¦底管¦X 与 Y
|$\phi=0$¦导通¦截止¦X 充高，后置反相器 Y 输出低
|$\phi=1$ 且 D 从未为 1¦截止¦导通¦X 维持高，Y 维持低
|$\phi=1$ 且 D 足够久为 1¦截止¦导通¦X 放低，Y 上升
|同一求值期间 D 又变回 0¦截止¦导通¦X 无法自行充高，Y 仍高
理想单调输入且求值充分时，动态节点 $X=\overline D$，Domino 外部输出 $Y=D$。若直接级联两级动态门，第一级的预充高电平可能令第二级提前放电。
#电荷共享的附加检查
若动态电容 $C_X$ 与初始零电位的内部电容 $C_i$ 接通，且没有其他电流路径，
=V_f=V_{DD}\frac{C_X}{C_X+C_i},\qquad C_i\le C_X\left(\frac{V_{DD}}{V_{IH}}-1\right)
后一式要求共享后仍满足后级高电平要求。若题给内部初始电压，先恢复完整电荷守恒式。[上拉权衡](#exam/19) · [波形](#exam/20) · [级联与共享](#exam/21)
`);

sheet(String.raw`
10¦量纲、验算与英文表述¦常见换算和可用于检查推导的句子
遇到长计算，第一行先写端电压、单位和模型。最后一行回到物理条件。以下英文示例描述的是具体物理判断，作答时用题中的数值、端子或节点替换。
#换算量纲
|给出量¦换算¦常见用途
|nm 与 μm¦$1\,\mathrm{nm}=10^{-7}\,\mathrm{cm}$，$1\,\mu\mathrm m=10^{-4}\,\mathrm{cm}$¦氧化层厚度与耗尽宽度
|面积¦$1\,\mu\mathrm m^2=10^{-8}\,\mathrm{cm^2}$¦单位面积电容乘实际面积
|电容密度¦$1\,\mathrm{F/cm^2}=10^7\,\mathrm{fF/\mu m^2}$¦把氧化层与底面结电容换到同一单位
|电阻时间常数¦$\mathrm{k\Omega}\cdot\mathrm{fF}=\mathrm{ps}$¦传播延迟
|电压与功率¦$\mathrm{mA}\cdot\mathrm{k\Omega}=\mathrm V$，$\mathrm V\cdot\mu\mathrm A=\mu\mathrm W$¦负载线和静态功耗
|电荷与时间¦$\mathrm{fF}\cdot\mathrm V=\mathrm{fC}$，$\mathrm{fC}/\mathrm{pA}=\mathrm{ms}$¦DRAM 保持时间
|阵列容量¦1 B = 8 bit，1 KiB = 1024 B¦按字、按字节寻址
#五个快速验算
+浓度积是否仍为 $n_i^2$？¦热平衡、非简并条件下，多子增加一位数量级，少子应降低一位。
+耗尽宽度是否偏向轻掺杂侧？¦反偏加大使 W 增大，单位面积结电容降低。
+二次方程的根是否满足假设工作区？¦仅在 0 与 $V_{DD}$ 之间还不够，还要比较端电压和过驱动。
+电平与功耗是否来自同一条电源通路？¦串联 n、p 两管的供电电流只计一次。静态电容开路。
+动态节点此前放过电吗？¦同一求值期中后来的低输入不会自动抬高动态节点。
#用英文写出原因
|判断¦英文表达示例
|电中性¦Charge neutrality requires equal magnitudes of fixed charge on the two sides of the junction.
|判饱和¦The device is in saturation because the drain-to-source voltage exceeds the overdrive voltage.
|夹断¦Carriers reaching the pinch-off point are swept into the drain by the electric field.
|体接触¦The n-well is tied to the positive supply to avoid forward biasing the source and drain junctions.
|共导电流¦Both transistors conduct during the transition, allowing a direct current path between the supply rails.
|读后恢复¦Charge sharing disturbs the stored voltage, so the sense amplifier must restore the data.
|错误放电¦Once the dynamic node has discharged, it cannot recharge until the next precharge phase.
[公式表定位](#ref/1) · [晶体管判区](#exam/6) · [电阻负载反相器](#exam/13) · [动态逻辑时序](#exam/20)
`);
