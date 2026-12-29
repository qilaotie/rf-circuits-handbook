// 第 8 章：非线性器件与频谱搬移
(function () {
  const ch8Pages = [
    {
      id: "p08-01",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "intro",
      typeLabel: "章首导读",
      title: "8.1 线性电路永远变不出新频率：频谱搬移为什么必须靠非线性或时变器件？",
      question: "把 1 kHz 语音和 100 MHz 载波送进任何由线性电阻、电容、电感组成的电路，输出端永远只有 1 kHz 和 100 MHz。想造出 100.001 MHz 的新频率，唯一出路是什么？",
      body: `
        <div class="sec-block">
          <h3>数学铁律：三角函数相乘，才能产生和频与差频</h3>
          <div class="math-block">
            cos(ω<sub>1</sub> t) · cos(ω<sub>2</sub> t)
            = <span class="frac"><span class="num">1</span><span class="den">2</span></span> [ cos(ω<sub>1</sub> + ω<sub>2</sub>)t + cos(ω<sub>1</sub> − ω<sub>2</sub>)t ]
            <span class="eq-tag">(8-1)</span>
          </div>
          <p>只要能让两个正弦波<strong>相乘</strong>，频谱就会自动向上、向下平移！在真实硬件里，实现“相乘”有两条路：</p>
          <ul>
            <li><strong>幂级数非线性（平方项 <span class="m">a<sub>2</sub> u²</span>）</strong>：输入 <span class="m">(u<sub>1</sub>+u<sub>2</sub>)²</span> 自然展开出交叉乘积项 <span class="m">2 u<sub>1</sub> u<sub>2</sub></span>；但附带的立方项 <span class="m">a<sub>3</sub> u³</span> 会惹出讨厌的<strong>三阶交调（IM3）</strong>。</li>
            <li><strong>时变参量 / 模拟开关（大信号本振控制小信号跨导）</strong>：用一个很强的本振信号 <span class="m">u<sub>L</sub></span> 周期性地开关二极管或晶体管，使电路对微弱射频信号的跨导变成随时间周期变化的 <strong><span class="m">g(t)</span></strong>——这就是现代混频器、调制器最干净的实现方式！</li>
          </ul>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">逐项拆解微型例子：1 kHz 与 100 kHz 分别送进“线性电阻”与“平方器件 i = u²”</div>
          <p style="margin:0;">设输入 <span class="m">u = cos(2π·1k·t) + cos(2π·100k·t)</span>：<br/>
          • <strong>送进线性电阻（<span class="m">i = u/R</span>）</strong>：输出永远只有 <strong>1 kHz</strong> 和 <strong>100 kHz</strong>，频谱一动不动；<br/>
          • <strong>送进平方器件（<span class="m">i = u²</span>）</strong>：展开 <span class="m">(cos A + cos B)² = cos²A + cos²B + 2 cos A cos B</span> → 除了直流、2 kHz、200 kHz 外，交叉项 <span class="m">2 cos A cos B</span> 凭空变出了 <strong>99 kHz（下边频）</strong> 和 <strong>101 kHz（上边频）</strong>！这就是频谱搬移的数学源头。</p>
        </div>
      `,
      source: "第 8 章导读 · 对应《高频电子线路》第 6–8 章频谱搬移基础",
      nextId: "p08-02"
    },
    {
      id: "p08-02",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "concept",
      typeLabel: "核心机制",
      title: "8.2 幂级数展开与三阶交调（IIP3）：为什么三阶干扰最难滤掉？",
      question: "非线性器件产生二次谐波、三次谐波、二阶交调、三阶交调一大堆杂散频率。为什么射频芯片手册最看重的是三阶交调截点 IIP3，而不是二阶？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <line x1="60" y1="126" x2="680" y2="126" stroke="#64748b" stroke-width="1.5"/>
          <!-- 带通滤波器窗口 -->
          <rect x="270" y="28" width="200" height="98" rx="6" fill="#edf7f5" stroke="#0f766e" stroke-dasharray="4,3"/>
          <text x="370" y="46" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">接收机通带窗口</text>

          <!-- 两个靠近的强信号 f1, f2 -->
          <line x1="345" y1="126" x2="345" y2="54" stroke="#0f766e" stroke-width="3.5"/>
          <line x1="395" y1="126" x2="395" y2="54" stroke="#0f766e" stroke-width="3.5"/>
          <text x="345" y="144" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">f₁</text>
          <text x="395" y="144" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">f₂</text>

          <!-- 三阶交调 2f1-f2, 2f2-f1（紧贴在通带内！） -->
          <line x1="295" y1="126" x2="295" y2="80" stroke="#c2410c" stroke-width="3"/>
          <line x1="445" y1="126" x2="445" y2="80" stroke="#c2410c" stroke-width="3"/>
          <text x="295" y="144" text-anchor="middle" font-size="11" fill="#c2410c" font-weight="700">2f₁−f₂</text>
          <text x="445" y="144" text-anchor="middle" font-size="11" fill="#c2410c" font-weight="700">2f₂−f₁</text>

          <!-- 远离通带的二阶项 f2-f1 和 f1+f2 -->
          <line x1="115" y1="126" x2="115" y2="88" stroke="#94a3b8" stroke-width="2.5"/>
          <text x="115" y="144" text-anchor="middle" font-size="11" fill="#64748b">f₂−f₁（带外好滤）</text>
          <line x1="615" y1="126" x2="615" y2="88" stroke="#94a3b8" stroke-width="2.5"/>
          <text x="615" y="144" text-anchor="middle" font-size="11" fill="#64748b">f₁+f₂（带外好滤）</text>
        </svg>
      `,
      diagramCaption: "图 8-1 双音互调频谱：二阶产物（f₂−f₁, f₁+f₂）离通带很远容易滤除，唯有三阶交调 2f₁−f₂、2f₂−f₁ 直接掉在通带内部！",
      body: `
        <div class="sec-block">
          <h3>输入斜率 1:1 vs 3:1，交汇出 IIP3 指标</h3>
          <p>把两个相邻强信号 <span class="m">u = A cos(ω<sub>1</sub>t) + A cos(ω<sub>2</sub>t)</span> 送入非线性器件 <span class="m">i = a<sub>1</sub>u + a<sub>2</sub>u² + a<sub>3</sub>u³</span>：</p>
          <ul>
            <li>基波输出功率随输入功率 <strong>1 dB / dB</strong> 增长（斜率 1）；</li>
            <li>三阶交调产物 <span class="m">2f<sub>1</sub>−f<sub>2</sub></span> 和 <span class="m">2f<sub>2</sub>−f<sub>1</sub></span> 的幅度与 <span class="m">A³</span> 成正比，功率随输入功率 <strong>3 dB / dB</strong> 暴涨（斜率 3）！</li>
          </ul>
          <p>把这两条对数直线向上延长，它们的虚拟交点对应的输入功率称为<strong>输入三阶截点 IIP3（dBm）</strong>。IIP3 越高，说明接收机在大信号面前越不容易产生带内互调失真！实测时无需把电路烧到截点，只需任测一点处的输入功率 <span class="m">P<sub>in</sub></span> 与基波/三阶交调功率差 <span class="m">ΔP</span>（dB）：</p>
          <div class="math-block">
            IIP3 (dBm) = P<sub>in</sub> (dBm) + <span class="frac"><span class="num">ΔP (dB)</span><span class="den">2</span></span>
            <span class="eq-tag">(8-2)</span>
          </div>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">为什么三阶交调是“最致命的贴脸干扰”？（具体频率演示）</div>
          <p style="margin:0;">假设你的 4G 手机正在接收 <strong>900 MHz</strong>，旁边基站同时发射两个邻道强信号 <span class="m">f<sub>1</sub> = 901 MHz</span> 与 <span class="m">f<sub>2</sub> = 902 MHz</span>：<br/>
          • <strong>二阶交调</strong>：<span class="m">f<sub>2</sub> − f<sub>1</sub> = 1 MHz</span>，<span class="m">f<sub>1</sub> + f<sub>2</sub> = 1803 MHz</span> → 离 900 MHz 十万八千里，前端滤波器随手一滤就没了；<br/>
          • <strong>三阶交调</strong>：<span class="m">2 f<sub>1</sub> − f<sub>2</sub> = 1802 − 902 = <strong>900 MHz</strong></span>！直接一箭扎进你的有用信道正中央，滤波器彻底无能为力！这就是为何射频芯片必须死盯 IIP3。<br/>
          （以上采用弱非线性泰勒幂级数展开模型，且假定电路尚未进入强压缩饱和区。）</p>
        </div>
      `,
      source: "第 8 章非线性分析 · 对应高频非线性电路与互调指标",
      nextId: "p08-03"
    },
    {
      id: "p08-03",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "concept",
      typeLabel: "核心电路",
      title: "8.3 变频跨导 g_c 与二极管平衡 / 环形（双平衡）混频器",
      question: "同样是把微弱射频信号和强本振信号混在一起，为什么单个二极管会漏出大量本振和射频信号，而四个二极管搭成的环形混频器却能把它们抵消得干干净净？",
      body: `
        <div class="sec-block">
          <h3>时变跨导模型与变频跨导 <span class="m">g<sub>c</sub></span>（含原课件勘误）</h3>
          <p>当大信号本振 <span class="m">u<sub>L</sub> = U<sub>Lm</sub> cos(ω<sub>L</sub> t)</span> 驱动器件周期性导通时，器件对小信号 <span class="m">u<sub>s</sub> = U<sub>sm</sub> cos(ω<sub>s</sub> t)</span> 的瞬时跨导可展开为傅里叶级数：<span class="m">g(t) = g<sub>0</sub> + g<sub>1</sub> cos(ω<sub>L</sub> t) + g<sub>2</sub> cos(2ω<sub>L</sub> t) + …</span>。小信号输出电流为 <span class="m">i<sub>o</sub> = g(t) · u<sub>s</sub></span>，其中落在中频 <span class="m">ω<sub>I</sub> = |ω<sub>L</sub> − ω<sub>s</sub>|</span> 的分量为：</p>
          <div class="math-block">
            i<sub>I</sub>(t) = <span class="frac"><span class="num">1</span><span class="den">2</span></span> g<sub>1</sub> U<sub>sm</sub> cos(ω<sub>I</sub> t) = <strong>g<sub>c</sub> U<sub>sm</sub> cos(ω<sub>I</sub> t)</strong>
            &nbsp;&nbsp;（变频跨导 g<sub>c</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span> g<sub>1</sub>）
            <span class="eq-tag">(8-3)</span>
          </div>
          <p>于是混频电压增益可直接写成与普通放大器完全同构的形式：<span class="m">K<sub>c</sub> = g<sub>c</sub> R<sub>L</sub></span>！</p>
        </div>

        <div class="sec-block">
          <h3>单管 → 单平衡 → 双平衡（环形）混频器的演进逻辑</h3>
          <table class="rf-table">
            <thead><tr><th>混频器拓扑</th><th>输出端残留的无用分量</th><th>抵消机制</th></tr></thead>
            <tbody>
              <tr><td><strong>单二极管 / 单三极管</strong></td><td>本振 <span class="m">ω<sub>L</sub></span>、射频 <span class="m">ω<sub>s</sub></span>、所有偶次/奇次组合全都在</td><td>无对称抵消，全靠后级滤波器硬滤</td></tr>
              <tr><td><strong>单平衡（2 只二极管）</strong></td><td>抵消掉<strong>本振 <span class="m">ω<sub>L</sub></span></strong>（或射频之一）及偶次本振分量</td><td>两路对称反相，共模本振在输出变压器初级相互抵消</td></tr>
              <tr><td><strong>双平衡 / 二极管环形（4 只二极管）</strong></td><td><strong>本振 <span class="m">ω<sub>L</sub></span>、射频 <span class="m">ω<sub>s</sub></span> 及全部偶次项</strong>全部抵消！只剩 <span class="m">ω<sub>L</sub> ± ω<sub>s</sub></span> 等奇奇组合</td><td>本振驱动两组二极管轮流交替导通，等价于把射频信号乘以<strong>±1 理想方波开关函数</strong>！</td></tr>
            </tbody>
          </table>
        </div>

        <div class="warn-box">
          <strong>原课件印刷勘误提醒：</strong>原课件《高频电子线路-第 12 讲》第 16 页将中频电流表达式误印为 <span class="m">g<sub>c</sub> I<sub>I</sub> cos(ω<sub>I</sub> t)</span>，正确应为 <strong><span class="m">g<sub>c</sub> U<sub>s</sub> cos(ω<sub>I</sub> t)</span></strong>（跨导乘以输入射频电压才得输出中频电流，量纲 <span class="m">S × V = A</span>）。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">为什么四个二极管构成的环形混频器等价于“乘以 ±1 理想方波”？</div>
          <p style="margin:0;">强本振 <span class="m">u<sub>L</sub></span> 在正半周把上/下直通两只二极管导通（射频信号<strong>正着送出</strong>，相当于乘 <strong>+1</strong>）；在负半周把交叉两只二极管导通（射频信号<strong>反相送出</strong>，相当于乘 <strong>−1</strong>）！<br/>
          对称 ±1 方波的傅里叶展开里<strong>不含直流项、不含偶次谐波</strong>（只有 <span class="m">cos ω<sub>L</sub>t, cos 3ω<sub>L</sub>t…</span>），因此乘以射频 <span class="m">u<sub>s</sub></span> 后，天然不会出现 <span class="m">u<sub>s</sub></span> 直接漏过（无直流项），而本振本身因变压器中心抽头对称抵消也完全消失！</p>
        </div>
      `,
      source: "第 8 章核心电路 · 含原课件《第12讲》P16 勘误",
      nextId: "p08-03b"
    },
    {
      id: "p08-03b",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "concept",
      typeLabel: "老师串讲重点",
      title: "8.3B 集成模拟乘法器（MC1496 思想）：哪路加小信号，哪路加大载波？",
      question: "老师考前专门提醒：“拿到模拟乘法器（或吉尔伯特双差分单元），一定要搞清楚哪一路是线性通道、哪一路是非线性开关通道，以及怎么一改偏置就把 DSB 变成普通 AM！”",
      body: `
        <div class="sec-block">
          <h3>双差分模拟乘法器（吉尔伯特单元）的两路分工</h3>
          <p>模拟乘法器由下层差分对（输入端 <span class="m">u<sub>x</sub></span>）和上层交叉耦合双差分开关对（输入端 <span class="m">u<sub>y</sub></span>）叠成，理想输出电流 <span class="m">i<sub>o</sub> ∝ u<sub>x</sub> · u<sub>y</sub></span>：</p>
          <ul>
            <li><strong>线性通道（小信号输入口 <span class="m">u<sub>x</sub></span>）</strong>：保持小幅值（<span class="m">|u<sub>x</sub>| &lt; 26 mV</span> 或加发射极负反馈电阻扩展线性区），专门用来送入<strong>调制音频信号 <span class="m">u<sub>Ω</sub></span>（调幅时）</strong>或<strong>微弱射频信号 <span class="m">u<sub>s</sub></span>（混频时）</strong>，防止自身产生谐波失真！</li>
            <li><strong>非线性开关通道（大信号输入口 <span class="m">u<sub>y</sub></span>）</strong>：输入大振幅的高频载波 <span class="m">u<sub>c</sub></span> 或本振 <span class="m">u<sub>L</sub></span>（<span class="m">&gt; 100 mV</span>），把上层差分管彻底当成 ±1 理想开关来回切换！</li>
          </ul>
        </div>
        <div class="checkpoint-box">
          <strong>一招区分输出是 DSB 还是普通 AM（高频必考）：</strong>
          <br/>• 若线性通道直接送入纯交流调制信号 <span class="m">u<sub>x</sub> = u<sub>Ω</sub></span>（无直流偏置），乘法器输出 <span class="m">k u<sub>Ω</sub> u<sub>c</sub></span>，没有独立载波项 → <strong>输出是抑制载波双边带（DSB）！</strong>
          <br/>• 若在线性通道里人为叠加一个直流偏置 <span class="m">U<sub>0</sub></span>，使 <span class="m">u<sub>x</sub> = U<sub>0</sub> + u<sub>Ω</sub></span>，乘法器输出 <span class="m">k (U<sub>0</sub> + u<sub>Ω</sub>) u<sub>c</sub></span> → <strong>立刻变成普通调幅波（AM）！</strong>（其中调制度 <span class="m">m<sub>a</sub> = U<sub>Ωm</sub> / U<sub>0</sub></span>。）
        </div>
      `,
      source: "第 8 章串讲强化 · 精准覆盖乘法器双通道与 AM/DSB 切换",
      nextId: "p08-03c"
    },
    {
      id: "p08-03c",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "example",
      typeLabel: "典型例题",
      title: "8.3C 例题：双音三阶交调截点 IIP3 与混频器变频跨导增益计算",
      question: "（1）对某接收机混频器输入两个频率相近的等幅干扰信号，每个单音输入功率均为 P_in = −30 dBm。测得输出端基波功率比三阶交调产物（2f₁−f₂）高出 ΔP = 60 dB。求该混频器的输入三阶截点 IIP3（dBm）；若将两个干扰单音功率同时提高到 −20 dBm，此时的 ΔP 会恶化为多少 dB？（2）若该混频器在最佳本振激励下的基波时变跨导 g₁ = 16 mS，中频谐振负载电阻 R_L = 1.5 kΩ，求变频跨导 g_c 及中频电压增益 K_c。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>（1）用斜率 1:3 导出的 IIP3 捷径公式 (8-2)：<span class="m">IIP3 = P<sub>in</sub> + ΔP / 2</span>。注意输入每抬高 1 dB，基波涨 1 dB 而三阶交调暴涨 3 dB，所以差距 <span class="m">ΔP</span> 会按 <strong>2 dB / dB</strong> 迅速缩小！（2）由式 (8-3) <span class="m">g<sub>c</sub> = g<sub>1</sub>/2</span> 与 <span class="m">K<sub>c</sub> = g<sub>c</sub> R<sub>L</sub></span> 求解。</p>
        </div>
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>（1）求 IIP3 与干扰增强后的 <span class="m">ΔP'</span>：</strong></p>
          <div class="math-block">
            IIP3 = P<sub>in</sub> + <span class="frac"><span class="num">ΔP</span><span class="den">2</span></span> = −30 + <span class="frac"><span class="num">60</span><span class="den">2</span></span> = <strong>0 dBm</strong>
          </div>
          <p>当 <span class="m">P<sub>in</sub>' = −20 dBm</span>（抬高了 10 dB）时，由 <span class="m">ΔP' = 2 (IIP3 − P<sub>in</sub>')</span> 得：</p>
          <div class="math-block">
            ΔP' = 2 × [0 − (−20)] = <strong>40 dB</strong>（比原来恶化了整整 20 dB！）
          </div>
          <p><strong>（2）求变频跨导 <span class="m">g<sub>c</sub></span> 与混频电压增益 <span class="m">K<sub>c</sub></span>：</strong></p>
          <div class="math-block">
            g<sub>c</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span> g<sub>1</sub> = <strong>8 mS</strong>，
            &nbsp;&nbsp;&nbsp;
            K<sub>c</sub> = g<sub>c</sub> R<sub>L</sub> = 8×10<sup>−3</sup> × 1500 = <strong>12（约 21.6 dB）</strong>
          </div>
        </div>
        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>反向验算</div>
          <p>输入从 −30 dBm 涨 10 dB 到 −20 dBm：基波输出涨 10 dB，三阶交调输出涨 <span class="m">3×10 = 30 dB</span>，两者差值自然缩小 <span class="m">30 − 10 = 20 dB</span>，从 60 dB 跌到 40 dB，完全吻合！</p>
        </div>
      `,
      source: "第 8 章增补例题 · 补齐三阶交调与变频跨导数值计算",
      nextId: "p08-04"
    },
    {
      id: "p08-04",
      chapterId: "ch08",
      chapterNum: 8,
      chapterTitle: "第 8 章 非线性器件与频谱搬移",
      type: "recon",
      typeLabel: "章末重建",
      title: "8.4 从基础机制重建第 8 章",
      question: "频谱搬移的本质就一句话：靠乘法（平方项或时变开关）产生和差频，靠对称电路抵消无用分量。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>线性电路不产新频；相乘 <span class="m">cos ω<sub>1</sub>t · cos ω<sub>2</sub>t</span> 产生和差频。</li>
              <li>三阶交调 <span class="m">2f<sub>1</sub>−f<sub>2</sub></span> 紧贴通带无法滤除；<span class="m">IIP3 = P<sub>in</sub> + ΔP/2</span>。</li>
              <li>变频跨导 <span class="m">g<sub>c</sub> = g<sub>1</sub>/2</span>；环形混频器等价于乘以 ±1 方波。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>与下一章的无缝衔接</h4>
            <p style="margin:0;font-size:13.5px;">第 8 章造好了“乘法器”这把核心武器，第 9 章就立刻拿它去干三件大事：<strong>调幅（把语音搬到高频）、检波（搬回语音）与超外差混频（把任意电台搬到固定中频）</strong>。</p>
          </div>
        </div>
      `,
      source: "第 8 章重建 · 进入第 9 章：调幅、检波与混频干扰",
      nextId: "p09-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch8Pages);
})();
