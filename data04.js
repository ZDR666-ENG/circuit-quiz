window.DAYS = window.DAYS || [];
window.DAYS.push(
  {
    id:13, title:"第4章·叠加定理", sub:"多电源分别作用",
    figs:{
      sup:"<svg viewBox='0 0 340 170' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='140' x2='300' y2='140' stroke='#333' stroke-width='2'/><line x1='50' y1='30' x2='50' y2='70' stroke='#333' stroke-width='2'/><circle cx='50' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='100' x2='50' y2='140' stroke='#333' stroke-width='2'/><text x='50' y='80' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='94' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='22' y='89' text-anchor='middle' font-size='13' fill='#333'>Us1</text><line x1='50' y1='30' x2='80' y2='30' stroke='#333' stroke-width='2'/><rect x='80' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='124' y1='30' x2='175' y2='30' stroke='#333' stroke-width='2'/><text x='102' y='12' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='175' y1='30' x2='200' y2='30' stroke='#333' stroke-width='2'/><rect x='200' y='18' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='244' y1='30' x2='300' y2='30' stroke='#333' stroke-width='2'/><text x='222' y='12' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='175' y1='30' x2='175' y2='72' stroke='#333' stroke-width='2'/><rect x='164' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='175' y1='102' x2='175' y2='140' stroke='#333' stroke-width='2'/><text x='146' y='92' text-anchor='middle' font-size='13' fill='#333'>R3</text><line x1='300' y1='30' x2='300' y2='70' stroke='#333' stroke-width='2'/><circle cx='300' cy='85' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='300' y1='100' x2='300' y2='140' stroke='#333' stroke-width='2'/><text x='300' y='80' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='300' y='94' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='328' y='89' text-anchor='middle' font-size='13' fill='#333'>Us2</text><text x='92' y='116' font-size='14' fill='#333'>I₁</text><text x='252' y='116' font-size='14' fill='#333'>I₂</text></svg>"
    },
    questions:[
      {type:"fill", q:"叠加定理只适用于 ____ 电路。", answers:["线性"], answerText:"线性",
       explanation:"叠加定理只适用于线性电路（由电阻、线性受控源、独立源构成的电路）。"},
      {type:"fill", q:"求某一独立电压源单独作用时，其他独立电压源应 ____（填“短路”或“开路”）。", answers:["短路","置零"], answerText:"短路",
       explanation:"电压源置零就是令其电压为 0，即用导线短路代替。"},
      {type:"fill", q:"求某一独立电流源单独作用时，其他独立电流源应 ____（填“短路”或“开路”）。", answers:["开路","断开"], answerText:"开路",
       explanation:"电流源置零就是令其电流为 0，即断开（开路）。"},
      {type:"fill", q:"叠加定理中，总响应等于各电源单独作用响应的 ____。", answers:["代数和","相加","叠加"], answerText:"代数和",
       explanation:"各电源单独作用的分响应按参考方向求代数和（注意符号）。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=Us2=3V，用叠加定理求流过 R3 的电流。", fig:"sup", answerText:"2 A",
       explanation:"解：\n① Us1 单独作用（Us2 短路）：R2 被短接，R3∥R2 再串 R1。\n   总电流 I = 3/(1 + 1∥1) = 3/1.5 = 2A，分到 R3：I₃′=2×(1/2)=1A。\n② Us2 单独作用：同理 I₃″=1A。\n③ 叠加：I₃ = 1+1 = 2 A。"},
      {type:"solve", q:"如图，R1=R2=R3=1Ω，Us1=3V，求 Us1 单独作用时流过 R3 的电流。", fig:"sup", answerText:"1 A",
       explanation:"解：Us1 单独作用（Us2 短路，R2 被短接）：\n总电流 I = 3/(1 + 1∥1) = 3/1.5 = 2A，\n分到 R3：I₃′ = 2 × (R2/(R2+R3)) = 2×(1/2) = 1 A。"},
      {type:"solve", q:"简述叠加定理解题的一般步骤。", answerText:"逐源单独作用→求分响应→代数和",
       explanation:"解：\n① 每次只保留一个独立源，其余电压源短路、电流源开路。\n② 分别求各源单独作用时的响应（如某支路电流）。\n③ 将各分响应按参考方向求代数和。"},
      {type:"solve", q:"如图，R1=R2=2Ω、R3=4Ω，Us1=Us2=10V，用叠加定理求流过 R3 的电流。", fig:"sup", answerText:"2 A",
       explanation:"解：\nUs1 单独作用：R2∥R3 = 2∥4 = 4/3Ω，总电流 I = 10/(2+4/3) = 3A，\nI₃′ = 3×(2/(2+4)) = 1A。\nUs2 单独作用：I₃″ = 1A。\n叠加：I₃ = 1+1 = 2 A。"}
    ]
  },
  {
    id:14, title:"第4章·戴维南定理", sub:"含源网络的等效",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"fill", q:"戴维南定理把一个含独立源的线性二端网络等效为 ____ 与电阻串联。", answers:["电压源"], answerText:"电压源",
       explanation:"戴维南定理：含独立源的线性二端网络，对外可等效为一个电压源 Vth 与电阻 Rth 串联。"},
      {type:"fill", q:"戴维南等效电压 Vth 等于端口处的 ____ 电压（填“开路”或“短路”）。", answers:["开路"], answerText:"开路",
       explanation:"Vth 就是外电路断开时 a-b 端口之间的开路电压。"},
      {type:"fill", q:"求 Rth 时，网络内独立电压源应 ____（填“短路”或“开路”）。", answers:["短路","置零"], answerText:"短路",
       explanation:"求等效电阻时独立源置零：电压源短路、电流源开路，再求端口入端电阻。"},
      {type:"fill", q:"戴维南等效电阻 Rth 是独立源置零后，从端口看进去的 ____ 电阻。", answers:["入端","等效","输入"], answerText:"入端",
       explanation:"Rth 就是独立源置零后 a-b 端口的入端等效电阻。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求 a-b 端口的戴维南等效电路（Vth 和 Rth）。", fig:"thev", answerText:"Vth=6V，Rth=1Ω",
       explanation:"解：\n① 开路电压（分压）：Vth = Us×R2/(R1+R2) = 12×2/4 = 6 V。\n② 源短路后 Rth = R1∥R2 = 2∥2 = 1 Ω。\n故等效为 6V 电压源串 1Ω 电阻。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求开路电压 Vth。", fig:"thev", answerText:"6 V",
       explanation:"解：a-b 开路时，R2 上的分压即 Vth：\nVth = 12×2/(2+2) = 6 V。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求戴维南等效电阻 Rth。", fig:"thev", answerText:"1 Ω",
       explanation:"解：把 Us 短路，R1 与 R2 并联：Rth = 2∥2 = 1 Ω。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，求戴维南等效电路。", fig:"thev", answerText:"Vth=4V，Rth=2Ω",
       explanation:"解：\nVth = 8×4/(4+4) = 4 V。\nRth = 4∥4 = 2 Ω。"}
    ]
  },
  {
    id:15, title:"第4章·诺顿定理", sub:"电流源与电阻并联",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"fill", q:"诺顿定理把一个含独立源的线性二端网络等效为 ____ 与电阻并联。", answers:["电流源"], answerText:"电流源",
       explanation:"诺顿定理：含独立源的线性二端网络，对外可等效为一个电流源 Isc 与电阻 Rth 并联。"},
      {type:"fill", q:"诺顿等效电流 Isc 等于端口处的 ____ 电流（填“开路”或“短路”）。", answers:["短路"], answerText:"短路",
       explanation:"Isc 就是把 a-b 端口短接后，流过短路线的电流。"},
      {type:"fill", q:"如图，Us=12V、R1=R2=2Ω，a-b 短路电流 Isc = ____ A。", fig:"thev", answers:["6","6A"], answerText:"6 A",
       explanation:"a-b 短接后 R2 被短路，Isc = Us/R1 = 12/2 = 6 A。"},
      {type:"fill", q:"诺顿等效电阻 Rth 与同一网络的戴维南等效电阻 ____。", answers:["相等","相同"], answerText:"相等",
       explanation:"诺顿电阻和戴维南电阻是同一个 Rth，都用“独立源置零后求入端电阻”得到。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求 a-b 端口的诺顿等效电路（Isc 和 Rth）。", fig:"thev", answerText:"Isc=6A，Rth=1Ω",
       explanation:"解：\n① 短路电流：Isc = Us/R1 = 12/2 = 6 A。\n② Rth = R1∥R2 = 2∥2 = 1 Ω。\n故等效为 6A 电流源与 1Ω 电阻并联。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，求短路电流 Isc。", fig:"thev", answerText:"6 A",
       explanation:"解：a-b 短接后 R2 被短路，电流只流经 R1：Isc = 12/2 = 6 A。"},
      {type:"solve", q:"戴维南等效与诺顿等效之间如何相互转换？", answerText:"Vth = Isc·Rth，电阻相同，串并联互换",
       explanation:"解：两者是同一网络的两种等效形式：\nVth = Isc·Rth，Rth 相同。\n戴维南（电压源串电阻）↔ 诺顿（电流源并电阻）。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，求诺顿等效电路。", fig:"thev", answerText:"Isc=2A，Rth=2Ω",
       explanation:"解：\nIsc = 8/4 = 2 A，Rth = 4∥4 = 2 Ω。\n故为 2A 电流源并 2Ω 电阻。"}
    ]
  },
  {
    id:16, title:"第4章·最大功率传输", sub:"负载匹配",
    figs:{
      thev:"<svg viewBox='0 0 320 180' xmlns='http://www.w3.org/2000/svg'><line x1='50' y1='40' x2='50' y2='80' stroke='#333' stroke-width='2'/><circle cx='50' cy='95' r='15' fill='#fff' stroke='#333' stroke-width='2'/><line x1='50' y1='110' x2='50' y2='150' stroke='#333' stroke-width='2'/><text x='50' y='90' text-anchor='middle' font-size='12' fill='#333'>+</text><text x='50' y='104' text-anchor='middle' font-size='12' fill='#333'>−</text><text x='20' y='99' text-anchor='middle' font-size='13' fill='#333'>Us</text><line x1='50' y1='40' x2='105' y2='40' stroke='#333' stroke-width='2'/><rect x='105' y='28' width='44' height='24' fill='#fff' stroke='#333' stroke-width='2'/><line x1='149' y1='40' x2='230' y2='40' stroke='#333' stroke-width='2'/><text x='127' y='22' text-anchor='middle' font-size='13' fill='#333'>R1</text><line x1='230' y1='40' x2='230' y2='72' stroke='#333' stroke-width='2'/><rect x='219' y='72' width='22' height='30' fill='#fff' stroke='#333' stroke-width='2'/><line x1='230' y1='102' x2='230' y2='150' stroke='#333' stroke-width='2'/><text x='248' y='90' text-anchor='middle' font-size='13' fill='#333'>R2</text><line x1='50' y1='150' x2='230' y2='150' stroke='#333' stroke-width='2'/><circle cx='230' cy='40' r='4' fill='#fff' stroke='#333' stroke-width='2'/><circle cx='230' cy='150' r='4' fill='#fff' stroke='#333' stroke-width='2'/><text x='243' y='44' font-size='14' fill='#333'>a</text><text x='243' y='154' font-size='14' fill='#333'>b</text></svg>"
    },
    questions:[
      {type:"fill", q:"最大功率传输定理：负载电阻 RL 等于 ____ 时获得最大功率。", answers:["Rth","戴维南等效内阻","内阻"], answerText:"戴维南等效内阻 Rth",
       explanation:"当负载电阻 RL 等于戴维南等效内阻 Rth 时，负载获得最大功率。"},
      {type:"fill", q:"最大功率 Pmax = Vth² / (4·____)。", answers:["Rth","R","内阻"], answerText:"Rth",
       explanation:"Pmax = Vth²/(4·Rth)，其中 Rth 为戴维南等效内阻。"},
      {type:"fill", q:"某网络 Vth=6V、Rth=1Ω，负载获最大功率时 RL = ____ Ω。", answers:["1","1Ω"], answerText:"1 Ω",
       explanation:"最大功率条件：RL = Rth = 1 Ω。"},
      {type:"fill", q:"某网络 Vth=6V、Rth=1Ω，负载能获得的最大功率是 ____ W。", answers:["9","9W"], answerText:"9 W",
       explanation:"Pmax = Vth²/(4Rth) = 36/(4×1) = 9 W。"},
      {type:"solve", q:"如图，Us=12V、R1=R2=2Ω，a-b 接负载 RL，求 RL 为何值时获得最大功率及该功率值。", fig:"thev", answerText:"RL=1Ω，Pmax=9W",
       explanation:"解：\n先求戴维南等效：Vth = 6V，Rth = 1Ω。\n最大功率条件 RL = Rth = 1Ω。\nPmax = Vth²/(4Rth) = 36/4 = 9 W。"},
      {type:"solve", q:"如图，Us=8V、R1=R2=4Ω，a-b 接负载 RL，求 RL 获最大功率时的值及 Pmax。", fig:"thev", answerText:"RL=2Ω，Pmax=2W",
       explanation:"解：\nVth = 8×4/8 = 4V，Rth = 4∥4 = 2Ω。\nRL = Rth = 2Ω。\nPmax = 16/(4×2) = 2 W。"},
      {type:"solve", q:"写出最大功率传输的条件，并说明 Pmax 的公式。", answerText:"RL=Rth，Pmax=Vth²/(4Rth)",
       explanation:"解：当 RL = Rth 时负载获得最大功率，\nPmax = Vth²/(4·Rth)。"},
      {type:"solve", q:"某网络 Vth=6V、Rth=1Ω，接 RL=1Ω 的负载，求流过负载的电流。", answerText:"3 A",
       explanation:"解：I = Vth/(Rth + RL) = 6/(1+1) = 3 A。"}
    ]
  }
);
