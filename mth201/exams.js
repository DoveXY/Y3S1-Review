"use strict";
// All exercises and solutions are newly written. References identify the methods.
example(String.raw`
1¦空间曲线的切向、弧长与力矩¦参数求导 · 点积和叉积¦自编题与解答 · W01 pp. 10–19, 32–41 · Tutorial 1 pp. 2–3¦1,3
质点沿 $\mathbf r(t)=(2\cos t,2\sin t,t)$ 运动，$0\le t\le\pi$，长度单位为 m。恒力 $\mathbf F=(1,2,0)\,\mathrm N$ 作用于质点。
求起点的单位切向与关于原点的力矩，求全程弧长和恒力功。最后说明若沿同一路径反向运动，后两问如何变化。
~mq-coil
#先分开位置、速度与单位切向
=\mathbf r'(t)=(-2\sin t,2\cos t,1),\quad |\mathbf r'|=\sqrt5
始点 $\mathbf r(0)=(2,0,0)$，初速度 $(0,2,1)$。**单位切向**为 $(0,2,1)/\sqrt5$。速度虽与切向平行，长度并不等于 1。
#用力臂和力做叉积
力臂从参考点指向施力点。这里参考点就是原点，故
=\boldsymbol\tau(0)=(2,0,0)\times(1,2,0)=(0,0,4)\,\mathrm{N\,m}
沿力臂的分量不会产生转矩。只取 $F_y=2$ 乘长为 2 的力臂也得到 4，方向由右手定则确认。
#弧长和功分别积分
=\ell=\int_0^\pi\sqrt5\,dt=\pi\sqrt5\,\mathrm m
=W=\int_0^\pi(-2\sin t+4\cos t)\,dt=-4\,\mathrm J
恒力还可直接点乘总位移 $(-4,0,\pi)$，同样得到 $-4$。反向后长度相同，功变成 $4\,\mathrm J$。
!若得到 $|\mathbf F|\ell$，等于假设力在每个位置都平行于运动方向。在这道题中，力固定而速度方向一直在变化。
`);

example(String.raw`
2¦同一点上的方向导数、法向和切平面¦单位化 · 极值方向 · 平面方程¦自编题与解答 · W02 pp. 4–11 · Tutorial 2 pp. 1–3¦1,2
温度场为 $T=x^2+2y^2+3z^2$。在 $P=(1,-1,1)$ 处，求朝 $Q=(3,0,-1)$ 的方向导数、温度下降最快的单位方向，以及过 $P$ 的等温面切平面。
再判断从 $P$ 沿 $\mathbf b=(2,1,0)$ 的直线运动，温度是否始终不变。
#用两个点之差规定方向
=\nabla T(P)=(2,-4,6),\qquad Q-P=(2,1,-2)
位移长度为 3。因此
=D_{Q-P}T(P)=\frac{4-4-12}{3}=-4
负号说明沿指定方向走的最初一小段会降温。
#最大下降率和等温面
梯度模为 $2\sqrt{14}$。最快下降的单位方向是 $(-1,2,-3)/\sqrt{14}$，沿此方向的变化率为 $-2\sqrt{14}$。
该点温度为 6，等温面为 $x^2+2y^2+3z^2=6$。取与梯度同向的简化法向 $(1,-2,3)$，切平面为
=(x-1)-2(y+1)+3(z-1)=0\quad\Rightarrow\quad x-2y+3z=6
#一阶变化率为零能说明多少
$\nabla T(P)\cdot\mathbf b=4-4=0$，因此该方向位于切平面内。在整条直线上则有
=T(P+s\mathbf b)=(1+2s)^2+2(-1+s)^2+3¦=6+6s^2
>只有 $s=0$ 处的一阶变化率为零。可写 “The line is tangent to the level surface at P, but does not lie on it.”
`);

example(String.raw`
3¦证明叉积的散度恒等式¦分量展开 · 恢复旋度 · 数值核对¦自编题与解答 · W02 pp. 21, 27–33 · Final Review p. 3¦2,6
两向量场 $\mathbf a,\mathbf b$ 连续可微。证明 $\nabla\cdot(\mathbf a\times\mathbf b)=\mathbf b\cdot(\nabla\times\mathbf a)-\mathbf a\cdot(\nabla\times\mathbf b)$，并用 $\mathbf a=(-y,x,z),\ \mathbf b=(0,0,x^2)$ 验证。
#从左边取三个分量
记 $\mathbf a=(p,q,r)$，$\mathbf b=(u,v,w)$。先写叉积再做散度，以免把 $\nabla$ 当成普通向量在因子间移动。
=\nabla\cdot(\mathbf a\times\mathbf b)=\partial_x(qw-rv)¦+\partial_y(ru-pw)+\partial_z(pv-qu)
#按导数落在哪个场上分组
由乘积法则，每项产生两部分。收集所有只对 $\mathbf a$ 求导的部分。
=u(r_y-q_z)+v(p_z-r_x)+w(q_x-p_y)¦=\mathbf b\cdot(\nabla\times\mathbf a)
收集只对 $\mathbf b$ 求导的部分，再提出总负号。
=-p(w_y-v_z)-q(u_z-w_x)-r(v_x-u_y)¦=-\mathbf a\cdot(\nabla\times\mathbf b)
两组相加即得原式。两侧都是标量。
#用具体向量场检查符号
左侧 $\mathbf a\times\mathbf b=(x^3,x^2y,0)$，散度为 $4x^2$。右侧 $\nabla\times\mathbf a=(0,0,2)$，$\nabla\times\mathbf b=(0,-2x,0)$。
=\mathbf b\cdot(0,0,2)-\mathbf a\cdot(0,-2x,0)¦=2x^2-(-2x^2)=4x^2
!两个场若选得过于简单，两个旋度都为零，会掩盖正负号错误。这里特意保留了两项。
`);

example(String.raw`
4¦从 Maxwell 方程导出磁场波动方程¦交换偏导 · 展开二重旋度¦自编题与解答 · W06 pp. 19–20 · Final Review p. 4¦2,6
无源真空中，足够光滑的场满足 $\nabla\cdot\mathbf B=0$、$\nabla\times\mathbf E=-\mathbf B_t$、$\nabla\times\mathbf B=\mu_0\varepsilon_0\mathbf E_t$。推导 $\mathbf B$ 满足的二阶方程，要求至少展示一个分量的计算，并给出波速。
#对已含磁场旋度的方程再取旋度
右端的系数为常数，时间和空间偏导可交换。用另一条旋度方程消掉 $\mathbf E$。
=\nabla\times(\nabla\times\mathbf B)=\mu_0\varepsilon_0\,\partial_t(\nabla\times\mathbf E)=-\mu_0\varepsilon_0\mathbf B_{tt}
#展开第一分量，补出散度的梯度
记 $\mathbf B=(P,Q,R)$。第一分量为
=\partial_y(Q_x-P_y)-\partial_z(P_z-R_x)¦=Q_{xy}+R_{xz}-P_{yy}-P_{zz}
加减 $P_{xx}$，得到 $\partial_x(P_x+Q_y+R_z)-\Delta P=-\Delta P$。另外两项按循环置换同理。此处用到了磁场无散度。
#令负号相消并识别波速
=\mathbf B_{tt}=\frac{1}{\mu_0\varepsilon_0}\Delta\mathbf B,\qquad c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}
>英文结论可写 “Each Cartesian component of the magnetic field satisfies the scalar wave equation with the same propagation speed.”
!代回平面波 $P=\cos(kz-\omega t)$，应得到 $\omega^2=c^2 k^2$。若出现负的频率平方，回查 Faraday 定律前的负号。
`);

example(String.raw`
5¦定参数使线积分路径无关，再换路验算¦旋度判别 · 补全势函数 · 分段积分¦自编题与解答 · W03 pp. 13–16, 18–28 · Tutorial 3 pp. 2–3¦2,3
在整个三维空间中给 $\mathbf F=(2xy+z,x^2+az,x+2y)$。求常数 $a$ 使场保守。用势函数算从 $O=(0,0,0)$ 到 $P=(1,2,1)$ 的功，再按先变 $x$、再变 $y$、最后变 $z$ 的折线直接验算。
最后求 $a=3$ 时，同一折线与先变 $z$、再变 $y$、最后变 $x$ 的折线之间的功之差。
#先看定义域和交叉偏导
所有分量都是多项式，定义域开且单连通，旋度为零就足够。写 $\mathbf F=(P_1,P_2,P_3)$。
=\nabla\times\mathbf F=(2-a,1-1,2x-2x)
故恰在 $a=2$ 时为保守场。
#对一个分量积分，另外两个分量补全
由 $\Phi_x=2xy+z$ 得 $\Phi=x^2y+xz+h(y,z)$。对 $y$ 求导，比较得 $h_y=2z$，所以 $h=2yz+k(z)$。对 $z$ 求导，再比较得 $k'=0$。
=\Phi=x^2y+xz+2yz+C,\qquad W=\Phi(P)-\Phi(O)=2+1+4=7
#逐段计算并比较换路后的差异
第一条折线的三段贡献依次为 0、$\int_0^2 1\,dy=2$、$\int_0^1(1+4)\,dz=5$，与 $a$ 无关，总功为 7。
第二条折线的第一段为 0，第二段为 $\int_0^2a\,dy=2a$，末段为 $\int_0^1(4x+1)\,dx=3$。因此 $a=2$ 时同为 7，$a=3$ 时为 9，第一条减第二条得 $-2$。
!两条特定路径的答案相同并不能单独证明路径无关。找出任意一对不同的结果，倒是足够否定它。
`);

example(String.raw`
6¦同一张三角形上的质量与通量¦投影域 · 单位法向 · 面密度¦自编题与解答 · W04 pp. 14–18, 29–36 · Final Review pp. 6–7¦1,4
平面 $2x+y+z=2$ 在第一卦限截出三角形 $S$，面密度为 $\sigma=1+x$，流场为 $\mathbf F=(x,y,z)$。求曲面质量以及向上通量，并说明若法向翻转，结果怎样变化。
~mq-plane
#写清投影区域和两种面积元
由 $z=2-2x-y\ge0$ 得 $D:0\le x\le1,\ 0\le y\le2-2x$。取向上法向，有
=d\mathbf S=(2,1,1)\,dx\,dy,\qquad dS=\sqrt6\,dx\,dy
投影三角形底长 1、高 2，面积为 1。
#质量用实际面积
=M=\sqrt6\int_0^1(1+x)(2-2x)\,dx=\frac{4\sqrt6}{3}
还可用形心验算。面密度是线性的，平均值等于形心处的值 $1+1/3$，实际面积为 $\sqrt6$。
#通量用带方向的面积
=\mathbf F\cdot d\mathbf S=(2x+y+z)\,dx\,dy=2\,dx\,dy
利用平面方程直接消去变量，总通量为 $2\cdot1=2$。向下时通量变为 $-2$，质量保持 $4\sqrt6/3$。
!若这里再乘一次 $\sqrt6$，说明把面积放大倍数算了两次。改用单位法向 $(2,1,1)/\sqrt6$ 与实际面积元点乘能看出抵消。
`);

example(String.raw`
7¦椭圆弧开口如何补成闭路¦Green 定理 · 回程积分 · 直接验算¦自编题与解答 · W05 pp. 4–11 · Final Review p. 8¦3,5
上半椭圆弧 $C:x^2/4+y^2=1,\ y\ge0$ 由 $(-2,0)$ 走向 $(2,0)$。用 Green 定理计算 $I=\int_C (x^2-2y)\,dx+3x\,dy$，再直接参数化验算。
~mq-arc
#规定正向再决定符号
沿题设弧从左向右走，下方区域在行进方向的右侧。补直径 $D:(2,0)\to(-2,0)$ 后整圈为顺时针。Green 的标准正向是逆时针，因此要加负号。
#计算整圈和补线
$P=x^2-2y,\ Q=3x$，故 $Q_x-P_y=3-(-2)=5$。上半椭圆面积为 $\pi\cdot2\cdot1/2=\pi$。
=I+I_D=-5\pi,\qquad I_D=\int_2^{-2}x^2\,dx=-\frac{16}{3}
于是 $I=16/3-5\pi$。沿直径 $dy=0$，但 $x^2dx$ 仍有贡献。
#不借助定理复核
令 $x=-2\cos t,\ y=\sin t,\ 0\le t\le\pi$，有 $dx=2\sin t\,dt,\ dy=\cos t\,dt$。
=I=\int_0^\pi(8\cos^2t\sin t-4\sin^2t-6\cos^2t)\,dt
第一项用 $u=\cos t$ 得 $16/3$，后两项各利用 $\int_0^\pi\sin^2t\,dt=\int_0^\pi\cos^2t\,dt=\pi/2$，合为 $-5\pi$。两种方法相符。
`);

example(String.raw`
8¦补圆盘求圆锥侧面通量¦Gauss 定理 · 柱坐标 · 直接面积元¦自编题与解答 · W05 pp. 17–25 · Final Review pp. 12–18¦4,5
立体 $V$ 由 $0\le z\le2,\ x^2+y^2\le z^2$ 给出。求场 $\mathbf F=(x,2y,3z+1)$ 穿过圆锥侧面 $S$ 的外通量。要求先用散度定理，再直接参数化验证，顶盘不计入所求面。
~mq-cone
#补面后积分散度
场在立体及其边界附近光滑。补上 $z=2$ 的顶盘 $D$，构成外向闭合面。散度为 $1+2+3=6$，横截面半径为 $z$。
=\Phi_{S}+\Phi_D=6\int_0^2\pi z^2\,dz=16\pi
#扣掉不属于题目的那一片
顶盘外法向朝 $+z$，场的法向分量为 $3\cdot2+1=7$，盘面积为 $4\pi$。因此
=\Phi_D=28\pi,\qquad \Phi_S=16\pi-28\pi=-12\pi
负通量表示在指定外法向下，侧面净流向内部。侧面法向有向下分量，与较强的向上流相反。
#侧面直接积分
取 $\mathbf r(\theta,z)=(z\cos\theta,z\sin\theta,z)$。叉积 $\mathbf r_\theta\times\mathbf r_z=(z\cos\theta,z\sin\theta,-z)$，在 $\theta=0$ 处朝正 $x$ 且向下，符合侧面外法向。
=\mathbf F\cdot(\mathbf r_\theta\times\mathbf r_z)=z^2\cos^2\theta+2z^2\sin^2\theta-3z^2-z
先对 $\theta$ 从 0 到 $2\pi$ 积分，得 $-3\pi z^2-2\pi z$。再对 $z$ 从 0 到 2 积分，仍为 $-12\pi$。
!若得 $+12\pi$，优先检查叉积顺序。若得 $16\pi$，检查是否把整面通量直接当成了侧面通量。
`);

example(String.raw`
9¦倾斜交线的环流与两种验算¦Stokes 定理 · 投影 · 参数积分¦自编题与解答 · W05 pp. 27–37 · Final Review pp. 12–13, 19¦3,4,5
空间曲线 $C$ 是圆柱 $x^2+y^2=4$ 与平面 $z=1+2x-y$ 的交线，从正 $z$ 轴看为逆时针。给定 $\mathbf F=(-y,2x,x)$，求 $\oint_C\mathbf F\cdot d\mathbf r$。分别使用 Stokes 定理和直接法。
~mq-tilt
#在平面上取有向面积元
从上看逆时针对应向上的法向。选平面内由交线围成的椭圆面。其投影为半径 2 的圆盘 $D$，有 $d\mathbf S=(-2,1,1)\,dx\,dy$。
#用常向量把积分降为面积
=\nabla\times\mathbf F=(0,-1,3)
=\oint_C\mathbf F\cdot d\mathbf r=\iint_D(0,-1,3)\cdot(-2,1,1)\,dx\,dy¦=2\cdot4\pi=8\pi
法向的第二分量贡献 $-1$，若只保留旋度第三分量，会把斜面当成水平面。
#直接代入曲线并核对
取 $x=2\cos t,\ y=2\sin t,\ z=1+4\cos t-2\sin t$，$0\le t\le2\pi$。将三个微分逐项代入。
=\mathbf F\cdot\mathbf r'=4\sin^2t+8\cos^2t¦-8\sin t\cos t-4\cos^2t
化简得 $4-8\sin t\cos t$，交叉项在整周期内积分为零，故仍为 $8\pi$。
>英文方向说明可写 “The upward-pointing normal induces the given counterclockwise orientation when viewed from above.”
`);

example(String.raw`
10¦带热源的变截面杆怎样建模¦控制体 · 变系数通量 · 边界条件¦自编题与解答 · W06 pp. 10–17 · W10 pp. 4–7¦6,10
长度为 $L$ 的杆横截面积 $A(x)>0$ 随位置变化，材料的 $\rho,c_p,\kappa$ 均为正常数，侧壁绝热。单位体积内均匀产热率为 $s>0$，每一横截面温度近似均匀。左端恒为 $T_0$，右端绝热，初温为 $f(x)$。
推导控制方程与初边值条件。在等截面特例中求稳态温度，并用热量收支核对。
~mq-rod
#给每个量配上正确的面积因子
沿正 $x$ 的热流密度为 $q=-\kappa T_x$，截面热流率为 $Aq$。在任意固定段 $[a,b]$ 内，储热的变化等于左端流入减右端流出再加内部产热。
=\frac{d}{dt}\int_a^b\rho c_p A T\,dx¦=(Aq)(a,t)-(Aq)(b,t)+\int_a^b As\,dx
#局部化并列条件
用微积分基本定理将端点差写成 $-\int_a^b(Aq)_x\,dx$，由区间任意性得
=\rho c_pA T_t=(\kappa A T_x)_x+As
=T(0,t)=T_0,\qquad T_x(L,t)=0,\qquad T(x,0)=f(x)
展开散度会出现 $\kappa A'T_x$。截面积随位置变化时，不能直接从导数内约掉。
#等截面稳态与物理核对
令 $T_t=0,\ A'=0$，得到 $T''=-s/\kappa$。一次积分并用 $T'(L)=0$，得 $T'=s(L-x)/\kappa$，再用左端温度。
=T(x)=T_0+\frac{s}{\kappa}\left(Lx-\frac{x^2}{2}\right)
左端沿正 $x$ 的热流密度为 $q(0)=-sL$。左端外法向朝负 $x$，故外流率为 $AsL$，等于全杆产热率。温度最高点在右端，与绝热条件一致。
`);

example(String.raw`
11¦不对称方波的系数与跳点取值¦先减均值 · 奇偶判断 · 周期拼接¦自编题与解答 · W07 pp. 9–16 · Final Review p. 20¦7
设 $f$ 以 4 为周期，在 $-2<x<0$ 时为 $-1$，在 $0<x<2$ 时为 3，另设 $f(0)=8$。求实傅里叶级数及其在 $x=0,1,2$ 处的和，再由其中一个点求 $1-1/3+1/5-\cdots$。
~mq-square
#先把常数项单独拿出来
半周期 $L=2$。平均值是 $[(-1)\cdot2+3\cdot2]/4=1$，所以 $a_0=2$。减去平均值后，除孤立点以外只剩振幅为 2 的奇方波，因此所有正阶余弦系数均为零。
#用正半段算正弦系数
=b_n=\frac{2}{2}\int_0^2 2\sin\frac{n\pi x}2\,dx=\frac4{n\pi}[1-(-1)^n]
只有奇数阶留下。级数为
=f(x)\sim 1+\frac8\pi\sum_{j=0}^\infty\frac{\sin((2j+1)\pi x/2)}{2j+1}
#先判断连续，再代具体点
|位置¦左、右极限¦级数和
|$0$¦$-1,\ 3$¦$1$
|$1$¦$3,\ 3$¦$3$
|$2$¦$3,\ -1$，右侧接下一周期¦$1$
在 $x=1$ 处，$\sin((2j+1)\pi/2)=(-1)^j$。故 $3=1+(8/\pi)\sum_{j\ge0}(-1)^j/(2j+1)$，所求为 $\pi/4$。
!单个点的赋值不改变积分系数。不能把给定的 $f(0)=8$ 直接当成级数和。
`);

example(String.raw`
12¦同一函数的半区间正弦和余弦展开¦分部积分 · 端点差异¦自编题与解答 · W07 pp. 20–27 · Final Review pp. 21–22 · Tutorial 7 p. 3¦7,9,10
对 $0<x<2$ 上的 $f(x)=2-x$，求半区间正弦级数和余弦级数。比较二者在 $x=0$ 与 $x=2$ 的取值，并说明哪一种展开适合两端绝热的热方程。
#共用的波数和半区间归一化
取 $L=2,\ k_n=n\pi/2$。两种正阶系数前均乘 $2/L=1$。对正弦展开，积分一次并保留 $x=0$ 处的边界项。
=b_n=\left[-\frac{(2-x)\cos k_nx}{k_n}-\frac{\sin k_nx}{k_n^2}\right]_0^2=\frac{4}{n\pi}
=f(x)\sim\sum_{n=1}^\infty\frac4{n\pi}\sin\frac{n\pi x}{2}
#余弦系数单独计算零阶
常数项 $a_0/2=\tfrac12\int_0^2(2-x)\,dx=1$。对 $n\ge1$，
=a_n=\left[\frac{(2-x)\sin k_nx}{k_n}-\frac{\cos k_nx}{k_n^2}\right]_0^2¦=\frac{4[1-(-1)^n]}{n^2\pi^2}
=f(x)\sim 1+\frac8{\pi^2}\sum_{j=0}^\infty\frac{\cos((2j+1)\pi x/2)}{(2j+1)^2}
#核对端点与边界条件
奇延拓在 $x=0$ 处发生从 $-2$ 到 2 的跳跃，正弦级数在两端均取零。偶延拓给余弦级数，在 0 处取 2，在 2 处取零。
绝热条件为 $u_x=0$，取余弦模态并保留平均值。原始函数在端点的一侧导数非零，时间零点的角点相容性要另说，热流条件按 $t>0$ 理解。
>检查高频衰减，正弦系数按 $1/n$，正阶非零余弦系数按 $1/n^2$，与两种延拓的连续性不同相符。
`);

example(String.raw`
13¦偏心拨弦的分段积分与消失模态¦拐点分部积分 · 正弦系数 · 峰高检验¦自编题与解答 · W07 pp. 24–26 · W09 pp. 15–16¦7,9
一根单位长的弦两端固定。在 $x=1/3$ 处拨到高度 1，左右两段各成直线，求该形状的半区间正弦系数，指出哪些模态未被激发，并推得不被 3 整除的正整数的平方倒数之和。
~mq-pluck
#按斜率分两段
设 $K=n\pi$。位移函数左段为 $3x$，右段为 $3(1-x)/2$。取 $b_n=2\int_0^1 f(x)\sin Kx\,dx$，两段各做分部积分。两端位移为零，内点位移连续，所以第一轮边界项全消。
#斜率跳变量决定系数
=b_n=\frac2K\left[3\int_0^{1/3}\cos Kx\,dx-\frac32\int_{1/3}^1\cos Kx\,dx\right]
=b_n=\frac{9}{n^2\pi^2}\sin\frac{n\pi}{3}
当 $n$ 是 3 的倍数时，系数为零。波形关于中点不对称，不能照搬中点拨弦时“偶数模态为零”的结论。
#在拨弦点检验总和
拐点处函数仍连续，级数收敛到 1。代入 $x=1/3$ 时有 $\sin^2(n\pi/3)=3/4$ 对所有不被 3 整除的 $n$ 成立。
=1=\frac{27}{4\pi^2}\sum_{\substack{n\ge1\\3\nmid n}}\frac1{n^2}
故所求为 $4\pi^2/27$。若静止释放，时间因子用 $\cos(cn\pi t)$，不再另加正弦时间项。
`);

example(String.raw`
14¦变系数一阶方程与数据唯一性¦特征不变量 · 给定数据的覆盖范围¦自编题与解答 · Lecture 8 Notes pp. 4–5 · Final Review p. 23¦8
在 $x>0$ 解 $xu_x+3yu_y=0$，且 $u(2,y)=\cos y$。若改成只给 $u(2,8)=\cos8$，解还唯一吗？若改给 $u(x,x^3)=x$ 又如何？
#构造沿轨道不变的变量
由于 $x>0$，可以用 $x$ 当参数，列 $dy/dx=3y/x$。直接求导可避开除以 $y$ 时可能漏掉的零解。
=\frac{d}{dx}\left(\frac{y}{x^3}\right)=\frac{y'}{x^3}-\frac{3y}{x^4}=0
于是 $p=y/x^3$ 不变，$u=F(p)$。每条特征曲线 $y=px^3$ 都与 $x=2$ 恰好相交一次。
#在数据线上确定函数
$F(y/8)=\cos y$。令 $s=y/8$，得 $F(s)=\cos(8s)$，故
=u(x,y)=\cos\left(\frac{8y}{x^3}\right)
验算 $xp_x+3yp_y=-3y/x^3+3y/x^3=0$，原 PDE 成立，且 $x=2$ 时还原给定数据。
#区分不唯一和无解
只给一点时仅确定 $F(1)=\cos8$。例如 $F(s)=\cos8$ 和 $F(s)=\cos8+s-1$ 都满足，解不唯一。
若沿 $y=x^3$ 要求 $u=x$，整条线的特征变量均为 1，必须有 $F(1)=x$ 对所有 $x>0$ 成立，矛盾。因此不存在满足该条件的解。
>英文说明可写 “The prescribed curve is itself a characteristic, so the solution must be constant along it.”
`);

example(String.raw`
15¦半直线上的入口、初态和相容条件¦回溯脚点 · 分段解 · 反向流动¦自编题与解答 · W08 p. 14 · Tutorial 8 p. 2¦6,8
在 $x,t>0$ 内，$u_t+2u_x=0$，给 $u(x,0)=x^2$、$u(0,t)=2t^2$。求解，计算 $u(5,1)$ 和 $u(1,2)$，判断两支在分界线上能否一阶连续拼合。若方程改成 $u_t-2u_x=0$，数据还能同时成立吗？
~mq-back
#从目标点回到已知数据
特征量 $x-2t$ 不变。若 $x\ge2t$，脚点为 $(x-2t,0)$。若 $x<2t$，脚点为 $(0,t-x/2)$。因此
=u(x,t)=\begin{cases}(x-2t)^2,&x\ge2t,\\ 2(t-x/2)^2,&0<x<2t.\end{cases}
前一点取第一支，$u(5,1)=9$。后一点取第二支，$u(1,2)=9/2$。
#检查分界线
令 $s=x-2t$，两支等于 $s^2$ 与 $s^2/2$。在 $s=0$ 处函数值与一阶导数均为零，所以解为 $C^1$。二阶导数分别为 2 和 1，不能再说二阶连续。
#反向速度时左端成为出流端
速度为 $-2$ 时，回溯脚点总在初始线的 $x+2t$ 处，因此 $u=(x+2t)^2$。它强制给出 $u(0,t)=4t^2$，与要求的 $2t^2$ 冲突。
!无解的原因是出流端被施加了不相容的数据。若恰好给定 $4t^2$，它只是由初值自动决定的冗余条件。
`);

example(String.raw`
16¦含混合偏导的波怎样分成两列¦主部判别 · 常系数因式分解 · 双初值¦自编题与解答 · W08 pp. 16–23 · Tutorial 8 pp. 2–3¦8,9
在整条实线上，对 $u_{tt}+u_{xt}-6u_{xx}=0$ 判型并求通解。再用 $u(x,0)=x^2,\ u_t(x,0)=10x$ 定出特解。指出两列波各自的速度。
#先合并混合项再读系数
按 $Au_{xx}+2Bu_{xt}+Cu_{tt}$ 排列，有 $A=-6,\ B=1/2,\ C=1$。故 $B^2-AC=25/4>0$，方程为双曲型。
=(\partial_t+3\partial_x)(\partial_t-2\partial_x)u=0
令 $\xi=x-3t,\eta=x+2t$，两算子分别为 $5\partial_\eta$ 和 $-5\partial_\xi$，所以 $u_{\xi\eta}=0$。两次积分得 $u=F(x-3t)+G(x+2t)$。前者向右速度 3，后者向左速度 2。
#初值变成两个关于导数的方程
=F+G=x^2,\qquad -3F'+2G'=10x
对第一式求 $x$ 导数得 $F'+G'=2x$。联立可得 $F'=-6x/5,\ G'=16x/5$。积分常数相反，在最终解中抵消。
=u(x,t)=-\frac35(x-3t)^2+\frac85(x+2t)^2
#展开成多项式快速检查
整理后 $u=x^2+10xt+t^2$，因此 $u_{tt}+u_{xt}-6u_{xx}=2+10-12=0$。代 $t=0$ 同时恢复两个初值。
!此处两列波的速度大小不同，标准对称波的 d’Alembert 公式不能直接套用。
`);

example(String.raw`
17¦弦的初速度与自由端的零模态¦空间特征值 · 速度投影 · 初态验算¦自编题与解答 · W09 pp. 9–24 · Tutorial 9 pp. 1–3 · Final Review p. 29¦7,8,9
求 $u_{tt}=4u_{xx}$ 在 $0<x<\pi$ 上的两组解。甲为两端固定，初位移 $2\sin2x$、初速度 $3\sin x$。乙为两端自由，初位移 $1+2\cos2x$、初速度 $-1+3\cos x$。
解释两组正阶频率为什么相同，以及乙的平均位移如何变化。
#推导共同的正特征值
令 $u=XT$，有 $X''+\lambda X=0,\ T''+4\lambda T=0$。对 $\lambda=k^2>0$，固定端先令余弦系数为零，自由端先令正弦系数为零。另一端均给 $\sin(k\pi)=0$，故 $k=n$，$\omega_n=2n$。
$\lambda<0$ 时，施加左端条件后只剩 $\sinh$ 或 $\cosh$，右端条件迫使系数全零。$\lambda=0$ 时固定端没有非零解，自由端允许常数。
#甲按正弦展开
初位移只给第二模态，时间因子为 $2\cos(4t)$。初速度只给第一模态，分到的正弦时间系数为 $3/\omega_1=3/2$。
=u_{\mathrm A}=2\cos(4t)\sin2x+\frac32\sin(2t)\sin x
代 $t=0$ 得初位移，对时间求导后再代 0 得 $3\sin x$。两端因正弦而始终固定。
#乙按余弦展开，另加零模态
常数空间模态满足 $T_0''=0$。其初始平均位移与平均速度分别为 1、$-1$，所以 $T_0=1-t$。正阶部分把甲的空间正弦换成余弦。
=u_{\mathrm B}=1-t+2\cos(4t)\cos2x+\frac32\sin(2t)\cos x
验算 $u_x(0,t)=u_x(\pi,t)=0$。所有正阶余弦在 $[0,\pi]$ 的积分都为零，空间平均值正是 $1-t$。
>初速度投影要除以正阶频率。平均速度直接成为线性时间项的系数，不经过这一除法。
`);

example(String.raw`
18¦非零定温边界与多项式初温¦减稳态 · 两次分部积分 · 远期形状¦自编题与解答 · W06 pp. 14–15 · W10 pp. 9–15 · Tutorial 10 pp. 1–2¦7,10
长度为 1 的杆满足 $u_t=\tfrac12u_{xx}$，两端保持 $u(0,t)=2,\ u(1,t)=4$，初温为 $u(x,0)=2+2x+x(1-x)$。求温度分布、长期极限及最慢衰减模态的时间常数。
~mq-heat
#边界不齐次，先取一条直线
令 $s''=0,\ s(0)=2,\ s(1)=4$，得到 $s(x)=2+2x$。改用 $v=u-s$，则 $v_t=\tfrac12v_{xx}$，两端为零，且 $v(x,0)=x(1-x)$。
#推导空间模态与时间因子
设 $v=XT$，得到 $X''+\lambda X=0,\ T'+(\lambda/2)T=0$。由 $X(0)=X(1)=0$，特征值为 $(n\pi)^2$，空间因子为 $\sin(n\pi x)$。时间因子为 $\exp[-(n\pi)^2 t/2]$。
#两次分部积分计算初温系数
记 $K=n\pi$，令 $f=x(1-x)$。两次分部积分中，先利用 $f(0)=f(1)=0$，再利用 $\sin K=\sin0=0$。
=C_n=2\int_0^1 f\sin Kx\,dx=\frac2K\int_0^1 f'\cos Kx\,dx
=C_n=-\frac{2}{K^2}\int_0^1 f''\sin Kx\,dx=\frac{4[1-(-1)^n]}{(n\pi)^3}
#加回稳态并检查长期行为
=u(x,t)=2+2x+\sum_{\substack{n\ge1\\n\ \mathrm{odd}}}\frac{8e^{-n^2\pi^2 t/2}}{n^3\pi^3}\sin(n\pi x)
两端的正弦项都为零。长时间后所有正阶贡献消失，得到 $2+2x$。第一模态系数非零，时间常数为 $2/\pi^2$。
!若展开原始初温又另加稳态，则 $t=0$ 时会把那条直线重复计算。先明确待展开的是 $v(x,0)$。
`);

example(String.raw`
19¦绝热杆的平均温度和首个修正项¦零特征值 · 余弦系数 · 总量守恒¦自编题与解答 · W10 pp. 17–23 · Tutorial 10 pp. 2–3 · Final Review p. 30¦7,10
在 $0<x<1$ 内有 $u_t=2u_{xx}$，两端绝热，初温 $f(x)=1+x$。求 $t>0$ 的余弦级数解，证明平均温度不随时间变化，并给出长期主要修正项。
#先用收支关系预判结果
绝热给 $u_x(0,t)=u_x(1,t)=0$，故
=\frac{d}{dt}\int_0^1u\,dx=2[u_x(1,t)-u_x(0,t)]=0
初温平均值为 $\int_0^1(1+x)dx=3/2$。级数中必须保留这一常数。
#零阶单列，正阶求余弦系数
分离变量给 $X''+\lambda X=0,\ T'+2\lambda T=0$。两端导数为零，允许 $X_0=1$ 和 $X_n=\cos(n\pi x)$，$n\ge1$。
=C_n=2\int_0^1(1+x)\cos(n\pi x)\,dx=\frac{2[(-1)^n-1]}{(n\pi)^2}
因此奇数阶为负，偶数阶为零。右边比左边热，第一余弦在右端为负，其系数取负与温度趋势一致。
#写出级数与主导模态
=u(x,t)=\frac32-\frac4{\pi^2}\sum_{\substack{n\ge1\\n\ \mathrm{odd}}}\frac{e^{-2n^2\pi^2t}}{n^2}\cos(n\pi x)
最慢的非零项为 $-(4/\pi^2)e^{-2\pi^2t}\cos(\pi x)$，下一项已带有 $e^{-18\pi^2t}$。在中点，所有奇数阶余弦为零，每个时刻都等于 $3/2$。
!初始斜率在端点不为零。这里要求解在 $t>0$ 满足绝热条件，不能声称空间导数在初始角点也连续相容。
`);

example(String.raw`
20¦矩形顶边与底边同时给温度¦按边拆分 · 正弦投影 · 双曲函数归一化¦自编题与解答 · W11 pp. 4–10 · Tutorial 11 p. 1 · Final Review pp. 31–32¦7,11
在 $0<x<\pi,\ 0<y<2$ 内解 $u_{xx}+u_{yy}=0$。左右边界为零，底边 $u(x,0)=x(\pi-x)$，顶边 $u(x,2)=\sin(2x)$。要求写出系数并验证四条边界。
~mq-rectangle
#先让左右两边自动满足
由分离变量及 $X(0)=X(\pi)=0$，得 $X_n=\sin(nx),\ Y_n''-n^2Y_n=0$。定义
=S_n(y)=\frac{\sinh(ny)}{\sinh(2n)}
这样 $S_n(0)=0,\ S_n(2)=1$。顶边数据只含第二模态，因此顶边子解为 $S_2(y)\sin(2x)$。
#底边数据投影到正弦
令 $f(x)=x(\pi-x)$。由于 $f$ 在两端为零且 $f''=-2$，两次分部积分给
=f_n=\frac2\pi\int_0^\pi f(x)\sin(nx)\,dx=\frac{4[1-(-1)^n]}{\pi n^3}
底边模式要在 $y=2$ 消失，因此要用 $S_n(2-y)$。
#叠加并逐边检验
=u(x,y)=\frac{\sinh(2y)}{\sinh4}\sin(2x)¦+\sum_{\substack{n\ge1\\n\ \mathrm{odd}}}\frac8{\pi n^3}\frac{\sinh(n(2-y))}{\sinh(2n)}\sin(nx)
当 $x=0,\pi$ 时所有正弦消失。令 $y=2$，级数项全灭，只剩 $\sin2x$。令 $y=0$，第一项消失，级数还原底边数据。任一项对 $x,y$ 求二阶导分别产生 $-n^2,+n^2$，相加为零。
!分母里的 $2n$ 来自高度乘波数。矩形宽为 $\pi$ 决定波数，矩形高为 2 决定归一化位置，作用不同。
`);

example(String.raw`
21¦矩形两侧绝热，上下温度均非零¦Neumann 模态 · 零阶插值¦自编题与解答 · W11 pp. 11–14 · Tutorial 11 第 3–4 题 · Final Review p. 31¦7,11
在 $0<x<2,\ 0<y<1$ 内求调和函数。给 $u_x(0,y)=u_x(2,y)=0$，底边 $u(x,0)=1+\cos(\pi x/2)$，顶边 $u(x,1)=3-2\cos(\pi x)$。求解并计算板中心温度。
~mq-neumann
#零阶先把两条边的平均值连起来
左右给导数，故 $X_0=1,\ X_n=\cos(n\pi x/2)$。底边平均值是 1，顶边平均值是 3。由 $Y_0''=0$ 得 $Y_0(y)=1+2y$。
#两个正阶分别归一化
底边正阶为 $n=1$，系数 1，波数 $\pi/2$。顶边正阶为 $n=2$，系数 $-2$，波数 $\pi$。各自向另一条边衰减。
=u=1+2y+\frac{\sinh(\pi(1-y)/2)}{\sinh(\pi/2)}\cos\frac{\pi x}{2}¦-2\frac{\sinh(\pi y)}{\sinh\pi}\cos(\pi x)
代 $x=0,2$ 前先对 $x$ 求导，得到的正弦在两端都为零。
#板中心代值和量级检验
在 $(1,1/2)$，第一余弦为零，第二余弦为 $-1$。于是
=u(1,1/2)=2+2\frac{\sinh(\pi/2)}{\sinh\pi}=2+\frac1{\cosh(\pi/2)}
约为 $2.399$。若遗漏零阶，中心值只有约 $0.399$，把结果代回上下边会立即发现平均值不对。
`);

example(String.raw`
22¦相邻两边非零时分开选择坐标¦叠加原理 · 交换 x 与 y¦自编题与解答 · W11 pp. 15–16 · Tutorial 11 第 2 题¦11
区域为 $0<x<2,\ 0<y<3$。左边和底边温度为零，顶边温度为 $2\sin(\pi x)$，右边温度为 $-\sin(\pi y/3)$。求满足拉普拉斯方程的温度分布，判断中心温度的正负。
~mq-adjacent
#构造仅顶边非零的子解
顶边数据是长度 2 上的第二阶正弦，波数 $\pi$。左右用零值条件，竖向因子在底边为零，在顶边归一化。
=u_1=2\sin(\pi x)\frac{\sinh(\pi y)}{\sinh(3\pi)}
#再构造仅右边非零的子解
这次让上、下边自动为零。长度变为 3，正弦用 $\sin(\pi y/3)$。水平方向在左边为零、右边达到给定值。
=u_2=-\sin\frac{\pi y}{3}\frac{\sinh(\pi x/3)}{\sinh(2\pi/3)}
#叠加后代入板中心
由方程及边界算子的线性，$u=u_1+u_2$。在 $(1,3/2)$，第一项因 $\sin\pi=0$ 消失，第二项为 $-\sinh(\pi/3)/\sinh(2\pi/3)<0$。
>交卷时逐个确认每一项在另外三条边上都为零。遇到横竖尺寸不同的矩形，分母中的归一化长度也要跟着交换。
`);

example(String.raw`
23¦圆盘分段边界与中心温度¦角向 Fourier · 径向有界性 · 特殊点求和¦自编题与解答 · W11 pp. 18–26 · Tutorial 11 第 5 题¦7,11
半径为 2 的圆盘内部无热源且温度有界。上半圆周温度为 4，下半圆周温度为 0，取 $0<\theta<\pi$ 为上半圆。求稳态温度的级数表达式、圆心温度及竖直半径 $\theta=\pi/2$ 上的温度。
~mq-disk
#先从周期和有界条件筛掉多余解
极坐标 Laplace 方程为 $r^2u_{rr}+ru_r+u_{\theta\theta}=0$。分离后，$\Theta''+\lambda\Theta=0$ 的周期条件给 $\lambda=n^2$。
径向方程 $r^2R''+rR'-n^2R=0$ 在正阶有 $r^{\pm n}$ 两支，零阶有常数和对数项。由于包含圆心，去掉负幂和对数项。
#对边界作完整周期展开
边界均值为 2，减去均值后是奇函数。对 $n\ge1$，
=b_n=\frac1\pi\int_0^\pi4\sin(n\theta)\,d\theta=\frac4{n\pi}[1-(-1)^n]
每个正阶乘 $(r/2)^n$，使 $r=2$ 时恰好还原边界数据。
=u(r,\theta)=2+\frac8\pi\sum_{j=0}^\infty\frac{(r/2)^{2j+1}\sin((2j+1)\theta)}{2j+1}
#取圆心和竖直方向
在 $r=0$ 所有正阶项消失，圆心为 2。在 $\theta=\pi/2$，正弦依次为 $1,-1,1,\ldots$。使用 $\arctan q=\sum_{j\ge0}(-1)^jq^{2j+1}/(2j+1)$，对 $0\le r<2$ 得
=u(r,\pi/2)=2+\frac8\pi\arctan(r/2)
当 $r\to2^-$，得到 4，符合上边界。左右两个跳点的角向 Fourier 级数收敛到两侧平均值 2。
!若写成 $r^n$ 却未给系数补 $2^{-n}$，半径等于 2 时将放大每个正阶模态。只有单位圆盘可以直接省掉半径因子。
`);

example(String.raw`
24¦检验热核与归一化常数¦代回 PDE · 总量守恒 · 尺度判断¦自编题与解答 · W08 pp. 4–8 · W10 pp. 4–7 · Tutorial 10 第 5 题¦8,10
取 $k>0$。在整条实线上令 $u(x,t)=A t^{-1/2}\exp(-b x^2/t)$，$t>0,\ A,b>0$。先由 $u_t=ku_{xx}$ 求 $b$，再令总量 $\int_{\mathbb R}u\,dx=1$ 求 $A$。可用 $\int_{\mathbb R}e^{-s^2}ds=\sqrt\pi$。
#把公共因子保留到最后
=u_t=u\left(-\frac1{2t}+\frac{b x^2}{t^2}\right),\qquad u_x=-\frac{2bx}t\,u
=u_{xx}=u\left(-\frac{2b}t+\frac{4b^2x^2}{t^2}\right)
第二次空间求导时，乘在 $u$ 外面的 $x$ 也要参与求导。
#按独立项匹配系数
因 $u>0$ 可约去，比较 $1/t$ 和 $x^2/t^2$ 的系数，得 $1/2=2kb$ 和 $b=4kb^2$，均给 $b=1/(4k)$。
#用积分确定振幅
取 $s=x/\sqrt{4kt}$，则
=\int_{\mathbb R}u\,dx=A t^{-1/2}\sqrt{4kt}\int_{\mathbb R}e^{-s^2}ds=A\sqrt{4\pi k}
所以 $A=1/\sqrt{4\pi k}$。峰高按 $t^{-1/2}$ 下降，宽度按 $\sqrt t$ 增长，乘积为常量。
>这题在全轴上验证已给出的解，不需要另加有限杆两端的边界条件。若在有限区间上使用同一函数，必须另外核对相应边界。
`);
