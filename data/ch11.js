// 第 11 章：反馈控制与频率合成
(function () {
  const ch11Pages = [
    {
      id: "p11-01",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "intro",
      typeLabel: "章首导读",
      title: "11.1 反馈控制大一统：AGC、AFC 与锁相环（PLL）其实长得一模一样！",
      question: "射频整机里有三套最著名的自动控制环路：自动增益控制（AGC）、自动频率控制（AFC）和锁相环（PLL）。为什么学懂一个闭环负反馈模型，就能同时吃透它们三个？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr11" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <text x="54" y="66" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">参考输入</text>
          <text x="54" y="84" text-anchor="middle" font-size="11.5" fill="#475569">θ_i(t) (f_r)</text>
          <line x1="92" y1="70" x2="132" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11)"/>

          <!-- 鉴相器 PD -->
          <rect x="138" y="42" width="114" height="56" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.8"/>
          <text x="195" y="66" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">鉴相器 PD</text>
          <text x="195" y="86" text-anchor="middle" font-size="11" fill="#475569">输出 u_d = K_d·θ_e</text>

          <line x1="252" y1="70" x2="294" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11)"/>

          <!-- 环路滤波器 LPF -->
          <rect x="300" y="42" width="124" height="56" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
          <text x="362" y="66" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">环路滤波器</text>
          <text x="362" y="86" text-anchor="middle" font-size="11" fill="#475569">传递函数 F(s)</text>

          <line x1="424" y1="70" x2="466" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11)"/>

          <!-- 压控振荡器 VCO -->
          <rect x="472" y="42" width="134" height="56" rx="7" fill="#fff6f1" stroke="#c2410c" stroke-width="1.8"/>
          <text x="539" y="66" text-anchor="middle" font-size="13" fill="#c2410c" font-weight="700">压控振荡器 VCO</text>
          <text x="539" y="86" text-anchor="middle" font-size="11" fill="#7c2d12">K_o / s（自带积分！）</text>

          <line x1="606" y1="70" x2="672" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11)"/>
          <text x="706" y="74" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">f_o = N·f_r</text>

          <!-- 反馈支路：÷N 分频器 -->
          <line x1="636" y1="70" x2="636" y2="134" stroke="#0f766e" stroke-width="1.8"/>
          <line x1="636" y1="134" x2="430" y2="134" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arr11)"/>
          <rect x="316" y="116" width="108" height="36" rx="6" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="370" y="139" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">程序分频 ÷N</text>
          <line x1="316" y1="134" x2="195" y2="134" stroke="#0f766e" stroke-width="1.8"/>
          <line x1="195" y1="134" x2="195" y2="102" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arr11)"/>
        </svg>
      `,
      diagramCaption: "图 11-1 锁相环（PLL）及锁相频率合成器统一结构：VCO 对频率积分变相位（K_o/s），造就了锁相环“零频差锁定”的绝技。",
      body: `
        <div class="sec-block">
          <h3>三大反馈控制环路一句话对比</h3>
          <table class="rf-table">
            <thead><tr><th>环路名称</th><th>控制对象</th><th>误差检测器</th><th>最终稳态误差</th></tr></thead>
            <tbody>
              <tr><td><strong>AGC（自动增益控制）</strong></td><td>中放/高放增益</td><td>包络检波器（测幅度）</td><td>强弱信号下输出幅度基本恒定（有微小残余差）</td></tr>
              <tr><td><strong>AFC（自动频率控制）</strong></td><td>压控本振频率</td><td>鉴频器（测频差）</td><td><strong>必有残余频差</strong>（无频差就没控制电压）</td></tr>
              <tr><td><strong>PLL（锁相环）</strong></td><td>压控本振相位/频率</td><td>鉴相器 PD（测相差）</td><td><strong>稳态频差严格为零！</strong>（靠微小固定相差维持控制电压）</td></tr>
            </tbody>
          </table>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">跑道追赶直觉：为什么 AFC 永远留有频差，而 PLL 却能做到“零频差”？</div>
          <p style="margin:0;">把参考信号和本振想象成跑道上的两辆车（车速 = 频率，车距 = 相位差）：<br/>
          • <strong>AFC 盯着“速度差”踩油门</strong>：一旦后车追到和前车速度完全相等（频差 = 0），油门立刻松成 0，后车马上又慢下来——所以它必须永远比前车<strong>慢一点点</strong>（留着恒定残余频差）才能维持油门！<br/>
          • <strong>PLL 盯着“车距（相位差）”踩油门</strong>：只要后车比前车<strong>落后固定半个身位</strong>（固定小相差），油门就能一直稳稳踩着，于是两车可以以<strong>完全严格相等的速度（零频差！）</strong>并排狂奔！这就是 VCO 天然积分器 <span class="m">K<sub>o</sub>/s</span> 带来的神技。</p>
        </div>
      `,
      source: "第 11 章导读 · 对应《高频电子线路》第 16–17 讲反馈控制",
      nextId: "p11-02"
    },
    {
      id: "p11-02",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "concept",
      typeLabel: "核心推导",
      title: "11.2 锁相环的线性传递函数、捕捉带与同步带",
      question: "锁相环锁定后，为什么对输入信号起“窄带低通追踪滤波”作用？捕捉带和同步带谁更宽，物理含义有什么区别？",
      body: `
        <div class="sec-block">
          <h3>线性相位模型与闭环传递函数</h3>
          <p>设鉴相器灵敏度为 <span class="m">K<sub>d</sub></span>（V/rad），环路滤波器传递函数为 <span class="m">F(s)</span>，VCO 压控灵敏度为 <span class="m">K<sub>o</sub></span>（rad/(s·V)），环路总增益 <span class="m">K = K<sub>d</sub> K<sub>o</sub></span>。因为相位是频率的积分（拉普拉斯域为 <span class="m">1/s</span>），开环传递函数为 <span class="m">G(s) = K F(s) / s</span>，故闭环传递函数为：</p>
          <div class="math-block">
            H(s) = <span class="frac"><span class="num">Θ<sub>o</sub>(s)</span><span class="den">Θ<sub>i</sub>(s)</span></span>
            = <span class="frac"><span class="num">K F(s)</span><span class="den">s + K F(s)</span></span>
            <span class="eq-tag">(11-1)</span>
          </div>
          <p>看一眼式 (11-1)：当 <span class="m">s → 0</span>（直流/低频相位变化）时 <span class="m">H(0) = 1</span>（完美跟随）；当 <span class="m">s → ∞</span>（高频相位抖动/噪声）时 <span class="m">H(∞) → 0</span>（滤除带外噪声）。如果把调制后的 FM 信号送入 PLL，<strong>VCO 控制端电压 <span class="m">u<sub>c</sub>(t)</span> 就直接还原出音频调制信号——这就是高线性度的锁相鉴频器！</strong></p>
        </div>

        <div class="checkpoint-box">
          <strong>两个关键频带区分：</strong>
          <br/>• <strong>同步带（保持带）<span class="m">Δω<sub>H</sub> = K</span></strong>：环路<strong>已经锁定</strong>后，输入频率慢慢跑偏，环路能死死咬住不失锁的最大频偏范围。
          <br/>• <strong>捕捉带（快捕带）<span class="m">Δω<sub>P</sub></span></strong>：环路原本处于<strong>失锁状态</strong>，靠自己拉入同步的最大初始频偏范围。由于环路滤波器对失锁差拍信号有衰减，永远有 <strong><span class="m">Δω<sub>P</sub> ≤ Δω<sub>H</sub></span></strong>（“拉进来比拉住更难”！）。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">一阶锁相环（F(s)=1）微型验证：为什么锁相环天生就是低通滤波器？</div>
          <p style="margin:0;">令 <span class="m">F(s) = 1</span>，式 (11-1) 瞬间退化为电路课最熟悉的一阶低通网络：<span class="m">H(jω) = K / (K + jω) = 1 / (1 + jω/K)</span>！<br/>
          它的 3 dB 截止角频率正好等于环路增益 <span class="m">K</span>：凡是慢于 <span class="m">K</span> 的频率变化（有用调频信号或慢漂移），VCO 紧紧跟住；凡是快于 <span class="m">K</span> 的高频相位抖动（噪声），直接被环路挡在门外！<br/>
          （以上采用锁相环已处于锁定状态、鉴相误差 <span class="m">|θ<sub>e</sub>| ≪ 1 rad</span> 使 <span class="m">sin θ<sub>e</sub> ≈ θ<sub>e</sub></span> 的线性化小信号模型。）</p>
        </div>
      `,
      source: "第 11 章核心推导 · 对应《高频电子线路》第 16 讲锁相环",
      nextId: "p11-03"
    },
    {
      id: "p11-03",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "concept",
      typeLabel: "工程核心",
      title: "11.3 锁相频率合成：基本 ÷N、双模吞脉冲分频与 DDS 混合源",
      question: "现代手机、对讲机需要几千个精确间隔 25 kHz 的高频信道（如 900 MHz），难道要装几千颗石英晶体吗？怎么用一颗晶振合成出任意高频信道？",
      body: `
        <div class="sec-block">
          <h3>① 基本单环锁相频率合成器（图 11-1）</h3>
          <p>在 PLL 反馈支路里插入一个整数程序分频器 <span class="m">÷N</span>。锁定时鉴相器两端频率严格相等：<span class="m">f<sub>o</sub> / N = f<sub>r</sub></span>，故输出频率：</p>
          <div class="math-block">
            f<sub>o</sub> = N · f<sub>r</sub>，
            &nbsp;&nbsp;&nbsp;
            信道步进 Δf = f<sub>r</sub>
            <span class="eq-tag">(11-2)</span>
          </div>
          <p><strong>经典矛盾</strong>：想让步进 <span class="m">Δf = f<sub>r</sub></span> 很小（比如 25 kHz），分频比 <span class="m">N</span> 就得大到几万——导致参考杂散难滤、换频速度慢、环内相噪恶化（按 <span class="m">20 lg N</span> 抬高）！</p>
        </div>

        <div class="sec-block">
          <h3>② 吞脉冲双模前置分频（解决高频 CMOS 计数器跑不动的问题）</h3>
          <p>普通可编程计数器在 GHz 频段跑不动，于是在前面加一个高速<strong>双模前置分频器 <span class="m">÷P / ÷(P+1)</span></strong>，配合主计数器 <span class="m">M</span> 与吞脉冲计数器 <span class="m">A</span>（要求 <span class="m">M ≥ A</span>）：先按 <span class="m">P+1</span> 分频计数 <span class="m">A</span> 次，再切回 <span class="m">P</span> 分频计数 <span class="m">M − A</span> 次，总等效分频比为：</p>
          <div class="math-block">
            N = (P + 1) A + P (M − A) = <strong>P M + A</strong>
            <span class="eq-tag">(11-3)</span>
          </div>
          <p>只要改小数 <span class="m">A</span>（步进 1），就能在不损失高频工作能力的条件下实现连续的 1 步进频率合成！</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">硬件直觉：为什么吞脉冲双模分频必须满足 M ≥ A？</div>
          <p style="margin:0;">计数器 <span class="m">M</span> 和吞脉冲计数器 <span class="m">A</span> 是<strong>同时从 0 开始数前置分频器吐出的脉冲</strong>的：前 <span class="m">A</span> 个脉冲里，前置分频器每吃 <span class="m">P+1</span> 个高频周期才吐 1 个脉冲；数满 <span class="m">A</span> 个后，<span class="m">A</span> 发信号把前置切回 <span class="m">÷P</span>，剩下的 <span class="m">M − A</span> 个脉冲按 <span class="m">P</span> 计满！<br/>
          如果 <span class="m">M &lt; A</span>，主计数器 <span class="m">M</span> 还没等到 <span class="m">A</span> 数完就提前清零重启了，前置分频器永远切不回 <span class="m">÷P</span>，所以硬件上铁律要求 <strong><span class="m">M ≥ A</span></strong>（即连续分频的最小起始分频比为 <span class="m">N<sub>min</sub> = P(P−1)</span>）。</p>
        </div>

        <div class="checkpoint-box">
          <strong>直接数字频率合成（DDS）：</strong>用相位累加器 + 正弦查找表 + DAC 直接“算”出正弦波，输出频率 <span class="m">f<sub>o</sub> = (K / 2<sup>B</sup>) · f<sub>clk</sub></span>（<span class="m">B</span> 为累加器位数，<span class="m">K</span> 为频率控制字）。优点是<strong>分辨率可达毫赫兹、换频微秒级</strong>；缺点是受奈奎斯特采样限制（<span class="m">f<sub>o</sub> &lt; f<sub>clk</sub>/2</span>）且杂散较大——工程最强方案是 <strong>DDS 激励 PLL 混合频率合成</strong>，兼顾极细步进与高频低相噪！
        </div>
      `,
      source: "第 11 章频率合成 · 对应《高频电子线路》第 17 讲",
      nextId: "p11-03b"
    },
    {
      id: "p11-03b",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "concept",
      typeLabel: "老师串讲重点",
      title: "11.3B PLL vs DDS 优缺点对比与“PLL + DDS + 混频器”混合频率源",
      question: "老师考前专门强调：“一定要把锁相环（PLL）和直接数字频率合成（DDS）的优缺点对比搞明白，遇到既要换频快、又要高频低杂散的实际需求，会画混合式频率源框图！”",
      diagram: `
        <svg viewBox="0 0 740 150" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr11b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <!-- 左：参考晶振 -->
          <rect x="16" y="48" width="96" height="48" rx="6" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="64" y="69" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">高稳晶振</text>
          <text x="64" y="86" text-anchor="middle" font-size="10.5" fill="#475569">公共基准 f_ref</text>

          <!-- 上支路：DDS -->
          <path d="M 112 64 L 154 34 L 180 34" fill="none" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arr11b)"/>
          <rect x="186" y="14" width="166" height="42" rx="6" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <text x="269" y="33" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">DDS 细步进源</text>
          <text x="269" y="49" text-anchor="middle" font-size="10.5" fill="#7c2d12">微秒捷变 · Hz 级极细分辨率</text>

          <!-- 下支路：高频固定/粗步进 PLL -->
          <path d="M 112 80 L 154 110 L 180 110" fill="none" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arr11b)"/>
          <rect x="186" y="88" width="166" height="42" rx="6" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="269" y="107" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">高频 PLL 粗步进源</text>
          <text x="269" y="123" text-anchor="middle" font-size="10.5" fill="#475569">高频段 · 极低杂散与相噪</text>

          <!-- 汇入混频器 -->
          <line x1="352" y1="35" x2="412" y2="62" stroke="#c2410c" stroke-width="1.8" marker-end="url(#arr11b)"/>
          <line x1="352" y1="109" x2="412" y2="82" stroke="#0f766e" stroke-width="1.8" marker-end="url(#arr11b)"/>
          <circle cx="436" cy="72" r="22" fill="#ffffff" stroke="#0f766e" stroke-width="2"/>
          <line x1="425" y1="61" x2="447" y2="83" stroke="#0f766e" stroke-width="1.8"/>
          <line x1="447" y1="61" x2="425" y2="83" stroke="#0f766e" stroke-width="1.8"/>
          <text x="436" y="110" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">混频上搬</text>

          <!-- 带通滤波器 -->
          <line x1="458" y1="72" x2="500" y2="72" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11b)"/>
          <rect x="506" y="48" width="114" height="48" rx="6" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="563" y="69" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">带通滤波器</text>
          <text x="563" y="86" text-anchor="middle" font-size="10.5" fill="#475569">滤除镜频与杂散</text>

          <line x1="620" y1="72" x2="664" y2="72" stroke="#0f766e" stroke-width="2" marker-end="url(#arr11b)"/>
          <text x="700" y="68" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">f_PLL + f_DDS</text>
          <text x="700" y="84" text-anchor="middle" font-size="10.5" fill="#c2410c">又快又纯又细</text>
        </svg>
      `,
      diagramCaption: "图 11-2 混合式频率合成器（PLL + DDS + 混频）：PLL 负责把频率抬高并压低杂散，DDS 负责在中心频点附近极速细步进捷变。",
      body: `
        <div class="sec-block">
          <h3>PLL vs DDS 核心优缺点对比表</h3>
          <table class="rf-table">
            <thead><tr><th>指标</th><th>锁相环频率合成（PLL）</th><th>直接数字频率合成（DDS）</th></tr></thead>
            <tbody>
              <tr><td><strong>输出频率上限</strong></td><td><strong>很高</strong>（可达数 GHz～数十 GHz）</td><td>受时钟与 DAC 限制（<span class="m">f<sub>o</sub> &lt; 0.4 f<sub>clk</sub></span>，偏低）</td></tr>
              <tr><td><strong>频率分辨率（步进）</strong></td><td>受参考频率限制，步进细则 <span class="m">N</span> 太大</td><td><strong>极细</strong>（毫赫兹～赫兹级）</td></tr>
              <tr><td><strong>频率切换（锁定）时间</strong></td><td><strong>较慢</strong>（毫秒级，需环路动态追踪锁定）</td><td><strong>极快</strong>（纳秒～微秒级，改控制字即变）</td></tr>
              <tr><td><strong>频谱纯度（杂散）</strong></td><td><strong>极好</strong>（环路滤波器天然滤除带外杂散）</td><td><strong>较差</strong>（DAC 台阶量化与相位截断引入杂散）</td></tr>
            </tbody>
          </table>
        </div>
      `,
      source: "第 11 章串讲强化 · 精准覆盖 PLL vs DDS 对比与混合式频率源",
      nextId: "p11-03c"
    },
    {
      id: "p11-03c",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "example",
      typeLabel: "典型例题",
      title: "11.3C 例题：双模吞脉冲分频（N = PM + A）信道设计与 DDS 分辨率计算",
      question: "（1）某无线对讲机采用双模吞脉冲锁相频率合成器，参考鉴相频率 f_r = 25 kHz，高速双模前置分频器为 ÷64 / ÷65（即 P = 64）。现要求输出载频 f_o = 890.250 MHz，求总分频比 N、主计数器 M 和吞脉冲计数器 A 的设定值。（2）若另有一台 DDS 频率源，系统时钟 f_clk = 100 MHz，相位累加器位宽 B = 32 位，求其最小频率分辨率 Δf 以及输出 10 MHz 时的频率控制字 K。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>（1）先由 <span class="m">N = f<sub>o</sub> / f<sub>r</sub></span> 求出总整数分频比，再用带余除法 <span class="m">N = P M + A</span>（<span class="m">0 ≤ A &lt; P</span> 且必须检验 <span class="m">M ≥ A</span>！）秒解 <span class="m">M</span> 和 <span class="m">A</span>；（2）套 DDS 公式 <span class="m">Δf = f<sub>clk</sub> / 2<sup>B</sup></span> 与 <span class="m">K = f<sub>o</sub> / Δf</span>。</p>
        </div>
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>（1）吞脉冲双模分频计算：</strong></p>
          <div class="math-block">
            N = <span class="frac"><span class="num">890.250 MHz</span><span class="den">25 kHz</span></span> = <span class="frac"><span class="num">890250</span><span class="den">25</span></span> = <strong>35610</strong>
          </div>
          <p>用 <span class="m">P = 64</span> 做带余除法：<span class="m">35610 ÷ 64 = 556</span> 余 <span class="m">26</span>，因此：</p>
          <div class="math-block">
            M = <strong>556</strong>，&nbsp;&nbsp;&nbsp;A = <strong>26</strong>
          </div>
          <p><strong>（2）DDS 最小分辨率与频率控制字：</strong></p>
          <div class="math-block">
            Δf = <span class="frac"><span class="num">f<sub>clk</sub></span><span class="den">2<sup>32</sup></span></span> = <span class="frac"><span class="num">10<sup>8</sup></span><span class="den">4.29497 × 10<sup>9</sup></span></span> ≈ <strong>0.0233 Hz</strong>
          </div>
          <div class="math-block">
            K = <span class="frac"><span class="num">10 MHz</span><span class="den">100 MHz</span></span> × 2<sup>32</sup> = 0.1 × 4294967296 ≈ <strong>429496730</strong>
          </div>
        </div>
        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>反向验算与合法性检查</div>
          <ul>
            <li>检查 <span class="m">M = 556 ≥ A = 26</span> ✓（满足吞脉冲计数器先计满归零的硬件前提！）；</li>
            <li>反算总分频比：<span class="m">64 × 556 + 26 = 35584 + 26 = 35610</span>，<span class="m">35610 × 25 kHz = 890.250 MHz</span> ✓！</li>
          </ul>
        </div>
      `,
      source: "第 11 章增补例题 · 补齐双模吞脉冲分频与 DDS 数值计算",
      nextId: "p11-04"
    },
    {
      id: "p11-04",
      chapterId: "ch11",
      chapterNum: 11,
      chapterTitle: "第 11 章 反馈控制与频率合成",
      type: "recon",
      typeLabel: "章末重建",
      title: "11.4 从基础机制重建第 11 章",
      question: "锁相环的一切本事，都源于 VCO 天然是一个“对频率求积分得相位”的积分器。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>AGC 稳幅度、AFC 稳频率（有残差）、PLL 锁相位（<strong>零频差</strong>）。</li>
              <li>PLL 闭环 <span class="m">H(s) = K F(s) / [s + K F(s)]</span>；捕捉带 <span class="m">≤</span> 同步带。</li>
              <li>吞脉冲总分频 <span class="m">N = PM + A</span>；DDS 输出 <span class="m">f<sub>o</sub> = (K/2<sup>B</sup>) f<sub>clk</sub></span>。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>跨章联系</h4>
            <p style="margin:0;font-size:13.5px;">第 11 章的频率合成器，正是第 1 章超外差接收机框图里给混频器提供精准可调本振 <span class="m">f<sub>L</sub></span> 的“心脏”！</p>
          </div>
        </div>
      `,
      source: "第 11 章重建 · 进入终章第 12 章：天线基础与无线链路预算",
      nextId: "p12-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch11Pages);
})();
