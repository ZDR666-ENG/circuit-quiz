window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:16, title:"诺顿定理", sub:"等效电流源",
    questions:[
      {type:"choice", q:"诺顿定理把二端网络等效为？", options:["电流源并联电阻","电压源串联电阻","一个电阻","一个电感"], answer:0,
       explanation:"诺顿定理：任一二端网络等效为电流源 In 与电阻 Rn 并联。"},
      {type:"fill", q:"诺顿等效电流 In 等于端口 ____ 电流。", answers:["短路"], answerText:"短路电流",
       explanation:"In = 二端网络端口短路时的电流（短路电流）。"},
      {type:"fill", q:"同一网络的戴维南电阻 Rth 与诺顿电阻 Rn 的关系是 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"同一网络的 Rth 和 Rn 相等，只是串联/并联位置不同。"},
      {type:"fill", q:"一个二端网络由 6V 电压源与 3Ω 电阻串联组成，它的 In = ____ A。", answers:["2","2A"], answerText:"2 A",
       explanation:"短路电流 In = 6/3 = 2A。"},
      {type:"solve", q:"一个二端网络由 6V 电压源与 3Ω 电阻串联组成，求它的 Rn。", answerText:"3 Ω",
       explanation:"解：Rn = Rth = 3Ω（电压源置零后看进去就是 3Ω）。"},
      {type:"solve", q:"某网络诺顿等效 In=2A、Rn=3Ω，接 6Ω 负载，求负载电流。", answerText:"2/3 A ≈ 0.67 A",
       explanation:"解：用分流公式：IL = In × Rn/(Rn+RL) = 2 × 3/(3+6) = 6/9 = 2/3 A ≈ 0.67 A。"},
      {type:"solve", q:"某网络 Vth=12V、Rth=4Ω，求诺顿等效电流 In。", answerText:"3 A",
       explanation:"解：In = Vth/Rth = 12/4 = 3 A。"},
      {type:"solve", q:"一个二端网络由 12V 电压源与 6Ω 电阻串联组成，求它的诺顿等效 In 和 Rn。", answerText:"In=2A，Rn=6Ω",
       explanation:"解：\n短路电流 In = 12/6 = 2 A。\nRn = Rth = 6 Ω。"}
    ]
  },
  {
    id:17, title:"最大功率传输", sub:"负载匹配",
    questions:[
      {type:"choice", q:"要使负载获得最大功率，负载电阻 RL 应等于？", options:["电源（等效）内阻 Rth","0","无穷大","电压源电压值"], answer:0,
       explanation:"最大功率传输条件：负载电阻 RL = 等效内阻 Rth（匹配）。"},
      {type:"fill", q:"满足匹配条件时，最大功率 Pmax = Vth²/(____ Rth)。", answers:["4","4·","4×"], answerText:"4",
       explanation:"最大功率 Pmax = Vth²/(4Rth)。"},
      {type:"fill", q:"Vth=12V、Rth=3Ω，负载 RL 取 ____ Ω 时获得最大功率。", answers:["3","3Ω"], answerText:"3 Ω",
       explanation:"匹配条件：RL = Rth = 3Ω。"},
      {type:"fill", q:"最大功率匹配时，电路的传输效率约为 ____%。", answers:["50"], answerText:"50%",
       explanation:"匹配时 RL=Rth，负载和内阻各分一半功率，效率 = 50%。"},
      {type:"solve", q:"Vth=12V、Rth=3Ω，求负载获得的最大功率。", answerText:"12 W",
       explanation:"解：Pmax = Vth²/(4Rth) = 144/(4×3) = 144/12 = 12 W。"},
      {type:"solve", q:"Vth=20V、Rth=5Ω，负载取 5Ω 时求负载功率。", answerText:"20 W",
       explanation:"解：此时 RL=Rth 匹配，P = Vth²/(4Rth) = 400/20 = 20 W。\n（也可：I=20/10=2A，P=I²R=4×5=20W。）"},
      {type:"solve", q:"Vth=8V、Rth=2Ω，求负载 RL 的取值和最大功率。", answerText:"RL=2Ω，8W",
       explanation:"解：\nRL = Rth = 2Ω。\nPmax = 8²/(4×2) = 64/8 = 8 W。"},
      {type:"solve", q:"Vth=24V、Rth=6Ω，求负载 RL 的取值和最大功率。", answerText:"RL=6Ω，24W",
       explanation:"解：\nRL = Rth = 6Ω。\nPmax = 24²/(4×6) = 576/24 = 24 W。"}
    ]
  },
  {
    id:18, title:"电容基础", sub:"存储电场能量",
    questions:[
      {type:"choice", q:"电容中存储的是什么能量？", options:["电场能","磁场能","动能","热能"], answer:0,
       explanation:"电容通过两极板间的电场存储能量，属于电场储能。"},
      {type:"fill", q:"电容的单位是 ____。", answers:["法拉","F","法拉(F)"], answerText:"法拉（F）",
       explanation:"电容的单位是法拉（F），常用 μF、nF、pF。"},
      {type:"fill", q:"电容 C=2F，两端电压 5V，储存的电荷量是 ____ C。", answers:["10","10C"], answerText:"10 C",
       explanation:"q = C·V = 2 × 5 = 10 C。"},
      {type:"fill", q:"电容 C=4F，两端电压 5V，储存的能量是 ____ J。", answers:["50","50J"], answerText:"50 J",
       explanation:"W = ½CV² = ½ × 4 × 25 = 50 J。"},
      {type:"solve", q:"写出电容中电流与电压的关系式。", answerText:"i = C·dv/dt",
       explanation:"解：电容电流正比于电压的变化率：i = C·dv/dt。\n电压不变时（直流稳态）dv/dt=0，电流为 0。"},
      {type:"solve", q:"电容两端的电压能否突变？为什么？", answerText:"不能",
       explanation:"解：不能。因为 i = C·dv/dt，若电压突变，dv/dt 趋于无穷大，需要无穷大的电流，实际做不到，所以电容电压不能突变。"},
      {type:"solve", q:"电容在直流稳态时相当于什么？", answerText:"开路",
       explanation:"解：稳态时电压不再变化（dv/dt=0），电流为零，相当于开路，所以电容“隔直流”。"},
      {type:"solve", q:"两个 2F 电容并联，求总电容。", answerText:"4 F",
       explanation:"解：电容并联相加：C = 2 + 2 = 4 F。"}
    ]
  },
  {
    id:19, title:"电感基础", sub:"存储磁场能量",
    questions:[
      {type:"choice", q:"电感中存储的是什么能量？", options:["磁场能","电场能","热能","光能"], answer:0,
       explanation:"电感通过线圈的磁场存储能量，属于磁场储能。"},
      {type:"fill", q:"电感的单位是 ____。", answers:["亨利","H","亨利(H)"], answerText:"亨利（H）",
       explanation:"电感的单位是亨利（H）。"},
      {type:"fill", q:"电感 L=2H，电流 3A，储存的能量是 ____ J。", answers:["9","9J"], answerText:"9 J",
       explanation:"W = ½LI² = ½ × 2 × 9 = 9 J。"},
      {type:"fill", q:"电感在直流稳态时相当于 ____。", answers:["短路"], answerText:"短路",
       explanation:"稳态时电流不变（di/dt=0），电感电压为零，相当于短路，所以电感“通直流”。"},
      {type:"solve", q:"写出电感中电压与电流的关系式。", answerText:"v = L·di/dt",
       explanation:"解：电感电压正比于电流的变化率：v = L·di/dt。\n电流不变时（直流稳态）di/dt=0，电压为 0。"},
      {type:"solve", q:"电感中的电流能否突变？为什么？", answerText:"不能",
       explanation:"解：不能。因为 v = L·di/dt，若电流突变，di/dt 趋于无穷大，需要无穷大的电压，实际做不到，所以电感电流不能突变。"},
      {type:"solve", q:"两个 4H 电感串联（无互感），求总电感。", answerText:"8 H",
       explanation:"解：电感串联相加（无互感时）：L = 4 + 4 = 8 H。"},
      {type:"solve", q:"电感 L=5H、电流 2A，求储存的能量。", answerText:"10 J",
       explanation:"解：W = ½LI² = ½ × 5 × 4 = 10 J。"}
    ]
  },
  {
    id:20, title:"电容电感的直流稳态", sub:"开路与短路",
    questions:[
      {type:"choice", q:"直流稳态下，电容等效为？", options:["开路","短路","电阻","电感"], answer:0,
       explanation:"直流稳态下电容电流为零，相当于开路。"},
      {type:"fill", q:"直流稳态下，电感等效为 ____。", answers:["短路"], answerText:"短路",
       explanation:"直流稳态下电感电压为零，相当于短路。"},
      {type:"fill", q:"12V 直流电源串联 6Ω 电阻和一个电容，稳态后电容两端电压是 ____ V。", answers:["12","12V"], answerText:"12 V",
       explanation:"稳态后电容开路，电路无电流，电阻无压降，所以电容电压 = 电源电压 = 12V。"},
      {type:"fill", q:"10V 直流电源串联 5Ω 电阻和一个电感，稳态后电感两端电压是 ____ V。", answers:["0","0V"], answerText:"0 V",
       explanation:"稳态后电感相当于短路，短路两端电压为 0V。"},
      {type:"solve", q:"12V 直流电源串联 6Ω 电阻和一个电容，稳态后电路中的电流是多少？", answerText:"0 A",
       explanation:"解：稳态后电容开路，整个回路没有电流，I = 0A。"},
      {type:"solve", q:"10V 直流电源串联 5Ω 电阻和一个电感，稳态后电路中的电流是多少？", answerText:"2 A",
       explanation:"解：电感短路后，电流只受电阻限制：I = 10/5 = 2 A。"},
      {type:"solve", q:"24V 直流电源串联 12Ω 电阻和一个电容，稳态后求电容电压和电路电流。", answerText:"24V，0A",
       explanation:"解：稳态后电容开路，电流 I = 0A；电阻无压降，电容电压 = 24V。"},
      {type:"solve", q:"6V 直流电源串联 3Ω 电阻和一个电感，稳态后求电路电流和电感电压。", answerText:"2A，0V",
       explanation:"解：稳态后电感短路，电流 I = 6/3 = 2A；电感电压为 0V。"}
    ]
  }
);
