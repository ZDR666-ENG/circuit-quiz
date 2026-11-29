window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:6, title:"电阻串联", sub:"等效电阻",
    questions:[
      {type:"calc", q:"两个电阻 R1=3Ω、R2=6Ω 串联，总电阻是多少？", answerText:"9 Ω",
       explanation:"串联电阻直接相加：R = 3 + 6 = 9 Ω。"},
      {type:"calc", q:"10Ω、20Ω、30Ω 三个电阻串联，总电阻是多少？", answerText:"60 Ω",
       explanation:"R = 10 + 20 + 30 = 60 Ω。"},
      {type:"choice", q:"串联电路中，流过各电阻的电流关系是？", options:["相等","与电阻成反比","与电阻成正比","不确定"], answer:0,
       explanation:"串联只有一条电流路径，所以流过每个电阻的电流都相等。"},
      {type:"choice", q:"串联电路的总电压等于？", options:["各电阻电压相等","各电阻电压之和","最大的那个电压","最小的那个电压"], answer:1,
       explanation:"串联电路总电压等于各电阻电压之和，这正是 KVL 的应用。"},
      {type:"calc", q:"4Ω 和 8Ω 电阻串联接 12V 电源，电路总电流是多少？", answerText:"1 A",
       explanation:"总电阻 R = 4 + 8 = 12Ω，总电流 I = V/R = 12/12 = 1 A。"},
      {type:"calc", q:"4Ω 和 8Ω 电阻串联接 12V，4Ω 电阻两端电压是多少？", answerText:"4 V",
       explanation:"用分压公式：V = 12 × 4/(4+8) = 12 × 4/12 = 4 V。"},
      {type:"choice", q:"串联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:0,
       explanation:"串联总电阻等于各电阻之和，一定比任何一个都大。"},
      {type:"calc", q:"把两个 100Ω 电阻串联，得到的总电阻是？", answerText:"200 Ω",
       explanation:"100 + 100 = 200 Ω。"}
    ]
  },
  {
    id:7, title:"电阻并联", sub:"等效电阻",
    questions:[
      {type:"calc", q:"两个电阻 R1=6Ω、R2=3Ω 并联，总电阻是多少？", answerText:"2 Ω",
       explanation:"两电阻并联公式：R = R₁·R₂/(R₁+R₂) = 6×3/(6+3) = 18/9 = 2 Ω。"},
      {type:"calc", q:"两个 10Ω 电阻并联，总电阻是多少？", answerText:"5 Ω",
       explanation:"R = 10×10/(10+10) = 100/20 = 5 Ω。两个相同电阻并联，阻值减半。"},
      {type:"choice", q:"并联电路中，各支路两端的电压关系是？", options:["相等","与电阻成正比","与电阻成反比","不确定"], answer:0,
       explanation:"并联各支路接在同一对节点之间，所以电压都相等。"},
      {type:"choice", q:"并联电路的总电流等于？", options:["各支路电流相等","各支路电流之和","最大支路电流","最小支路电流"], answer:1,
       explanation:"并联总电流等于各支路电流之和，这是 KCL 的应用。"},
      {type:"calc", q:"12Ω 和 6Ω 电阻并联，总电阻是多少？", answerText:"4 Ω",
       explanation:"R = 12×6/(12+6) = 72/18 = 4 Ω。"},
      {type:"choice", q:"并联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:1,
       explanation:"并联总电阻比任何一个都小，因为电流多了通路。"},
      {type:"calc", q:"三个 30Ω 电阻并联，总电阻是多少？", answerText:"10 Ω",
       explanation:"三个相同电阻并联：R = 30/3 = 10 Ω。"},
      {type:"calc", q:"4Ω 与 12Ω 电阻并联，总电阻是多少？", answerText:"3 Ω",
       explanation:"R = 4×12/(4+12) = 48/16 = 3 Ω。"}
    ]
  },
  {
    id:8, title:"串并联综合", sub:"等效电阻计算",
    questions:[
      {type:"calc", q:"两个 6Ω 电阻并联后，再与 3Ω 电阻串联，总电阻是多少？", answerText:"6 Ω",
       explanation:"先算并联：6∥6 = 3 Ω；再串联：3 + 3 = 6 Ω。"},
      {type:"calc", q:"两个 4Ω 电阻串联后再与一个 8Ω 电阻并联，总电阻是多少？", answerText:"4 Ω",
       explanation:"先串联：4 + 4 = 8 Ω；再与 8Ω 并联：8×8/(8+8) = 4 Ω。"},
      {type:"calc", q:"10Ω 与 10Ω 并联，再与 5Ω 串联，总电阻是多少？", answerText:"10 Ω",
       explanation:"并联：10∥10 = 5 Ω；串联：5 + 5 = 10 Ω。"},
      {type:"choice", q:"计算等效电阻时，串联部分应该？", options:["直接相加","取倒数","相乘","平方后相加"], answer:0,
       explanation:"串联电阻直接相加；并联才用“取倒数相加再取倒数”的方法。"},
      {type:"calc", q:"3Ω 与 6Ω 并联，再与 4Ω 串联，总电阻是多少？", answerText:"6 Ω",
       explanation:"并联：3×6/(3+6) = 2 Ω；串联：2 + 4 = 6 Ω。"},
      {type:"choice", q:"电路较复杂时，求等效电阻的基本方法是？", options:["逐步合并串并联部分","随便加","只加不减","全部相乘"], answer:0,
       explanation:"从最内层的串、并联关系开始，一步步合并化简，直到得到总电阻。"},
      {type:"calc", q:"两个 12Ω 电阻并联，再与 6Ω 串联，总电阻是多少？", answerText:"12 Ω",
       explanation:"并联：12∥12 = 6 Ω；串联：6 + 6 = 12 Ω。"},
      {type:"calc", q:"5Ω 与 20Ω 电阻并联，总电阻是多少？", answerText:"4 Ω",
       explanation:"R = 5×20/(5+20) = 100/25 = 4 Ω。"}
    ]
  },
  {
    id:9, title:"分压公式", sub:"串联电路的电压分配",
    questions:[
      {type:"choice", q:"分压公式用于求解？", options:["串联电路中某个电阻的电压","并联电路的电流","电路的功率","电阻的阻值"], answer:0,
       explanation:"分压公式用来计算串联电路中某一电阻上分到的电压。"},
      {type:"calc", q:"4Ω 和 6Ω 电阻串联接 20V，4Ω 电阻两端的电压是多少？", answerText:"8 V",
       explanation:"V₁ = V × R₁/(R₁+R₂) = 20 × 4/(4+6) = 8 V。"},
      {type:"calc", q:"3Ω 和 9Ω 电阻串联接 24V，9Ω 电阻两端的电压是多少？", answerText:"18 V",
       explanation:"V = 24 × 9/(3+9) = 24 × 9/12 = 18 V。"},
      {type:"choice", q:"串联分压中，电阻越大分得的电压？", options:["越大","越小","相等","为零"], answer:0,
       explanation:"串联电路中电流相同，V = I·R，所以电阻越大，电压越大。"},
      {type:"calc", q:"2Ω 和 8Ω 电阻串联接 30V，8Ω 电阻两端电压是多少？", answerText:"24 V",
       explanation:"V = 30 × 8/(2+8) = 30 × 8/10 = 24 V。"},
      {type:"calc", q:"两个相同电阻 5Ω 串联接 20V，每个电阻的电压是多少？", answerText:"10 V",
       explanation:"两个电阻相同，电压平分：20/2 = 10 V。"},
      {type:"choice", q:"分压公式 V₁ = V × R₁/(R₁+R₂) 适用于？", options:["两个电阻串联","两个电阻并联","任意电路","只有直流电路"], answer:0,
       explanation:"这是两电阻串联时的分压公式。"},
      {type:"calc", q:"100Ω 与 300Ω 电阻串联接 20V，100Ω 电阻两端电压是多少？", answerText:"5 V",
       explanation:"V = 20 × 100/(100+300) = 20 × 100/400 = 5 V。"}
    ]
  },
  {
    id:10, title:"分流公式", sub:"并联电路的电流分配",
    questions:[
      {type:"choice", q:"分流公式用于求解？", options:["并联电路中某支路的电流","串联电路的电压","电路的功率","电阻的阻值"], answer:0,
       explanation:"分流公式用来计算并联电路中某一支路的电流。"},
      {type:"calc", q:"4Ω 和 6Ω 电阻并联，总电流 5A，流过 4Ω 电阻的电流是多少？", answerText:"3 A",
       explanation:"I₁ = I × R₂/(R₁+R₂) = 5 × 6/(4+6) = 3 A。注意分子是“另一条支路”的电阻。"},
      {type:"calc", q:"4Ω 和 6Ω 电阻并联，总电流 5A，流过 6Ω 电阻的电流是多少？", answerText:"2 A",
       explanation:"I₂ = 5 × 4/(4+6) = 2 A。"},
      {type:"choice", q:"并联分流中，电阻越大的支路电流？", options:["越大","越小","相等","为零"], answer:1,
       explanation:"并联电压相同，I = V/R，所以电阻越大，电流越小。"},
      {type:"calc", q:"两个 10Ω 电阻并联，总电流 4A，每支路的电流是多少？", answerText:"2 A",
       explanation:"两电阻相同，电流平分：4/2 = 2 A。"},
      {type:"choice", q:"分流公式 I₁ = I × R₂/(R₁+R₂) 中，分子是？", options:["另一支路的电阻","本支路的电阻","总电阻","电源电压"], answer:0,
       explanation:"求 R₁ 支路的电流时，分子是另一支路的电阻 R₂。这点最容易记混，要特别留意。"},
      {type:"calc", q:"3Ω 与 6Ω 电阻并联，总电流 9A，流过 3Ω 支路的电流是多少？", answerText:"6 A",
       explanation:"I = 9 × 6/(3+6) = 9 × 6/9 = 6 A。"},
      {type:"calc", q:"3Ω 与 6Ω 电阻并联，总电流 9A，流过 6Ω 支路的电流是多少？", answerText:"3 A",
       explanation:"I = 9 × 3/(3+6) = 3 A。"}
    ]
  }
);
