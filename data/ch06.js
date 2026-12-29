// 第 6 章：高频小信号与丙类谐振功放
(function () {
  const ch6Pages = [
    {
      id: "p06-01",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "intro",
      typeLabel: "章首导读",
      title: "6.1 同样是放大高频信号，为什么接收端用甲类，发射端却非要用丙类？",
      question: "模电课学过放大器要设在甲类（静态电流居中）才能不失真。可为什么射频发射机里的末级功放，偏偏把晶体管偏置在深度截止区（丙类），让电流脉冲断断续续地流？",
      body: `
        <div class="sec-block">
          <h3>两端任务完全不同：接收端要“保真低噪”，发射端要“省电大功率”</h3>
          <ul>
            <li><strong>高频小信号放大器（接收机前端，甲类）</strong>：信号只有微伏级，不担心发热，最怕两件事——① 寄生电容 <span class="m">C<sub>b'c</sub></span> 引起<strong>内部反馈自激</strong>（用 Y 参数分析，靠中和法或失配法解决）；② 增益与带宽的权衡。</li>
            <li><strong>高频谐振功率放大器（发射机末级，丙类）</strong>：要往天线里送出几十瓦甚至几千瓦功率！如果用甲类，效率最高只有 50%，一半电能全变成热量把管子烧化。<strong>丙类功放</strong>让管子只在输入正弦波顶峰的极短时间内导通（导通角 <span class="m">θ &lt; 90°</span>），虽然电流是严重削底的余弦脉冲，但集电极挂着第 4 章学过的<strong>并联 LC 谐振回路</strong>——它自动滤掉所有高次谐波，只把基波正弦电压完美还原出来，集电极效率轻松飙到 <strong>75%～85%</strong>！</li>
          </ul>
        </div>
      `,
      source: "第 6 章导读 · 对应《高频电子线路》第 3–4 章",
      nextId: "p06-02"
    },
    {
      id: "p06-02",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "concept",
      typeLabel: "核心机制",
      title: "6.2 高频小信号放大器的 Y 参数、自激成因与稳定措施（中和法 vs 失配法）",
      question: "为什么低频共射放大器好端端的，频率一升高到几十 MHz 就会自己尖叫起来（自激振荡）？工程上怎么治？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：混合π与Y参数反馈 -->
          <rect x="16" y="16" width="338" height="134" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="185" y="38" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">内部反馈元凶：反向传输导纳 y_re ≈ −jωC_b'c</text>
          <rect x="52" y="64" width="76" height="44" rx="6" fill="#edf7f5" stroke="#0f766e"/>
          <text x="90" y="90" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">输入回路</text>
          <rect x="234" y="64" width="84" height="44" rx="6" fill="#edf7f5" stroke="#0f766e"/>
          <text x="276" y="90" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">输出回路</text>
          <!-- 正向传输 y_fe -->
          <path d="M 128 76 L 230 76" stroke="#0f766e" stroke-width="2.2"/>
          <text x="180" y="70" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">正向放大 y_fe</text>
          <!-- 反向反馈 y_re -->
          <path d="M 234 98 C 200 124, 160 124, 128 98" fill="none" stroke="#c2410c" stroke-width="2.2" stroke-dasharray="4,3"/>
          <text x="180" y="132" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">C_b'c 反向馈回 (y_re ≠ 0 → 自激！)</text>

          <!-- 右：两种治本方法 -->
          <rect x="374" y="16" width="350" height="134" rx="8" fill="#fafcfb" stroke="#dce6e3"/>
          <text x="549" y="38" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">稳定因子 S = 2 G_Σ1 G_Σ2 / [|y_fe y_re|(1+cosφ)]</text>
          <text x="392" y="66" font-size="12" fill="#0f766e" font-weight="700">① 中和法（令 y_re → 0）</text>
          <text x="392" y="84" font-size="11.5" fill="#475569">外接中和电容 C_N 引入反相电流抵消 C_b'c，仅在窄带有效。</text>
          <text x="392" y="110" font-size="12" fill="#c2410c" font-weight="700">② 失配法（增大 G_Σ1, G_Σ2 或改共基电路）</text>
          <text x="392" y="128" font-size="11.5" fill="#475569">牺牲一部分增益换取极大稳定系数 S ≫ 1（工程最常用！）。</text>
        </svg>
      `,
      diagramCaption: "图 6-1 高频小信号放大器的自激机制与稳定判据：降低 |y_re| 或人为失配增大端口电导即可确保稳定。",
      body: `
        <div class="sec-block">
          <h3>单调谐放大器的电压增益与多级级联带宽缩窄</h3>
          <p>设输入接入系数为 <span class="m">p<sub>1</sub></span>、输出负载接入系数为 <span class="m">p<sub>2</sub></span>，单级谐振电压增益为 <span class="m">K<sub>u0</sub> = − p<sub>1</sub> p<sub>2</sub> |y<sub>fe</sub>| / G<sub>Σ</sub></span>。如果把 <span class="m">n</span> 个完全相同的单调谐级联起来，总增益按 <span class="m">n</span> 次方暴涨，但总通频带必然<strong>越级联越窄</strong>：</p>
          <div class="math-block">
            B<sub>0.7(n)</sub> = B<sub>0.7(1)</sub> · √( 2<sup>1/n</sup> − 1 )
            <span class="eq-tag">(6-1)</span>
          </div>
          <p>代入验证：<span class="m">n = 2</span> 时总带宽缩为单级的 <strong>0.644 倍</strong>；<span class="m">n = 3</span> 时缩为 <strong>0.510 倍</strong>；与此同时，矩形系数显著改善（选择性更好）。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">为什么级联越多，通频带反而越窄？（用 0.707² = 0.50 一秒看懂）</div>
          <p style="margin:0;">假设单级放大器在偏离中心频率 <span class="m">±100 kHz</span> 处，电压幅度刚好降到峰值的 <strong>0.707 倍</strong>（单级带宽 200 kHz）。现在把<strong>两级</strong>完全一样的放大器串在一起：<br/>
          • 在 <span class="m">±100 kHz</span> 处，经过两级衰减后幅度变成 <strong><span class="m">0.707 × 0.707 = 0.50 倍</span></strong>——早就跌破 0.707 门槛了！<br/>
          • 想要总幅度刚好等于 0.707，每一级只能跌到 <strong><span class="m">√0.707 ≈ 0.841</span></strong>，这必然发生在离中心更近的位置（<span class="m">±64.4 kHz</span>），所以总带宽从 200 kHz 缩窄到了 <strong>128.8 kHz</strong>！<br/>
          （以上采用各级完全相同、且级间无相互失谐牵引的理想单调谐放大器模型。）</p>
        </div>
      `,
      source: "第 6 章小信号放大 · 对应《高频电子线路》第 3 章",
      nextId: "p06-02b"
    },
    {
      id: "p06-02b",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "example",
      typeLabel: "典型例题",
      title: "6.2B 例题：高频小信号单调谐放大器的增益、多级带宽与稳定因子计算",
      question: "某单调谐中频放大器工作在 f₀ = 10.7 MHz，晶体管 Y 参数为 g_ie = 2 mS，g_oe = 0.2 mS，|y_fe| = 40 mS，|y_re| = 0.05 mS（φ_fe + φ_re ≈ 180°）。谐振回路空载电导 G₀ = 0.1 mS，电感 L = 2 μH，集电极接入系数 p₁ = 0.5，下级负载接入系数 p₂ = 0.25（接同类晶体管 g_ie = 2 mS）。求单级谐振电压增益 |K_u0|、单级通频带 B₀.₇(1) 以及两级相同级联后的总通频带 B₀.₇(2)。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>把晶体管输出电导 <span class="m">g<sub>oe</sub></span> 和下级输入电导 <span class="m">g<sub>ie</sub></span> 全部按第 4 章的 <span class="m">p²</span> 规律折算到谐振回路顶端，求出总电导 <span class="m">G<sub>Σ</sub></span>，然后直接套单级增益、有载 <span class="m">Q<sub>L</sub></span> 和多级带宽缩窄公式 (6-1)。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：求折算到回路顶端的总电导 <span class="m">G<sub>Σ</sub></span>。</strong></p>
          <div class="math-block">
            G<sub>Σ</sub> = G<sub>0</sub> + p<sub>1</sub>² g<sub>oe</sub> + p<sub>2</sub>² g<sub>ie</sub>
            = 0.1 + 0.5² × 0.2 + 0.25² × 2
            = 0.1 + 0.05 + 0.125 = <strong>0.275 mS</strong>
          </div>
          <p><strong>第二步：求单级谐振电压增益 <span class="m">|K<sub>u0</sub>|</span>。</strong></p>
          <div class="math-block">
            |K<sub>u0</sub>| = <span class="frac"><span class="num">p<sub>1</sub> p<sub>2</sub> |y<sub>fe</sub>|</span><span class="den">G<sub>Σ</sub></span></span>
            = <span class="frac"><span class="num">0.5 × 0.25 × 40</span><span class="den">0.275</span></span> ≈ <strong>18.18（约 25.2 dB）</strong>
          </div>
          <p><strong>第三步：求有载 <span class="m">Q<sub>L</sub></span>、单级及两级总通频带。</strong></p>
          <p>感抗 <span class="m">ω<sub>0</sub>L = 2π × 10.7×10<sup>6</sup> × 2×10<sup>−6</sup> ≈ 134.5 Ω</span>，则：</p>
          <div class="math-block">
            Q<sub>L</sub> = <span class="frac"><span class="num">1</span><span class="den">ω<sub>0</sub> L G<sub>Σ</sub></span></span> = <span class="frac"><span class="num">1</span><span class="den">134.5 × 0.275×10<sup>−3</sup></span></span> ≈ <strong>27.0</strong>
          </div>
          <div class="math-block">
            B<sub>0.7(1)</sub> = <span class="frac"><span class="num">f<sub>0</sub></span><span class="den">Q<sub>L</sub></span></span> = <span class="frac"><span class="num">10.7 MHz</span><span class="den">27.0</span></span> ≈ <strong>396 kHz</strong>，
            &nbsp;&nbsp;
            B<sub>0.7(2)</sub> = 396 × 0.644 ≈ <strong>255 kHz</strong>
          </div>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>稳定性与量级验算</div>
          <p>本题中 <span class="m">p<sub>1</sub>, p<sub>2</sub></span> 均小于 1，大幅降低了回路与晶体管之间的耦合，显著提高了稳定系数 <span class="m">S</span>；同时 10.7 MHz 调频中放通频带约 200–300 kHz，255 kHz 与工程实际高度一致！</p>
        </div>
      `,
      source: "第 6 章增补例题 · 覆盖高频小信号放大器核心计算",
      nextId: "p06-03"
    },
    {
      id: "p06-03",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "concept",
      typeLabel: "核心推导",
      title: "6.3 丙类谐振功放：余弦电流脉冲分解、功率与效率公式",
      question: "为什么把导通角 θ 压小到 70° 左右，集电极效率就能轻松突破 75%，而输出功率却不会掉得太惨？",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：余弦脉冲 i_c(ωt) -->
          <rect x="16" y="16" width="338" height="142" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="185" y="36" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">集电极余弦电流脉冲 i_c(ωt)（半导通角 θ）</text>
          <line x1="42" y1="124" x2="328" y2="124" stroke="#64748b" stroke-width="1.4"/>
          <line x1="185" y1="48" x2="185" y2="144" stroke="#94a3b8" stroke-dasharray="3,3"/>
          <!-- 完整余弦虚线 -->
          <path d="M 60 150 Q 185 18, 310 150" fill="none" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,3"/>
          <!-- 导通脉冲实线 -->
          <path d="M 118 124 Q 185 38, 252 124 Z" fill="#edf7f5" stroke="#0f766e" stroke-width="2.5"/>
          <text x="185" y="64" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">i_cmax</text>
          <text x="118" y="140" text-anchor="middle" font-size="11" fill="#c2410c">−θ</text>
          <text x="252" y="140" text-anchor="middle" font-size="11" fill="#c2410c">+θ</text>
          <text x="185" y="152" text-anchor="middle" font-size="11" fill="#475569">只在 u_ce 最低时导通 → 管耗极小！</text>

          <!-- 右：集电极电压 u_ce 与效率 -->
          <rect x="374" y="16" width="350" height="142" rx="8" fill="#ffffff" stroke="#c2410c"/>
          <text x="549" y="36" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">集电极电压 u_ce = V_CC − U_cm cos(ωt)</text>
          <line x1="400" y1="138" x2="698" y2="138" stroke="#64748b" stroke-width="1.4"/>
          <line x1="400" y1="90" x2="698" y2="90" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <text x="394" y="94" text-anchor="end" font-size="10.5" fill="#475569">V_CC</text>
          <!-- 反相正弦（中间最低） -->
          <path d="M 414 54 C 466 54, 502 128, 549 128 C 596 128, 632 54, 684 54" fill="none" stroke="#c2410c" stroke-width="2.5"/>
          <circle cx="549" cy="128" r="4" fill="#0f766e"/>
          <text x="549" y="120" text-anchor="middle" font-size="11" fill="#0f766e" font-weight="700">u_ce,min = V_CC − U_cm</text>
          <text x="549" y="152" text-anchor="middle" font-size="11" fill="#7c2d12">电压利用系数 ξ = U_cm / V_CC（越近 1 效率越高）</text>
        </svg>
      `,
      diagramCaption: "图 6-2 丙类功放高效率的秘密：电流脉冲正好对齐集电极电压的最低谷，瞬时管耗 u_ce·i_c 极低。",
      body: `
        <div class="sec-block">
          <h3>傅里叶分解系数 <span class="m">α<sub>0</sub>(θ)</span> 与 <span class="m">α<sub>1</sub>(θ)</span>（含原课件勘误）</h3>
          <p>将峰值高度为 <span class="m">i<sub>cmax</sub></span>、半导通角为 <span class="m">θ</span> 的余弦脉冲展开为傅里叶级数 <span class="m">i<sub>c</sub>(ωt) = I<sub>c0</sub> + I<sub>c1m</sub> cos(ωt) + …</span>，定义<strong>直流分解系数</strong> <span class="m">α<sub>0</sub>(θ) = I<sub>c0</sub> / i<sub>cmax</sub></span> 和<strong>基波分解系数</strong> <span class="m">α<sub>1</sub>(θ) = I<sub>c1m</sub> / i<sub>cmax</sub></span>：</p>
          <div class="math-block">
            α<sub>0</sub>(θ) = <span class="frac"><span class="num">sinθ − θ cosθ</span><span class="den">π (1 − cosθ)</span></span>，
            &nbsp;&nbsp;&nbsp;
            α<sub>1</sub>(θ) = <span class="frac"><span class="num">θ − sinθ cosθ</span><span class="den">π (1 − cosθ)</span></span>
            <span class="eq-tag">(6-2)</span>
          </div>
          <p>于是电源供给直流功率 <span class="m">P<sub>=</sub> = V<sub>CC</sub> I<sub>c0</sub></span>、回路基波输出功率 <span class="m">P<sub>o</sub> = (1/2) U<sub>cm</sub> I<sub>c1m</sub></span>（注意峰值相量带 1/2！）、集电极效率 <span class="m">η<sub>c</sub></span> 一步写出：</p>
          <div class="math-block">
            η<sub>c</sub> = <span class="frac"><span class="num">P<sub>o</sub></span><span class="den">P<sub>=</sub></span></span>
            = <span class="frac"><span class="num">1</span><span class="den">2</span></span> · <span class="frac"><span class="num">U<sub>cm</sub></span><span class="den">V<sub>CC</sub></span></span> · <span class="frac"><span class="num">I<sub>c1m</sub></span><span class="den">I<sub>c0</sub></span></span>
            = <strong><span class="frac"><span class="num">1</span><span class="den">2</span></span> ξ · g<sub>1</sub>(θ)</strong>
            <span class="eq-tag">(6-3)</span>
          </div>
          <p>其中 <span class="m">ξ = U<sub>cm</sub> / V<sub>CC</sub></span> 称为<strong>集电极电压利用系数</strong>，<span class="m">g<sub>1</sub>(θ) = α<sub>1</sub>(θ)/α<sub>0</sub>(θ)</span> 称为<strong>波形系数</strong>（当 <span class="m">θ = 90°</span> 乙类时 <span class="m">g<sub>1</sub> = π/2 ≈ 1.57</span>，<span class="m">η<sub>c,max</sub> = 78.5%</span>；当 <span class="m">θ ≈ 70°</span> 丙类时 <span class="m">g<sub>1</sub> ≈ 1.71</span>，<span class="m">ξ = 0.9</span> 即达 <strong>77%</strong>，兼顾大功率与高效率）。</p>
        </div>

        <div class="warn-box">
          <strong>原课件印刷勘误提醒：</strong>原课件《第 3 章》第 28 页式 (3-18) 中 <span class="m">α<sub>1</sub>(θ)</span> 分母多印了一个多余的 <span class="m">cosθ</span>，正确分母应严格为 <strong><span class="m">π(1 − cosθ)</span></strong>（可用 <span class="m">θ = 90°</span> 代入验算：<span class="m">α<sub>1</sub>(90°) = (π/2)/π = 0.500</span>，正好是半波整流余弦脉冲的基波系数！）。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">一笔发热账单：同样输出 10 W 射频功率，甲类 vs 乙类 vs 丙类各烧掉多少瓦？</div>
          <p style="margin:0;">假设理想利用系数 <span class="m">ξ = 0.9</span>，为了向天线稳定送出 <strong>10 W</strong> 有用射频功率：<br/>
          • <strong>甲类（<span class="m">θ = 180°</span>，<span class="m">η<sub>c</sub> = 45%</span>）</strong>：电源需供 <strong>22.2 W</strong>，管子白烧 <strong>12.2 W</strong>（发热量比输出功率还大！）；<br/>
          • <strong>乙类（<span class="m">θ = 90°</span>，<span class="m">η<sub>c</sub> = 70.7%</span>）</strong>：电源需供 <strong>14.1 W</strong>，管子只烧 <strong>4.1 W</strong>；<br/>
          • <strong>丙类（<span class="m">θ = 70°</span>，<span class="m">η<sub>c</sub> = 77.6%</span>）</strong>：电源只需 <strong>12.9 W</strong>，管子仅烧 <strong>2.9 W</strong>（发热量砍掉 76%！）。<br/>
          （以上采用理想折线化晶体管转移特性与高 Q 并联谐振负载模型，高次谐波电压视为零。）</p>
        </div>
      `,
      source: "第 6 章核心推导 · 含原课件《第3章》P28 式(3-18) 勘误",
      nextId: "p06-04"
    },
    {
      id: "p06-04",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "concept",
      typeLabel: "工作状态",
      title: "6.4 欠压、临界、过压三种状态与馈电电路改错铁律",
      question: "同样一个丙类功放，为什么负载电阻 R_p 调得太大时，集电极电流脉冲顶部反而会“凹进去一块”？考试里的直流馈电电路改错题怎么一眼挑出毛病？",
      body: `
        <div class="sec-block">
          <h3>三种工作状态的物理分界：看最低电压 <span class="m">u<sub>ce,min</sub></span> 有没有撞进饱和区</h3>
          <table class="rf-table">
            <thead><tr><th>工作状态</th><th>动态线与临界线关系</th><th>电流脉冲形状</th><th>核心特点与应用场景</th></tr></thead>
            <tbody>
              <tr><td><strong>欠压</strong>（<span class="m">R<sub>p</sub></span> 偏小）</td><td><span class="m">u<sub>ce,min</sub> &gt; u<sub>ces</sub></span>，始终在放大区</td><td>完整尖顶余弦脉冲</td><td><span class="m">ξ</span> 小、效率低、管耗大；但呈现恒流源特性</td></tr>
              <tr><td><strong>临界</strong>（最佳状态）</td><td><span class="m">u<sub>ce,min</sub> = u<sub>ces</sub></span>，刚好搭在拐点</td><td>完整余弦脉冲（峰值最大）</td><td><strong>输出功率最大、效率高</strong>，普通丙类功放首选</td></tr>
              <tr><td><strong>过压</strong>（<span class="m">R<sub>p</sub></span> 偏大）</td><td><span class="m">u<sub>ce,min</sub> &lt; u<sub>ces</sub></span>，深陷饱和区</td><td><strong>顶部出现凹陷</strong>（双峰脉冲）</td><td>功率下降，但 <span class="m">U<sub>cm</sub> ≈ V<sub>CC</sub></span> 呈恒压源特性（用于集电极调幅）</td></tr>
            </tbody>
          </table>
          <p><strong>动态调整因果链（高频必考）</strong>：增大负载电阻 <span class="m">R<sub>p</sub></span> → 输出电压振幅 <span class="m">U<sub>cm</sub> = I<sub>c1m</sub> R<sub>p</sub></span> 增大 → 最低电压 <span class="m">u<sub>ce,min</sub> = V<sub>CC</sub> − U<sub>cm</sub></span> 降低 → 功放从<strong>欠压 → 临界 → 过压</strong>演变！增大 <span class="m">V<sub>CC</sub></span> 则反向（过压 → 临界 → 欠压）。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">四大参数变化如何推动工作状态？（一张因果表彻底不背）</div>
          <table class="rf-table" style="margin:6px 0 0;">
            <thead><tr><th>调大哪个参数？</th><th>直接推高了谁？</th><th>工作状态往哪边走？</th></tr></thead>
            <tbody>
              <tr><td>增大负载电阻 <strong><span class="m">R<sub>p</sub></span></strong></td><td><span class="m">U<sub>cm</sub> = I<sub>c1m</sub> R<sub>p</sub></span> 变大 → <span class="m">u<sub>ce,min</sub></span> 变低</td><td>欠压 → 临界 → <strong>过压</strong></td></tr>
              <tr><td>增大输入激励 <strong><span class="m">U<sub>bm</sub></span></strong></td><td>脉冲 <span class="m">i<sub>cmax</sub></span> 变大 → <span class="m">U<sub>cm</sub></span> 变大</td><td>欠压 → 临界 → <strong>过压</strong></td></tr>
              <tr><td>增大电源电压 <strong><span class="m">V<sub>CC</sub></span></strong></td><td>临界线离电源更远 → <span class="m">u<sub>ce,min</sub></span> 变高</td><td>过压 → 临界 → <strong>欠压</strong></td></tr>
              <tr><td>把反偏压 <strong><span class="m">|V<sub>BB</sub>|</span></strong> 调得更负</td><td>导通角 <span class="m">θ</span> 变小 → <span class="m">I<sub>c1m</sub></span> 变小</td><td>过压 → 临界 → <strong>欠压</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div class="sec-block">
          <h3>馈电电路改错四条必查铁律（直流通畅 + 高频旁路）</h3>
          <ol>
            <li><strong>高频扼流圈（RFC）</strong>：必须串在直流电源支路上（通直流、阻高频），绝不能把高频信号直接短到电源地。</li>
            <li><strong>高频旁路电容 <span class="m">C<sub>b</sub></span></strong>：直流电源端必须对地并旁路电容，确保电源端是“交流地”。</li>
            <li><strong>隔直耦合电容 <span class="m">C<sub>c</sub></span></strong>：并联馈电时，集电极与谐振回路之间必须串隔直电容，防止电感线圈把 <span class="m">V<sub>CC</sub></span> 直接直流短路到地！</li>
            <li><strong>丙类基极反偏</strong>：NPN 管发射结必须加<strong>负偏压 <span class="m">V<sub>BB</sub> &lt; 0</span></strong>（或靠自给偏压电路 <span class="m">R<sub>b</sub>∥C<sub>b</sub></span> 产生负压），且基极直流必须有到地的通路。</li>
          </ol>
        </div>
      `,
      source: "第 6 章工作状态与馈电 · 对应《高频电子线路》第 4 章",
      nextId: "p06-04b"
    },
    {
      id: "p06-04b",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "concept",
      typeLabel: "老师串讲重点",
      title: "6.4B 丙类功放动态特性曲线画法（三点连线）与宽带传输线变压器",
      question: "老师考前专门强调：“动特性曲线只要抓住关键的几个点一连线就能画出来！”具体是哪几个关键点？另外宽带功放里常见的传输线变压器（1:4 阻抗变换）是什么原理？",
      body: `
        <div class="sec-block">
          <h3>动特性曲线画法：在输出特性曲线族 <span class="m">i<sub>c</sub> − u<sub>ce</sub></span> 上定 3 个点</h3>
          <ol>
            <li><strong>起点 Q（截止静止点，对应 <span class="m">ωt = θ</span>）</strong>：此时管子刚导通，<span class="m">i<sub>c</sub> = 0</span>，集电极电压 <span class="m">u<sub>ce</sub> = V<sub>CC</sub> − U<sub>cm</sub> cos θ</span>（若在纵轴 <span class="m">i<sub>c</sub> = 0</span> 上先标出静态电源点 <span class="m">A(V<sub>CC</sub>, 0)</span>，再向左退 <span class="m">U<sub>cm</sub> cos θ</span> 即得起跳点）。</li>
            <li><strong>峰值点 P（对应 <span class="m">ωt = 0</span>）</strong>：此时输入电压达到最高峰 <span class="m">u<sub>be,max</sub> = V<sub>BB</sub> + U<sub>bm</sub></span>，集电极电压降到最低谷 <strong><span class="m">u<sub>ce,min</sub> = V<sub>CC</sub> − U<sub>cm</sub></span></strong>，电流达到峰值 <span class="m">i<sub>cmax</sub></span>。</li>
            <li><strong>判断状态只需看点 P 落在哪</strong>：若点 P 落在临界线（饱和边界线 <span class="m">i<sub>c</sub> = g<sub>cr</sub> u<sub>ce</sub></span>）<strong>右侧</strong>为欠压；<strong>正好在临界线上</strong>为临界；<strong>撞过临界线折向左侧饱和区</strong>为过压（动特性曲线顶部向下弯折，导致电流脉冲凹顶！）。</li>
          </ol>
        </div>

        <div class="sec-block">
          <h3>讲义补全：高频宽带功放与传输线变压器（巴伦 / 1:4 变换）</h3>
          <p>谐振功放是窄带的；如果需要覆盖几十到几百 MHz 的宽带功率放大，不能用 LC 谐振匹配，而是把两根双绞传输线绕在高导磁率磁环上构成<strong>传输线变压器</strong>：低频时靠磁芯互感耦合，高频时靠传输线行波传输，兼得极宽频带与极高效率！最经典的是 <strong>1:1 巴伦（平衡-不平衡变换）</strong>和 <strong>1:4 阻抗变换器</strong>（两线输入并联、输出串联，电压翻倍、电流减半，阻抗精确变为 4 倍，常把 12.5 Ω 功放管输出宽带匹配到 50 Ω）。</p>
        </div>
      `,
      source: "第 6 章串讲强化 · 覆盖动特性画法与传输线变压器",
      nextId: "p06-05"
    },
    {
      id: "p06-05",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "lab",
      typeLabel: "交互实验室",
      title: "6.5 动手调一调：导通角 θ 与电压利用系数 ξ 如何决定功放效率与功率",
      question: "拖动半导通角 θ（从甲类 180° 到乙类 90° 再到丙类 60°），实时观察余弦电流脉冲、分解系数 α₀/α₁ 以及集电极效率 η_c 的同步变化。",
      isLab: true,
      labType: "classC",
      body: `
        <div class="lab-panel" id="classc-lab">
          <div class="lab-canvas-wrap" style="margin-bottom:12px;">
            <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">丙类功放集电极电流脉冲波形 i_c(ωt)（左）与 α₀(θ), α₁(θ), η_c 曲线（右）</div>
            <canvas id="canvas-classc" width="720" height="250"></canvas>
          </div>
          <div class="lab-controls" id="classc-controls"></div>
          <div class="lab-readout" id="classc-readout"></div>
        </div>
      `,
      source: "第 6 章交互实验室 · 实时计算精确傅里叶分解系数",
      nextId: "p06-06"
    },
    {
      id: "p06-06",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "example",
      typeLabel: "真题级例题",
      title: "6.6 例题：丙类谐振功放的直流功率、输出功率、效率与最佳负载电阻",
      question: "某高频丙类谐振功率放大器工作在临界状态，已知电源电压 V_CC = 24 V，集电极电流脉冲峰值 i_cmax = 1.0 A，半导通角 θ = 70°（查表得 α₀(70°) = 0.253，α₁(70°) = 0.436），临界电压利用系数 ξ = 0.90。求直流分量 I_c0、基波振幅 I_c1m、电源供给功率 P_=、输出功率 P_o、集电极效率 η_c、管耗 P_c 以及谐振负载电阻 R_p。（对标 2020 真题第 5 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>丙类功放计算题全部围绕<strong>“两个电流分量（<span class="m">I<sub>c0</sub>, I<sub>c1m</sub></span>）+ 一个电压振幅（<span class="m">U<sub>cm</sub> = ξ V<sub>CC</sub></span>）”</strong>展开。先算电流和电压，再分别算直流功率、交流输出功率（带 1/2）、效率、管耗和 <span class="m">R<sub>p</sub> = U<sub>cm</sub> / I<sub>c1m</sub></span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：求直流分量、基波振幅与输出电压振幅。</strong></p>
          <div class="math-block">
            I<sub>c0</sub> = α<sub>0</sub>(70°) · i<sub>cmax</sub> = 0.253 × 1.0 = <strong>0.253 A</strong>，
            &nbsp;&nbsp;
            I<sub>c1m</sub> = α<sub>1</sub>(70°) · i<sub>cmax</sub> = 0.436 × 1.0 = <strong>0.436 A</strong>
          </div>
          <div class="math-block">
            U<sub>cm</sub> = ξ V<sub>CC</sub> = 0.90 × 24 = <strong>21.6 V</strong>
          </div>
          <p><strong>第二步：求电源供给功率、输出功率、管耗与效率。</strong></p>
          <div class="math-block">
            P<sub>=</sub> = V<sub>CC</sub> I<sub>c0</sub> = 24 × 0.253 = <strong>6.072 W</strong>
          </div>
          <div class="math-block">
            P<sub>o</sub> = <span class="frac"><span class="num">1</span><span class="den">2</span></span> U<sub>cm</sub> I<sub>c1m</sub> = 0.5 × 21.6 × 0.436 ≈ <strong>4.709 W</strong>
          </div>
          <div class="math-block">
            P<sub>c</sub> = P<sub>=</sub> − P<sub>o</sub> = 6.072 − 4.709 = <strong>1.363 W</strong>，
            &nbsp;&nbsp;
            η<sub>c</sub> = <span class="frac"><span class="num">P<sub>o</sub></span><span class="den">P<sub>=</sub></span></span> = <span class="frac"><span class="num">4.709</span><span class="den">6.072</span></span> ≈ <strong>77.6%</strong>
          </div>
          <p><strong>第三步：求临界谐振负载电阻 <span class="m">R<sub>p</sub></span>。</strong></p>
          <div class="math-block">
            R<sub>p</sub> = <span class="frac"><span class="num">U<sub>cm</sub></span><span class="den">I<sub>c1m</sub></span></span> = <span class="frac"><span class="num">21.6</span><span class="den">0.436</span></span> ≈ <strong>49.54 Ω</strong>
          </div>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li><strong>效率交叉验算</strong>：用式 (6-3) <span class="m">η<sub>c</sub> = (1/2) ξ · (α<sub>1</sub>/α<sub>0</sub>) = 0.5 × 0.90 × (0.436 / 0.253) = 0.45 × 1.723 = 77.55%</span>，与功率比值完全吻合！</li>
            <li><strong>输出功率验算</strong>：<span class="m">P<sub>o</sub> = (1/2) U<sub>cm</sub>² / R<sub>p</sub> = 0.5 × 21.6² / 49.54 = 4.709 W</span>，完全一致。</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若将上题中的负载电阻 <span class="m">R<sub>p</sub></span> 从 49.54 Ω 突然增大到 100 Ω（其他条件不变），功放会进入什么状态？直流电流 <span class="m">I<sub>c0</sub></span> 会怎么变？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              进入<strong>过压状态</strong>！因为 <span class="m">R<sub>p</sub></span> 变大导致 <span class="m">U<sub>cm</sub></span> 顶进饱和区，电流脉冲顶部出现凹陷，脉冲面积减小，故 <strong><span class="m">I<sub>c0</sub></span> 明显下降</strong>（这也是发射机调谐时看集电极直流电流表“寻谷点”判断谐振的物理依据）。
            </div>
          </div>
        </div>
      `,
      source: "第 6 章核心例题 · 对标 2020 真题第 5 题（丙类谐振功放全套计算）",
      nextId: "p06-07"
    },
    {
      id: "p06-07",
      chapterId: "ch06",
      chapterNum: 6,
      chapterTitle: "第 6 章 高频小信号与丙类功放",
      type: "recon",
      typeLabel: "章末重建",
      title: "6.7 从基础机制重建第 6 章",
      question: "小信号放大器盯紧寄生电容防自激，丙类功放盯紧余弦脉冲算功率。",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="52" width="148" height="58" rx="8" fill="#0f766e"/>
          <text x="90" y="76" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">高频晶体管放大</text>
          <text x="90" y="96" text-anchor="middle" font-size="11" fill="#ccfbf1">LC 选频 + 能量控制</text>

          <path d="M 164 70 C 196 70, 200 38, 232 38" fill="none" stroke="#0f766e" stroke-width="2"/>
          <rect x="236" y="16" width="484" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="478" y="35" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">小信号（甲类）：y_re 引发自激 → 中和法 / 失配法；n 级联带宽缩 √(2^(1/n)−1)</text>
          <text x="478" y="51" text-anchor="middle" font-size="10.5" fill="#475569">目标：高稳定、高选频、不失真</text>

          <path d="M 164 92 C 196 92, 200 124, 232 124" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="236" y="102" width="484" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="478" y="121" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">大功率（丙类）：θ &lt; 90° 脉冲 → α₀, α₁ 分解 → η_c = (1/2)ξ(α₁/α₀)</text>
          <text x="478" y="137" text-anchor="middle" font-size="10.5" fill="#7c2d12">调 R_p 大→过压（脉冲凹顶）；调 V_CC 大→欠压；馈电查 RFC / 隔直 / 旁路</text>
        </svg>
      `,
      diagramCaption: "图 6-3 第 6 章双分支重建图：小信号与大功率两条线清晰分离，互不干扰。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>丙类靠<strong>窄导通角对齐电压谷底</strong>实现高效率，靠<strong>LC 谐振回路</strong>滤出纯基波。</li>
              <li><span class="m">P<sub>=</sub> = V<sub>CC</sub>I<sub>c0</sub></span>，<span class="m">P<sub>o</sub> = (1/2)U<sub>cm</sub>I<sub>c1m</sub></span>，<span class="m">R<sub>p</sub> = U<sub>cm</sub>/I<sub>c1m</sub></span>。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>基波功率带 <strong>1/2</strong>（峰值振幅），直流功率无 1/2。</li>
              <li>过压状态对应脉冲凹顶，常因 <span class="m">R<sub>p</sub></span> 过大或 <span class="m">V<sub>CC</sub></span> 过小引起。</li>
            </ul>
          </div>
        </div>
      `,
      source: "第 6 章重建 · 进入第 7 章：振荡器与石英晶体稳频",
      nextId: "p07-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch6Pages);
})();
