window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:16, title:"诺顿定理", sub:"等效电流源",
    questions:[
      {type:"choice", q:"诺顿定理把二端网络等效为？", options:["电流源并联电阻","电压源串联电阻","一个电阻","一个电感"], answer:0,
       explanation:"诺顿定理：任一二端网络等效为电流源 In 与电阻 Rn 并联。"},
      {type:"choice", q:"诺顿等效电流 In 等于？", options:["端口短路电流","端口开路电压","负载电流","零"], answer:0,
       explanation:"In = 二端网络端口短路时的电流（短路电流）。"},
      {type:"choice", q:"戴维南与诺顿等效中，Rth 与 Rn 的关系是？", options:["相等","互为倒数","无关","Rn = Rth²"], answer:0,
       explanation:"同一网络的 Rth 和 Rn 相等，只是串联/并联位置不同。"},
      {type:"calc", q:"一个二端网络由 6V 电压源与 3Ω 电阻串联组成，求诺顿等效电流 In 和 Rn。", answerText:"In=2A，Rn=3Ω",
       explanation:"短路电流 In = 6/3 = 2A。\nRn = Rth = 3Ω。"},
      {type:"calc", q:"某网络诺顿等效 In=2A、Rn=3Ω，接 6Ω 负载，求负载电流。", answerText:"2/3 A ≈ 0.67 A",
       explanation:"用分流公式：IL = In × Rn/(Rn+RL) = 2 × 3/(3+6) = 6/9 = 2/3 A ≈ 0.67 A。"},
      {type:"choice", q:"Vth 与 In 的关系是？", options:["In = Vth/Rth","In = Vth × Rth","In = Rth/Vth","无关"], answer:0,
       explanation:"同一网络：In = Vth / Rth，即戴维南与诺顿可以互相转换。"},
      {type:"calc", q:"某网络 Vth=12V、Rth=4Ω，求诺顿等效电流 In。", answerText:"3 A",
       explanation:"In = Vth/Rth = 12/4 = 3 A。"},
      {type:"choice", q:"诺顿定理同样只适用于？", options:["线性二端网络","任意电路","非线性电路","只有交流的电路"], answer:0,
       explanation:"诺顿定理与戴维南定理一样，只适用于线性二端网络。"}
    ]
  },
  {
    id:17, title:"最大功率传输", sub:"负载匹配",
    questions:[
      {type:"choice", q:"要使负载获得最大功率，负载电阻 RL 应等于？", options:["电源（等效）内阻 Rth","0","无穷大","电压源电压值"], answer:0,
       explanation:"最大功率传输条件：负载电阻 RL = 等效内阻 Rth（匹配）。"},
      {type:"choice", q:"满足匹配条件时，负载获得的最大功率为？", options:["Vth²/(4Rth)","Vth²/Rth","Vth²/(2Rth)","Vth×Rth"], answer:0,
       explanation:"最大功率 Pmax = Vth²/(4Rth)。这个公式要记住。"},
      {type:"calc", q:"Vth=12V、Rth=3Ω，负载 RL 取何值时获得最大功率？", answerText:"RL = 3 Ω",
       explanation:"匹配条件：RL = Rth = 3Ω。"},
      {type:"calc", q:"Vth=12V、Rth=3Ω，负载获得的最大功率是多少？", answerText:"12 W",
       explanation:"Pmax = Vth²/(4Rth) = 144/(4×3) = 144/12 = 12 W。"},
      {type:"choice", q:"负载电阻远大于内阻时，电路的传输效率？", options:["高","低","为零","无限大"], answer:0,
       explanation:"RL 远大于 Rth 时，内阻上损耗占比很小，效率高；但这时负载功率并不是最大。"},
      {type:"choice", q:"在最大功率匹配时，电路的传输效率约为？", options:["50%","100%","75%","25%"], answer:0,
       explanation:"匹配时 RL=Rth，负载和内阻各分一半功率，效率 = 50%。"},
      {type:"calc", q:"Vth=20V、Rth=5Ω，负载取 5Ω 时负载功率是多少？", answerText:"20 W",
       explanation:"此时 RL=Rth 匹配，P = Vth²/(4Rth) = 400/20 = 20 W。\n（也可：I=20/10=2A，P=I²R=4×5=20W。）"},
      {type:"choice", q:"最大功率传输定理最常用于？", options:["使负载获得最大功率的匹配设计","减小电路功耗","增大电压","减小电流"], answer:0,
       explanation:"它主要用于需要让负载尽可能多获得功率的场合（如某些信号传输、天线匹配等）。"}
    ]
  },
  {
    id:18, title:"电容基础", sub:"存储电场能量",
    questions:[
      {type:"choice", q:"电容的单位是？", options:["法拉（F）","欧姆","亨利","安培"], answer:0,
       explanation:"电容的单位是法拉（F），常用 μF、nF、pF。"},
      {type:"choice", q:"电容中存储的是什么能量？", options:["电场能","磁场能","动能","热能"], answer:0,
       explanation:"电容通过两极板间的电场存储能量，属于电场储能。"},
      {type:"calc", q:"电容 C=2F，两端电压 5V，储存的电荷量是多少？", answerText:"10 C",
       explanation:"q = C·V = 2 × 5 = 10 C。"},
      {type:"calc", q:"电容 C=4F，两端电压 5V，储存的能量是多少？", answerText:"50 J",
       explanation:"W = ½CV² = ½ × 4 × 25 = 50 J。"},
      {type:"choice", q:"电容两端的电压能否突变？", options:["不能（除非无穷大电流）","能","可以","随便突变"], answer:0,
       explanation:"因为 i = C·dv/dt，若电压突变，dv/dt 无穷大，需要无穷大电流，实际做不到，所以电容电压不能突变。"},
      {type:"choice", q:"电容中电流与电压的关系是？", options:["i = C·dv/dt","i = C·v","i = v/C","i = C/v"], answer:0,
       explanation:"电容电流正比于电压的变化率：i = C·dv/dt。"},
      {type:"choice", q:"电容在直流稳态时相当于？", options:["开路","短路","电阻","电压源"], answer:0,
       explanation:"稳态时电压不再变化（dv/dt=0），电流为零，相当于开路，所以电容“隔直流”。"},
      {type:"calc", q:"两个 2F 电容并联，总电容是多少？", answerText:"4 F",
       explanation:"电容并联相加：C = 2 + 2 = 4 F。"}
    ]
  },
  {
    id:19, title:"电感基础", sub:"存储磁场能量",
    questions:[
      {type:"choice", q:"电感的单位是？", options:["亨利（H）","法拉","欧姆","瓦特"], answer:0,
       explanation:"电感的单位是亨利（H）。"},
      {type:"choice", q:"电感中存储的是什么能量？", options:["磁场能","电场能","热能","光能"], answer:0,
       explanation:"电感通过线圈的磁场存储能量，属于磁场储能。"},
      {type:"calc", q:"电感 L=2H，电流 3A，储存的能量是多少？", answerText:"9 J",
       explanation:"W = ½LI² = ½ × 2 × 9 = 9 J。"},
      {type:"choice", q:"电感中电压与电流的关系是？", options:["v = L·di/dt","v = L·i","v = i/L","v = L/i"], answer:0,
       explanation:"电感电压正比于电流的变化率：v = L·di/dt。"},
      {type:"choice", q:"电感中的电流能否突变？", options:["不能","能","可以","随便突变"], answer:0,
       explanation:"因为 v = L·di/dt，若电流突变，di/dt 无穷大，需要无穷大电压，实际做不到，所以电感电流不能突变。"},
      {type:"choice", q:"电感在直流稳态时相当于？", options:["短路","开路","电阻","电流源"], answer:0,
       explanation:"稳态时电流不变（di/dt=0），电感电压为零，相当于短路，所以电感“通直流”。"},
      {type:"calc", q:"两个 4H 电感串联（无互感），总电感是多少？", answerText:"8 H",
       explanation:"电感串联相加（无互感时）：L = 4 + 4 = 8 H。"},
      {type:"choice", q:"电容和电感都称为？", options:["储能元件","耗能元件","电源","电阻"], answer:0,
       explanation:"电容（电场能）和电感（磁场能）都是储能元件；电阻才是耗能元件。"}
    ]
  },
  {
    id:20, title:"电容电感的直流稳态", sub:"开路与短路",
    questions:[
      {type:"choice", q:"直流稳态下，电容等效为？", options:["开路","短路","电阻","电感"], answer:0,
       explanation:"直流稳态下电容电流为零，相当于开路。"},
      {type:"choice", q:"直流稳态下，电感等效为？", options:["短路","开路","电容","电阻"], answer:0,
       explanation:"直流稳态下电感电压为零，相当于短路。"},
      {type:"calc", q:"12V 直流电源串联 6Ω 电阻和一个电容，达到稳态后，电容两端电压是多少？", answerText:"12 V",
       explanation:"稳态后电容相当于开路，电路无电流，电阻无压降，所以电容电压 = 电源电压 = 12V。"},
      {type:"calc", q:"12V 直流电源串联 6Ω 电阻和一个电容，稳态后电路中的电流是多少？", answerText:"0 A",
       explanation:"稳态后电容开路，整个回路没有电流，I = 0A。"},
      {type:"calc", q:"10V 直流电源串联 5Ω 电阻和一个电感，稳态后电感两端电压是多少？", answerText:"0 V",
       explanation:"稳态后电感相当于短路，短路两端电压为 0V。"},
      {type:"calc", q:"10V 直流电源串联 5Ω 电阻和一个电感，稳态后电路中的电流是多少？", answerText:"2 A",
       explanation:"电感短路后，电流只受电阻限制：I = 10/5 = 2 A。"},
      {type:"choice", q:"“电容隔直流通交流”，直流下电容相当于？", options:["开路","短路","电阻","电源"], answer:0,
       explanation:"电容对直流开路、对交流（频率高时）阻抗小，所以能隔直流、通交流。"},
      {type:"choice", q:"电感对直流相当于短路，所以直流稳态下电感的？", options:["电压为零","电流为零","电阻无穷大","功率无限大"], answer:0,
       explanation:"电感短路，两端电压为 0，但流过它的电流可以不为零。"}
    ]
  }
);
