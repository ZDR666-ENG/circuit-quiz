window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:26, title:"RLC 与谐振", sub:"串联谐振",
    questions:[
      {type:"calc", q:"串联谐振的角频率 ω₀ 等于？", answerText:"1/√(LC)",
       explanation:"谐振条件 X_L = X_C，即 ωL = 1/(ωC)，解得 ω₀ = 1/√(LC)。"},
      {type:"calc", q:"L = 0.1H、C = 10μF，谐振角频率 ω₀ 是多少？", answerText:"1000 rad/s",
       explanation:"ω₀ = 1/√(LC) = 1/√(0.1×10×10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s。"},
      {type:"choice", q:"串联谐振时，电路的阻抗？", options:["最小（等于 R）","最大","无穷大","为零"], answer:0,
       explanation:"谐振时感抗与容抗相互抵消，阻抗最小，等于电阻 R。"},
      {type:"choice", q:"串联谐振时，电路整体呈？", options:["纯电阻性","纯电容性","纯电感性","无法确定"], answer:0,
       explanation:"谐振时电抗部分抵消，电路呈纯电阻性。"},
      {type:"choice", q:"串联谐振时，电流与电压的相位关系是？", options:["同相","电流超前","电流滞后","反相"], answer:0,
       explanation:"呈纯电阻性，电压与电流同相。"},
      {type:"choice", q:"谐振时 X_L 与 X_C 的关系是？", options:["相等","X_L > X_C","X_L < X_C","无关"], answer:0,
       explanation:"谐振条件就是感抗等于容抗：X_L = X_C。"},
      {type:"calc", q:"L = 0.1H、C = 10μF，谐振频率 f₀ 约为多少？", answerText:"≈159 Hz",
       explanation:"f₀ = 1/(2π√(LC)) = 1/(2π×0.001) ≈ 159 Hz。"},
      {type:"choice", q:"串联谐振时，电路中的电流？", options:["最大","最小","为零","不变"], answer:0,
       explanation:"谐振时阻抗最小，所以在同样电压下电流最大。"}
    ]
  },
  {
    id:27, title:"交流功率", sub:"有功、无功、视在",
    questions:[
      {type:"choice", q:"有功功率的单位是？", options:["瓦特（W）","乏（var）","伏安（VA）","焦耳"], answer:0,
       explanation:"有功功率单位是瓦特（W），是真正做功的部分。"},
      {type:"choice", q:"视在功率的单位是？", options:["伏安（VA）","瓦特","乏","焦耳"], answer:0,
       explanation:"视在功率单位是伏安（VA），S = V·I。"},
      {type:"choice", q:"无功功率的单位是？", options:["乏（var）","瓦特","伏安","焦耳"], answer:0,
       explanation:"无功功率单位是乏（var），它在电源与储能元件间来回交换，不做功。"},
      {type:"calc", q:"电压有效值 220V、电流有效值 5A、功率因数 cosφ = 0.8，有功功率是多少？", answerText:"880 W",
       explanation:"P = V·I·cosφ = 220 × 5 × 0.8 = 880 W。"},
      {type:"calc", q:"电压有效值 220V、电流有效值 5A，视在功率 S 是多少？", answerText:"1100 VA",
       explanation:"S = V·I = 220 × 5 = 1100 VA。"},
      {type:"choice", q:"功率因数 cosφ 中，φ 是指？", options:["电压与电流的相位差","频率","电阻值","温度"], answer:0,
       explanation:"φ 是电压与电流的相位差，cosφ 称为功率因数。"},
      {type:"choice", q:"功率因数 cosφ = 1 时，负载呈？", options:["纯电阻性","纯电容性","纯电感性","无法确定"], answer:0,
       explanation:"电压电流同相（φ=0）时 cosφ=1，负载呈纯电阻性。"},
      {type:"calc", q:"有功功率 P = 1200W、cosφ = 0.6，求视在功率 S。", answerText:"2000 VA",
       explanation:"S = P/cosφ = 1200/0.6 = 2000 VA。"}
    ]
  },
  {
    id:28, title:"三相电路初步", sub:"对称三相",
    questions:[
      {type:"choice", q:"三相电源的三个电压彼此之间的相位差是？", options:["120°","90°","180°","60°"], answer:0,
       explanation:"对称三相电源的三个电压幅值相等、频率相同、相位互差 120°。"},
      {type:"choice", q:"对称三相电路中，三个相电压的大小？", options:["相等","不相等","一个最大","随机"], answer:0,
       explanation:"对称三相的相电压大小相等。"},
      {type:"choice", q:"我国低压配电系统的线电压是？", options:["380V","220V","110V","1000V"], answer:0,
       explanation:"我国低压三相四线制线电压为 380V。"},
      {type:"choice", q:"我国低压配电系统的相电压是？", options:["220V","380V","110V","60V"], answer:0,
       explanation:"相电压（每相对中性线）为 220V，线电压为 380V。"},
      {type:"choice", q:"星形（Y）连接中，线电压与相电压的关系是？", options:["线电压 = √3 × 相电压","相等","线电压 = 相电压/√3","线电压 = 2 × 相电压"], answer:0,
       explanation:"星形连接：U_线 = √3 × U_相，且线电压超前对应相电压 30°。"},
      {type:"calc", q:"相电压 220V，星形连接时线电压约为多少？", answerText:"≈380 V",
       explanation:"U_线 = √3 × 220 ≈ 380 V。"},
      {type:"choice", q:"三相负载对称且作星形连接时，中性线电流为？", options:["零","很大","等于相电流","无法确定"], answer:0,
       explanation:"对称时三个相电流互差 120°、大小相等，合成后中性线电流为零。"},
      {type:"choice", q:"三相四线制中，中性线的主要作用是？", options:["保持各相电压对称、不平衡时提供回路","传输大电流","提高电压","降低功率"], answer:0,
       explanation:"中性线让不对称负载也能保持相电压基本对称，是安全运行的重要保障，不能随意断开。"}
    ]
  },
  {
    id:29, title:"综合复习（一）·直流", sub:"直流电路全回顾",
    questions:[
      {type:"calc", q:"两个 6Ω 电阻并联后，再与 3Ω 电阻串联，总电阻是多少？", answerText:"6 Ω",
       explanation:"6∥6 = 3Ω，3 + 3 = 6Ω。"},
      {type:"calc", q:"4Ω 与 12Ω 电阻并联接 6V 电源，总电流是多少？", answerText:"2 A",
       explanation:"并联总电阻 R = 4×12/(4+12) = 3Ω，I = V/R = 6/3 = 2 A。"},
      {type:"calc", q:"12V 电源串联 2Ω 和 4Ω 电阻，2Ω 电阻两端的电压是多少？", answerText:"4 V",
       explanation:"分压：V = 12 × 2/(2+4) = 4 V。"},
      {type:"calc", q:"线性电路中，8V 源单独作用时某支路电流 2A，另一 2V 源单独作用时该支路电流 −0.5A，总电流是多少？", answerText:"1.5 A",
       explanation:"叠加：2 + (−0.5) = 1.5 A。"},
      {type:"calc", q:"10V 电压源串联 4Ω，再接 6Ω 负载，用戴维南定理求负载电压。", answerText:"6 V",
       explanation:"Vth=10V、Rth=4Ω，负载电压 = 10×6/(4+6) = 6 V。"},
      {type:"choice", q:"KCL 和 KVL 分别体现了哪两条守恒规律？", options:["电荷守恒、能量守恒","能量守恒、电荷守恒","都是电荷守恒","都是能量守恒"], answer:0,
       explanation:"KCL 是电荷守恒，KVL 是能量（电势）守恒。"},
      {type:"calc", q:"电阻 5Ω、电流 2A，它两端的电压是多少？", answerText:"10 V",
       explanation:"V = I·R = 2 × 5 = 10 V。"},
      {type:"calc", q:"关联参考方向下，电压 9V、电流 3A，元件吸收的功率是多少？", answerText:"27 W",
       explanation:"P = V·I = 9 × 3 = 27 W。"}
    ]
  },
  {
    id:30, title:"综合复习（二）·全章", sub:"含交流与暂态",
    questions:[
      {type:"calc", q:"电容 2F、电压 6V，储存的能量是多少？", answerText:"36 J",
       explanation:"W = ½CV² = ½ × 2 × 36 = 36 J。"},
      {type:"calc", q:"电感 3H、电流 2A，储存的能量是多少？", answerText:"6 J",
       explanation:"W = ½LI² = ½ × 3 × 4 = 6 J。"},
      {type:"calc", q:"R = 5kΩ、C = 200μF，时间常数 τ 是多少？", answerText:"1 s",
       explanation:"τ = RC = 5×10³ × 200×10⁻⁶ = 1 s。"},
      {type:"calc", q:"正弦电压最大值 156V，有效值约为多少？", answerText:"≈110 V",
       explanation:"Vrms = 156/√2 ≈ 110 V。"},
      {type:"calc", q:"L = 0.2H、f = 50Hz，感抗 X_L 约为多少？", answerText:"≈62.8 Ω",
       explanation:"X_L = 2πfL = 2π×50×0.2 ≈ 62.8 Ω。"},
      {type:"calc", q:"C = 50μF、f = 50Hz，容抗 X_C 约为多少？", answerText:"≈63.7 Ω",
       explanation:"X_C = 1/(2πfC) = 1/(2π×50×50×10⁻⁶) ≈ 63.7 Ω。"},
      {type:"choice", q:"串联谐振时，电路阻抗？", options:["最小","最大","无穷大","为零"], answer:0,
       explanation:"谐振时感抗容抗抵消，阻抗最小，等于电阻 R。"},
      {type:"calc", q:"有功功率 P = 800W、电压 220V、cosφ = 0.8，电流约为多少？", answerText:"≈4.55 A",
       explanation:"P = V·I·cosφ → I = P/(V·cosφ) = 800/(220×0.8) = 800/176 ≈ 4.55 A。"}
    ]
  }
);
