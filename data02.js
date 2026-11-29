window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:6, title:"电阻串联", sub:"等效电阻",
    questions:[
      {type:"choice", q:"串联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:0,
       explanation:"串联总电阻等于各电阻之和，一定比任何一个都大。"},
      {type:"fill", q:"两个电阻 R1=3Ω、R2=6Ω 串联，总电阻是 ____ Ω。", answers:["9","9Ω"], answerText:"9 Ω",
       explanation:"串联电阻直接相加：R = 3 + 6 = 9 Ω。"},
      {type:"fill", q:"10Ω、20Ω、30Ω 三个电阻串联，总电阻是 ____ Ω。", answers:["60","60Ω"], answerText:"60 Ω",
       explanation:"R = 10 + 20 + 30 = 60 Ω。"},
      {type:"fill", q:"串联电路中，流过各电阻的电流 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"串联只有一条电流路径，所以流过每个电阻的电流都相等。"},
      {type:"solve", q:"4Ω 和 8Ω 电阻串联接 12V 电源，求电路总电流。", answerText:"1 A",
       explanation:"解：总电阻 R = 4 + 8 = 12Ω，总电流 I = V/R = 12/12 = 1 A。"},
      {type:"solve", q:"4Ω 和 8Ω 电阻串联接 12V，求每个电阻两端的电压。", answerText:"4 V 和 8 V",
       explanation:"解：\n总电流 I = 12/(4+8) = 1 A。\nV₁ = 1×4 = 4V，V₂ = 1×8 = 8V。\n（或用分压公式：V₁ = 12×4/12 = 4V。）"},
      {type:"solve", q:"2Ω、3Ω、5Ω 三个电阻串联接 20V，求总电流和 5Ω 电阻两端的电压。", answerText:"2 A，10 V",
       explanation:"解：\n总电阻 R = 2+3+5 = 10Ω，总电流 I = 20/10 = 2 A。\n5Ω 电阻电压 V = I·R = 2×5 = 10 V。"},
      {type:"solve", q:"一个 10Ω 电阻与另一个未知电阻串联，接 24V 电源时电流为 1.2A，求未知电阻的阻值。", answerText:"10 Ω",
       explanation:"解：\n总电阻 R = V/I = 24/1.2 = 20 Ω。\n未知电阻 = 20 − 10 = 10 Ω。"}
    ]
  },
  {
    id:7, title:"电阻并联", sub:"等效电阻",
    questions:[
      {type:"choice", q:"并联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:1,
       explanation:"并联总电阻比任何一个都小，因为电流多了通路。"},
      {type:"fill", q:"两个电阻 R1=6Ω、R2=3Ω 并联，总电阻是 ____ Ω。", answers:["2","2Ω"], answerText:"2 Ω",
       explanation:"两电阻并联公式：R = R₁·R₂/(R₁+R₂) = 6×3/(6+3) = 18/9 = 2 Ω。"},
      {type:"fill", q:"两个 10Ω 电阻并联，总电阻是 ____ Ω。", answers:["5","5Ω"], answerText:"5 Ω",
       explanation:"R = 10×10/(10+10) = 5 Ω。两个相同电阻并联，阻值减半。"},
      {type:"fill", q:"并联电路中，各支路两端的电压 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"并联各支路接在同一对节点之间，所以电压都相等。"},
      {type:"solve", q:"12Ω 和 6Ω 电阻并联，求总电阻。", answerText:"4 Ω",
       explanation:"解：R = 12×6/(12+6) = 72/18 = 4 Ω。"},
      {type:"solve", q:"三个 30Ω 电阻并联，求总电阻。", answerText:"10 Ω",
       explanation:"解：三个相同电阻并联：R = 30/3 = 10 Ω。"},
      {type:"solve", q:"12Ω 和 6Ω 电阻并联接 12V 电源，求总电流。", answerText:"3 A",
       explanation:"解：\n总电阻 R = 12×6/(12+6) = 4 Ω。\n总电流 I = V/R = 12/4 = 3 A。"},
      {type:"solve", q:"4Ω 与 12Ω 电阻并联，求总电阻。", answerText:"3 Ω",
       explanation:"解：R = 4×12/(4+12) = 48/16 = 3 Ω。"}
    ]
  },
  {
    id:8, title:"串并联综合", sub:"等效电阻计算",
    questions:[
      {type:"choice", q:"计算等效电阻时，串联部分应该？", options:["直接相加","取倒数","相乘","平方后相加"], answer:0,
       explanation:"串联电阻直接相加；并联才用“取倒数相加再取倒数”的方法。"},
      {type:"fill", q:"两个 6Ω 电阻并联后，再与 3Ω 电阻串联，总电阻是 ____ Ω。", answers:["6","6Ω"], answerText:"6 Ω",
       explanation:"先算并联：6∥6 = 3 Ω；再串联：3 + 3 = 6 Ω。"},
      {type:"fill", q:"10Ω 与 10Ω 并联，再与 5Ω 串联，总电阻是 ____ Ω。", answers:["10","10Ω"], answerText:"10 Ω",
       explanation:"并联：10∥10 = 5 Ω；串联：5 + 5 = 10 Ω。"},
      {type:"fill", q:"5Ω 与 20Ω 电阻并联，总电阻是 ____ Ω。", answers:["4","4Ω"], answerText:"4 Ω",
       explanation:"R = 5×20/(5+20) = 100/25 = 4 Ω。"},
      {type:"solve", q:"两个 4Ω 电阻串联后，再与一个 8Ω 电阻并联，求总电阻。", answerText:"4 Ω",
       explanation:"解：先串联：4 + 4 = 8 Ω；再与 8Ω 并联：8×8/(8+8) = 4 Ω。"},
      {type:"solve", q:"3Ω 与 6Ω 并联，再与 4Ω 串联，求总电阻。", answerText:"6 Ω",
       explanation:"解：并联：3×6/(3+6) = 2 Ω；串联：2 + 4 = 6 Ω。"},
      {type:"solve", q:"两个 12Ω 电阻并联，再与 6Ω 串联，求总电阻。", answerText:"12 Ω",
       explanation:"解：并联：12∥12 = 6 Ω；串联：6 + 6 = 12 Ω。"},
      {type:"solve", q:"三个 3Ω 电阻并联，再与 5Ω 串联，求总电阻。", answerText:"6 Ω",
       explanation:"解：\n三个 3Ω 并联：3/3 = 1 Ω。\n串联：1 + 5 = 6 Ω。"}
    ]
  },
  {
    id:9, title:"分压公式", sub:"串联电路的电压分配",
    questions:[
      {type:"choice", q:"分压公式用于求解？", options:["串联电路中某个电阻的电压","并联电路的电流","电路的功率","电阻的阻值"], answer:0,
       explanation:"分压公式用来计算串联电路中某一电阻上分到的电压。"},
      {type:"fill", q:"4Ω 和 6Ω 电阻串联接 20V，4Ω 电阻两端的电压是 ____ V。", answers:["8","8V"], answerText:"8 V",
       explanation:"V₁ = V × R₁/(R₁+R₂) = 20 × 4/(4+6) = 8 V。"},
      {type:"fill", q:"3Ω 和 9Ω 电阻串联接 24V，9Ω 电阻两端的电压是 ____ V。", answers:["18","18V"], answerText:"18 V",
       explanation:"V = 24 × 9/(3+9) = 24 × 9/12 = 18 V。"},
      {type:"fill", q:"串联分压中，电阻越大分得的电压越 ____。", answers:["大","越大"], answerText:"大",
       explanation:"串联电路中电流相同，V = I·R，所以电阻越大，电压越大。"},
      {type:"solve", q:"2Ω 和 8Ω 电阻串联接 30V，求 8Ω 电阻两端的电压。", answerText:"24 V",
       explanation:"解：V = 30 × 8/(2+8) = 30 × 8/10 = 24 V。"},
      {type:"solve", q:"两个相同电阻 5Ω 串联接 20V，求每个电阻的电压。", answerText:"10 V",
       explanation:"解：两个电阻相同，电压平分：20/2 = 10 V。"},
      {type:"solve", q:"100Ω 与 300Ω 电阻串联接 20V，求 100Ω 电阻两端的电压。", answerText:"5 V",
       explanation:"解：V = 20 × 100/(100+300) = 20 × 100/400 = 5 V。"},
      {type:"solve", q:"10Ω 与 30Ω 电阻串联接 40V，求两个电阻各自的电压。", answerText:"10 V 和 30 V",
       explanation:"解：\nV₁ = 40 × 10/(10+30) = 10 V。\nV₂ = 40 × 30/(10+30) = 30 V。\n验证：10 + 30 = 40V，等于电源电压。"}
    ]
  },
  {
    id:10, title:"分流公式", sub:"并联电路的电流分配",
    questions:[
      {type:"choice", q:"分流公式 I₁ = I × R₂/(R₁+R₂) 中，分子是？", options:["另一支路的电阻","本支路的电阻","总电阻","电源电压"], answer:0,
       explanation:"求 R₁ 支路的电流时，分子是另一支路的电阻 R₂。这点最容易记混，要特别留意。"},
      {type:"fill", q:"4Ω 和 6Ω 电阻并联，总电流 5A，流过 4Ω 电阻的电流是 ____ A。", answers:["3","3A"], answerText:"3 A",
       explanation:"I₁ = I × R₂/(R₁+R₂) = 5 × 6/(4+6) = 3 A。注意分子是“另一条支路”的电阻。"},
      {type:"fill", q:"4Ω 和 6Ω 电阻并联，总电流 5A，流过 6Ω 电阻的电流是 ____ A。", answers:["2","2A"], answerText:"2 A",
       explanation:"I₂ = 5 × 4/(4+6) = 2 A。"},
      {type:"fill", q:"并联分流中，电阻越大的支路电流越 ____。", answers:["小","越小"], answerText:"小",
       explanation:"并联电压相同，I = V/R，所以电阻越大，电流越小。"},
      {type:"solve", q:"两个 10Ω 电阻并联，总电流 4A，求每支路的电流。", answerText:"2 A",
       explanation:"解：两电阻相同，电流平分：4/2 = 2 A。"},
      {type:"solve", q:"3Ω 与 6Ω 电阻并联，总电流 9A，求流过 3Ω 支路的电流。", answerText:"6 A",
       explanation:"解：I = 9 × 6/(3+6) = 9 × 6/9 = 6 A。"},
      {type:"solve", q:"3Ω 与 6Ω 电阻并联，总电流 9A，求流过 6Ω 支路的电流。", answerText:"3 A",
       explanation:"解：I = 9 × 3/(3+6) = 3 A。"},
      {type:"solve", q:"6Ω 与 12Ω 电阻并联，总电流 6A，求各支路的电流。", answerText:"4 A 和 2 A",
       explanation:"解：\nI(6Ω) = 6 × 12/(6+12) = 4 A。\nI(12Ω) = 6 × 6/(6+12) = 2 A。\n验证：4 + 2 = 6A，等于总电流。"}
    ]
  }
);
