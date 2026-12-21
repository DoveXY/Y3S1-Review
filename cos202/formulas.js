sheet(String.raw`
1¦变换总表¦分析、合成与归一化
频率 $f$ 表示每秒振荡的次数，单位是 Hz。连续时间角频率 $\omega=2\pi f$ 表示每秒转过的弧度。若每隔 $T_s$ 秒采样一次，相邻样本间的相位变化就是数字角频率 $\Omega=\omega T_s$，单位是 rad/sample。
用 $X(j\omega)$ 表示连续时间傅里叶变换，用 $X(e^{j\Omega})$ 表示离散时间傅里叶变换。未写上下限的积分取遍实轴，求和取遍所有整数。$\int_T$ 表示任选长度为 $T$ 的一个周期积分。
#傅里叶分析、拉普拉斯变换与 Z 变换对照
周期为 $T$ 秒的连续信号用**基波角频率**（fundamental angular frequency） $\omega_0=2\pi/T$。离散级数中 $N$ 是每周期样本数，DFT 中 $N$ 是变换点数。$a_k$ 表示第 $k$ 个级数系数，ROC 指收敛域。
|工具¦分析式（正变换）¦合成式（反变换）
|[CTFS](#l/6/s2)¦$a_k=\frac1T\int_T x(t)e^{-jk\omega_0t}dt$¦$x(t)=\sum_k a_ke^{jk\omega_0t}$
|[CTFT](#l/7)¦$X(j\omega)=\int x(t)e^{-j\omega t}dt$¦$x(t)=\frac1{2\pi}\int X(j\omega)e^{j\omega t}d\omega$
|[DTFS](#l/13)¦$a_k=\frac1N\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N}$¦$x[n]=\sum_{k=0}^{N-1}a_ke^{j2\pi kn/N}$
|[DTFT](#l/13/s2)¦$X(e^{j\Omega})=\sum_n x[n]e^{-j\Omega n}$¦$x[n]=\frac1{2\pi}\int_{-\pi}^{\pi}X(e^{j\Omega})e^{j\Omega n}d\Omega$
|[DFT](#l/22)¦$X[k]=\sum_{n=0}^{N-1}x[n]W_N^{kn}$¦$x[n]=\frac1N\sum_{k=0}^{N-1}X[k]W_N^{-kn}$
|[双边 LT](#l/9)¦$X(s)=\int x(t)e^{-st}dt$，$s=\sigma+j\omega$¦[按收敛域选择左右边信号](#l/10/s2)，逐项反演
|[双边 ZT](#l/16)¦$X(z)=\sum_n x[n]z^{-n}$，$z=re^{j\Omega}$¦[按收敛域选择左右边序列](#l/17/s2)，逐项反演
$W_N=e^{-j2\pi/N}$ 是 DFT 的**旋转因子**（twiddle factor）。单边拉普拉斯变换从 $0^-$ 开始积分，单边 Z 变换从 $n=0$ 开始求和。
将单段信号作**周期延拓**（periodic extension）后，级数系数等于单段频谱在谐波频率处的值除以周期。
=a_k=\frac{X(jk\omega_0)}T\ \text{（连续）},\quad a_k=\frac{X(e^{j2\pi k/N})}N\ \text{（离散）}
#帕塞瓦尔等式与信号的能量、功率
|对象¦时域¦频域
|连续时间能量¦$\int|x(t)|^2dt$¦$\frac1{2\pi}\int|X(j\omega)|^2d\omega$
|离散时间能量¦$\sum_n|x[n]|^2$¦$\frac1{2\pi}\int_{-\pi}^{\pi}|X(e^{j\Omega})|^2d\Omega$
|周期平均功率¦一周期模平方的平均值¦$\sum_k|a_k|^2$，DTFS 只取一周期
|$N$ 点 DFT¦$\sum_{n=0}^{N-1}|x[n]|^2$¦$\frac1N\sum_{k=0}^{N-1}|X[k]|^2$
[平均功率](#l/2/s3)等于观测窗口内的能量除以窗口时长或样本数后取极限。连续窗口 $[-T,T]$ 长 $2T$，离散窗口 $[-N,N]$ 含 $2N+1$ 个样本。
=P_{\rm CT}=\lim_{T\to\infty}\frac1{2T}\int_{-T}^T|x(t)|^2dt,\quad P_{\rm DT}=\lim_{N\to\infty}\frac1{2N+1}\sum_{n=-N}^N|x[n]|^2
$0<E<\infty$ 时为能量信号，$0<P<\infty$ 时为功率信号。
`);

sheet(String.raw`
2¦信号与卷积¦欧拉公式、冲激与基本运算
画波形时，先标出信号的起点、终点和跳变点。用一串数表示离散序列时，还要标明哪个样本对应 $n=0$，或给出第一个样本的下标。
#复数、几何级数与周期
虚数单位 $j$ 满足 $j^2=-1$。$x^*$ 是 $x$ 的**复共轭**（complex conjugate），$\Re x$ 和 $\Im x$ 分别取实部和虚部。偶部 $x_e$ 取加号，奇部 $x_o$ 取减号。
=e^{j\theta}=\cos\theta+j\sin\theta,\quad \cos\theta=\frac{e^{j\theta}+e^{-j\theta}}2,\quad \sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}
=\Re x=\frac{x+x^*}{2},\quad \Im x=\frac{x-x^*}{2j},\qquad x_{e,o}(t)=\frac{x(t)\pm x(-t)}{2}
=\sum_{n=0}^{N-1}a^n=\frac{1-a^N}{1-a}\ (a\ne1),\quad \sum_{n=0}^\infty a^n=\frac1{1-a}\ (|a|<1)
当 $\omega_0\ne0$ 时，连续正弦信号的基波周期为 $T_0=2\pi/|\omega_0|$。对离散复指数，若能把 $\Omega_0/(2\pi)$ 写成最简分数 $p/q$，则每隔 $q$ 个样本，相位恰好多转 $p$ 圈，基波周期就是 $q$。多个分量叠加时，先合并等价频率并去掉相互抵消的项，再求其余分量的最小公共周期。
#信号变换、冲激性质与 LTI 系统
|对象¦计算方法
|$Bx(at+b)+A$，$a\ne0$¦特征点坐标映射 $(t_*,x_*)\mapsto((t_*-b)/a,Bx_*+A)$
|[冲激的位置与权重](#l/3/s2)¦当 $a\ne0$ 时，$\delta(at-b)=\delta(t-b/a)/|a|$。冲激位于 $t=b/a$，权重为 $1/|a|$
|冲激抽样（sifting property）¦若 $x$ 在 $c$ 处连续，有 $x(t)\delta(t-c)=x(c)\delta(t-c)$，全轴积分得 $x(c)$
|[与移位单位冲激卷积](#l/5/s4)¦$x(t)*\delta(t-t_0)=x(t-t_0)$，$x[n]*\delta[n-n_0]=x[n-n_0]$
|[线性卷积](#l/5)（linear convolution）¦$y(t)=\int_{-\infty}^\infty x(\tau)h(t-\tau)\,d\tau$ 或 $y[n]=\sum_{k=-\infty}^\infty x[k]h[n-k]$
|[与阶跃卷积](#l/5/s2)¦$(x*u)(t)=\int_{-\infty}^t x(\tau)\,d\tau$，$(x*u)[n]=\sum_{k=-\infty}^n x[k]$
|[循环卷积](#l/22/s2)（circular convolution）¦$y_N[n]=\sum_{k=0}^{N-1} x[k]h[(n-k)\bmod N]$
|LTI 因果性与 BIBO 稳定性¦因果性要求 $h$ 在负时间恒为零。稳定性要求连续时间的 $h$ 绝对可积，离散时间的 $h$ 绝对可和
|正弦稳态输出¦实系数稳定 LTI 系统对全时域正弦输入只缩放幅值 $|H|$ 并增加相移 $\arg H$
|系统互联¦串联 $H_1 H_2$，并联 $H_1+H_2$，负反馈（前向 $G$、反馈 $F$）闭环为 $G/(1+GF)$
`);

sheet(String.raw`
3¦傅里叶分析¦CTFT、DTFT、频谱性质
连续时间频谱 $X(j\omega)$ 在表中简记为 $X(\omega)$，离散时间频谱 $X(e^{j\Omega})$ 简记为 $X(\Omega)$。$\Delta(v)=\sum_{k\in\mathbb Z}\delta(v-2\pi k)$ 是间隔 $2\pi$ 的冲激列，$\operatorname{sinc}(v)=\sin(v)/v$，$\operatorname{sinc}(0)=1$。
#CTFT 与 DTFT 常用变换对
|时域类型¦CTFT¦DTFT
|移位冲激 $\delta(t-t_0)$ 或 $\delta[n-m]$¦$e^{-j\omega t_0}$¦$e^{-j\Omega m}$
|常数 1¦$2\pi\delta(\omega)$¦$2\pi\Delta(\Omega)$
|复指数 $e^{j\omega_0t}$ 或 $e^{j\Omega_0 n}$¦$2\pi\delta(\omega-\omega_0)$¦$2\pi\Delta(\Omega-\Omega_0)$
|余弦 $\cos(\omega_0t)$ 或 $\cos(\Omega_0 n)$¦$\pi[\delta(\omega-\omega_0)+\delta(\omega+\omega_0)]$¦$\pi[\Delta(\Omega-\Omega_0)+\Delta(\Omega+\Omega_0)]$
|右侧指数 $e^{-at}u(t)$ 或 $a^nu[n]$¦$1/(a+j\omega),\ a>0$¦$1/(1-ae^{-j\Omega}),\ |a|<1$
|幅值为 1 的矩形 $[-A,A]$ 或 $[-M,M]$¦$2A\operatorname{sinc}(\omega A)$¦$\sin((M+1/2)\Omega)/\sin(\Omega/2)$，当 $\Omega=2k\pi$ 时取 $2M+1$
|冲激列，间隔 $T$ 或 $N$¦$\frac{2\pi}T\sum_k\delta(\omega-\frac{2\pi k}T)$¦$\frac{2\pi}N\sum_k\delta(\Omega-\frac{2\pi k}N)$
#CTFT 与 DTFT 的运算性质
|时域操作¦CTFT¦DTFT
|延迟¦$e^{-j\omega t_0}X(\omega)$¦$e^{-jm\Omega}X(\Omega)$
|乘正频复指数¦$X(\omega-\omega_0)$¦$X(\Omega-\Omega_0)$
|共轭¦$X^*(-\omega)$¦$X^*(-\Omega)$
|连续微分 $x'(t)$ 或离散一阶差分 $x[n]-x[n-1]$¦$j\omega X$¦$(1-e^{-j\Omega})X$
|乘自变量¦$jX'(\omega)$¦$jX'(\Omega)$
|卷积¦$XH$¦$XH$
|时域逐点相乘¦$(X*H)/(2\pi)$¦$\frac1{2\pi}\int_{-\pi}^\pi X(\theta)H(\Omega-\theta)\,d\theta$
在连续时间里，若 $a\ne0$，**时间缩放**（time scaling）满足 $x(at)\leftrightarrow X(\omega/a)/|a|$。利用**对偶性**（duality）可得 $X(t)\leftrightarrow2\pi x(-\omega)$。单位阶跃的变换为 $u(t)\leftrightarrow\pi\delta(\omega)+\operatorname{pv}(1/j\omega)$，其中 $\operatorname{pv}$ 表示**柯西主值**（Cauchy principal value）。相关推导见[连续时间傅里叶变换的性质](#l/8)。离散时间的对应关系见[频谱搬移与对偶](#l/14)和[常用 DTFT 变换对](#l/15/s1)。
`);

sheet(String.raw`
4¦拉普拉斯与 Z¦收敛域、变换对与 PFE
先把有理传递函数约分，再用剩余的极点划分可能的**收敛域**（region of convergence，ROC）。连续时间按极点的实部画竖线，离散时间按极点的模画同心圆。BIBO 稳定要求收敛域包含整条虚轴或整个单位圆。判断系统是否因果，还要检查冲激响应在负时间是否恒为零。
#收敛域与左边、右边信号的反演
|分式¦右边解与 ROC¦左边解与 ROC
|$1/(s-p)$¦$e^{pt}u(t),\ \Re s>\Re p$¦$-e^{pt}u(-t),\ \Re s<\Re p$
|$1/(1-pz^{-1})$，$p\ne0$¦$p^nu[n],\ |z|>|p|$¦$-p^nu[-n-1],\ |z|<|p|$
|$1/(s-p)^2$¦$te^{pt}u(t)$，$\Re s>\Re p$¦$-te^{pt}u(-t)$，$\Re s<\Re p$
|$1/(1-pz^{-1})^2$，$p\ne0$¦$(n+1)p^nu[n]$，$|z|>|p|$¦$-(n+1)p^nu[-n-2]$，$|z|<|p|$
**部分分式展开**（partial fraction expansion）　同一位置的单极点和重极点给出的收敛域边界相同，展开后可以逐项查表。若分子的次数不低于分母，先做多项式长除法。商里的常数项对应原点处的冲激，$z^{-k}$ 对应 $\delta[n-k]$。
对于单极点 $p$，$1/(s-p)$ 前的系数为 $\lim_{s\to p}(s-p)X(s)$。在 Z 变换中，若 $p\ne0$，$1/(1-pz^{-1})$ 前的系数为 $\lim_{z\to p}(1-pz^{-1})X(z)$。
#双边拉普拉斯变换与 Z 变换的性质
|操作¦LT¦ZT
|延迟¦$e^{-st_0}X(s)$¦$z^{-m}X(z)$
|反转¦$X(-s)$¦$X(z^{-1})$
|乘指数 $e^{pt}$ 或 $a^n$（$a\ne0$）¦$X(s-p)$¦$X(z/a)$
|乘时间变量¦$-X'(s)$¦$-zX'(z)$
|微分或差分¦$sX(s)$¦$(1-z^{-1})X(z)$
|从负无穷开始积分或累加¦$X(s)/s$，取与 $\Re s>0$ 的交集¦$X(z)/(1-z^{-1})$，取与 $|z|>1$ 的交集
从负无穷开始积分或累加，相当于与单位阶跃卷积。作线性组合或卷积时，先取两个收敛域的交集；若有零极点抵消，收敛域可能扩大。参见[拉普拉斯变换的收敛域](#l/9/s2)和 [Z 变换的性质](#l/17/s1)。
#从零极点图读出频率响应
|判断¦连续时间¦离散时间
|观测路径¦[虚轴](#lab/sgeo) $s=j\omega$¦[单位圆](#lab/zgeo) $z=e^{j\Omega}$
|直流¦$s=0$¦$z=1$
|中间频率¦沿虚轴扫过极点附近¦$\Omega=\pi/2$ 对应 $z=j$
|高频端¦$\lvert\omega\rvert\to\infty$，比较分子分母最高次项¦$\Omega=\pi$ 对应 $z=-1$
|稳定条件¦ROC 包含整条虚轴¦ROC 包含整个单位圆
把约简后的有理式写成首项系数之比 $K$ 乘零点因子、再除以极点因子。令 $v$ 沿表中路径移动，从每个零点 $z_i$、极点 $p_i$ 画向 $v$ 的向量。重根按重数重复计算。
=|H(v)|=|K|\frac{\prod_i |v-z_i|}{\prod_i|v-p_i|}
=\angle H(v)=\angle K+\sum_i\angle(v-z_i)-\sum_i\angle(v-p_i)
当 $v$ 落在零点上时，幅值为 0，相位没有定义。若虚轴或单位圆上存在极点，收敛域就不可能包含整条路径，因此系统不满足 BIBO 稳定条件。
`);

sheet(String.raw`
5¦方程与框图¦初值、终值与直接型
传递函数描述零初态下输入与输出的关系。若存在非零初始状态，可以用**单边变换**（unilateral transform）把初值带入方程。下表的 $Y$ 表示输出的单边变换，$0^-$ 和 $0^+$ 分别表示激励到来前、后的瞬间。
#单边变换中的初始条件
|时域¦单边变换结果
|$y'$¦$sY-y(0^-)$
|$y''$¦$s^2Y-sy(0^-)-y'(0^-)$
|$y[n-1]$¦$z^{-1}Y+y[-1]$
|$y[n-2]$¦$z^{-2}Y+z^{-1}y[-1]+y[-2]$
|$y[n+1]$¦$z(Y-y[0])$
**初值定理**（initial value theorem）给出激励到来后的初值。若原点处没有冲激等奇异项，且右极限存在，则 $y(0^+)=\lim_{s\to\infty}sY(s)$。对因果序列，有 $y[0]=\lim_{z\to\infty}Y(z)$。
使用**终值定理**（final value theorem）前要检查极点。对于有理变换，若约分后 $sY(s)$ 的极点全部严格位于左半平面，则 $\lim_{t\to\infty}y(t)=\lim_{s\to0}sY(s)$。
#直接 I 型与 II 型的实现公式
连续时间取 $q=1/s$，离散时间取 $q=z^{-1}$。把分母的常数项化为 1，将系统函数写成 $H=(\sum_{i=0}^M b_iq^i)/(1+\sum_{i=1}^N a_iq^i)$。
式中的 $b_i$ 是前向系数。把分母中的延迟项或积分项移到方程右边，就得到反馈系数 $-a_i$。**直接 I 型**（direct form I）分别处理输入和输出，**直接 II 型**（direct form II）用同一个中间信号 $w$ 实现两条路径。
=\mathrm{I}:\quad y=\sum_{i=0}^{M}b_iq^ix-\sum_{i=1}^N a_iq^iy
=\mathrm{II}:\quad w=x-\sum_{i=1}^Na_iq^iw,\qquad y=\sum_{i=0}^M b_iq^iw
在[连续时间框图](#l/12/s1)中，$q$ 对应**积分器**（integrator）；在[离散时间框图](#l/18/s2)中，$q$ 对应**单位延迟器**（unit delay）。直接 I 型需要 $M+N$ 个这类元件，直接 II 型共用一条链，只需 $\max(M,N)$ 个。
画**串联**（cascade）结构时，把传递函数分解成若干因子的乘积，每个因子对应一级。画**并联**（parallel）结构时，把传递函数展开成部分分式，每一项对应一条支路。
`);

sheet(String.raw`
6¦滤波、采样与 DFT¦频率换算、信号重建与循环卷积
在同一张频谱图上要统一横轴的单位。把频率 $f$ 乘以 $2\pi$ 得到模拟角频率 $\omega$，再乘以采样间隔 $T_s$ 得到数字角频率 $\Omega$。离散时间信号的频谱沿 $\Omega$ 轴每隔 $2\pi$ 重复一次。
#采样频率换算与频谱复制
设采样间隔为 $T_s$，采样率为 $f_s=1/T_s$。$X_a$ 是原模拟信号的频谱，$X_s$ 是采样后加权冲激列的频谱，$X$ 是离散样本序列的 DTFT。
=\omega_s=2\pi f_s=\frac{2\pi}{T_s},\qquad \Omega=\omega T_s=\frac{2\pi f}{f_s}
=X_s(j\omega)=\frac1{T_s}\sum_k X_a(j(\omega-k\omega_s)),\qquad X(e^{j\Omega})=X_s(j\Omega/T_s)
最高频率为 $B$ Hz 的带限基带信号，其**奈奎斯特速率**（Nyquist rate）为 $2B$ Hz。若频带边缘有正弦谱线，要保证任意初相位的分量都能恢复，需取 $f_s>2B$。
采样会把频谱副本放大 $1/T_s$ 倍，所以**理想重建滤波器**（ideal reconstruction filter）在基带 $|\omega|<\pi/T_s$ 内的增益取 $T_s$。数字截止角频率 $\Omega_c$ 对应的模拟截止频率为 $f_c=f_s\Omega_c/(2\pi)$。
#滤波器与插值核
下表采用非归一化定义 $\operatorname{sinc}(v)=\sin(v)/v$，在 $v=0$ 处取 1。$\omega_c$ 和 $\Omega_c$ 分别表示模拟和数字截止角频率。
|对象¦关系
|增益与衰减（dB）¦$G_{\rm dB}=20\log_{10}|H|$，衰减量取其相反数
|单位增益理想低通¦$h(t)=\frac{\omega_c}{\pi}\operatorname{sinc}(\omega_ct)$，$h[n]=\frac{\Omega_c}{\pi}\operatorname{sinc}(\Omega_cn)$
|串联 RC 电路¦取电容电压为低通 $H_C=1/(1+j\omega RC)$，取电阻电压为高通 $H_R=1-H_C$。两者的截止角频率都是 $1/(RC)$
|理想带限插值¦$x_r(t)=\sum_n x[n]\operatorname{sinc}(\pi(t/T_s-n))$
|零阶保持（ZOH）与一阶保持（FOH）¦$T_se^{-j\omega T_s/2}\operatorname{sinc}(\omega T_s/2)$ 与 $T_s\operatorname{sinc}^2(\omega T_s/2)$
#DFT 的频点间距与循环卷积
$N$ 是 DFT 的点数，$f_s$ 是采样率。末尾补零可以缩小频点间距，原记录的时长和频率分辨率保持不变。$L_x,L_h$ 分别是两条原序列的长度。
|操作或参数¦关系
|时域循环右移 $m$ 拍¦$X[k]W_N^{km}$，其中旋转因子（twiddle factor）$W_N=e^{-j2\pi/N}$
|[循环卷积](#l/22/s2)（circular convolution）¦$y_N=\operatorname{IDFT}(XH)$，即 $y_N[r]=\sum_{m\in\mathbb Z}y_{\rm lin}[r+mN]$
|避免循环折回（零填充）¦取 $N\ge L_x+L_h-1$，将两条序列均补零到 $N$ 点
|DFT 频点间距¦$\Delta\Omega=2\pi/N$，$\Delta f=f_s/N$
~dig-zero
`);

sheet(String.raw`
7¦考前定位与公式表¦本届六页查表索引、出题分组与自检
2026/27 课程手册 p. 3 标注期末占 70%，3 小时闭卷，提供公式表。L23 p. 3 给出六道题的讲次分布。下面按本届 Final Exam Equation List 的 PDF 页序标注，纸面页码为第 9–14 页。
#按题数安排复习
|本届复习课所列范围¦题数¦先闭卷复现哪些步骤
|L01–12¦3¦[周期与功率](#exam/13)、[卷积分段](#exam/12)、[傅里叶与滤波](#exam/3)、[初值跳变](#exam/6)
|L13–18¦2¦[DTFT 变换链](#exam/7)、[ROC 反演](#exam/8)、[两拍状态实现](#exam/9)
|L19–22¦1¦[滤波指标](#exam/18)、[混叠](#exam/10)、[重建](#exam/19)、[DFT](#exam/20)
题数没有给出各组分值。把计算过程写到能够由别人重建，尤其保留变换约定、频率单位和 ROC。
#表内可直接找到的内容
|PDF 页／卷面页¦给出的起点¦仍要自己判断
|1／9¦奇偶分解、共轭、欧拉式、非归一化 sinc、阶跃与冲激、几何和、CT 与 DT 卷积、简单极点留数¦时间反转后的新断点、分段积分区间、重复极点
|2／10¦CTFS、CTFT、双边与单边 LT、DTFT、双边 Z 的定义或分析合成式，能量与功率、特解形式¦周期是否存在、特解是否与齐次解重合、离散级数归一化
|3／11¦CTFT 与 LT 性质，初终值、连续 Parseval，单边 LT 的一阶及二阶导数¦左初值、终值极限是否存在、时移是否作用于整体
|4／12¦连续常用变换对，周期信号谱线、矩形与 sinc、左右指数及 ROC¦按极点方向选左右边，系数与冲激权重相差 $2\pi$
|5／13¦离散变换对，左右几何序列、有限矩形序列、理想低通核与冲激串¦左边序列终点是 $-1$，DTFT 每 $2\pi$ 重复
|6／14¦DTFT、Z 变换的运算性质，初值与离散 Parseval¦是否含单位圆、移位产生哪一项、补零能否避免时间折叠
#建议单独写一遍的公式
这六页没有完整列出下列流程。练习时遮住下半页，从正交性、指数周期性或卷积定义恢复它们。
:离散傅里叶级数和 DFT
=a_k=\frac1N\sum_{n=0}^{N-1}x[n]e^{-j2\pi kn/N},\qquad X[k]=Na_k
同一组样本作一个周期时，上式才可这样对应。DFT 正变换没有 $1/N$，逆变换有。[四点对照](#exam/16)
:连续、离散频率和采样副本
=\Omega=\omega T_s\pmod{2\pi},\quad X_s(j\omega)=\frac1{T_s}\sum_m X\big(j(\omega-m\omega_s)\big)
由时域乘冲激串、频域卷积推导。若副本未重叠，理想重建在通带补回 $T_s$。恰好按正弦的两倍频率采样时还要检查初相。[采样演示](#lab/task-alias)
:循环卷积与零填充
=y_N[n]=\sum_{r=0}^{N-1}x[r]h[(n-r)\bmod N]
有限长序列从零开始时，取 $N\ge L_x+L_h-1$ 并补零，可用循环卷积得到完整线性卷积。若原始下标不从零开始，要保留总移位。[下标核对](#exam/11)
:单边 Z 变换的初始样本
=\mathcal Z_+\{y[n-1]\}=z^{-1}Y(z)+y[-1]
只需从定义中拆出 $n=0$ 那一项。普通双边时移性质里没有这个初值项。[重复极点](#exam/17)
`);
