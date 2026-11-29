window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:6, title:"电阻串联", sub:"等效电阻",
    figs:{
      series:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='80' y2='40' stroke='#333' stroke-width='2'/><rect x='80' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='130' y1='40' x2='165' y2='40' stroke='#333' stroke-width='2'/><rect x='165' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='105' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><text x='190' y='22' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M128 94 L137 100 L128 106 Z' fill='#333'/><text x='112' y='90' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>"
    },
    questions:[
      {type:"choice", q:"串联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:0,
       explanation:"串联总电阻等于各电阻之和，一定比任何一个都大。"},
      {type:"fill", q:"如图，R1=4Ω、R2=8Ω 串联，总电阻是 ____ Ω。", fig:"series", answers:["12","12Ω"], answerText:"12 Ω",
       explanation:"串联电阻直接相加：R = 4 + 8 = 12 Ω。"},
      {type:"fill", q:"10Ω、20Ω、30Ω 三个电阻串联，总电阻是 ____ Ω。", answers:["60","60Ω"], answerText:"60 Ω",
       explanation:"R = 10 + 20 + 30 = 60 Ω。"},
      {type:"fill", q:"串联电路中，流过各电阻的电流 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"串联只有一条电流路径，所以流过每个电阻的电流都相等。"},
      {type:"solve", q:"如图，R1=4Ω、R2=8Ω 串联接 Us=12V，求电路总电流。", fig:"series", answerText:"1 A",
       explanation:"解：总电阻 R = 4 + 8 = 12Ω，总电流 I = V/R = 12/12 = 1 A。"},
      {type:"solve", q:"如图，R1=4Ω、R2=8Ω 串联接 Us=12V，求每个电阻两端的电压。", fig:"series", answerText:"4 V 和 8 V",
       explanation:"解：\n总电流 I = 12/(4+8) = 1 A。\nU₁ = 1×4 = 4V，U₂ = 1×8 = 8V。\n（或用分压公式：U₁ = 12×4/12 = 4V。）"},
      {type:"solve", q:"如图，R1=2Ω、R2=3Ω 串联接 Us=10V，求总电流和 R2 两端的电压。", fig:"series", answerText:"2 A，6 V",
       explanation:"解：\n总电阻 R = 2+3 = 5Ω，总电流 I = 10/5 = 2 A。\nU₂ = I·R2 = 2×3 = 6 V。"},
      {type:"solve", q:"一个 10Ω 电阻与另一个未知电阻串联，接 24V 电源时电流为 1.2A，求未知电阻的阻值。", answerText:"10 Ω",
       explanation:"解：\n总电阻 R = V/I = 24/1.2 = 20 Ω。\n未知电阻 = 20 − 10 = 10 Ω。"}
    ]
  },
  {
    id:7, title:"电阻并联", sub:"等效电阻",
    figs:{
      parallel:"<svg viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='35' x2='40' y2='55' stroke='#333' stroke-width='2'/><circle cx='40' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='40' y1='85' x2='40' y2='105' stroke='#333' stroke-width='2'/><text x='40' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='40' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='12' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='40' y1='35' x2='110' y2='35' stroke='#333' stroke-width='2'/><rect x='110' y='23' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='35' x2='250' y2='35' stroke='#333' stroke-width='2'/><text x='135' y='17' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='40' y1='105' x2='110' y2='105' stroke='#333' stroke-width='2'/><rect x='110' y='93' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='105' x2='250' y2='105' stroke='#333' stroke-width='2'/><text x='135' y='132' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='35' x2='250' y2='105' stroke='#333' stroke-width='2'/><circle cx='250' cy='35' r='3' fill='#333'/><circle cx='250' cy='105' r='3' fill='#333'/></svg>"
    },
    questions:[
      {type:"choice", q:"并联电阻的总阻值比其中任何一个电阻都？", options:["大","小","相等","不一定"], answer:1,
       explanation:"并联总电阻比任何一个都小，因为电流多了通路。"},
      {type:"fill", q:"如图，R1=6Ω、R2=3Ω 并联，总电阻是 ____ Ω。", fig:"parallel", answers:["2","2Ω"], answerText:"2 Ω",
       explanation:"两电阻并联公式：R = R₁·R₂/(R₁+R₂) = 6×3/(6+3) = 18/9 = 2 Ω。"},
      {type:"fill", q:"如图，R1=R2=10Ω 并联，总电阻是 ____ Ω。", fig:"parallel", answers:["5","5Ω"], answerText:"5 Ω",
       explanation:"R = 10×10/(10+10) = 5 Ω。两个相同电阻并联，阻值减半。"},
      {type:"fill", q:"并联电路中，各支路两端的电压 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"并联各支路接在同一对节点之间，所以电压都相等。"},
      {type:"solve", q:"如图，R1=12Ω、R2=6Ω 并联，求总电阻。", fig:"parallel", answerText:"4 Ω",
       explanation:"解：R = 12×6/(12+6) = 72/18 = 4 Ω。"},
      {type:"solve", q:"三个 30Ω 电阻并联，求总电阻。", answerText:"10 Ω",
       explanation:"解：三个相同电阻并联：R = 30/3 = 10 Ω。"},
      {type:"solve", q:"如图，R1=12Ω、R2=6Ω 并联接 Us=12V，求总电流。", fig:"parallel", answerText:"3 A",
       explanation:"解：\n总电阻 R = 12×6/(12+6) = 4 Ω。\n总电流 I = V/R = 12/4 = 3 A。"},
      {type:"solve", q:"如图，R1=4Ω、R2=12Ω 并联，求总电阻。", fig:"parallel", answerText:"3 Ω",
       explanation:"解：R = 4×12/(4+12) = 48/16 = 3 Ω。"}
    ]
  },
  {
    id:8, title:"串并联综合", sub:"等效电阻计算",
    figs:{
      mix:"<svg viewBox='0 0 320 160' xmlns='http://www.w3.org/2000/svg'><line x1='45' y1='30' x2='45' y2='65' stroke='#333' stroke-width='2'/><circle cx='45' cy='80' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='45' y1='95' x2='45' y2='130' stroke='#333' stroke-width='2'/><text x='45' y='75' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='45' y='89' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='14' y='84' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='45' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='46' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='126' y1='30' x2='160' y2='30' stroke='#333' stroke-width='2'/><text x='103' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='160' y1='30' x2='215' y2='30' stroke='#333' stroke-width='2'/><line x1='160' y1='30' x2='160' y2='62' stroke='#333' stroke-width='2'/><rect x='148' y='62' width='24' height='40' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='102' x2='160' y2='130' stroke='#333' stroke-width='2'/><text x='126' y='84' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='215' y1='30' x2='215' y2='62' stroke='#333' stroke-width='2'/><rect x='203' y='62' width='24' height='40' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='102' x2='215' y2='130' stroke='#333' stroke-width='2'/><text x='247' y='84' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='160' y1='130' x2='215' y2='130' stroke='#333' stroke-width='2'/><line x1='160' y1='130' x2='45' y2='130' stroke='#333' stroke-width='2'/><path d='M110 124 L119 130 L110 136 Z' fill='#333'/><text x='94' y='120' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>"
    },
    questions:[
      {type:"choice", q:"计算等效电阻时，串联部分应该？", options:["直接相加","取倒数","相乘","平方后相加"], answer:0,
       explanation:"串联电阻直接相加；并联才用“取倒数相加再取倒数”的方法。"},
      {type:"fill", q:"如图（R1 串 R2∥R3），R1=3Ω、R2=R3=6Ω，总电阻是 ____ Ω。", fig:"mix", answers:["6","6Ω"], answerText:"6 Ω",
       explanation:"先算并联：R2∥R3 = 6×6/(6+6) = 3 Ω；再串 R1：3 + 3 = 6 Ω。"},
      {type:"fill", q:"10Ω 与 10Ω 并联，再与 5Ω 串联，总电阻是 ____ Ω。", answers:["10","10Ω"], answerText:"10 Ω",
       explanation:"并联：10∥10 = 5 Ω；串联：5 + 5 = 10 Ω。"},
      {type:"fill", q:"5Ω 与 20Ω 电阻并联，总电阻是 ____ Ω。", answers:["4","4Ω"], answerText:"4 Ω",
       explanation:"R = 5×20/(5+20) = 100/25 = 4 Ω。"},
      {type:"solve", q:"如图，R1=4Ω、R2=R3=8Ω（R1 串 R2∥R3），求总电阻。", fig:"mix", answerText:"8 Ω",
       explanation:"解：\nR2∥R3 = 8×8/(8+8) = 4 Ω。\n总电阻 = R1 + 4 = 4 + 4 = 8 Ω。"},
      {type:"solve", q:"如图，R1=6Ω、R2=R3=12Ω（R1 串 R2∥R3），求总电阻。", fig:"mix", answerText:"12 Ω",
       explanation:"解：\nR2∥R3 = 12×12/(12+12) = 6 Ω。\n总电阻 = 6 + 6 = 12 Ω。"},
      {type:"solve", q:"两个 12Ω 电阻并联，再与 6Ω 串联，求总电阻。", answerText:"12 Ω",
       explanation:"解：并联：12∥12 = 6 Ω；串联：6 + 6 = 12 Ω。"},
      {type:"solve", q:"三个 3Ω 电阻并联，再与 5Ω 串联，求总电阻。", answerText:"6 Ω",
       explanation:"解：\n三个 3Ω 并联：3/3 = 1 Ω。\n串联：1 + 5 = 6 Ω。"}
    ]
  },
  {
    id:9, title:"分压公式", sub:"串联电路的电压分配",
    figs:{
      series:"<svg viewBox='0 0 300 120' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='55' stroke='#333' stroke-width='2'/><circle cx='50' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='85' x2='50' y2='100' stroke='#333' stroke-width='2'/><text x='50' y='65' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='79' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='18' y='74' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='80' y2='40' stroke='#333' stroke-width='2'/><rect x='80' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='130' y1='40' x2='165' y2='40' stroke='#333' stroke-width='2'/><rect x='165' y='28' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='215' y1='40' x2='250' y2='40' stroke='#333' stroke-width='2'/><text x='105' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><text x='190' y='22' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='250' y1='40' x2='250' y2='100' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='250' y2='100' stroke='#333' stroke-width='2'/><path d='M128 94 L137 100 L128 106 Z' fill='#333'/><text x='112' y='90' text-anchor='middle' font-size='13' fill='#333'>I</text></svg>"
    },
    questions:[
      {type:"choice", q:"分压公式用于求解？", options:["串联电路中某个电阻的电压","并联电路的电流","电路的功率","电阻的阻值"], answer:0,
       explanation:"分压公式用来计算串联电路中某一电阻上分到的电压。"},
      {type:"fill", q:"如图，R1=4Ω、R2=6Ω 串联接 Us=20V，R1 两端的电压是 ____ V。", fig:"series", answers:["8","8V"], answerText:"8 V",
       explanation:"U₁ = Us × R₁/(R₁+R₂) = 20 × 4/(4+6) = 8 V。"},
      {type:"fill", q:"如图，R1=3Ω、R2=9Ω 串联接 Us=24V，R2 两端的电压是 ____ V。", fig:"series", answers:["18","18V"], answerText:"18 V",
       explanation:"U = 24 × 9/(3+9) = 24 × 9/12 = 18 V。"},
      {type:"fill", q:"串联分压中，电阻越大分得的电压越 ____。", answers:["大","越大"], answerText:"大",
       explanation:"串联电路中电流相同，V = I·R，所以电阻越大，电压越大。"},
      {type:"solve", q:"如图，R1=2Ω、R2=8Ω 串联接 Us=30V，求 R2 两端的电压。", fig:"series", answerText:"24 V",
       explanation:"解：U₂ = 30 × 8/(2+8) = 30 × 8/10 = 24 V。"},
      {type:"solve", q:"两个相同电阻 5Ω 串联接 20V，求每个电阻的电压。", answerText:"10 V",
       explanation:"解：两个电阻相同，电压平分：20/2 = 10 V。"},
      {type:"solve", q:"如图，R1=100Ω、R2=300Ω 串联接 Us=20V，求 R1 两端的电压。", fig:"series", answerText:"5 V",
       explanation:"解：U₁ = 20 × 100/(100+300) = 20 × 100/400 = 5 V。"},
      {type:"solve", q:"如图，R1=10Ω、R2=30Ω 串联接 Us=40V，求两个电阻各自的电压。", fig:"series", answerText:"10 V 和 30 V",
       explanation:"解：\nU₁ = 40 × 10/(10+30) = 10 V。\nU₂ = 40 × 30/(10+30) = 30 V。\n验证：10 + 30 = 40V，等于电源电压。"}
    ]
  },
  {
    id:10, title:"分流公式", sub:"并联电路的电流分配",
    figs:{
      curdiv:"<svg viewBox='0 0 300 140' xmlns='http://www.w3.org/2000/svg'><line x1='40' y1='35' x2='40' y2='55' stroke='#333' stroke-width='2'/><circle cx='40' cy='70' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='40' y1='85' x2='40' y2='105' stroke='#333' stroke-width='2'/><line x1='31' y1='70' x2='49' y2='70' stroke='#333' stroke-width='2'/><path d='M45 63 L52 70 L45 77 Z' fill='#333'/><text x='10' y='74' text-anchor='middle' font-size='13' fill='#333'>Is</text><line x1='40' y1='35' x2='110' y2='35' stroke='#333' stroke-width='2'/><rect x='110' y='23' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='35' x2='250' y2='35' stroke='#333' stroke-width='2'/><text x='135' y='17' text-anchor='middle' font-size='13' fill='#333'>R1</text><path d='M120 41 L128 35 L136 41 Z' fill='#333'/><text x='100' y='44' text-anchor='middle' font-size='13' fill='#333'>I₁</text><line x1='40' y1='105' x2='110' y2='105' stroke='#333' stroke-width='2'/><rect x='110' y='93' width='50' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='160' y1='105' x2='250' y2='105' stroke='#333' stroke-width='2'/><text x='135' y='132' text-anchor='middle' font-size='13' fill='#333'>R2</text><path d='M120 111 L128 105 L136 111 Z' fill='#333'/><text x='100' y='120' text-anchor='middle' font-size='13' fill='#333'>I₂</text><line x1='250' y1='35' x2='250' y2='105' stroke='#333' stroke-width='2'/><circle cx='250' cy='35' r='3' fill='#333'/><circle cx='250' cy='105' r='3' fill='#333'/></svg>"
    },
    questions:[
      {type:"choice", q:"分流公式 I₁ = I × R₂/(R₁+R₂) 中，分子是？", options:["另一支路的电阻","本支路的电阻","总电阻","电源电压"], answer:0,
       explanation:"求 R₁ 支路的电流时，分子是另一支路的电阻 R₂。这点最容易记混，要特别留意。"},
      {type:"fill", q:"如图，R1=4Ω、R2=6Ω 并联，总电流 Is=5A，流过 R1 的电流 I₁ = ____ A。", fig:"curdiv", answers:["3","3A"], answerText:"3 A",
       explanation:"I₁ = Is × R₂/(R₁+R₂) = 5 × 6/(4+6) = 3 A。注意分子是“另一条支路”的电阻。"},
      {type:"fill", q:"如图，R1=4Ω、R2=6Ω 并联，总电流 Is=5A，流过 R2 的电流 I₂ = ____ A。", fig:"curdiv", answers:["2","2A"], answerText:"2 A",
       explanation:"I₂ = 5 × 4/(4+6) = 2 A。"},
      {type:"fill", q:"并联分流中，电阻越大的支路电流越 ____。", answers:["小","越小"], answerText:"小",
       explanation:"并联电压相同，I = V/R，所以电阻越大，电流越小。"},
      {type:"solve", q:"两个 10Ω 电阻并联，总电流 4A，求每支路的电流。", answerText:"2 A",
       explanation:"解：两电阻相同，电流平分：4/2 = 2 A。"},
      {type:"solve", q:"如图，R1=3Ω、R2=6Ω 并联，总电流 Is=9A，求流过 R1 支路的电流 I₁。", fig:"curdiv", answerText:"6 A",
       explanation:"解：I₁ = 9 × 6/(3+6) = 9 × 6/9 = 6 A。"},
      {type:"solve", q:"如图，R1=3Ω、R2=6Ω 并联，总电流 Is=9A，求流过 R2 支路的电流 I₂。", fig:"curdiv", answerText:"3 A",
       explanation:"解：I₂ = 9 × 3/(3+6) = 3 A。"},
      {type:"solve", q:"如图，R1=6Ω、R2=12Ω 并联，总电流 Is=6A，求各支路的电流。", fig:"curdiv", answerText:"4 A 和 2 A",
       explanation:"解：\nI₁ = 6 × 12/(6+12) = 4 A。\nI₂ = 6 × 6/(6+12) = 2 A。\n验证：4 + 2 = 6A，等于总电流。"}
    ]
  }
);
