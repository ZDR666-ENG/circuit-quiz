window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:21, title:"RC 一阶电路·充电", sub:"时间常数与充电曲线",
    figs:{
      rccharge:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='66' stroke='#333' stroke-width='2'/><line x1='238' y1='66' x2='262' y2='66' stroke='#333' stroke-width='2'/><line x1='238' y1='74' x2='262' y2='74' stroke='#333' stroke-width='2'/><line x1='250' y1='74' x2='250' y2='100' stroke='#333' stroke-width='2'/><text x='280' y='74' text-anchor='middle' font-size='13' fill='#333'>C</text><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 94 L149 100 L140 106 Z' fill='#333'/><text x='126' y='90' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"choice", q:"RC 电路的时间常数 τ 等于？", options:["R·C","L/R","R/C","1/(RC)"], answer:0,
       explanation:"RC 电路时间常数 τ = R × C（单位：秒）。"},
      {type:"fill", q:"如图（Us-R-C 串联充电），R = 10kΩ、C = 100μF，时间常数 τ = ____ s。", fig:"rccharge", answers:["1","1s"], answerText:"1 s",
       explanation:"τ = RC = 10×10³ × 100×10⁻⁶ = 1 s。"},
      {type:"fill", q:"经过一个时间常数 τ 后，电容电压充到稳态值的约 ____%。", answers:["63.2","63.2%","63"], answerText:"63.2%",
       explanation:"t = τ 时，v = V(1 − e^(−1)) ≈ V × 0.632，即充到约 63.2%。"},
      {type:"fill", q:"电容充电时，其电压按 ____ 规律上升。", answers:["指数"], answerText:"指数",
       explanation:"电容充电时电压按指数规律上升：v(t) = V(1 − e^(−t/τ))。"},
      {type:"solve", q:"如图，电容初始电压为 0，通过电阻接 10V 直流电源，稳态后电容电压是多少？", fig:"rccharge", answerText:"10 V",
       explanation:"解：充分充电后，电容电压最终等于电源电压 10V。"},
      {type:"solve", q:"一般认为经过几个 τ 后，充电基本完成？为什么？", answerText:"5τ",
       explanation:"解：t = 5τ 时电压已达 99.3%，工程上认为过渡基本结束。"},
      {type:"solve", q:"R = 2kΩ、C = 50μF，求时间常数 τ。", answerText:"0.1 s",
       explanation:"解：τ = RC = 2000 × 50×10⁻⁶ = 0.1 s。"},
      {type:"solve", q:"R = 100kΩ、C = 20μF，求时间常数 τ。", answerText:"2 s",
       explanation:"解：τ = RC = 100×10³ × 20×10⁻⁶ = 2 s。"}
    ]
  },
  {
    id:22, title:"RC 一阶电路·放电", sub:"放电曲线与三要素",
    figs:{
      rcdisc:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='58' stroke='#333' stroke-width='2'/><line x1='38' y1='58' x2='62' y2='58' stroke='#333' stroke-width='2'/><line x1='38' y1='66' x2='62' y2='66' stroke='#333' stroke-width='2'/><line x1='50' y1='66' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='34' text-anchor='middle' font-size='13' fill='#333'>+</text><text x='50' y='116' text-anchor='middle' font-size='13' fill='#333'>−</text><text x='18' y='72' text-anchor='middle' font-size='13' fill='#333'>C</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 34 L149 40 L140 46 Z' fill='#333'/><text x='126' y='30' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"choice", q:"电容放电时，其电压按什么规律变化？", options:["指数衰减","指数上升","线性下降","保持不变"], answer:0,
       explanation:"电容放电时电压按指数规律衰减：v(t) = V₀·e^(−t/τ)。"},
      {type:"fill", q:"如图（已充电电容对 R 放电），电容初始电压 10V，经过一个 τ 的时间放电，电压约降到 ____ V。", fig:"rcdisc", answers:["3.68","3.7","3.68V"], answerText:"≈3.68 V",
       explanation:"v = 10 × e^(−1) ≈ 10 × 0.368 = 3.68 V。"},
      {type:"fill", q:"经过 5τ 放电后，电容电压约为初始值的 ____%。", answers:["0.7","0.7%","0.67"], answerText:"0.7%",
       explanation:"e^(−5) ≈ 0.0067，即约 0.7%，可认为已放完。"},
      {type:"fill", q:"电容 2μF、初始电压 5V，通过 1MΩ 电阻放电，时间常数是 ____ s。", answers:["2","2s"], answerText:"2 s",
       explanation:"τ = RC = 1×10⁶ × 2×10⁻⁶ = 2 s。"},
      {type:"solve", q:"电容放电时，电流的方向与充电时相比是怎样的？", answerText:"相反",
       explanation:"解：放电时电流从电容正极流出，与充电时方向相反。"},
      {type:"solve", q:"如图，电容对 R 放电，τ = 1s、初始电压 100V，求 t = 1s 时的电压。", fig:"rcdisc", answerText:"≈36.8 V",
       explanation:"解：v = 100 × e^(−1) ≈ 36.8 V。"},
      {type:"solve", q:"电容放电时，它储存的能量最终通过电阻转化为什么？", answerText:"热能",
       explanation:"解：放电时电容的电场能通过电阻消耗，转化为热能。"},
      {type:"solve", q:"一阶电路“三要素法”中的三要素是哪三个？", answerText:"初始值、稳态值、时间常数",
       explanation:"解：三要素是初始值 f(0+)、稳态值 f(∞)、时间常数 τ。用它们可直接写出过渡过程的解。"}
    ]
  },
  {
    id:23, title:"RL 一阶电路", sub:"电感电流的建立",
    figs:{
      rl:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='90' y2='40' stroke='#333' stroke-width='2'/><rect x='90' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='140' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='115' y='22' text-anchor='middle' font-size='13' fill='#333'>R</text><line x1='250' y1='40' x2='250' y2='56' stroke='#333' stroke-width='2'/><path d='M250 56 q-9 6 0 12 q9 6 0 12 q-9 6 0 12' fill='none' stroke='#333' stroke-width='2'/><line x1='250' y1='92' x2='250' y2='100' stroke='#333' stroke-width='2'/><text x='278' y='74' text-anchor='middle' font-size='13' fill='#333'>L</text><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M140 94 L149 100 L140 106 Z' fill='#333'/><text x='126' y='90' text-anchor='middle' font-size='13' fill='#333'>i</text></svg>"
    },
    questions:[
      {type:"choice", q:"RL 电路的时间常数 τ 等于？", options:["L/R","R·C","R/L","L·R"], answer:0,
       explanation:"RL 电路时间常数 τ = L/R（单位：秒）。"},
      {type:"fill", q:"L = 2H、R = 4Ω，时间常数 τ = ____ s。", answers:["0.5","0.5s"], answerText:"0.5 s",
       explanation:"τ = L/R = 2/4 = 0.5 s。"},
      {type:"fill", q:"L = 1H、R = 2Ω，时间常数 τ = ____ s。", answers:["0.5","0.5s"], answerText:"0.5 s",
       explanation:"τ = L/R = 1/2 = 0.5 s。"},
      {type:"fill", q:"RL 电路接通直流电源时，电感电流按 ____ 规律上升。", answers:["指数"], answerText:"指数",
       explanation:"电感电流按指数规律上升：i(t) = (V/R)(1 − e^(−t/τ))。"},
      {type:"solve", q:"如图（Us-R-L 串联），电感通过 10Ω 电阻接 10V 直流电源，稳态后电流是多少？", fig:"rl", answerText:"1 A",
       explanation:"解：稳态后电感相当于短路，I = V/R = 10/10 = 1 A。"},
      {type:"solve", q:"如图，10V 直流电源串联 10Ω 电阻和一个电感，稳态后电感两端电压是多少？", fig:"rl", answerText:"0 V",
       explanation:"解：稳态后电感短路，电压为 0V。"},
      {type:"solve", q:"L = 0.2H、R = 10Ω，求时间常数 τ。", answerText:"0.02 s",
       explanation:"解：τ = L/R = 0.2/10 = 0.02 s。"},
      {type:"solve", q:"RL 电路中，电感的电流能否突变？为什么？", answerText:"不能",
       explanation:"解：不能。电感电流突变需要无穷大电压，实际做不到。这与电容电压不能突变对应。"}
    ]
  },
  {
    id:24, title:"正弦交流量", sub:"周期、频率、有效值",
    questions:[
      {type:"choice", q:"我国市电（工频）的频率是？", options:["50Hz","60Hz","100Hz","25Hz"], answer:0,
       explanation:"我国电网频率是 50Hz。"},
      {type:"fill", q:"频率 50Hz 的正弦量，周期是 ____ s。", answers:["0.02","0.02s"], answerText:"0.02 s",
       explanation:"T = 1/f = 1/50 = 0.02 s。"},
      {type:"fill", q:"正弦电压最大值 311V，其有效值约为 ____ V。", answers:["220","220V"], answerText:"≈220 V",
       explanation:"Vrms = 311/√2 ≈ 220 V，这就是我们常说的 220V 市电。"},
      {type:"fill", q:"周期为 0.01s 的正弦量，频率是 ____ Hz。", answers:["100","100Hz"], answerText:"100 Hz",
       explanation:"f = 1/T = 1/0.01 = 100 Hz。"},
      {type:"solve", q:"角频率 ω = 2πf，当 f = 50Hz 时，求 ω。", answerText:"≈314 rad/s",
       explanation:"解：ω = 2π × 50 ≈ 314 rad/s。"},
      {type:"solve", q:"正弦量的三要素是哪三个？", answerText:"幅值、频率、初相位",
       explanation:"解：正弦量由幅值（或有效值）、频率（或角频率）、初相位三要素确定。"},
      {type:"solve", q:"正弦电压最大值 156V，求其有效值。", answerText:"≈110 V",
       explanation:"解：Vrms = 156/√2 ≈ 110 V。"},
      {type:"solve", q:"交流电压表、电流表上显示的数值通常是哪个值？", answerText:"有效值",
       explanation:"解：交流电表显示的是有效值（如 220V、5A 都是有效值）。"}
    ]
  },
  {
    id:25, title:"相量与阻抗", sub:"复数表示",
    questions:[
      {type:"choice", q:"纯电容电路中，电流与电压的相位关系是？", options:["电流超前电压 90°","电流滞后电压 90°","同相","反相"], answer:0,
       explanation:"纯电容中电流超前电压 90°（“电容超前”）。"},
      {type:"fill", q:"纯电感电路中，电流 ____ 电压 90°。", answers:["滞后"], answerText:"滞后",
       explanation:"纯电感中电流滞后电压 90°（“电感滞后”）。"},
      {type:"fill", q:"C = 100μF、f = 50Hz，容抗 X_C ≈ ____ Ω。", answers:["31.8","31.8Ω","31.83"], answerText:"≈31.8 Ω",
       explanation:"X_C = 1/(2πfC) = 1/(2π×50×100×10⁻⁶) ≈ 31.8 Ω。"},
      {type:"fill", q:"L = 0.1H、f = 50Hz，感抗 X_L ≈ ____ Ω。", answers:["31.4","31.4Ω"], answerText:"≈31.4 Ω",
       explanation:"X_L = 2πfL = 2π×50×0.1 ≈ 31.4 Ω。"},
      {type:"solve", q:"写出电容的容抗公式（用角频率 ω 表示）。", answerText:"X_C = 1/(ωC)",
       explanation:"解：容抗 X_C = 1/(ωC)，单位欧姆。频率越高，容抗越小。"},
      {type:"solve", q:"写出电感的感抗公式（用角频率 ω 表示）。", answerText:"X_L = ωL",
       explanation:"解：感抗 X_L = ωL，单位欧姆。频率越高，感抗越大。"},
      {type:"solve", q:"L = 0.2H、f = 50Hz，求感抗 X_L。", answerText:"≈62.8 Ω",
       explanation:"解：X_L = 2πfL = 2π×50×0.2 ≈ 62.8 Ω。"},
      {type:"solve", q:"电阻的阻抗 Z_R 等于多少？", answerText:"R",
       explanation:"解：电阻的阻抗就是它本身的阻值 R。"}
    ]
  }
);
