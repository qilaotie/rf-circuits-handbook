// 第 1 章：信号与电路基础
(function () {
  const ch1Pages = [
    {
      id: "p01-01",
      chapterId: "ch01",
      chapterNum: 1,
      chapterTitle: "第 1 章 信号与电路基础",
      type: "intro",
      typeLabel: "章首导读",
      title: "1.1 射频接收机里，信号究竟走过哪些站？",
      question: "在动手算任何公式之前：为什么无线通信不能像普通导线那样直接把话筒连到喇叭，而必须拆成前端匹配、放大、混频、选频、解调这么多级电路？",
      diagram: `
        <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
            <marker id="arr-o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
            </marker>
          </defs>
          <!-- 天线 -->
          <line x1="36" y1="36" x2="36" y2="85" stroke="#0f766e" stroke-width="2.5"/>
          <polyline points="20,42 36,60 52,42" fill="none" stroke="#0f766e" stroke-width="2.5"/>
          <text x="36" y="106" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">天线</text>
          <text x="36" y="122" text-anchor="middle" font-size="11" fill="#64748b">第12章</text>

          <line x1="36" y1="75" x2="86" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-t)"/>

          <!-- 模块1：馈线与匹配 -->
          <rect x="92" y="48" width="102" height="54" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.8"/>
          <text x="143" y="71" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">馈线与匹配</text>
          <text x="143" y="90" text-anchor="middle" font-size="11" fill="#475569">第 2–3 章</text>

          <line x1="194" y1="75" x2="226" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-t)"/>

          <!-- 模块2：低噪放/小信号 -->
          <rect x="232" y="48" width="106" height="54" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
          <text x="285" y="71" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">选频与低噪放</text>
          <text x="285" y="90" text-anchor="middle" font-size="11" fill="#475569">第 4–6 章</text>

          <line x1="338" y1="75" x2="370" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-t)"/>

          <!-- 模块3：混频器 -->
          <circle cx="404" cy="75" r="26" fill="#fff6f1" stroke="#c2410c" stroke-width="1.8"/>
          <line x1="391" y1="62" x2="417" y2="88" stroke="#c2410c" stroke-width="1.8"/>
          <line x1="417" y1="62" x2="391" y2="88" stroke="#c2410c" stroke-width="1.8"/>
          <text x="404" y="118" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">混频搬频</text>
          <text x="404" y="133" text-anchor="middle" font-size="11" fill="#64748b">第 8–9 章</text>

          <!-- 本振/锁相环 -->
          <rect x="348" y="146" width="112" height="30" rx="6" fill="#ffffff" stroke="#c2410c" stroke-width="1.5"/>
          <text x="404" y="166" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="600">振荡器 / 频率合成</text>
          <line x1="404" y1="146" x2="404" y2="104" stroke="#c2410c" stroke-width="1.8" marker-end="url(#arr-o)"/>

          <line x1="430" y1="75" x2="472" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-t)"/>

          <!-- 模块4：中频选频放大 -->
          <rect x="478" y="48" width="108" height="54" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
          <text x="532" y="71" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">中频选频放大</text>
          <text x="532" y="90" text-anchor="middle" font-size="11" fill="#475569">第 4/6/11 章</text>

          <line x1="586" y1="75" x2="618" y2="75" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-t)"/>

          <!-- 模块5：解调输出 -->
          <rect x="624" y="48" width="110" height="54" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.8"/>
          <text x="679" y="71" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">检波 / 鉴频</text>
          <text x="679" y="90" text-anchor="middle" font-size="11" fill="#475569">第 9–10 章</text>

          <!-- 顶部标注：信号形态演变 -->
          <text x="143" y="26" text-anchor="middle" font-size="11.5" fill="#0f766e">μV级微弱射频波</text>
          <text x="285" y="26" text-anchor="middle" font-size="11.5" fill="#0f766e">少引噪声先放大</text>
          <text x="532" y="26" text-anchor="middle" font-size="11.5" fill="#0f766e">搬到固定中频好选频</text>
          <text x="679" y="26" text-anchor="middle" font-size="11.5" fill="#0f766e">还原语音/数据</text>
        </svg>
      `,
      diagramCaption: "图 1-1 超外差接收机信号链与全书章节地图：每一章都只负责这条链上的一个物理难题。",
      body: `
        <div class="sec-block">
          <h3>为什么射频电路比低频电路多出这么多麻烦？</h3>
          <p>在低频电路里，声音信号只有几千赫兹，导线几乎没有延迟，元件各自干活。可是一旦进入射频（几十 MHz 到几十 GHz），三个现实难题会同时撞过来：</p>
          <ul>
            <li><strong>导线不再“瞬时连通”</strong>：电磁波沿导线走完几厘米就要花掉明显的时间，导线两端电压不再相等——这就引出了<strong>第 2–3 章的传输线与阻抗匹配</strong>。</li>
            <li><strong>空间里挤满了几百个电台</strong>：必须用极窄的频率窗口把目标信号挑出来，把噪声和邻道挡在门外——这就引出了<strong>第 4–5 章的谐振回路与噪声分析</strong>。</li>
            <li><strong>高频信号需要“搬家”和“变身”</strong>：直接把语音送到天线辐射不出去，必须用高频载波运载（调制），接收后再搬回固定中频统一处理（混频与解调）——这就引出了<strong>第 6–11 章的放大、振荡、混频、调制与锁相环</strong>。</li>
          </ul>
        </div>
        <div class="sec-block">
          <h3>这本手册的阅读方法</h3>
          <p>每一页只解决<strong>一个具体问题</strong>。读概念页时，先看顶部的绿色问题和中间的示意图，再看推导；读例题页时，重点看<strong>“第一步怎么选模型”</strong>和<strong>“第三步怎么反向验算”</strong>。读完一整章后，再看章末的<strong>重建推导图</strong>，把整章压缩成只需记住 2–3 条核心机制。</p>
        </div>
      `,
      source: "课程总览 · 对应《射频通信电路课程学习要点》总框架",
      nextId: "p01-02"
    },
    {
      id: "p01-02",
      chapterId: "ch01",
      chapterNum: 1,
      chapterTitle: "第 1 章 信号与电路基础",
      type: "concept",
      typeLabel: "核心概念",
      title: "1.2 导线多长以后，不能再当成一根零长度的线？",
      question: "电路分析课告诉我们“同一根理想导线处处等电位”。为什么频率一高，10 厘米长的 PCB 走线两端竟能同时出现相反的电压？",
      diagram: `
        <svg viewBox="0 0 740 190" xmlns="http://www.w3.org/2000/svg">
          <!-- 左图：低频 1 MHz -->
          <rect x="18" y="14" width="335" height="162" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="185" y="36" text-anchor="middle" font-size="13" fill="#0f766e" font-weight="700">低频 1 MHz：导线远短于波长</text>
          <line x1="50" y1="108" x2="318" y2="108" stroke="#94a3b8" stroke-dasharray="4,4"/>
          <path d="M 50 62 Q 185 60 318 64" fill="none" stroke="#0f766e" stroke-width="3"/>
          <circle cx="50" cy="62" r="4.5" fill="#0f766e"/>
          <circle cx="318" cy="64" r="4.5" fill="#0f766e"/>
          <text x="50" y="52" text-anchor="middle" font-size="11.5" fill="#0f766e">+5.00 V</text>
          <text x="318" y="52" text-anchor="middle" font-size="11.5" fill="#0f766e">+4.99 V</text>
          <text x="185" y="132" text-anchor="middle" font-size="12" fill="#475569">物理长度 l = 3 cm，导波波长 λ ≈ 160 m</text>
          <text x="185" y="154" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="600">l / λ ≈ 0.00019 ≪ 0.01 → 集总模型成立</text>

          <!-- 右图：高频 2.4 GHz -->
          <rect x="382" y="14" width="340" height="162" rx="8" fill="#ffffff" stroke="#fed7aa"/>
          <text x="552" y="36" text-anchor="middle" font-size="13" fill="#c2410c" font-weight="700">射频 2.4 GHz：导线与半波长同量级</text>
          <line x1="414" y1="108" x2="688" y2="108" stroke="#94a3b8" stroke-dasharray="4,4"/>
          <path d="M 414 64 C 505 64, 597 152, 688 152" fill="none" stroke="#c2410c" stroke-width="3"/>
          <circle cx="414" cy="64" r="4.5" fill="#c2410c"/>
          <circle cx="688" cy="152" r="4.5" fill="#c2410c"/>
          <text x="414" y="52" text-anchor="middle" font-size="11.5" fill="#c2410c">+5.0 V</text>
          <text x="688" y="142" text-anchor="middle" font-size="11.5" fill="#c2410c">-5.0 V</text>
          <text x="552" y="132" text-anchor="middle" font-size="12" fill="#475569">物理长度 l ≈ 3.3 cm（半波长，无耗纯行波对地）</text>
          <text x="552" y="154" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="600">l / λ = 0.5 ≥ 0.01 → 必须用分布参数模型</text>
        </svg>
      `,
      diagramCaption: "图 1-2 同一段约 3.3 cm 的微带线在低频与 2.4 GHz 下的瞬间对地电压快照（右图假设无耗纯行波且两端共地）。",
      body: `
        <div class="sec-block">
          <h3>物理机制：信号跑得不是无限快</h3>
          <p>电磁波在介质中以有限相速 <span class="m">v<sub>p</sub></span> 传播。信号从导线一端传到另一端需要时间 <span class="m">Δt = l / v<sub>p</sub></span>。如果在这段时间里，信号源自己的相位已经转过了很大角度，那么“出发点”和“到达点”在同一时刻看到的就不再是同一个波形值。</p>
          <p>衡量导线长短的真正尺子不是厘米，而是<strong>电长度</strong> <span class="m">l / λ</span>（导线物理长度与<strong>导波波长</strong>之比）。</p>
        </div>

        <div class="sec-block">
          <h3>核心公式：PCB 走线必须用导波波长，不能直接用自由空间波长</h3>
          <div class="math-block">
            λ = <span class="frac"><span class="num">v<sub>p</sub></span><span class="den">f</span></span>
            = <span class="frac"><span class="num">λ<sub>0</sub></span><span class="den">√ε<sub>eff</sub></span></span>
            = <span class="frac"><span class="num">c</span><span class="den">f √ε<sub>eff</sub></span></span>
            <span class="eq-tag">(1-1)</span>
          </div>
          <p>其中 <span class="m">c ≈ 3×10<sup>8</sup> m/s</span> 是真空光速，<span class="m">f</span> 是工作频率（Hz），<span class="m">ε<sub>eff</sub></span> 是传输线介质的<strong>有效相对介电常数</strong>（无量纲）。在 FR-4 印刷电路板上，微带线一部分电场在板材内、一部分在空气中，<span class="m">ε<sub>eff</sub></span> 通常约为 3.2～3.6（而非板材标称值 4.4，更不是真空的 1）。</p>
        </div>

        <div class="warn-box">
          <strong>两个必须分清的严谨边界：</strong>
          <br/>① 工程上常以 <span class="m">l / λ ≥ 0.01</span>（也有教材取 0.05 或 0.1）作为需要考虑分布参数的<strong>经验判据</strong>，它不是非黑即白的物理突变点，而是“允许多少相位误差”的工程门槛。
          <br/>② 此时准确说法是<strong>“传统集总参数模型不再适用”</strong>（不能把整根导线当成等电位节点），而<strong>不是</strong>“基尔霍夫定律彻底失效”——只要把导线切得无限短（<span class="m">Δz → 0</span>），基尔霍夫定律在每个微元上依然成立，这正是第 2 章推导出传输线方程的起点。
        </div>
      `,
      source: "第 1 章基础 · 对应 Lecture 1 传输线引入与电长度概念",
      nextId: "p01-03"
    },
    {
      id: "p01-03",
      chapterId: "ch01",
      chapterNum: 1,
      chapterTitle: "第 1 章 信号与电路基础",
      type: "example",
      typeLabel: "典型例题",
      title: "1.3 例题：一段 3 cm PCB 走线，在 1 MHz 与 2.4 GHz 下分别怎么建模？",
      question: "某 FR-4 基板微带线的物理长度 l = 3 cm，其有效相对介电常数 ε_eff = 3.4。分别在 f₁ = 1 MHz 和 f₂ = 2.4 GHz 下计算导波波长 λ、电长度 l/λ 以及无耗纯行波在走线两端产生的相位差 Δφ，并判断应采用集总模型还是分布参数模型。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>题目问的是“能否当普通导线（集总模型）处理”。决定因素是<strong>电长度 <span class="m">l / λ</span></strong>，而不是绝对长度 3 cm。题目明确给出了微带线的 <span class="m">ε<sub>eff</sub> = 3.4</span>，因此必须先用式 (1-1) 求<strong>导波波长</strong> <span class="m">λ = c / (f √ε<sub>eff</sub>)</span>，再算 <span class="m">l / λ</span> 与相位差 <span class="m">Δφ = 360° × (l / λ)</span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p>先算介质中的相速（两种频率共用，假设色散可忽略）：</p>
          <div class="math-block">
            v<sub>p</sub> = <span class="frac"><span class="num">3 × 10<sup>8</sup></span><span class="den">√3.4</span></span> ≈ 1.627 × 10<sup>8</sup> m/s
          </div>
          <p><strong>（1）当 f₁ = 1 MHz = 10⁶ Hz 时：</strong></p>
          <div class="math-block">
            λ<sub>1</sub> = <span class="frac"><span class="num">1.627 × 10<sup>8</sup></span><span class="den">10<sup>6</sup></span></span> = 162.7 m，
            &nbsp;&nbsp;
            <span class="frac"><span class="num">l</span><span class="den">λ<sub>1</sub></span></span> = <span class="frac"><span class="num">0.03</span><span class="den">162.7</span></span> ≈ 1.84 × 10<sup>−4</sup> ≪ 0.01
          </div>
          <p>相位差 <span class="m">Δφ<sub>1</sub> = 360° × 1.84×10<sup>−4</sup> ≈ 0.066°</span>，两端电压几乎完全同步，<strong>可放心使用集总参数模型</strong>。</p>
          <p><strong>（2）当 f₂ = 2.4 GHz = 2.4 × 10⁹ Hz 时：</strong></p>
          <div class="math-block">
            λ<sub>2</sub> = <span class="frac"><span class="num">1.627 × 10<sup>8</sup></span><span class="den">2.4 × 10<sup>9</sup></span></span> ≈ 0.0678 m = 6.78 cm，
            &nbsp;&nbsp;
            <span class="frac"><span class="num">l</span><span class="den">λ<sub>2</sub></span></span> = <span class="frac"><span class="num">3</span><span class="den">6.78</span></span> ≈ 0.442 ≥ 0.01
          </div>
          <p>相位差 <span class="m">Δφ<sub>2</sub> = 360° × 0.442 ≈ 159.3°</span>！此时信号从一端传到另一端几乎反相，<strong>必须使用传输线分布参数模型</strong>。</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li><strong>量纲检查</strong>：<span class="m">l / λ</span> 是“长度除以长度”，必须是<strong>无量纲纯数</strong>（0.442，不能写成 0.442λ）。表达电长度时可写 <span class="m">l = 0.442λ</span>。</li>
            <li><strong>量级速算</strong>：真空中 3 GHz 波长是 10 cm，2.4 GHz 自由空间波长是 12.5 cm；进入 <span class="m">√3.4 ≈ 1.84</span> 的介质后波长缩短近一半，约 6.8 cm，与 6.78 cm 吻合。</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若希望上述 3 cm 微带线在某频率下恰好构成四分之一波长变换器（<span class="m">l = λ / 4</span>），此时工作频率应为多少？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看思路与答案</button>
            <div class="reveal-content">
              要求 <span class="m">λ = 4l = 12 cm = 0.12 m</span>，则 <span class="m">f = v<sub>p</sub> / λ = 1.627×10<sup>8</sup> / 0.12 ≈ 1.356 GHz</span>。注意如果误用真空光速 <span class="m">c</span> 会算成 2.5 GHz，误差高达 84%！
            </div>
          </div>
        </div>
      `,
      source: "第 1 章例题 · 训练导波波长与电长度直觉",
      nextId: "p01-04"
    },
    {
      id: "p01-04",
      chapterId: "ch01",
      chapterNum: 1,
      chapterTitle: "第 1 章 信号与电路基础",
      type: "concept",
      typeLabel: "前置扫雷",
      title: "1.4 相量、复阻抗与平均功率里的 1/2 从哪来？",
      question: "后面传输线和功率放大器里，平均功率公式有时写成 P = (1/2)|V|²/Z₀，有时又没有 1/2。这个 1/2 到底什么时候有、什么时候没有？",
      body: `
        <div class="sec-block">
          <h3>为什么射频课一律偏爱相量？</h3>
          <p>射频正弦波形如 <span class="m">v(t) = V<sub>m</sub> cos(ωt + φ)</span>。把随时间旋转的 <span class="m">e<sup>jωt</sup></span> 剥离掉，只留复振幅 <span class="m">V̇ = V<sub>m</sub> e<sup>jφ</sup></span>（<strong>峰值相量</strong>），微积分就瞬间降维成了加减乘除：对时间求导 <span class="m">d/dt</span> 变成乘 <span class="m">jω</span>，电感变成 <span class="m">jωL</span>，电容变成 <span class="m">1/(jωC)</span>。</p>
        </div>

        <div class="sec-block">
          <h3>1/2 的唯一来源：你用的是“峰值相量”还是“有效值相量”？</h3>
          <p>把瞬时电压 <span class="m">v(t) = V<sub>m</sub> cos(ωt + φ<sub>v</sub>)</span> 与瞬时电流 <span class="m">i(t) = I<sub>m</sub> cos(ωt + φ<sub>i</sub>)</span> 相乘，用积化和差展开后对一个周期求平均，高频二倍频项 <span class="m">cos(2ωt + …)</span> 积分为零，剩下的常数项天然带有一个 <strong>1/2</strong>：</p>
          <div class="math-block">
            P<sub>av</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span> V<sub>m</sub> I<sub>m</sub> cos(φ<sub>v</sub> − φ<sub>i</sub>)
            = <span class="frac"><span class="num">1</span><span class="den">2</span></span> Re{ V̇<sub>m</sub> İ<sub>m</sub><sup>*</sup> }
            = Re{ V̇<sub>rms</sub> İ<sub>rms</sub><sup>*</sup> }
            <span class="eq-tag">(1-2)</span>
          </div>
          <table class="rf-table">
            <thead>
              <tr><th>相量约定</th><th>模长含义</th><th>纯电阻 R 上的平均功率</th><th>课程常见出现位置</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>峰值相量</strong>（本书及传输线讲义默认）</td><td>正弦波幅值 <span class="m">V<sub>m</sub></span></td><td><span class="m">P = (1/2) |V<sub>m</sub>|² / R</span></td><td>传输线入射/反射功率、高频功放</td></tr>
              <tr><td><strong>有效值相量</strong>（电路基础/噪声常见）</td><td>均方根值 <span class="m">V<sub>rms</sub> = V<sub>m</sub> / √2</span></td><td><span class="m">P = |V<sub>rms</sub>|² / R</span></td><td>接收机灵敏度、热噪声均方电压</td></tr>
            </tbody>
          </table>
        </div>

        <div class="checkpoint-box">
          <strong>理解检查点：</strong>以后看到功率公式带 <span class="m">1/2</span>，不要死背“射频公式都有 1/2”，而是立刻反应：<strong>这里的电压相量是峰值相量</strong>；一旦题目给的是“有效值电压（RMS）”，<span class="m">(1/√2)²</span> 已经把 <span class="m">1/2</span> 吸收进去了，就不再额外乘 <span class="m">1/2</span>。
        </div>
      `,
      source: "第 1 章扫雷 · 统一全书峰值相量与功率符号约定",
      nextId: "p01-05"
    },
    {
      id: "p01-05",
      chapterId: "ch01",
      chapterNum: 1,
      chapterTitle: "第 1 章 信号与电路基础",
      type: "recon",
      typeLabel: "章末重建",
      title: "1.5 从基础机制重建第 1 章",
      question: "读完第 1 章后，真正需要长期留在脑子里的只有一条物理事实：电磁波以有限相速传播。",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-r1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <!-- 起点 -->
          <rect x="20" y="54" width="160" height="56" rx="8" fill="#0f766e"/>
          <text x="100" y="78" text-anchor="middle" font-size="13.5" fill="#ffffff" font-weight="700">唯一物理起点</text>
          <text x="100" y="97" text-anchor="middle" font-size="11.5" fill="#ccfbf1">波速有限 v_p = c / √ε_eff</text>

          <!-- 上分支 -->
          <path d="M 180 72 C 215 72, 220 38, 255 38" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r1)"/>
          <rect x="262" y="16" width="185" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="354" y="35" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">导波波长 λ = v_p / f</text>
          <text x="354" y="51" text-anchor="middle" font-size="11" fill="#475569">介质缩短波长，不能直套 λ₀</text>

          <line x1="447" y1="38" x2="488" y2="38" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r1)"/>
          <rect x="495" y="16" width="225" height="44" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="607" y="35" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">电长度判据 l / λ ≥ 0.01</text>
          <text x="607" y="51" text-anchor="middle" font-size="11" fill="#475569">经验阈值 → 切入第 2 章分布参数</text>

          <!-- 下分支 -->
          <path d="M 180 92 C 215 92, 220 126, 255 126" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="262" y="104" width="185" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="354" y="123" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">正弦稳态 → 相量法</text>
          <text x="354" y="139" text-anchor="middle" font-size="11" fill="#7c2d12">剥离 e^(jωt)，微积分变代数</text>

          <line x1="447" y1="126" x2="488" y2="126" stroke="#c2410c" stroke-width="2"/>
          <rect x="495" y="104" width="225" height="44" rx="7" fill="#ffffff" stroke="#c2410c"/>
          <text x="607" y="123" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">功率 1/2 取决于相量定义</text>
          <text x="607" y="139" text-anchor="middle" font-size="11" fill="#7c2d12">峰值相量带 1/2，有效值不带</text>
        </svg>
      `,
      diagramCaption: "图 1-3 第 1 章双分支重建图：左侧一个物理事实，派生右侧两条全书通用工具。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（真正要记住的）</h4>
            <ul>
              <li>电磁波在介质中速度有限，长度必须用<strong>导波波长 λ</strong> 去量。</li>
              <li>相量只是把正弦波的幅度和初相打包成复数，便于算稳态。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>哪些可以现场推（不要死背）</h4>
            <ul>
              <li>走线相位差 <span class="m">Δφ = 360°·(l/λ)</span>（每走一个波长转一圈）。</li>
              <li>功率里的 <span class="m">1/2</span>（由 <span class="m">cos²ωt</span> 周期均值 = 1/2 直接得出）。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>容易踩的坑（单独提醒）</h4>
            <ul>
              <li>算 PCB 走线波长忘了除 <span class="m">√ε<sub>eff</sub></span>。</li>
              <li>把 <span class="m">l/λ = 0.01</span> 当成绝对物理分界，或误说“KVL 彻底失效”。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>一个月后从这里重建</h4>
            <p style="margin:0;font-size:13.5px;">忘掉所有数值后，只问自己一句：“光在板子里 1 ns 大约走 16 cm，我的电路板走线跟一个周期走的距离比起来算长吗？”答完这一句，全章就回来了。</p>
          </div>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">章末自检（合上书口答）</div>
          <p style="margin:0;">如果把一块电路板的介质从空气（<span class="m">ε<sub>eff</sub> = 1</span>）换成氧化铝陶瓷（<span class="m">ε<sub>eff</sub> ≈ 9</span>），同一段 1 cm 走线在同样频率下，更像集总导线，还是更像传输线？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              <strong>更像传输线。</strong>因为 <span class="m">ε<sub>eff</sub></span> 增大到 9 倍，相速和导波波长都缩小到原来的 <span class="m">1/√9 = 1/3</span>，于是电长度 <span class="m">l / λ</span> 反而增大到 3 倍，相位延迟更显著。
            </div>
          </div>
        </div>
      `,
      source: "第 1 章重建 · 进入第 2 章：传输线与反射",
      nextId: "p02-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch1Pages);
})();
