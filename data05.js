window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:17, title:"第6章·电容与电感元件", sub:"储能与伏安关系",
    figs:{
      cap:"<svg viewBox='0 0 200 110' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='55' x2='82' y2='55' stroke='#333' stroke-width='2'/><line x1='82' y1='42' x2='82' y2='68' stroke='#333' stroke-width='2'/><line x1='94' y1='42' x2='94' y2='68' stroke='#333' stroke-width='2'/><line x1='94' y1='55' x2='150' y2='55' stroke='#333' stroke-width='2'/><text x='75' y='36' text-anchor='middle' font-size='14' fill='#333'>+</text><text x='101' y='36' text-anchor='middle' font-size='14' fill='#333'>−</text><text x='88' y='86' text-anchor='middle' font-size='14' fill='#333'>C</text></svg>",
      ind:"<svg viewBox='0 0 200 110' xmlns='http://www.w3.org/2000/svg'><line x1='30' y1='55' x2='75' y2='55' stroke='#333' stroke-width='2'/><path d='M75 55 q5 -14 10 0 q5 14 10 0 q5 -14 10 0 q5 14 10 0' fill='none' stroke='#333' stroke-width='2'/><line x1='115' y1='55' x2='150' y2='55' stroke='#333' stroke-width='2'/><text x='95' y='86' text-anchor='middle' font-size='14' fill='#333'>L</text></svg>"
    },
    questions:[
      {type:"fill", q:"电容的伏安关系 i = C·(d____/dt)。", answers:["v","电压","u"], answerText:"v（电压）",
       explanation:"电容伏安关系：i = C·dv/dt，电流正比于电压的变化率。"},
      {type:"solve", q:"如图，电容 5μF、两端电压 10V，求储存的电荷。", fig:"cap", answerText:"50 μC",
       explanation:"解：q = C·v = 5×10⁻⁶ × 10 = 50×10⁻⁶ C = 50 μC。"},
      {type:"solve", q:"电容 4μF、电压 5V，求储存的能量。", answerText:"50 μJ",
       explanation:"解：W = ½C·v² = ½ × 4×10⁻⁶ × 25 = 50×10⁻⁶ J = 50 μJ。"},
      {type:"solve", q:"电容两端电压 20V 时储能 200μJ，求电容值。", answerText:"1 μF",
       explanation:"解：W = ½C·v² → C = 2W/v² = 2×200×10⁻⁶ / 400 = 1×10⁻⁶ F = 1 μF。"},
      {type:"fill", q:"电感的伏安关系 v = L·(d____/dt)。", answers:["i","电流"], answerText:"i（电流）",
       explanation:"电感伏安关系：v = L·di/dt，电压正比于电流的变化率。"},
      {type:"solve", q:"如图，电感 0.5H、电流 4A，求储存的能量。", fig:"ind", answerText:"4 J",
       explanation:"解：W = ½L·i² = ½ × 0.5 × 16 = 4 J。"},
      {type:"solve", q:"电感 2H，电流在 2s 内从 0 均匀增到 4A，求感应电压。", answerText:"4 V",
       explanation:"解：v = L·di/dt = 2 × (4/2) = 4 V。"},
      {type:"solve", q:"为什么电容“隔直”、电感“通直”？用伏安关系解释。", answerText:"电容直流时 dv/dt=0 故 i=0 开路；电感直流时 di/dt=0 故 v=0 短路",
       explanation:"解：直流电压恒定 → dv/dt=0 → i = C·dv/dt = 0，电容对直流相当于开路（隔直）；\n直流电流恒定 → di/dt=0 → v = L·di/dt = 0，电感对直流相当于短路（通直）。"}
    ]
  },
  {
    id:18, title:"第6章·RC 零输入响应（放电）", sub:"放电曲线与时间常数",
    figs:{
      rcdisc:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='58' stroke='#333' stroke-width='2'/><line x1='38' y1='58' x2='62' y2='58' stroke='#333' stroke-width='2'/><line x1='38' y1='66' x2='62' y2='66' stroke='#333' stroke-width='2'/><line x1='50' y1='66' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='34' text-anchor='middle' font-size='13' fill='#333'>+</text><text x='50' y='116' text-anchor='middle' font-size='13' fill='#333'>−</text><text x='18' y='72' text-anchor='middle' font-size='13' fill='#333'>C</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 34 L149 40 L140 46 Z' fill='#333'/><text x='126' y='30' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"fill", q:"如图，已充电电容对 R 放电，电压按 ____ 规律衰减。", fig:"rcdisc", answers:["指数"], answerText:"指数",
       explanation:"电容放电电压按指数规律衰减：v(t) = V₀·e^(−t/τ)。"},
      {type:"fill", q:"电容 2μF、初始电压 5V，通过 1MΩ 电阻放电，时间常数 τ = ____ s。", answers:["2","2s"], answerText:"2 s",
       explanation:"τ = RC = 1×10⁶ × 2×10⁻⁶ = 2 s。"},
      {type:"fill", q:"如图，电容初始电压 10V，经一个 τ 放电，电压约降到 ____ V。", fig:"rcdisc", answers:["3.68","3.7","3.68V"], answerText:"≈3.68 V",
       explanation:"v = 10 × e^(−1) ≈ 10 × 0.368 = 3.68 V。"},
      {type:"fill", q:"经过 5τ 放电后，电容电压约为初始值的 ____%。", answers:["0.7","0.7%","0.67"], answerText:"0.7%",
       explanation:"e^(−5) ≈ 0.0067，即约 0.7%，工程上认为已放完。"},
      {type:"solve", q:"如图，电容对 R 放电，τ = 1s、初始电压 100V，求 t = 1s 时的电压。", fig:"rcdisc", answerText:"≈36.8 V",
       explanation:"解：v = 100 × e^(−1) ≈ 100×0.368 = 36.8 V。"},
      {type:"solve", q:"零输入响应中，能量从哪里来、最终到哪里去？", answerText:"来自电容储存的电场能，最终在电阻上转化为热能",
       explanation:"解：零输入响应没有外加电源，能量来自电容初始储存的电场能，放电过程中在电阻上消耗为热能。"},
      {type:"solve", q:"电容放电时，电流的方向与充电时相比是怎样的？", answerText:"相反",
       explanation:"解：放电时电流从电容正极流出，与充电时方向相反。"},
      {type:"solve", q:"写出零输入响应的通式，并说明 τ 的含义。", answerText:"v(t)=V₀·e^(−t/τ)；τ=RC，决定衰减快慢",
       explanation:"解：零输入响应 v(t) = V₀·e^(−t/τ)，τ = RC 为时间常数。τ 越大衰减越慢，过渡过程越长。"}
    ]
  },
  {
    id:19, title:"第6章·RC 零状态响应（充电）", sub:"充电曲线",
    figs:{
      rccharge:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='66' stroke='#333' stroke-width='2'/><line x1='238' y1='66' x2='262' y2='66' stroke='#333' stroke-width='2'/><line x1='238' y1='74' x2='262' y2='74' stroke='#333' stroke-width='2'/><line x1='250' y1='74' x2='250' y2='100' stroke='#333' stroke-width='2'/><text x='280' y='74' text-anchor='middle' font-size='13' fill='#333'>C</text><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 94 L149 100 L140 106 Z' fill='#333'/><text x='126' y='90' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"fill", q:"如图，RC 串联接直流电源，电容初始电压为 0，电压按 ____ 规律上升。", fig:"rccharge", answers:["指数"], answerText:"指数",
       explanation:"充电电压按指数上升：v(t) = V(1 − e^(−t/τ))。"},
      {type:"fill", q:"如图，R = 10kΩ、C = 100μF，时间常数 τ = ____ s。", fig:"rccharge", answers:["1","1s"], answerText:"1 s",
       explanation:"τ = RC = 10×10³ × 100×10⁻⁶ = 1 s。"},
      {type:"fill", q:"经过一个时间常数 τ 后，电容电压充到稳态值的约 ____%。", answers:["63.2","63.2%","63"], answerText:"63.2%",
       explanation:"t=τ 时 v = V(1−e^(−1)) ≈ V×0.632，即约 63.2%。"},
      {type:"solve", q:"如图，电容初始电压 0，经电阻接 10V 直流电源，稳态后电容电压是多少？", fig:"rccharge", answerText:"10 V",
       explanation:"解：充分充电后电容电压最终等于电源电压 10V。"},
      {type:"solve", q:"R = 100kΩ、C = 20μF，求时间常数 τ。", answerText:"2 s",
       explanation:"解：τ = RC = 100×10³ × 20×10⁻⁶ = 2 s。"},
      {type:"solve", q:"一般认为经过几个 τ 后充电基本完成？为什么？", answerText:"5τ，电压已达 99.3%",
       explanation:"解：t = 5τ 时电压达 1−e^(−5) ≈ 99.3%，工程上认为过渡基本结束。"},
      {type:"solve", q:"充电过程中，电阻上的电流如何变化？", answerText:"从最大 V/R 按指数衰减到 0",
       explanation:"解：充电电流 i(t) = (V/R)·e^(−t/τ)，开始瞬间最大，随时间指数衰减到 0。"},
      {type:"solve", q:"写出零状态响应（充电）的电压表达式。", answerText:"v(t)=V(1−e^(−t/τ))",
       explanation:"解：v(t) = V(1 − e^(−t/τ))，其中 V 为稳态值，τ = RC。"}
    ]
  },
  {
    id:20, title:"第6章·三要素法（全响应）", sub:"初始值、稳态值、时间常数",
    figs:{},
    questions:[
      {type:"fill", q:"一阶电路“三要素法”的三要素是 ____、____、____。", answers:["初始值 稳态值 时间常数"], answerText:"初始值、稳态值、时间常数",
       explanation:"三要素：初始值 f(0+)、稳态值 f(∞)、时间常数 τ。用它们可直接写出过渡过程解。"},
      {type:"fill", q:"三要素公式 f(t) = f(∞) + [f(0+) − f(∞)]·e^(−t/τ)。", answers:["f(0+)","f(0＋)"], answerText:"f(0+)",
       explanation:"标准三要素公式：f(t) = f(∞) + [f(0+) − f(∞)]·e^(−t/τ)。"},
      {type:"fill", q:"换路瞬间，电容电压和电感电流都不能 ____。", answers:["突变","跳变"], answerText:"突变",
       explanation:"换路定则：uc(0+)=uc(0−)，iL(0+)=iL(0−)，即电容电压和电感电流不能突变。"},
      {type:"solve", q:"写出换路定则的内容。", answerText:"uc(0+)=uc(0−)，iL(0+)=iL(0−)",
       explanation:"解：换路瞬间（t=0），电容电压保持不变 uc(0+)=uc(0−)，电感电流保持不变 iL(0+)=iL(0−)。"},
      {type:"solve", q:"RC 串联接 Us=10V，R=10kΩ、C=100μF，电容初始电压 uc(0−)=2V，t=0 合上开关接通电源。求 uc(t) 的表达式。", answerText:"uc(t)=10−8e^(−t) V",
       explanation:"解：\nτ = RC = 10×10³×100×10⁻⁶ = 1s。\nuc(0+)=uc(0−)=2V，uc(∞)=10V。\n三要素公式：uc(t)=10+(2−10)e^(−t)=10−8e^(−t) V。"},
      {type:"solve", q:"接上题（uc(t)=10−8e^(−t)），求 t=1s 时的电容电压。", answerText:"≈7.06 V",
       explanation:"解：uc(1)=10−8e^(−1)=10−8×0.368≈7.06 V。"},
      {type:"solve", q:"一阶电路的响应可以分解为哪两部分？分别由什么决定？", answerText:"稳态（强制）响应 + 暂态（自由）响应",
       explanation:"解：响应 = 稳态响应（由外加激励决定，f(∞)）+ 暂态响应（由初始储能决定，随时间按 e^(−t/τ) 衰减到 0）。"},
      {type:"solve", q:"RC 电路初始电压 0，接 10V 电源，R=10kΩ、C=100μF，求 t=1s 时的电压。", answerText:"≈6.32 V",
       explanation:"解：τ=1s，uc(t)=10(1−e^(−t))。\nuc(1)=10(1−e^(−1))=10×0.632≈6.32 V。"}
    ]
  },
  {
    id:21, title:"第6章·RL 一阶电路", sub:"电感电流的建立",
    figs:{
      rl:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='56' stroke='#333' stroke-width='2'/><path d='M250 56 q-9 6 0 12 q9 6 0 12 q-9 6 0 12' fill='none' stroke='#333' stroke-width='2'/><line x1='250' y1='92' x2='250' y2='100' stroke='#333' stroke-width='2'/><text x='278' y='74' text-anchor='middle' font-size='13' fill='#333'>L</text><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 94 L149 100 L140 106 Z' fill='#333'/><text x='126' y='90' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"fill", q:"RL 电路的时间常数 τ = ____（用 L、R 表示）。", answers:["L/R","L÷R"], answerText:"L/R",
       explanation:"RL 电路时间常数 τ = L/R（单位：秒）。"},
      {type:"fill", q:"L = 2H、R = 4Ω，时间常数 τ = ____ s。", answers:["0.5","0.5s"], answerText:"0.5 s",
       explanation:"τ = L/R = 2/4 = 0.5 s。"},
      {type:"fill", q:"RL 电路接通直流电源时，电感电流按 ____ 规律上升。", answers:["指数"], answerText:"指数",
       explanation:"电感电流按指数上升：i(t) = (V/R)(1 − e^(−t/τ))。"},
      {type:"solve", q:"如图（Us-R-L 串联），电感通过 10Ω 电阻接 10V 直流电源，稳态后电流是多少？", fig:"rl", answerText:"1 A",
       explanation:"解：稳态后电感相当于短路，I = V/R = 10/10 = 1 A。"},
      {type:"solve", q:"如图，10V 直流电源串联 10Ω 电阻和一个电感，稳态后电感两端电压是多少？", fig:"rl", answerText:"0 V",
       explanation:"解：稳态后电感相当于短路，两端电压为 0V。"},
      {type:"solve", q:"L = 0.2H、R = 10Ω，求时间常数 τ。", answerText:"0.02 s",
       explanation:"解：τ = L/R = 0.2/10 = 0.02 s。"},
      {type:"solve", q:"RL 电路中，电感的电流能否突变？为什么？", answerText:"不能",
       explanation:"解：不能。电感电流突变需要无穷大电压，实际做不到（对应换路定则 iL(0+)=iL(0−)）。"},
      {type:"solve", q:"用三要素法求：RL 串联接 12V 电源，R=4Ω、L=2H，电感初始电流 0，求 i(t)。", answerText:"i(t)=3(1−e^(−2t)) A",
       explanation:"解：\nτ = L/R = 2/4 = 0.5s，1/τ = 2。\ni(0+)=0，i(∞)=12/4=3A。\ni(t)=3+(0−3)e^(−t/0.5)=3(1−e^(−2t)) A。"}
    ]
  }
);
