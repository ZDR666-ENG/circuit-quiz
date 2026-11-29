window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:21, title:"RC 一阶电路·充电", sub:"时间常数与充电曲线",
    questions:[
      {type:"choice", q:"RC 电路的时间常数 τ 等于？", options:["R·C","L/R","R/C","1/(RC)"], answer:0,
       explanation:"RC 电路时间常数 τ = R × C（单位：秒）。"},
      {type:"calc", q:"R = 10kΩ、C = 100μF，时间常数 τ 是多少？", answerText:"1 s",
       explanation:"τ = RC = 10×10³ × 100×10⁻⁶ = 1 s。"},
      {type:"choice", q:"电容充电时，其电压按什么规律变化？", options:["指数上升","指数下降","直线上升","正弦变化"], answer:0,
       explanation:"电容充电时电压按指数规律上升：v(t) = V(1 − e^(−t/τ))。"},
      {type:"choice", q:"经过一个时间常数 τ 后，电容电压充到稳态值的约？", options:["63.2%","50%","100%","90%"], answer:0,
       explanation:"t = τ 时，v = V(1 − e^(−1)) ≈ V × 0.632，即充到约 63.2%。"},
      {type:"choice", q:"一般认为经过几个 τ 后，充电基本完成？", options:["5τ","1τ","0.5τ","10τ"], answer:0,
       explanation:"t = 5τ 时已达 99.3%，工程上认为过渡基本结束。"},
      {type:"calc", q:"电容初始电压为 0，通过电阻接 10V 直流电源，稳态后电容电压是多少？", answerText:"10 V",
       explanation:"充分充电后，电容电压最终等于电源电压 10V。"},
      {type:"calc", q:"R = 2kΩ、C = 50μF，时间常数 τ 是多少？", answerText:"0.1 s",
       explanation:"τ = RC = 2000 × 50×10⁻⁶ = 0.1 s。"},
      {type:"choice", q:"时间常数 τ 越大，充放电过程越？", options:["慢","快","没有影响","先快后慢"], answer:0,
       explanation:"τ 越大，电压电流变化越慢，过渡过程越长。"}
    ]
  },
  {
    id:22, title:"RC 一阶电路·放电", sub:"放电曲线与三要素",
    questions:[
      {type:"choice", q:"电容放电时，其电压按什么规律变化？", options:["指数衰减","指数上升","线性下降","保持不变"], answer:0,
       explanation:"电容放电时电压按指数规律衰减：v(t) = V₀·e^(−t/τ)。"},
      {type:"calc", q:"电容初始电压 10V，经过一个 τ 的时间放电，电压约降到多少？", answerText:"≈3.68 V",
       explanation:"v = 10 × e^(−1) ≈ 10 × 0.368 = 3.68 V。"},
      {type:"choice", q:"经过 5τ 放电后，电容电压约为初始值的？", options:["0.7%","37%","50%","100%"], answer:0,
       explanation:"e^(−5) ≈ 0.0067，即约 0.7%，可认为已放完。"},
      {type:"choice", q:"电容放电时，电流的方向与充电时相比？", options:["相反","相同","无关","为零"], answer:0,
       explanation:"放电时电流从电容正极流出，与充电时方向相反。"},
      {type:"calc", q:"电容 2μF、初始电压 5V，通过 1MΩ 电阻放电，时间常数是多少？", answerText:"2 s",
       explanation:"τ = RC = 1×10⁶ × 2×10⁻⁶ = 2 s。"},
      {type:"choice", q:"电容放电时，其储存的能量最终通过电阻转化为？", options:["热能","磁能","化学能","光能"], answer:0,
       explanation:"放电时电容的电场能通过电阻消耗，转化为热能。"},
      {type:"calc", q:"RC 放电电路，τ = 1s，初始电压 100V，t = 1s 时电压是多少？", answerText:"≈36.8 V",
       explanation:"v = 100 × e^(−1) ≈ 36.8 V。"},
      {type:"choice", q:"一阶电路“三要素法”中的三要素是指初始值、稳态值和？", options:["时间常数","频率","相位","电阻"], answer:0,
       explanation:"三要素：初始值 f(0+)、稳态值 f(∞)、时间常数 τ。用它们可直接写出过渡过程的解。"}
    ]
  },
  {
    id:23, title:"RL 一阶电路", sub:"电感电流的建立",
    questions:[
      {type:"choice", q:"RL 电路的时间常数 τ 等于？", options:["L/R","R·C","R/L","L·R"], answer:0,
       explanation:"RL 电路时间常数 τ = L/R（单位：秒）。"},
      {type:"calc", q:"L = 2H、R = 4Ω，时间常数 τ 是多少？", answerText:"0.5 s",
       explanation:"τ = L/R = 2/4 = 0.5 s。"},
      {type:"choice", q:"RL 电路接通直流电源时，电感电流按什么规律变化？", options:["指数上升","指数下降","直线上升","正弦变化"], answer:0,
       explanation:"电感电流按指数规律上升：i(t) = (V/R)(1 − e^(−t/τ))。"},
      {type:"choice", q:"RL 电路中，电感的电流能否突变？", options:["不能","能","可以","随便突变"], answer:0,
       explanation:"电感电流不能突变（否则需要无穷大电压），这与电容电压不能突变对应。"},
      {type:"calc", q:"电感通过 10Ω 电阻接 10V 直流电源，稳态后电流是多少？", answerText:"1 A",
       explanation:"稳态后电感相当于短路，I = V/R = 10/10 = 1 A。"},
      {type:"calc", q:"10V 直流电源串联 10Ω 电阻和一个电感，稳态后电感两端电压是多少？", answerText:"0 V",
       explanation:"稳态后电感短路，电压为 0V。"},
      {type:"choice", q:"RL 电路的 τ 越大，过渡过程越？", options:["慢","快","不变","先快后慢"], answer:0,
       explanation:"τ 越大，变化越慢，过渡过程越长。"},
      {type:"calc", q:"L = 1H、R = 2Ω，时间常数 τ 是多少？", answerText:"0.5 s",
       explanation:"τ = L/R = 1/2 = 0.5 s。"}
    ]
  },
  {
    id:24, title:"正弦交流量", sub:"周期、频率、有效值",
    questions:[
      {type:"choice", q:"我国市电（工频）的频率是？", options:["50Hz","60Hz","100Hz","25Hz"], answer:0,
       explanation:"我国电网频率是 50Hz。"},
      {type:"calc", q:"频率 50Hz 的正弦量，周期是多少？", answerText:"0.02 s",
       explanation:"T = 1/f = 1/50 = 0.02 s。"},
      {type:"choice", q:"正弦交流电的有效值 Vrms 与最大值 Vm 的关系是？", options:["Vrms = Vm/√2","Vrms = Vm × √2","Vrms = Vm/2","Vrms = Vm"], answer:0,
       explanation:"正弦波有效值 = 最大值 / √2 ≈ 最大值 × 0.707。"},
      {type:"calc", q:"正弦电压最大值 311V，其有效值约为多少？", answerText:"≈220 V",
       explanation:"Vrms = 311/√2 ≈ 220 V，这就是我们常说的 220V 市电。"},
      {type:"calc", q:"角频率 ω = 2πf，当 f = 50Hz 时，ω 约为多少？", answerText:"≈314 rad/s",
       explanation:"ω = 2π × 50 ≈ 314 rad/s。"},
      {type:"choice", q:"正弦量的三要素是幅值、频率和？", options:["初相位","功率","电阻","电容"], answer:0,
       explanation:"正弦量由幅值（或有效值）、频率（或角频率）、初相位三要素确定。"},
      {type:"calc", q:"周期为 0.01s 的正弦量，频率是多少？", answerText:"100 Hz",
       explanation:"f = 1/T = 1/0.01 = 100 Hz。"},
      {type:"choice", q:"交流电压表、电流表上显示的数值通常是？", options:["有效值","最大值","瞬时值","平均值"], answer:0,
       explanation:"交流电表显示的是有效值（如 220V、5A 都是有效值）。"}
    ]
  },
  {
    id:25, title:"相量与阻抗", sub:"复数表示",
    questions:[
      {type:"choice", q:"相量用复数来表示正弦量的？", options:["有效值（幅值）和相位","只有频率","只有功率","只有电阻"], answer:0,
       explanation:"相量用一个复数同时表示正弦量的幅值（或有效值）和初相位，简化交流计算。"},
      {type:"calc", q:"电容 C 的容抗 X_C 等于？（用角频率 ω 表示）", answerText:"1/(ωC)",
       explanation:"容抗 X_C = 1/(ωC)，单位欧姆。频率越高，容抗越小。"},
      {type:"calc", q:"电感 L 的感抗 X_L 等于？（用角频率 ω 表示）", answerText:"ωL",
       explanation:"感抗 X_L = ωL，单位欧姆。频率越高，感抗越大。"},
      {type:"choice", q:"电阻的阻抗 Z_R 等于？", options:["R","1/R","R²","0"], answer:0,
       explanation:"电阻的阻抗就是它本身的阻值 R。"},
      {type:"calc", q:"C = 100μF、f = 50Hz，容抗 X_C 约为多少？", answerText:"≈31.8 Ω",
       explanation:"X_C = 1/(2πfC) = 1/(2π×50×100×10⁻⁶) ≈ 31.8 Ω。"},
      {type:"calc", q:"L = 0.1H、f = 50Hz，感抗 X_L 约为多少？", answerText:"≈31.4 Ω",
       explanation:"X_L = 2πfL = 2π×50×0.1 ≈ 31.4 Ω。"},
      {type:"choice", q:"纯电容电路中，电流与电压的相位关系是？", options:["电流超前电压 90°","电流滞后电压 90°","同相","反相"], answer:0,
       explanation:"纯电容中电流超前电压 90°（“电容超前”）。"},
      {type:"choice", q:"纯电感电路中，电流与电压的相位关系是？", options:["电流滞后电压 90°","电流超前电压 90°","同相","反相"], answer:0,
       explanation:"纯电感中电流滞后电压 90°（“电感滞后”）。"}
    ]
  }
);
