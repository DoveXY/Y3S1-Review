"use strict";

lecture(String.raw`
7¦感应电动势、位移电流与电感¦Time-varying fields and induction¦L07 pp. 3–30 · EM Revision pp. 81–93 · 表 pp. 1–3, 6¦Faraday Lenz Maxwell 运动电动势 法拉第 楞次定律 位移电流 磁链 螺线管 同轴电感 互感
线圈周围出现的电压，既可能来自磁场随时间的变化，也可能来自导线在磁场中运动。先选回路的正绕向，再求它所围曲面上带符号的磁通。
#固定线圈，变化的是磁通¦3–11
右手四指沿回路正方向弯曲，拇指就是面积正法向。设各匝链接的磁通相同，用 $\Phi_B$ 表示**每一匝**的通量，$\Lambda=N\Phi_B$ 表示总磁链。法拉第定律（Faraday’s law）给出沿选定方向的电动势。
=\Phi_B=\iint_S\mathbf B\cdot d\mathbf S,\qquad e=-\frac{d\Lambda}{dt}=-N\frac{d\Phi_B}{dt}
若 $\Phi_B$ 表示每匝相同的磁通，平均电动势为 $e_{\rm avg}=-N\Delta\Phi_B/\Delta t$，瞬时值为 $-N\,d\Phi_B/dt$。若给出的是各匝相加后的磁链，直接对磁链取负导数。磁场在平面上均匀时才可写 $\Phi_B=BA\cos\theta$，角度从法线量起。
~em-faraday
:用楞次定律检查正负号
面对纸面选逆时针为正，法向出纸面。出纸面磁场增强，$d\Phi_B/dt>0$，所以 $e<0$。闭合的纯电阻线圈将有顺时针感应电流，产生指入纸面的场。若原磁场方向不变而强度减弱，感应电流会反转。
例，50 匝，面积每匝 $20$ cm²，垂直磁场在 5 ms 内从 0.1 T 线性增至 0.4 T，正法线朝原磁场。先将面积换成 $2\times10^{-3}$ m²，再得 $e=-50(0.002)(0.3/0.005)=-6$ V。
>表列 p.2 · 固定 N 匝线圈，磁通由每匝计算。楞次定律（Lenz’s law）描述感应效应阻碍**磁通的变化**，变化率为零时可有很大的磁通而没有感应电动势。
^扩展 · 只有圆形区域内的磁场在变化
半径 a 内磁场 $B(t)\hat{\mathbf z}$ 均匀变化，外侧为零。按对称性选半径 r 的同心圆，正向沿 $\hat{\boldsymbol\phi}$。圆周环流为 $2\pi r E_\phi$，包围的有效磁场面积为 $\pi\min(r,a)^2$。
=E_\phi=-\frac{\min(r,a)^2}{2r}\frac{dB}{dt}
因此 $r>a$ 的位置即使局部磁场为零，也能有感应电场。检查 $r=a$ 两侧相接，$r\to0$ 时场强趋于零。
^
#导体运动时先算正电荷受力¦13–17
运动导体中的自由电荷受磁力，单位正电荷对应的作用为 $\mathbf u\times\mathbf B$。将这项沿导线积分，与变化磁场产生的电动势相加。
=e=-\iint_S\frac{\partial\mathbf B}{\partial t}\cdot d\mathbf S+\oint_C(\mathbf u\times\mathbf B)\cdot d\boldsymbol\ell
~em-rail
设两条水平导轨间距 $\ell$，右端滑动杆以速度 $u\hat{\mathbf x}$ 向右运动，磁场 $B\hat{\mathbf z}$ 出纸面。正电荷沿 $-\hat{\mathbf y}$ 受力，杆下端电势高。回路取逆时针正向，杆上积分从下到上，故 $e=-Bu\ell$。由 $\Phi_B=B\ell x$ 求导同样得到 $-B\ell u$。
如果回路总电阻为 R 且忽略自感，电流大小 $Bu\ell/R$，磁力阻碍运动。外力维持恒速，提供的机械功率 $F_{\rm ext}u$ 等于电阻损耗 $I^2R$。整圈一起在匀强磁场中平移时，两个端杆的贡献相互抵消。
!表列 p.2 · 可用运动回路的总磁通求全导数，也可把变化磁场和运动两项分别积分。若已对含面积变化的总磁通求导，不要再加一次运动项。
#给安培定律补上位移电流¦19–23
以正在充电的平板电容为例。环绕导线画一条闭合曲线，同一边界既能张一张穿过导线的面，也能向外鼓起穿过电容间隙。后者没有自由电荷穿过，却必须给出同样的磁场环流。补上的一项就是电位移通量的变化率。
=\oint_C\mathbf H\cdot d\boldsymbol\ell=I_{\rm free}+\frac{d}{dt}\iint_S\mathbf D\cdot d\mathbf S
=\mathbf J_d=\frac{\partial\mathbf D}{\partial t},\qquad \nabla\times\mathbf H=\mathbf J_c+\mathbf J_d
~em-displacement
固定几何、均匀线性介质、忽略漏电与边缘效应，$D=Q/A=\epsilon V/d$。对整个板面积分可得 $I_d=dQ/dt=C\,dV/dt$，等于引线电流。若取半径 $r<a$ 的圆形积分面，有效位移电流只有 $I_d r^2/a^2$。
例，4 nF 电容在 6 μs 内从 2 V 匀速升到 8 V，$I_d=4$ mA。电流恒定，功率却从 8 mW 升到 32 mW。斜坡结束后电压保持 8 V，位移电流归零。
>表列 p.3 · 广义安培定律。**推得** · 均匀介质中的位移电流密度为 $\epsilon\,\partial\mathbf E/\partial t$。在同一积分面上分别算传导和位移项，不能把两个不同面的结果加两次。
#磁链与电感中的匝数¦25–30
在线性磁介质、固定几何、同一电流激励下，自感是本线圈磁链与本线圈电流之比。互感则考察一次侧电流在二次线圈形成了多少磁链。$\Phi_{21}$ 指由 $i_1$ 产生、穿过二次侧每一匝的那部分通量。
=L_1=\frac{N_1\Phi_{11}}{i_1},\qquad M=\frac{N_2|\Phi_{21}|}{|i_1|}
长螺线管长度 $\ell$、截面积 A、绕有 $N_1$ 匝。由安培定律 $H\ell\simeq N_1 i_1$，得 $\Phi_{11}\simeq\mu N_1 i_1A/\ell$。假设二次线圈也链接全部磁通，
=L_1\simeq\frac{\mu N_1^2 A}{\ell},\qquad M\simeq\frac{\mu N_1N_2 A}{\ell}
~em-solenoid
第一个 $N_1$ 来自激励，第二个 $N_1$ 或 $N_2$ 来自对磁链求和。若二次线圈只耦合部分磁通，应使用实际链接的通量。一次电流按斜率改变时，二次开路电动势大小为 $M|di_1/dt|$，极性取决于绕向，参见[点端约定](#l/17)。
>表列 p.2 · 磁链、自感、互感和开路储能。**推得** · 螺线管的几何结果。被动符号下的电感端电压 $v_L=L\,di/dt$ 与线圈自己的反电动势 $e=-L\,di/dt$ 用了不同参考方向。
#同轴结构在哪里取磁通面¦L07 · p.27 · EM Revision · pp. 92–93
同轴线内外半径 $a,b$，芯线流 $+I$，外导体回流 $-I$。介质中 $\mathbf B=\frac{\mu I}{2\pi r}\hat{\boldsymbol\phi}$。若选垂直轴线的圆面，法向沿 z，磁场沿圆周，点积刚好为零。应选从 a 延伸到 b、沿轴长为 $\ell$ 的矩形面。
=\Phi=\int_a^b\frac{\mu I}{2\pi r}\ell\,dr,\qquad L'_{\rm ext}=\frac{\Phi}{I\ell}=\frac{\mu}{2\pi}\ln\frac ba
~em-coax-inductance
取 $\mu=\mu_0$，$b/a=4$，得约 $0.277$ μH/m。这只计两导体之间的外电感。与 [L06](#l/6/s1) 的每米电容相乘，$L'C'=\mu\epsilon$，正是 [L09](#l/9) 无损 TEM 传输线的波速关系。
>**推得** · 表 pp.2, 6 的安培定律、磁链定义和对数积分。问总电感时乘长度，问单位长度时保留 H/m。
?以逆时针为正，沿相应正法向的有向磁通正在减小，感应电动势符号如何？¦1¦零¦正¦负¦法拉第定律含一个负号，负的变化率对应正电动势。
?每匝磁通从 2 mWb 线性变为 0，用时 10 ms，共 20 匝，电动势大小多少？¦2¦0.2 V¦40 V¦4 V¦每匝变化率大小 0.2 Wb/s，再乘 20。
?滑杆速度与均匀静磁场平行，运动电动势是多少？¦0¦零¦$Bu\ell$¦$2Bu\ell$¦速度叉乘磁场为零。
?固定电容线性升压，在升压区间内位移电流怎么变？¦2¦与电压成正比¦恒为零¦恒定¦$I_d=C\,dV/dt$，斜率是常数。
?固定几何、线性介质的长螺线管匝数加倍，自感如何变化？¦0¦变成四倍¦加倍¦不变¦匝数同时影响产生的磁场和磁链的匝数。
?同轴线求每米外电感，用哪种磁通面积元？¦0¦沿轴取 1 m，沿半径取 $dr$¦整圆柱侧面¦$2\pi r\,dr$¦磁场沿方位方向，只有径向与轴向张成的面法向与磁场对齐。
`);

lecture(String.raw`
8¦时谐场、平面波与能量输运¦Phasors, plane waves and power flow¦L08 pp. 3–49 · EM Revision pp. 94–102 · 表 pp. 3–4, 6–7¦Helmholtz Poynting 坡印廷 相量 波阻抗 相速 脉冲 传播方向 平均功率密度 能量守恒 电容充电
看到一个余弦场，先分清时间项和空间项。时间项告诉你振荡速度，空间项告诉你波往哪里走。若问题改问功率，就把电场和磁场做叉乘。
#把共同的时间因子暂时拿走¦3–14
采用 $e^{j\omega t}$ 约定，正弦稳态的物理场为相量乘共同时间因子后取实部。此讲相量用**峰值**。符号 $j^2=-1$。
=E_x(z,t)=E_m\cos(\omega t-\beta z+\phi)
=\widetilde E_x(z)=E_m e^{j(\phi-\beta z)},\qquad E_x(z,t)=\Re\{\widetilde E_x(z)e^{j\omega t}\}
~em-phasor
对时间求一次导数等价于相量乘 $j\omega$，对空间求导仍需对相量函数本身微分。特别地，$d(e^{-j\beta z})/dz=-j\beta e^{-j\beta z}$。由此可把两条旋度方程直接换成相量形式。
=\nabla\times\widetilde{\mathbf E}=-j\omega\mu\widetilde{\mathbf H}
=\nabla\times\widetilde{\mathbf H}=(\sigma+j\omega\epsilon)\widetilde{\mathbf E}
>**推得** · 表 pp.3, 7 的 Maxwell 方程与旋度，线性均匀导电介质中用 $\mathbf J_c=\sigma\mathbf E$，无额外外加电流。把正弦改成余弦要先减 90°。
^例 · 给定电场求磁场的两个分量
若 $\widetilde{\mathbf E}=\hat{\mathbf y}E_0\sin(ax)e^{-jbz}$，它同时随 x、z 改变。旋度给出 $-\partial_z\widetilde E_y$ 与 $\partial_x\widetilde E_y$ 两项。
=\widetilde{\mathbf H}=\frac{E_0 e^{-jbz}}{\omega\mu}\left[-b\sin(ax)\hat{\mathbf x}+ja\cos(ax)\hat{\mathbf z}\right]
在无源无损均匀区还需满足 $a^2+b^2=\omega^2\mu\epsilon$。场随横向位置变化时，不能直接把整个场套成单个均匀平面波。
^
#从场的叉乘追踪能量¦15–20, 49
**坡印廷矢量**（Poynting vector）给出能量穿过单位面积的瞬时速率和方向。积分面先指定法向。若闭面采用外法向，净流入功率等于净流出功率的负值。
=\mathbf S=\mathbf E\times\mathbf H,\qquad P_{\rm out}=\oiint_{\partial V}\mathbf S\cdot d\mathbf A
在没有内部独立能源的区域，净流入等于储场能量的变化率与损耗之和，即 $-P_{\rm out}=dW_{\rm field}/dt+P_{\rm loss}$。逐步核对单位，$\mathbf S$ 为 W/m²，面积积分得 W，再对时间积分得 J。
~em-incidence
如果功率密度在整个测量面均匀，面积 A 与场的关系通过**面法向**夹角 $\theta$ 确定。$P=SA\cos\theta$ 的负号表示与法向相反，不能直接丢掉。
>表列 p.3 · 瞬时功率密度、表面积分与能量。**另记** · 闭合面取外法向时，流入功率要变号。
#圆形电容从侧面接收能量¦17–20
真空间隙圆形平板电容半径 a，板间距 d，充电时安排电场沿正 z。忽略边缘效应并取准静态近似。在边缘 $r=a$，由 [L07 的位移电流](#l/7/s2) 可求磁场。
=\mathbf E=\frac{V}{d}\hat{\mathbf z},\qquad \mathbf H(a)=\frac{I}{2\pi a}\hat{\boldsymbol\phi}
由于 $\hat{\mathbf z}\times\hat{\boldsymbol\phi}=-\hat{\mathbf r}$，有 $\mathbf S(a)=-VI\hat{\mathbf r}/(2\pi ad)$。侧面积恰为 $2\pi ad$，故在 $VI>0$ 时，能量从侧面流入，流入功率为 $VI$。
~em-cap-power
若电压在 T 内从 $V_i$ 线性升至 $V_f$，$I=C(V_f-V_i)/T$ 恒定，功率从 $IV_i$ 线性变到 $IV_f$。功率梯形下的面积应与储能增量相同。
=U_{\rm in}=\frac{P_i+P_f}{2}T=\frac C2(V_f^2-V_i^2)
!**推得** · 表 pp.1, 3, 5–6。只有初始功率为零时才能用三角形面积 $\tfrac12P_fT$。线性变化的是电压，场能通常是时间的二次函数。
#相量算的是哪种功率¦21–23
取 $E_x=E_m\cos\omega t$、$H_y=H_m\cos(\omega t-\delta)$，利用积化和差，瞬时功率密度含一个常量和一个两倍频分量。平均一个周期后，后者积分为零。
=\langle\mathbf S\rangle=\frac12\Re\{\widetilde{\mathbf E}\times\widetilde{\mathbf H}^{\,*}\}
=\langle S_z\rangle=\frac{E_mH_m}{2}\cos\delta
~em-average
在有耗介质中，如果两个场幅都随 $e^{-\alpha z}$ 衰减，平均功率密度随 $e^{-2\alpha z}$ 衰减。无损介质的单个前进波两场同相，但这不代表每种场的电场和磁场都同相。
>表列 p.4 · 时间平均坡印廷矢量。使用峰值相量才有前面的 $1/2$。RMS 相量计算平均功率时不再除以 2。两种相量必须采用相同幅值约定。
#从波动方程读出方向、波速与阻抗¦24–42, 46–48
均匀、线性、无损、无源的介质中，对 $\nabla\times\widetilde{\mathbf E}$ 再取旋度，代入另一条旋度方程。结合 $\nabla\cdot\widetilde{\mathbf E}=0$，消去磁场。对只随 z 变化、沿 x 极化的均匀平面波，得到一维 Helmholtz 方程。
=\frac{d^2\widetilde E_x}{dz^2}+\omega^2\mu\epsilon\widetilde E_x=0
=\widetilde E_x=E_f e^{-j\beta z}+E_b e^{j\beta z}
把相位固定为常数，$\omega t-\beta z=\text{常数}$ 意味着随 t 增大，z 也要增长，所以第一项沿 $+z$ 传播，第二项沿 $-z$ 传播。
~em-travel
=\beta=\omega\sqrt{\mu\epsilon},\qquad u_p=\frac{\omega}{\beta}=\frac{c_0}{\sqrt{\mu_r\epsilon_r}},\qquad \lambda=\frac{u_p}{f}
=\eta=\sqrt{\frac{\mu}{\epsilon}},\qquad \mathbf H=\frac{\hat{\mathbf k}\times\mathbf E}{\eta}
对于单一行波，$\hat{\mathbf k}$ 指传播方向，$\mathbf E,\mathbf H$ 均垂直于它。若 $\mathbf E$ 沿 x、传播沿负 z，$\mathbf H$ 就沿负 y。再用 $\mathbf E\times\mathbf H$ 验证能量方向。
例，50 MHz 正弦波在 $\epsilon_r=9,\mu_r=1$ 介质中传播。$u_p=10^8$ m/s，$\lambda=2$ m，$\beta=\pi$ rad/m，$\eta\simeq125.7$ Ω。若峰值电场 10 V/m，磁场峰值约 79.6 mA/m，平均功率密度约 0.398 W/m²。
>表列 pp.3–4 · 自由空间 $\eta_0=120\pi$ Ω，$c_0=3.00\times10^8$ m/s。**推得** · 用已知的介质参数或时空相位先锁定传播方向，再计算磁场。
#非周期脉冲先平方再积分¦43–45
真空中平面脉冲传播距离 $\ell$ 后延迟 $\ell/c_0$。每个折点都同样右移。时长 T 的脉冲占据空间长度 $c_0T$。电场和磁场一起翻号，能流仍沿同一方向。
=E(\ell,t)=E(0,t-\ell/c_0),\qquad U=\frac{A}{\eta_0}\int E^2(t)\,dt
~em-pulse
矩形场的能量 $U=AE_0^2T/\eta_0$。若从零线性升到 $E_p$，再线性降到零，峰值时刻为 $t_r$，上升段平方积分为 $E_p^2t_r/3$，下降段为 $E_p^2(T-t_r)/3$。两段相加，峰值出现的时刻消失。
=U_{\rm triangle}=\frac{AE_p^2T}{3\eta_0}
>表列 pp.3–4 · 均匀场、正入射，A 是接收面积。按相同能量替换为矩形脉冲时，场幅取 $E_p/\sqrt3$。双极性矩形脉冲逐段平方后相加，电场的时间积分为零也可能传递能量。
?采用 $e^{j\omega t}$，对时间求导对应什么？¦1¦除以 $j\omega$¦乘以 $j\omega$¦乘以 $-j\beta$¦共同的复指数时间因子微分后带出正的 $j\omega$。
?$E_x=E_0\cos(\omega t+\beta z)$ 且 $\omega,\beta>0$，传播方向如何？¦2¦正 x¦正 z¦负 z¦相位固定时 z 随 t 减少，正 x 是极化方向。
?真空波传播方向为正 y，电场为正 z，磁场沿哪里？¦2¦正 y¦负 x¦正 x¦传播方向叉乘电场得到磁场方向。
?自由空间单向正弦波峰值电场为 $E_m$，平均功率密度是多少？¦0¦$E_m^2/(2\eta_0)$¦$E_m/\eta_0$¦$E_m^2/\eta_0$¦平方余弦的周期平均等于一半。
?介质 $\mu_r=1,\epsilon_r=4$，频率 100 MHz，波长多少？¦1¦3 m¦1.5 m¦6 m¦速度为 $1.5\times10^8$ m/s，除以频率得到 1.5 m。
?真空中正入射到同一接收面，电场峰值和时长相同时，三角形脉冲能量是矩形的几分之几？¦2¦四分之一¦一半¦三分之一¦功率正比于电场平方，线性斜坡平方积分带出三分之一。
?圆形电容充电时，沿侧面的外法向算得负功率，说明什么？¦0¦能量穿过侧面进入板间¦计算错误¦电容功率必为负¦闭合面用外法向时向内能流给负通量。
`);
lecture(String.raw`
9¦同轴能流、传输线与反射¦Transmission lines and reflections¦L09 pp. 3–23 · EM Revision pp. 103–107 · 表 pp. 3–4, 6¦同轴电缆 coax TEM RLGC 分布参数电路 电报方程 特性阻抗 传播常数 低损耗 反射系数 匹配
电路上写的 $VI$ 如何到达远方负载？先在横截面上把坡印廷矢量积分出来，再用单位长度的电路描述电压波和电流波。
#同轴线中的场与功率¦3–8
理想同轴线的内导体半径 a、外导体内半径 b。芯线相对于外导体为正电压 V，正电流 I 沿 $+z$。在两导体之间，电场沿径向、磁场沿方位方向。横电磁模式（TEM）中两种场都垂直于传播轴。
=E_r=\frac{V}{r\ln(b/a)},\qquad H_\phi=\frac{I}{2\pi r}
前者由 $E_r\propto1/r$ 再用 $\int_a^b E_r\,dr=V$ 定系数，后者由安培环路得到。由于 $\hat{\mathbf r}\times\hat{\boldsymbol\phi}=\hat{\mathbf z}$，能量沿介质中的正 z 方向输送。
=S_z=\frac{VI}{2\pi r^2\ln(b/a)},\qquad P=\int_a^b S_z\,2\pi r\,dr=VI
~em-coax-power
**只取一圈环带**，半径从 $r_1$ 至 $r_2$，功率占比为 $\ln(r_2/r_1)/\ln(b/a)$。若从内导体起算，包围比例 p 的半径 $r_p=a(b/a)^p$。例如 $a=1$ mm、$b=9$ mm，包围一半功率只需到 3 mm。原因是靠近芯线时局部功率密度更大。
>表列 pp.3, 6 · 环带积分和对数积分。**推得** · 同轴线局部能流与几何平均半径。以上为理想直流或同向行波瞬时量，正弦峰值相量求平均时要另用共轭和 $1/2$。
#每米的四个参数¦10–19
长线不能在同一时刻处处建立相同的电压。截取一小段 $\Delta z$，把导体损耗、磁场储能、介质漏电、电场储能分开建模。撇号提醒每个参数都按单位长度给出。
|单位长度参数¦等效支路¦含义
|$R'$，Ω/m¦串联¦来回两根导体的电阻
|$L'$，H/m¦串联¦电流周围磁场储能
|$G'$，S/m¦并联¦介质中的漏电
|$C'$，F/m¦并联¦导体间电场储能
~em-segment
沿正 z 方向列 KVL，串联阻抗使电压下降。再列 KCL，并联导纳分走一部分电流。除以段长并令 $\Delta z\to0$，在 $e^{j\omega t}$ 相量约定下得到电报方程（telegrapher’s equations）。
=\frac{dV}{dz}=-(R'+j\omega L')I,\qquad \frac{dI}{dz}=-(G'+j\omega C')V
对第一式再求空间导数并代入第二式，得到 $d^2V/dz^2=\gamma^2V$。在均匀无源传输线上，正、反向波叠加构成总量。
=\gamma=\alpha+j\beta=\sqrt{(R'+j\omega L')(G'+j\omega C')}
=V(z)=V_0^+e^{-\gamma z}+V_0^-e^{\gamma z}
=I(z)=\frac{V_0^+e^{-\gamma z}-V_0^-e^{\gamma z}}{Z_0}
>表列 p.4 · 传播常数。**推得** · 三个相量式中都用同一电流正方向。反向波电流项带负号。$\alpha$ 单位 Np/m，$\beta$ 单位 rad/m。
#区分特性阻抗和波速¦19–23
将正向波代回第一条电报方程，$-\gamma V^+=-(R'+j\omega L')I^+$。正向波的电压与电流之比定义为**特性阻抗**（characteristic impedance）。
=Z_0=\frac{V^+}{I^+}=\frac{R'+j\omega L'}{\gamma}=\sqrt{\frac{R'+j\omega L'}{G'+j\omega C'}}
无损线有 $R'=G'=0$。计算阻抗用比值，计算相速用乘积。两者均由单位长度参数决定，不随总线长改变。
=Z_0=\sqrt{\frac{L'}{C'}},\qquad u_p=\frac1{\sqrt{L'C'}},\qquad \beta=\omega\sqrt{L'C'}
~em-line
例，$L'=360$ nH/m，$C'=100$ pF/m。先算 $\sqrt{L'C'}=6$ ns/m，故 $u_p\approx1.67\times10^8$ m/s，$Z_0=60$ Ω。长 2 m 的线单程延迟为 12 ns，若 $f=25$ MHz，整段相位滞后为 $360^\circ f\Delta t=108^\circ$。
!表列 p.4 · $\omega/\beta$ 与无损线的 $1/\sqrt{L'C'}$。**另记** · $Z_0$ 的阻抗比值公式。$\eta=E/H$ 和 $Z_0=V^+/I^+$ 单位相同，同轴线的后者还依赖横截面几何，真空介质不保证线路阻抗是 377 Ω。
#何时可以作低损耗近似¦21–23
先算两个无量纲比值 $R'/(\omega L')$ 与 $G'/(\omega C')$。两者均远小于 1，才可将根号展开到一次项。
=\alpha\simeq\frac12\left(R'\sqrt{\frac{C'}{L'}}+G'\sqrt{\frac{L'}{C'}}\right),\qquad \beta\simeq\omega\sqrt{L'C'}
~em-loss
$\alpha$ 近似为两部分损耗之和。在距离 $\ell$ 处，单一前进波的幅度比为 $e^{-\alpha\ell}$，功率比为 $e^{-2\alpha\ell}$。例如 $\alpha=0.05$ Np/m，传播 10 m 后幅度约 60.7%，功率约 36.8%。
若近似条件不满足，先算两个复数的模与辐角。求乘积时辐角相加，作比时相减，开平方时模开方、辐角减半。对普通无源线路选 $\Re\gamma\ge0$ 且 $\Re Z_0\ge0$ 的相容根。
>**推得** · 表 p.4 的精确传播常数，配合 $(1+x)^{1/2}\approx1+x/2$。对低频或有明显损耗的线路先用精确式。
#负载端反射的三个极限¦表 p.4 · L09 · pp. 19–20
把参考面放在负载端。令入射电压为 $V_i$、反射电压为 $V_r$，负载电压 $V_L=V_i+V_r$，负载电流 $I_L=(V_i-V_r)/Z_0$。用 $V_L=Z_LI_L$ 消元，
=\Gamma_L=\frac{V_r}{V_i}=\frac{Z_L-Z_0}{Z_L+Z_0}
~em-reflection
|终端¦电压反射系数¦负载处现象
|匹配 $Z_L=Z_0$¦0¦只有入射波
|短路 $Z_L=0$¦$-1$¦两电压抵消，电流相加
|开路 $Z_L\to\infty$¦$+1$¦两电流抵消，电压相加
>表列 p.4 · 负载端电压反射系数。**推得** · 若 $Z_0$ 为实正数、线路无损，反射功率占入射功率的 $|\Gamma_L|^2$，负载吸收其余部分。接下来在 [L10](#l/10) 中回到集总参数电路。
?理想 TEM 同轴线内外半径分别为 2 mm、8 mm，从内导体起累计一半功率的半径为多少？¦0¦4 mm¦5 mm¦3 mm¦功率占比为 $\ln(r/a)/\ln(b/a)$，令它为 $1/2$，得 $r=\sqrt{ab}=4$ mm。
?每米介质漏电对应什么参数？¦1¦串联 $R'$¦并联 $G'$¦并联 $C'$¦漏电流通过两导体间的介质，使用并联电导。
?无损线每米 L、C 同时加倍，特性阻抗和相速怎样变？¦1¦均加倍¦阻抗不变，相速减半¦阻抗减半，相速不变¦特性阻抗取每米 L 与 C 比值的平方根，保持不变。相速取乘积平方根的倒数，减半。
?50 Ω 无损线接 150 Ω 电阻，电压反射系数为多少？¦0¦0.5¦−0.5¦0.25¦负载减去特性阻抗再除以和，结果为 100/200。
?若电压反射系数为 $-0.4$，实特性阻抗无损线的反射功率占比为多少？¦2¦−40%¦40%¦16%¦功率比是电压比的模平方。
?无损线开路，负载处哪一项为零？¦0¦总电流¦电压反射系数¦总电压¦电压同相叠加，电流反相抵消。
`);
