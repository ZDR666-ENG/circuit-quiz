window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:22, title:"第8章·正弦量与相量", sub:"幅值、频率、初相位、阻抗",
    questions:[
      {type:"fill", q:"我国市电（工频）频率是 50Hz，周期 T = ____ s。", answers:["0.02","0.02s"], answerText:"0.02 s",
       explanation:"T = 1/f = 1/50 = 0.02 s。"},
      {type:"fill", q:"正弦电压最大值 311V，其有效值约为 ____ V。", answers:["220","220V"], answerText:"≈220 V",
       explanation:"Vrms = 311/√2 ≈ 220 V，即我们常说的 220V 市电。"},
      {type:"solve", q:"角频率 ω = 2πf，当 f = 50Hz 时求 ω。", answerText:"≈314 rad/s",
       explanation:"解：ω = 2π×50 ≈ 314 rad/s。"},
      {type:"fill", q:"正弦量的三要素是 ____、____、____。", answers:["幅值 频率 初相位"], answerText:"幅值、频率、初相位",
       explanation:"正弦量由幅值（或有效值）、频率（或角频率）、初相位三要素确定。"},
      {type:"fill", q:"纯电感电路中，电流 ____ 电压 90°（填“超前”或“滞后”）。", answers:["滞后"], answerText:"滞后",
       explanation:"纯电感中电流滞后电压 90°（“电感滞后”）。"},
      {type:"fill", q:"纯电容电路中，电流 ____ 电压 90°（填“超前”或“滞后”）。", answers:["超前"], answerText:"超前",
       explanation:"纯电容中电流超前电压 90°（“电容超前”）。"},
      {type:"solve", q:"L = 0.1H、f = 50Hz，求感抗 X_L。", answerText:"≈31.4 Ω",
       explanation:"解：X_L = 2πfL = 2π×50×0.1 ≈ 31.4 Ω。"},
      {type:"solve", q:"C = 100μF、f = 50Hz，求容抗 X_C。", answerText:"≈31.8 Ω",
       explanation:"解：X_C = 1/(2πfC) = 1/(2π×50×100×10⁻⁶) ≈ 31.8 Ω。"}
    ]
  },
  {
    id:23, title:"第9章·正弦稳态阻抗计算", sub:"RLC 串并联的阻抗",
    questions:[
      {type:"fill", q:"R = 3Ω 与 X_L = 4Ω 串联，阻抗模 |Z| = ____ Ω。", answers:["5","5Ω"], answerText:"5 Ω",
       explanation:"|Z| = √(R² + X_L²) = √(3²+4²) = √25 = 5 Ω。"},
      {type:"solve", q:"R = 6Ω 与 X_C = 8Ω 串联，求阻抗模 |Z|。", answerText:"10 Ω",
       explanation:"解：|Z| = √(R² + X_C²) = √(6²+8²) = √100 = 10 Ω。"},
      {type:"solve", q:"RLC 串联，R = 8Ω、X_L = 14Ω、X_C = 8Ω，求阻抗模 |Z|。", answerText:"10 Ω",
       explanation:"解：总电抗 X = X_L − X_C = 14−8 = 6Ω。\n|Z| = √(R²+X²) = √(8²+6²) = √100 = 10 Ω。"},
      {type:"fill", q:"RLC 串联总阻抗 Z = R + j(____ − ____)。", answers:["XL XC","X_L X_C","XL,XC"], answerText:"X_L − X_C",
       explanation:"串联总阻抗 Z = R + j(X_L − X_C)，虚部是感抗与容抗之差。"},
      {type:"solve", q:"写出阻抗角 φ 的表达式（用 R 和电抗 X 表示）。", answerText:"φ = arctan(X/R)",
       explanation:"解：阻抗角 φ = arctan(X/R)，其中 X = X_L − X_C。感性时 φ>0，容性时 φ<0。"},
      {type:"solve", q:"R = 4Ω、X = 3Ω（感性）串联，加有效值 100V 的正弦电压，求电流有效值。", answerText:"20 A",
       explanation:"解：|Z| = √(4²+3²) = 5Ω，I = V/|Z| = 100/5 = 20 A。"},
      {type:"solve", q:"纯电阻电路中，电压与电流的相位关系是？", answerText:"同相",
       explanation:"解：纯电阻电路电压与电流同相，φ=0，功率因数为 1。"},
      {type:"solve", q:"RLC 串联中若 X_L = X_C，电路整体呈什么性质？此时处于什么状态？", answerText:"纯电阻性，发生串联谐振",
       explanation:"解：X_L = X_C 时总电抗为零，电路呈纯电阻性，这正是串联谐振的条件。"}
    ]
  },
  {
    id:24, title:"第9章·正弦稳态功率", sub:"有功、无功、视在、功率因数",
    questions:[
      {type:"fill", q:"有功功率的单位是 ____（符号）。", answers:["瓦特","W","瓦"], answerText:"瓦特（W）",
       explanation:"有功功率单位是瓦特（W），是真正做功的部分。"},
      {type:"fill", q:"视在功率的单位是 ____。", answers:["伏安","VA"], answerText:"伏安（VA）",
       explanation:"视在功率单位是伏安（VA），S = V·I。"},
      {type:"fill", q:"无功功率的单位是 ____。", answers:["乏","var"], answerText:"乏（var）",
       explanation:"无功功率单位是乏（var），在电源与储能元件间来回交换、不做功。"},
      {type:"fill", q:"电压有效值 220V、电流有效值 5A、cosφ = 0.8，有功功率是 ____ W。", answers:["880","880W"], answerText:"880 W",
       explanation:"P = V·I·cosφ = 220×5×0.8 = 880 W。"},
      {type:"solve", q:"电压有效值 220V、电流有效值 5A，求视在功率 S。", answerText:"1100 VA",
       explanation:"解：S = V·I = 220×5 = 1100 VA。"},
      {type:"solve", q:"有功功率 P = 1200W、cosφ = 0.6，求视在功率 S。", answerText:"2000 VA",
       explanation:"解：S = P/cosφ = 1200/0.6 = 2000 VA。"},
      {type:"solve", q:"功率因数 cosφ 中的 φ 是指什么？", answerText:"电压与电流的相位差",
       explanation:"解：φ 是电压与电流的相位差，cosφ 称为功率因数。"},
      {type:"solve", q:"有功功率 P = 800W、电压 220V、cosφ = 0.8，求电流。", answerText:"≈4.55 A",
       explanation:"解：P = V·I·cosφ → I = P/(V·cosφ) = 800/(220×0.8) ≈ 4.55 A。"}
    ]
  },
  {
    id:25, title:"第9章·串联谐振", sub:"谐振条件与频率",
    questions:[
      {type:"fill", q:"串联谐振时，电路的阻抗 ____（填“最小”或“最大”）。", answers:["最小"], answerText:"最小",
       explanation:"谐振时感抗与容抗相互抵消，阻抗最小，等于电阻 R。"},
      {type:"fill", q:"L = 0.1H、C = 10μF，谐振角频率 ω₀ = ____ rad/s。", answers:["1000","1000rad/s"], answerText:"1000 rad/s",
       explanation:"ω₀ = 1/√(LC) = 1/√(0.1×10×10⁻⁶) = 1/√(10⁻⁶) = 1000 rad/s。"},
      {type:"fill", q:"谐振时 X_L 与 X_C 的关系是 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"谐振条件就是感抗等于容抗：X_L = X_C。"},
      {type:"fill", q:"L = 0.1H、C = 10μF，谐振频率 f₀ ≈ ____ Hz。", answers:["159","159Hz","159.2"], answerText:"≈159 Hz",
       explanation:"f₀ = 1/(2π√(LC)) = 1/(2π×0.001) ≈ 159 Hz。"},
      {type:"solve", q:"写出串联谐振的条件，并由此推导谐振角频率 ω₀。", answerText:"X_L=X_C，ω₀=1/√(LC)",
       explanation:"解：谐振条件 X_L = X_C，即 ωL = 1/(ωC)。\n两边乘 ω：ω²LC = 1，解得 ω₀ = 1/√(LC)。"},
      {type:"solve", q:"串联谐振时，电路整体呈什么性质？", answerText:"纯电阻性",
       explanation:"解：谐振时电抗部分（X_L 与 X_C）相互抵消，电路呈纯电阻性。"},
      {type:"solve", q:"串联谐振时，电流与电压的相位关系是？", answerText:"同相",
       explanation:"解：呈纯电阻性，电压与电流同相。"},
      {type:"solve", q:"串联谐振时，电路中的电流是最大还是最小？为什么？", answerText:"最大，因阻抗最小（等于 R）",
       explanation:"解：最大。谐振时阻抗最小（等于 R），同样电压下电流最大。"}
    ]
  },
  {
    id:26, title:"第9章·品质因数与通频带", sub:"Q 值与选择性",
    questions:[
      {type:"fill", q:"串联谐振电路的品质因数 Q = ω₀L/____。", answers:["R"], answerText:"R",
       explanation:"串联谐振品质因数 Q = ω₀L/R = 1/(ω₀CR) = (1/R)·√(L/C)。"},
      {type:"fill", q:"通频带 BW = f₀/____（用 Q 表示）。", answers:["Q"], answerText:"Q",
       explanation:"通频带 BW = f₀/Q（或角频率形式 BW_ω = ω₀/Q），Q 越大通频带越窄。"},
      {type:"solve", q:"串联谐振电路 f₀ = 1000Hz、Q = 50，求通频带 BW。", answerText:"20 Hz",
       explanation:"解：BW = f₀/Q = 1000/50 = 20 Hz。"},
      {type:"solve", q:"串联谐振电路 R = 10Ω、L = 0.1H、C = 10μF，求品质因数 Q。", answerText:"10",
       explanation:"解：ω₀ = 1/√(LC) = 1/√(0.1×10×10⁻⁶) = 1000 rad/s。\nQ = ω₀L/R = 1000×0.1/10 = 10。"},
      {type:"fill", q:"并联谐振时，回路阻抗 ____（填“最大”或“最小”）。", answers:["最大"], answerText:"最大",
       explanation:"并联谐振时回路阻抗最大，端口电压也最大（与串联谐振相反）。"},
      {type:"solve", q:"Q 值越大，电路的选择性越好还是越差？通频带如何变化？", answerText:"选择性越好，通频带越窄",
       explanation:"解：Q 越大选择性越好，通频带越窄，能更好地选出谐振频率附近的信号。"},
      {type:"solve", q:"串联谐振电路 Q = 100、f₀ = 1000Hz，求通频带 BW。", answerText:"10 Hz",
       explanation:"解：BW = f₀/Q = 1000/100 = 10 Hz。"},
      {type:"solve", q:"品质因数 Q 的物理意义是什么？", answerText:"谐振时电路储能与每周期耗能之比的 2π 倍，反映选择性的好坏",
       explanation:"解：Q 反映谐振回路储存能量与耗散能量的对比关系，Q 越大损耗越小、选择性越尖锐。"}
    ]
  },
  {
    id:27, title:"第11章·对称三相电路（Y）", sub:"星形连接与三相四线制",
    questions:[
      {type:"fill", q:"三相电源的三个电压彼此之间的相位差是 ____。", answers:["120度","120°","120"], answerText:"120°",
       explanation:"对称三相电源三个电压幅值相等、频率相同、相位互差 120°。"},
      {type:"fill", q:"我国低压配电系统的线电压是 ____ V。", answers:["380","380V"], answerText:"380 V",
       explanation:"我国低压三相四线制线电压为 380V。"},
      {type:"fill", q:"我国低压配电系统的相电压是 ____ V。", answers:["220","220V"], answerText:"220 V",
       explanation:"相电压（每相对中性线）为 220V，线电压为 380V。"},
      {type:"fill", q:"星形（Y）连接中，线电压 = ____ × 相电压。", answers:["√3","根号3","1.732"], answerText:"√3",
       explanation:"星形连接：U_线 = √3×U_相，且线电压超前对应相电压 30°。"},
      {type:"solve", q:"相电压 220V，星形连接时求线电压。", answerText:"≈380 V",
       explanation:"解：U_线 = √3×220 ≈ 380 V。"},
      {type:"solve", q:"三相负载对称且作星形连接时，中性线电流是多少？", answerText:"零",
       explanation:"解：对称时三个相电流大小相等、互差 120°，合成后中性线电流为零。"},
      {type:"solve", q:"三相四线制中，中性线的主要作用是什么？", answerText:"保持各相电压对称，不平衡时提供电流回路",
       explanation:"解：中性线让不对称负载也能保持相电压基本对称，是不平衡负载电流的回路，不能随意断开。"},
      {type:"solve", q:"三相四线制线电压为 380V，求相电压。", answerText:"220 V",
       explanation:"解：U_相 = U_线/√3 = 380/1.732 ≈ 220 V。"}
    ]
  },
  {
    id:28, title:"第11章·三相电路（Δ）与功率", sub:"三角形连接与三相功率",
    questions:[
      {type:"fill", q:"三角形（Δ）连接中，线电流 = ____ × 相电流。", answers:["√3","根号3","1.732"], answerText:"√3",
       explanation:"Δ 连接：I_线 = √3×I_相，且线电流滞后对应相电流 30°。"},
      {type:"fill", q:"三角形（Δ）连接中，线电压与相电压 ____（填“相等”或“不相等”）。", answers:["相等"], answerText:"相等",
       explanation:"Δ 连接中每相直接接在两线之间，所以线电压 = 相电压。"},
      {type:"solve", q:"对称三相负载作 Δ 连接，相电流 10A，求线电流。", answerText:"≈17.3 A",
       explanation:"解：I_线 = √3×I_相 = 1.732×10 ≈ 17.3 A。"},
      {type:"solve", q:"对称三相电路，线电压 380V、线电流 10A、cosφ=0.8，求三相总有功功率。", answerText:"≈5265 W",
       explanation:"解：P = √3·U_线·I_线·cosφ = 1.732×380×10×0.8 ≈ 5265 W。"},
      {type:"fill", q:"对称三相总有功功率 P = √3·U_线·I_线·____。", answers:["cosφ","功率因数"], answerText:"cosφ",
       explanation:"三相总有功功率 P = √3·U_线·I_线·cosφ，cosφ 为功率因数。"},
      {type:"solve", q:"三相总视在功率 S = √3·U_线·I_线，线电压 380V、线电流 10A，求 S。", answerText:"≈6582 VA",
       explanation:"解：S = √3×380×10 = 1.732×380×10 ≈ 6582 VA。"},
      {type:"solve", q:"总结 Y 连接与 Δ 连接时，线电压/相电压、线电流/相电流的关系。", answerText:"Y：U_线=√3U_相，I_线=I_相；Δ：U_线=U_相，I_线=√3I_相",
       explanation:"解：\nY 连接：U_线=√3·U_相（超前30°），I_线=I_相。\nΔ 连接：U_线=U_相，I_线=√3·I_相（滞后30°）。"},
      {type:"solve", q:"对称三相负载作 Y 连接，线电压 380V，每相为 10Ω 纯电阻，求线电流。", answerText:"22 A",
       explanation:"解：相电压 U_相 = 380/√3 = 220V。\n相电流 = 220/10 = 22A，Y 连接中线电流 = 相电流 = 22 A。"}
    ]
  },
  {
    id:29, title:"综合复习（一）·直流与定理", sub:"直流电路全回顾",
    questions:[
      {type:"fill", q:"KCL 体现 ____ 守恒，KVL 体现 ____ 守恒。", answers:["电荷 能量"], answerText:"电荷、能量",
       explanation:"KCL 是电荷守恒，KVL 是能量（电势）守恒。"},
      {type:"fill", q:"两个 6Ω 电阻并联后，再与 3Ω 电阻串联，总电阻是 ____ Ω。", answers:["6","6Ω"], answerText:"6 Ω",
       explanation:"6∥6 = 3Ω，3+3 = 6Ω。"},
      {type:"fill", q:"4Ω 与 12Ω 电阻并联接 6V 电源，总电流是 ____ A。", answers:["2","2A"], answerText:"2 A",
       explanation:"并联总电阻 R = 4×12/(4+12) = 3Ω，I = V/R = 6/3 = 2 A。"},
      {type:"fill", q:"电阻 5Ω、电流 2A，它两端的电压是 ____ V。", answers:["10","10V"], answerText:"10 V",
       explanation:"V = I·R = 2×5 = 10 V。"},
      {type:"solve", q:"12V 电源串联 2Ω 和 4Ω 电阻，求 2Ω 电阻两端的电压。", answerText:"4 V",
       explanation:"解：分压：V = 12×2/(2+4) = 4 V。"},
      {type:"solve", q:"10V 电压源串联 4Ω，再接 6Ω 负载，用戴维南定理求负载电压。", answerText:"6 V",
       explanation:"解：Vth=10V、Rth=4Ω，负载电压 = 10×6/(4+6) = 6 V。"},
      {type:"solve", q:"线性电路中，8V 源单独作用时某支路电流 2A，另一 2V 源单独作用时该支路电流 −0.5A，求总电流。", answerText:"1.5 A",
       explanation:"解：叠加：2 + (−0.5) = 1.5 A。"},
      {type:"solve", q:"关联参考方向下，电压 9V、电流 3A，求元件吸收的功率。", answerText:"27 W",
       explanation:"解：P = V·I = 9×3 = 27 W。"}
    ]
  },
  {
    id:30, title:"综合复习（二）·暂态与正弦", sub:"含交流与暂态",
    questions:[
      {type:"fill", q:"串联谐振时，电路阻抗 ____（填“最小”或“最大”）。", answers:["最小"], answerText:"最小",
       explanation:"谐振时感抗容抗抵消，阻抗最小，等于电阻 R。"},
      {type:"fill", q:"电容 2F、电压 6V，储存的能量是 ____ J。", answers:["36","36J"], answerText:"36 J",
       explanation:"W = ½CV² = ½×2×36 = 36 J。"},
      {type:"fill", q:"电感 3H、电流 2A，储存的能量是 ____ J。", answers:["6","6J"], answerText:"6 J",
       explanation:"W = ½LI² = ½×3×4 = 6 J。"},
      {type:"fill", q:"R = 5kΩ、C = 200μF，时间常数 τ = ____ s。", answers:["1","1s"], answerText:"1 s",
       explanation:"τ = RC = 5×10³×200×10⁻⁶ = 1 s。"},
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
