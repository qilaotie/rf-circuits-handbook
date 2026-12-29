// 第 9 章：调幅、检波与混频干扰
(function () {
  const ch9Pages = [
    {
      id: "p09-01",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "intro",
      typeLabel: "章首导读",
      title: "9.1 AM、DSB、SSB 三种调幅怎么选？为什么广播电台宁可浪费三分之二功率也要留着载波？",
      question: "把调制信号装进高频载波的振幅里，明明信息全在边带里、载波本身不携带任何信息，为什么普通中波 AM 广播还要把至少 2/3 的发射功率白白花在载波上？",
      body: `
        <div class="sec-block">
          <h3>三种调幅体制一眼对比（单音调制 <span class="m">u<sub>Ω</sub> = U<sub>Ωm</sub> cos Ωt</span>）</h3>
          <table class="rf-table">
            <thead><tr><th>体制</th><th>时域表达式</th><th>带宽</th><th>发射功率效率</th><th>解调方式</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>普通调幅 AM</strong></td>
                <td><span class="m">U<sub>cm</sub>(1 + m<sub>a</sub> cos Ωt) cos ω<sub>c</sub>t</span></td>
                <td><span class="m">2F</span></td>
                <td>载波占 <span class="m">1</span>，双边带仅占 <span class="m">m<sub>a</sub>²/2</span>；即使满调幅 <span class="m">m<sub>a</sub>=1</span>，有用边带效率也仅 <strong>33.3%</strong></td>
                <td><strong>极简包络检波</strong>（一颗二极管+RC），收音机极便宜！</td>
              </tr>
              <tr>
                <td><strong>抑制载波双边带 DSB</strong></td>
                <td><span class="m">k U<sub>Ωm</sub> cos Ωt · cos ω<sub>c</sub>t</span></td>
                <td><span class="m">2F</span></td>
                <td>100% 功率全在边带（无载波浪费）</td>
                <td>过零点反相，<strong>必须同步检波</strong>（需恢复同频同相本振）</td>
              </tr>
              <tr>
                <td><strong>单边带 SSB</strong></td>
                <td>仅保留上边带 <span class="m">ω<sub>c</sub>+Ω</span> 或下边带 <span class="m">ω<sub>c</sub>−Ω</span></td>
                <td><strong><span class="m">F</span></strong>（省一半频谱！）</td>
                <td>100% 功率全在单边带</td>
                <td><strong>必须同步检波</strong>，且发射端需陡峭边带滤波器或移相法</td>
              </tr>
            </tbody>
          </table>
          <p><strong>答案揭晓</strong>：广播系统是“一台发射机配几千万台收音机”。AM 故意在发射端多花点电费保住载波（保证 <span class="m">m<sub>a</sub> ≤ 1</span> 不发生包络相交），换来几千万台收音机只需用一颗二极管就能解调！而点对点短波/军用通信更看重功率和频谱，因此采用 SSB。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">一笔发射功率账单：100 W 载波的 AM 电台，真正用来传语音的功率有多少？</div>
          <p style="margin:0;">AM 总发射功率 <span class="m">P<sub>总</sub> = P<sub>c</sub> (1 + m<sub>a</sub>²/2)</span>，设载波功率 <span class="m">P<sub>c</sub> = 100 W</span>：<br/>
          • <strong>满调幅（<span class="m">m<sub>a</sub> = 1.0</span>）</strong>：总功率 <strong>150 W</strong>，其中载波白占 100 W，上、下边带各仅 25 W（有用边带只占 33.3%）；<br/>
          • <strong>正常说话音量（<span class="m">m<sub>a</sub> = 0.3</span>）</strong>：总功率 <strong>104.5 W</strong>，上下边带加起来只有 <strong>4.5 W</strong>（95.7% 的电费都烧在不含信息的载波上了！）。<br/>
          这就是为什么远距离短波通信和舰船电台拼命省电改用 <strong>SSB（100% 功率全在单边带）</strong>。</p>
        </div>
      `,
      source: "第 9 章调幅体制 · 对应《高频电子线路》第 9–10 讲",
      nextId: "p09-01b"
    },
    {
      id: "p09-01b",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "concept",
      typeLabel: "讲义补全",
      title: "9.1B 高电平（集电极）调幅 vs 低电平（平衡/乘法器）调幅",
      question: "同样是把语音调制到载波振幅上，为什么大功率中波发射台爱用“丙类功放集电极调幅”，而现代通信机却爱用“低电平乘法器调幅 + 线性功放”？",
      body: `
        <div class="sec-block">
          <h3>两种调幅实现路径的鲜明对比</h3>
          <table class="rf-table">
            <thead><tr><th>类型</th><th>典型电路</th><th>工作原理与状态要求</th><th>优缺点</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>高电平调幅</strong></td>
                <td><strong>集电极调幅</strong>（或基极调幅）</td>
                <td>把音频信号串联进丙类功放的集电极电源 <span class="m">V<sub>CC</sub></span> 中，利用<strong>过压状态</strong>下 <span class="m">U<sub>cm</sub> ≈ V<sub>CC</sub></span> 的线性调制特性直接调幅（基极调幅则利用欠压状态）</td>
                <td>末级本身就是高效丙类功放，<strong>整机效率高</strong>；但需要大功率音频调制放大器（且不能产生 DSB/SSB）。</td>
              </tr>
              <tr>
                <td><strong>低电平调幅</strong></td>
                <td>二极管平衡/环形、模拟乘法器</td>
                <td>在小功率级用乘法器直接生成 AM、DSB 或 SSB（加边带滤波器），再送入后续<strong>线性甲/甲乙类功放</strong>放大</td>
                <td>容易做成 DSB/SSB、调制线性度极好；但后级必须用线性功放，不能用丙类功放（否则把振幅包络全削毁！）。</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      source: "第 9 章讲义补全 · 对应第 10 讲高/低电平调幅电路",
      nextId: "p09-02"
    },
    {
      id: "p09-02",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "concept",
      typeLabel: "核心难点",
      title: "9.2 包络检波器的两种失真：对角线切割失真 vs 负峰切割失真",
      question: "包络检波器总共就一颗二极管、一个电阻 R、一个电容 C，为什么把 R、C 选大了会跟不上包络下降，把交直流负载选得差别太大又会把谷底削平？",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：对角线切割失真 -->
          <rect x="16" y="14" width="340" height="148" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="186" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">① 对角线失真（惰性失真）：RC 太大放不完电！</text>
          <!-- 真实包络 -->
          <path d="M 46 66 Q 116 42, 186 124 Q 256 144, 326 66" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
          <!-- RC 直线斜切 -->
          <path d="M 46 66 Q 82 54, 108 58 L 238 118 Q 282 110, 326 66" fill="none" stroke="#c2410c" stroke-width="2.6"/>
          <text x="186" y="80" text-anchor="middle" font-size="11" fill="#c2410c" font-weight="700">电容放电太慢，斜着切过包络</text>
          <text x="186" y="148" text-anchor="middle" font-size="11.5" fill="#115e59" font-weight="700">不失真条件：RC ≤ √(1 − m_a²) / (Ω_max · m_a)</text>

          <!-- 右：负峰切割失真 -->
          <rect x="382" y="14" width="340" height="148" rx="8" fill="#ffffff" stroke="#c2410c"/>
          <text x="552" y="34" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">② 负峰切割失真（底边失真）：交流负载 R_~ 太小！</text>
          <!-- 真实包络 -->
          <path d="M 412 66 Q 482 42, 552 126 Q 622 144, 692 66" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
          <!-- 谷底平切 -->
          <path d="M 412 66 Q 482 42, 514 106 L 598 106 Q 644 104, 692 66" fill="none" stroke="#c2410c" stroke-width="2.6"/>
          <text x="552" y="96" text-anchor="middle" font-size="11" fill="#c2410c" font-weight="700">谷底直流电流跌到 0 → 二极管截止削平</text>
          <text x="552" y="148" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">不失真条件：m_a ≤ R_~ / R_= （R_~ = R ∥ R_L）</text>
        </svg>
      `,
      diagramCaption: "图 9-1 包络检波两大失真一图分辨：左图是电容放电太慢（RC 过大），右图是耦合后级太重（R_~/R_= 太小）。",
      body: `
        <div class="sec-block">
          <h3>两条不失真条件背后的清晰物理因果</h3>
          <ul>
            <li><strong>不产生对角线失真（放得够快）</strong>：电容放电的最大下降斜率必须大于 AM 包络的最陡下降斜率，求导化简即得：
              <span class="m">R C ≤ √(1 − m<sub>a</sub>²) / (Ω<sub>max</sub> · m<sub>a</sub>)</span>（同时还要保证 <span class="m">RC ≫ 1/ω<sub>c</sub></span> 以滤除高频载波，两者一上一下夹出 RC 的合法取值范围）。</li>
            <li><strong>不产生负峰切割失真（管子在谷底不能关断）</strong>：检波器后面接隔直电容和下级输入电阻 <span class="m">R<sub>L</sub></span> 后，音频交流负载 <span class="m">R<sub>~</sub> = R ∥ R<sub>L</sub></span> 小于直流负载 <span class="m">R<sub>=</sub> = R</span>。在调幅波谷底，向负方向摆动的交流电流若超过直流偏置电流，总电流跌零、二极管截止削平！防止它只需保证：
              <strong><span class="m">m<sub>a</sub> ≤ R<sub>~</sub> / R<sub>=</sub></span></strong>。工程补救：把检波电阻拆成 <span class="m">R<sub>1</sub>+R<sub>2</sub></span> 分压输出，或增大下级输入电阻 <span class="m">R<sub>L</sub></span>。</li>
          </ul>
          <p><strong>输入电阻折算</strong>：大信号包络检波器从高频前端看进去的等效输入电阻约为 <strong><span class="m">R<sub>i</sub> ≈ R / 2</span></strong>（若考虑检波效率 <span class="m">η<sub>d</sub></span> 则为 <span class="m">R / (2η<sub>d</sub>)</span>），常作为前级中放谐振回路的负载电阻。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">为什么包络检波器的高频等效输入电阻正好是 R / 2？（功率守恒一步秒推）</div>
          <p style="margin:0;">把理想检波器当作无损耗的能量转换黑盒（检波效率 <span class="m">η<sub>d</sub> = 1</span>）：<br/>
          • <strong>输入端</strong>：高频正弦电压峰值 <span class="m">U<sub>im</sub></span> 灌入等效电阻 <span class="m">R<sub>i</sub></span> 的平均功率是 <span class="m">P<sub>i</sub> = U<sub>im</sub>² / (2 R<sub>i</sub>)</span>（峰值相量带 1/2！）；<br/>
          • <strong>输出端</strong>：电容充到了几乎等于峰值的直流电压 <span class="m">U<sub>o</sub> ≈ U<sub>im</sub></span>，负载电阻 <span class="m">R</span> 消耗的直流功率是 <span class="m">P<sub>o</sub> = U<sub>im</sub>² / R</span>（直流无 1/2！）；<br/>
          • 令 <span class="m">P<sub>i</sub> = P<sub>o</sub></span>：<span class="m">U<sub>im</sub>² / (2 R<sub>i</sub>) = U<sub>im</sub>² / R</span> → 立刻解出 <strong><span class="m">R<sub>i</sub> = R / 2</span></strong>！不用死背，功率守恒一行搞定。</p>
        </div>
      `,
      source: "第 9 章包络检波 · 对应《高频电子线路》第 11 讲",
      nextId: "p09-02b"
    },
    {
      id: "p09-02b",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "example",
      typeLabel: "典型例题",
      title: "9.2B 例题：大信号包络检波器防止对角线与负峰切割双失真的元件设计",
      question: "某中波 AM 收音机中频载波 f_c = 465 kHz，调制信号最高音频 F_max = 5 kHz，最大调幅系数 m_a = 0.6。采用二极管大信号包络检波器，已知检波负载电阻 R = 10 kΩ，通过隔直电容耦合到后级音频放大器（输入电阻 R_L = 20 kΩ）。① 检验是否会发生负峰切割失真？② 为不产生对角线切割失真且滤除高频载波，滤波电容 C 应取什么范围？③ 求该检波器的高频等效输入电阻 R_i。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>逐条校验包络检波三条硬指标：① 负峰切割看 <span class="m">m<sub>a</sub> ≤ R<sub>~</sub>/R<sub>=</sub></span>；② 对角线失真定 <span class="m">RC</span> 上限、滤高频载波定 <span class="m">RC</span> 下限；③ 高频输入电阻 <span class="m">R<sub>i</sub> ≈ R/2</span>。</p>
        </div>
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：检验负峰切割失真。</strong></p>
          <p>直流负载 <span class="m">R<sub>=</sub> = R = 10 kΩ</span>；音频交流负载 <span class="m">R<sub>~</sub> = R ∥ R<sub>L</sub> = (10 × 20)/(10 + 20) = 6.67 kΩ</span>。则允许最大调制度：</p>
          <div class="math-block">
            <span class="frac"><span class="num">R<sub>~</sub></span><span class="den">R<sub>=</sub></span></span> = <span class="frac"><span class="num">6.67</span><span class="den">10</span></span> = 0.667 ≥ m<sub>a</sub> (0.60) &nbsp;✓ <strong>不会产生负峰切割失真！</strong>
          </div>
          <p><strong>第二步：求电容 <span class="m">C</span> 的合法取值范围。</strong></p>
          <p>最高调制角频率 <span class="m">Ω<sub>max</sub> = 2π F<sub>max</sub> = 2π × 5000 ≈ 3.142×10<sup>4</sup> rad/s</span>。防对角线失真上限：</p>
          <div class="math-block">
            R C ≤ <span class="frac"><span class="num">√(1 − m<sub>a</sub>²)</span><span class="den">Ω<sub>max</sub> · m<sub>a</sub></span></span>
            = <span class="frac"><span class="num">√(1 − 0.36)</span><span class="den">3.142×10<sup>4</sup> × 0.6</span></span>
            = <span class="frac"><span class="num">0.8</span><span class="den">1.885×10<sup>4</sup></span></span> ≈ 42.4 μs
          </div>
          <p>除以 <span class="m">R = 10 kΩ</span>，得上限 <strong><span class="m">C ≤ 4240 pF</span></strong>。同时为充分滤除 465 kHz 载波，要求 <span class="m">RC ≫ 1/ω<sub>c</sub> ≈ 0.34 μs</span>（工程常取至少 10 倍，即 <span class="m">C ≥ 340 pF</span>）。综合可选 <strong><span class="m">C ≈ 1000～3300 pF</span></strong>。</p>
          <p><strong>第三步：求高频等效输入电阻 <span class="m">R<sub>i</sub></span>。</strong></p>
          <div class="math-block">
            R<sub>i</sub> ≈ <span class="frac"><span class="num">R</span><span class="den">2</span></span> = <strong>5 kΩ</strong>
          </div>
        </div>
        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">3</span>变式练习</div>
          <p>若该电台把调制度突然加大到 <span class="m">m<sub>a</sub> = 0.8</span>，此时会出现什么失真？把 <span class="m">R = 10 kΩ</span> 拆成 <span class="m">R<sub>1</sub></span> 和 <span class="m">R<sub>2</sub></span> 分压输出能解决吗？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              因为 <span class="m">0.8 &gt; 0.667</span>，会出现<strong>负峰切割失真</strong>（同时 <span class="m">RC</span> 上限也骤降到 23.9 μs）。把 <span class="m">R</span> 拆成顶部滤波电阻 <span class="m">R<sub>1</sub></span> 和下部耦合电阻 <span class="m">R<sub>2</sub></span>（从 <span class="m">R<sub>2</sub></span> 取输出），可显著提高 <span class="m">R<sub>~</sub>/R<sub>=</sub> = (R<sub>1</sub> + R<sub>2</sub>∥R<sub>L</sub>)/(R<sub>1</sub>+R<sub>2</sub>)</span>，从而消除负峰切割失真！
            </div>
          </div>
        </div>
      `,
      source: "第 9 章增补例题 · 补齐包络检波双失真完整设计计算",
      nextId: "p09-03"
    },
    {
      id: "p09-03",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "concept",
      typeLabel: "真题高频",
      title: "9.3 超外差接收机的混频干扰：镜频、中频与组合频率干扰",
      question: "超外差接收机把所有电台统一搬到固定中频 f_I（如 465 kHz 或 10.7 MHz），极大简化了选频。但为什么天线里明明有另一个毫不相干的强电台，混频后竟然也会精准掉进中频里？",
      diagram: `
        <svg viewBox="0 0 740 140" xmlns="http://www.w3.org/2000/svg">
          <line x1="50" y1="96" x2="690" y2="96" stroke="#64748b" stroke-width="1.5"/>
          <!-- 中频 f_I -->
          <line x1="120" y1="96" x2="120" y2="52" stroke="#94a3b8" stroke-width="3"/>
          <text x="120" y="114" text-anchor="middle" font-size="11.5" fill="#475569" font-weight="700">中频干扰 f_I</text>
          <!-- 有用信号 f_s -->
          <line x1="300" y1="96" x2="300" y2="34" stroke="#0f766e" stroke-width="4"/>
          <text x="300" y="114" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">有用信号 f_s</text>
          <!-- 本振 f_L = f_s + f_I -->
          <line x1="430" y1="96" x2="430" y2="26" stroke="#1e293b" stroke-width="2.5" stroke-dasharray="4,3"/>
          <text x="430" y="114" text-anchor="middle" font-size="12" fill="#1e293b" font-weight="700">本振 f_L（镜子）</text>
          <!-- 镜频干扰 f_n = f_s + 2f_I -->
          <line x1="560" y1="96" x2="560" y2="38" stroke="#c2410c" stroke-width="4"/>
          <text x="560" y="114" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">镜频干扰 f_n = f_s + 2f_I</text>

          <!-- 对称距离标注 -->
          <line x1="304" y1="62" x2="426" y2="62" stroke="#0f766e" stroke-width="1.6"/>
          <text x="365" y="56" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">相距 f_I</text>
          <line x1="434" y1="62" x2="556" y2="62" stroke="#c2410c" stroke-width="1.6"/>
          <text x="495" y="56" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">相距 f_I</text>
        </svg>
      `,
      diagramCaption: "图 9-2 超外差（高本振 f_L = f_s + f_I）的镜像对称关系：镜频干扰 f_n 与有用信号 f_s 关于本振 f_L 完全镜像对称！",
      body: `
        <div class="sec-block">
          <h3>四大混频干扰的产生条件与克星</h3>
          <table class="rf-table">
            <thead><tr><th>干扰类型</th><th>干扰频率条件（以高本振 <span class="m">f<sub>L</sub> = f<sub>s</sub> + f<sub>I</sub></span> 为例）</th><th>怎么克制？</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>① 中频干扰</strong></td>
                <td><span class="m">f<sub>n</sub> = f<sub>I</sub></span>（直接穿通混频器漏进中放）</td>
                <td>靠混频器<strong>前面的高频选频滤波器</strong>挡住，或加中频陷波器。</td>
              </tr>
              <tr>
                <td><strong>② 镜频干扰（最重要！）</strong></td>
                <td><span class="m">f<sub>n</sub> = f<sub>L</sub> + f<sub>I</sub> = <strong>f<sub>s</sub> + 2 f<sub>I</sub></strong></span><br/>（差频 <span class="m">f<sub>n</sub> − f<sub>L</sub> = f<sub>I</sub></span>，一旦进了混频器，中放完全分不出来！）</td>
                <td>必须在<strong>混频前的高放级</strong>滤除！提高中频 <span class="m">f<sub>I</sub></span> 可把镜频推得更远（但中放选频变难 → 催生二次变频或正交 I/Q 镜像抑制）。</td>
              </tr>
              <tr>
                <td><strong>③ 组合频率干扰</strong></td>
                <td><span class="m">|p f<sub>L</sub> ± q f<sub>n</sub>| = f<sub>I</sub></span>（<span class="m">p, q</span> 为正整数）</td>
                <td>减小非线性高次项、降低信号输入电平、提高前端选择性。</td>
              </tr>
              <tr>
                <td><strong>④ 副波道 / 哨叫干扰</strong></td>
                <td>有用信号自身高次谐波与本振谐波差出中频（如 <span class="m">f<sub>s</sub> ≈ (3/2)f<sub>I</sub></span>）</td>
                <td>合理规划中频频段避开强干扰点、采用双平衡混频器。</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="checkpoint-box">
          <strong>零中频接收机（直接变频 I/Q 架构）：</strong>干脆令 <span class="m">f<sub>L</sub> = f<sub>s</sub></span>（<span class="m">f<sub>I</sub> = 0</span>），彻底消灭镜频干扰！代价是上下边带会折叠在一起，因此必须用<strong>两路相位差 90° 的正交本振（I 路 <span class="m">cos</span>、Q 路 <span class="m">sin</span>）</strong>同时下变频，在基带靠复数运算区分正负频率；同时要注意解决直流偏移（DC offset）和偶次失真问题。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">高本振 vs 低本振的对称选择：为什么中波收音机一律选高本振？</div>
          <p style="margin:0;">中波广播范围是 <strong>535～1605 kHz</strong>，中频 <span class="m">f<sub>I</sub> = 465 kHz</span>：<br/>
          • <strong>若用高本振（<span class="m">f<sub>L</sub> = f<sub>s</sub> + 465</span>）</strong>：<span class="m">f<sub>L</sub></span> 范围是 <strong>1000～2070 kHz</strong>，频率覆盖比仅 <span class="m">2070/1000 = <strong>2.07 倍</strong></span>，可变电容很容易做到；<br/>
          • <strong>若用低本振（<span class="m">f<sub>L</sub> = f<sub>s</sub> − 465</span>）</strong>：<span class="m">f<sub>L</sub></span> 范围变成 <strong>70～1140 kHz</strong>，频率覆盖比高达 <strong>16.3 倍</strong>（电容要变化 <span class="m">16.3² = 265 倍</span>，物理上根本造不出来！）。这就是几乎所有传统收音机都选高本振的硬核工程原因。</p>
        </div>
      `,
      source: "第 9 章混频干扰 · 对应《高频电子线路》第 12 讲与 2020 真题第 7 题前置",
      nextId: "p09-03b"
    },
    {
      id: "p09-03b",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "example",
      typeLabel: "典型例题",
      title: "9.3B 例题：超外差接收机镜频、中频与二阶组合频率干扰排查",
      question: "某中波超外差收音机中频 f_I = 465 kHz，采用高本振（f_L = f_s + f_I）。当收听 f_s = 600 kHz 电台时：① 写出本振频率 f_L、中频干扰频率与镜频干扰频率；② 若附近有一个 832.5 kHz 的强电台，判断它会不会通过组合频率干扰（|p f_L − q f_n| = f_I）闯入中频？如何抑制？",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>代入计算与干扰排查</div>
          <p><strong>（1）本振、中频干扰与镜频干扰：</strong></p>
          <div class="math-block">
            f<sub>L</sub> = 600 + 465 = <strong>1065 kHz</strong>，
            &nbsp;&nbsp;
            中频干扰 = <strong>465 kHz</strong>，
            &nbsp;&nbsp;
            镜频干扰 f<sub>n</sub> = 600 + 2×465 = <strong>1530 kHz</strong>
          </div>
          <p><strong>（2）排查 832.5 kHz 强电台的组合频率干扰：</strong></p>
          <p>取 <span class="m">p = 1, q = 2</span> 试算：<span class="m">|2 f<sub>n</sub> − f<sub>L</sub>| = |2 × 832.5 − 1065| = |1665 − 1065| = 600 kHz ≠ 465 kHz</span>；再试 <span class="m">p = 2, q = 2</span>：<span class="m">2(1065 − 832.5) = 2 × 232.5 = <strong>465 kHz = f<sub>I</sub></strong></span>！</p>
          <p>结论：该 832.5 kHz 强电台恰好满足 <strong><span class="m">2 f<sub>L</sub> − 2 f<sub>n</sub> = f<sub>I</sub></span></strong>（即半中频寄生通道干扰 <span class="m">f<sub>n</sub> = f<sub>s</sub> + f<sub>I</sub>/2</span>），会产生严重的组合频率干扰！</p>
          <p><strong>抑制手段</strong>：① 提高混频器前端高放回路的选择性，提前把 832.5 kHz 压下去；② 改用<strong>双平衡（环形）混频器</strong>直接抵消偶次组合项 <span class="m">2f<sub>L</sub> − 2f<sub>n</sub></span>；③ 适当降低射频输入电平防止混频器进入强非线性区。</p>
        </div>
      `,
      source: "第 9 章增补例题 · 补齐组合频率（半中频）干扰排查",
      nextId: "p09-04"
    },
    {
      id: "p09-04",
      chapterId: "ch09",
      chapterNum: 9,
      chapterTitle: "第 9 章 调幅、检波与混频干扰",
      type: "recon",
      typeLabel: "章末重建",
      title: "9.4 从基础机制重建第 9 章",
      question: "调幅、检波、混频三者看似独立，其实全是频率轴上的左右平移。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>AM 带宽 <span class="m">2F</span>（留载波用包络检波），SSB 带宽 <span class="m">F</span>（须同步检波）。</li>
              <li>包络检波双条件：<span class="m">RC ≤ √(1−m<sub>a</sub>²)/(Ω<sub>max</sub>m<sub>a</sub>)</span>；<span class="m">m<sub>a</sub> ≤ R<sub>~</sub>/R<sub>=</sub></span>。</li>
              <li>高本振镜频 <span class="m">f<sub>n</sub> = f<sub>s</sub> + 2f<sub>I</sub></span>，只能在<strong>混频前</strong>滤除。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>看清题目是<strong>高本振</strong>（<span class="m">f<sub>L</sub>=f<sub>s</sub>+f<sub>I</sub></span>，镜频 <span class="m">f<sub>s</sub>+2f<sub>I</sub></span>）还是<strong>低本振</strong>（<span class="m">f<sub>L</sub>=f<sub>s</sub>−f<sub>I</sub></span>，镜频 <span class="m">f<sub>s</sub>−2f<sub>I</sub></span>）！</li>
              <li>负峰切割失真是因为交直流负载不等（<span class="m">R<sub>~</sub> &lt; R<sub>=</sub></span>），不是因为 RC 太大。</li>
            </ul>
          </div>
        </div>
      `,
      source: "第 9 章重建 · 进入第 10 章：调频、调相与鉴频",
      nextId: "p10-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch9Pages);
})();
