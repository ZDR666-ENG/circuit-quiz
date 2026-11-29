window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:26, title:"RLC 与谐振", sub:"串联谐振",
    questions:[
      {type:"choice", q:"串联谐振时，电路的阻抗？", options:["最小（等于 R）","最大","无穷大","为零"], answer:0,
       explanation:"谐振时感抗与容抗相互抵消，阻抗最小，等于电阻 R。"},
      {type:"fill", q:"L = 0.1H、C = 10μF，谐振角频率 ω₀ = ____ rad/s。", answers:["1000","1000rad/s"], answerText:"1000 rad/s",
       explanation:"ω₀ = 1/√(LC) = 1/√(0.1×10×10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s。"},
      {type:"fill", q:"谐振时 X_L 与 X_C 的关系是 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"谐振条件就是感抗等于容抗：X_L = X_C。"},
      {type:"fill", q:"L = 0.1H、C = 10μF，谐振频率 f₀ ≈ ____ Hz。", answers:["159","159Hz","159.2"], answerText:"≈159 Hz",
       explanation:"f₀ = 1/(2π√(LC)) = 1/(2π×0.001) ≈ 159 Hz。"},
      {type:"solve", q:"写出串联谐振的条件，并由此推导谐振角频率 ω₀。", answerText:"ω₀ = 1/√(LC)",
       explanation:"解：谐振条件 X_L = X_C，即 ωL = 1/(ωC)。\n两边乘 ω：ω²LC = 1，解得 ω₀ = 1/√(LC)。"},
      {type:"solve", q:"串联谐振时，电路整体呈什么性质？", answerText:"纯电阻性",
       explanation:"解：谐振时电抗部分（X_L 与 X_C）相互抵消，电路呈纯电阻性。"},
      {type:"solve", q:"串联谐振时，电流与电压的相位关系是？", answerText:"同相",
       explanation:"解：呈纯电阻性，电压与电流同相。"},
      {type:"solve", q:"串联谐振时，电路中的电流是最大还是最小？为什么？", answerText:"最大",
       explanation:"解：最大。谐振时阻抗最小（等于 R），所以在同样电压下电流最大。"}
    ]
  },
  {
    id:27, title:"交流功率", sub:"有功、无功、视在",
    questions:[
      {type:"choice", q:"有功功率的单位是？", options:["瓦特（W）","乏（var）","伏安（VA）","焦耳"], answer:0,
       explanation:"有功功率单位是瓦特（W），是真正做功的部分。"},
      {type:"fill", q:"视在功率的单位是 ____。", answers:["伏安","VA","伏安(VA)"], answerText:"伏安（VA）",
       explanation:"视在功率单位是伏安（VA），S = V·I。"},
      {type:"fill", q:"无功功率的单位是 ____。", answers:["乏","var"], answerText:"乏（var）",
       explanation:"无功功率单位是乏（var），它在电源与储能元件间来回交换，不做功。"},
      {type:"fill", q:"电压有效值 220V、电流有效值 5A、cosφ = 0.8，有功功率是 ____ W。", answers:["880","880W"], answerText:"880 W",
       explanation:"P = V·I·cosφ = 220 × 5 × 0.8 = 880 W。"},
      {type:"solve", q:"电压有效值 220V、电流有效值 5A，求视在功率 S。", answerText:"1100 VA",
       explanation:"解：S = V·I = 220 × 5 = 1100 VA。"},
      {type:"solve", q:"有功功率 P = 1200W、cosφ = 0.6，求视在功率 S。", answerText:"2000 VA",
       explanation:"解：S = P/cosφ = 1200/0.6 = 2000 VA。"},
      {type:"solve", q:"功率因数 cosφ 中的 φ 是指什么？", answerText:"电压与电流的相位差",
       explanation:"解：φ 是电压与电流的相位差，cosφ 称为功率因数。"},
      {type:"solve", q:"有功功率 P = 800W、电压 220V、cosφ = 0.8，求电流。", answerText:"≈4.55 A",
       explanation:"解：P = V·I·cosφ → I = P/(V·cosφ) = 800/(220×0.8) = 800/176 ≈ 4.55 A。"}
    ]
  },
  {
    id:28, title:"三相电路初步", sub:"对称三相",
    questions:[
      {type:"choice", q:"三相电源的三个电压彼此之间的相位差是？", options:["120°","90°","180°","60°"], answer:0,
       explanation:"对称三相电源的三个电压幅值相等、频率相同、相位互差 120°。"},
      {type:"fill", q:"我国低压配电系统的线电压是 ____ V。", answers:["380","380V"], answerText:"380 V",
       explanation:"我国低压三相四线制线电压为 380V。"},
      {type:"fill", q:"我国低压配电系统的相电压是 ____ V。", answers:["220","220V"], answerText:"220 V",
       explanation:"相电压（每相对中性线）为 220V，线电压为 380V。"},
      {type:"fill", q:"星形（Y）连接中，线电压 = ____ × 相电压。", answers:["√3","根号3","1.732"], answerText:"√3",
       explanation:"星形连接：U_线 = √3 × U_相，且线电压超前对应相电压 30°。"},
      {type:"solve", q:"相电压 220V，星形连接时求线电压。", answerText:"≈380 V",
       explanation:"解：U_线 = √3 × 220 ≈ 380 V。"},
      {type:"solve", q:"三相负载对称且作星形连接时，中性线电流是多少？", answerText:"零",
       explanation:"解：对称时三个相电流互差 120°、大小相等，合成后中性线电流为零。"},
      {type:"solve", q:"三相四线制中，中性线的主要作用是什么？", answerText:"保持各相电压对称、不平衡时提供回路",
       explanation:"解：中性线让不对称负载也能保持相电压基本对称，是安全运行的重要保障，不能随意断开。"},
      {type:"solve", q:"三相四线制线电压为 380V，求相电压。", answerText:"220 V",
       explanation:"解：U_相 = U_线/√3 = 380/1.732 ≈ 220 V。"}
    ]
  },
  {
    id:29, title:"综合复习（一）·直流", sub:"直流电路全回顾",
    questions:[
      {type:"choice", q:"KCL 和 KVL 分别体现了哪两条守恒规律？", options:["电荷守恒、能量守恒","能量守恒、电荷守恒","都是电荷守恒","都是能量守恒"], answer:0,
       explanation:"KCL 是电荷守恒，KVL 是能量（电势）守恒。"},
      {type:"fill", q:"两个 6Ω 电阻并联后，再与 3Ω 电阻串联，总电阻是 ____ Ω。", answers:["6","6Ω"], answerText:"6 Ω",
       explanation:"6∥6 = 3Ω，3 + 3 = 6Ω。"},
      {type:"fill", q:"4Ω 与 12Ω 电阻并联接 6V 电源，总电流是 ____ A。", answers:["2","2A"], answerText:"2 A",
       explanation:"并联总电阻 R = 4×12/(4+12) = 3Ω，I = V/R = 6/3 = 2 A。"},
      {type:"fill", q:"电阻 5Ω、电流 2A，它两端的电压是 ____ V。", answers:["10","10V"], answerText:"10 V",
       explanation:"V = I·R = 2 × 5 = 10 V。"},
      {type:"solve", q:"12V 电源串联 2Ω 和 4Ω 电阻，求 2Ω 电阻两端的电压。", answerText:"4 V",
       explanation:"解：分压：V = 12 × 2/(2+4) = 4 V。"},
      {type:"solve", q:"10V 电压源串联 4Ω，再接 6Ω 负载，用戴维南定理求负载电压。", answerText:"6 V",
       explanation:"解：Vth=10V、Rth=4Ω，负载电压 = 10×6/(4+6) = 6 V。"},
      {type:"solve", q:"线性电路中，8V 源单独作用时某支路电流 2A，另一 2V 源单独作用时该支路电流 −0.5A，求总电流。", answerText:"1.5 A",
       explanation:"解：2 + (−0.5) = 1.5 A。"},
      {type:"solve", q:"关联参考方向下，电压 9V、电流 3A，求元件吸收的功率。", answerText:"27 W",
       explanation:"解：P = V·I = 9 × 3 = 27 W。"}
    ]
  },
  {
    id:30, title:"综合复习（二）·全章", sub:"含交流与暂态",
    questions:[
      {type:"choice", q:"串联谐振时，电路阻抗？", options:["最小","最大","无穷大","为零"], answer:0,
       explanation:"谐振时感抗容抗抵消，阻抗最小，等于电阻 R。"},
      {type:"fill", q:"电容 2F、电压 6V，储存的能量是 ____ J。", answers:["36","36J"], answerText:"36 J",
       explanation:"W = ½CV² = ½ × 2 × 36 = 36 J。"},
      {type:"fill", q:"电感 3H、电流 2A，储存的能量是 ____ J。", answers:["6","6J"], answerText:"6 J",
       explanation:"W = ½LI² = ½ × 3 × 4 = 6 J。"},
      {type:"fill", q:"R = 5kΩ、C = 200μF，时间常数 τ = ____ s。", answers:["1","1s"], answerText:"1 s",
       explanation:"τ = RC = 5×10³ × 200×10⁻⁶ = 1 s。"},
      {type:"solve", q:"正弦电压最大值 156V，求有效值。", answerText:"≈110 V",
       explanation:"解：Vrms = 156/√2 ≈ 110 V。"},
      {type:"solve", q:"L = 0.2H、f = 50Hz，求感抗 X_L。", answerText:"≈62.8 Ω",
       explanation:"解：X_L = 2πfL = 2π×50×0.2 ≈ 62.8 Ω。"},
      {type:"solve", q:"C = 50μF、f = 50Hz，求容抗 X_C。", answerText:"≈63.7 Ω",
       explanation:"解：X_C = 1/(2πfC) = 1/(2π×50×50×10⁻⁶) ≈ 63.7 Ω。"},
      {type:"solve", q:"有功功率 P = 800W、电压 220V、cosφ = 0.8，求电流。", answerText:"≈4.55 A",
       explanation:"解：I = P/(V·cosφ) = 800/(220×0.8) ≈ 4.55 A。"}
    ]
  }
);
