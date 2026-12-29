// 第 7 章：振荡器与石英晶体稳频
(function () {
  const ch7Pages = [
    {
      id: "p07-01",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "intro",
      typeLabel: "章首导读",
      title: "7.1 没有外部信号输入，正弦波是怎么“无中生有”并且稳住不炸的？",
      question: "第 6 章我们拼命防止放大器自激；第 7 章我们要反过来利用正反馈，造一台只吃直流电、就能稳定吐出精准正弦载波的振荡器。它怎么启动，又怎么刚好停在固定幅度？",
      body: `
        <div class="sec-block">
          <h3>自激振荡的三幕剧：起振 → 平衡 → 稳定</h3>
          <p>设开环环路增益为 <span class="m">T(jω) = A(jω) F(jω)</span>（放大倍数乘反馈系数）：</p>
          <ol>
            <li><strong>起振条件（上电瞬间）</strong>：电路里永远存在热噪声（第 5 章！）。只要在目标频率 <span class="m">ω<sub>0</sub></span> 上满足 <strong>相位正反馈 <span class="m">φ<sub>T</sub> = 2nπ</span></strong> 且 <strong>幅度 <span class="m">|T(jω<sub>0</sub>)| &gt; 1</span></strong>，微弱噪声每转一圈就被放大一次，振幅像滚雪球一样长大！</li>
            <li><strong>平衡条件（稳态工作）</strong>：振幅长大后，晶体管进入非线性区，平均跨导 <span class="m">g<sub>m</sub></span> 自动下降，直到 <strong><span class="m">|T(jω<sub>0</sub>)| = 1</span> 且 <span class="m">φ<sub>T</sub> = 2nπ</span></strong>，振幅不再增长也不衰减，维持等幅正弦波。</li>
            <li><strong>稳定条件（抗扰动）</strong>：振幅稍大时环路增益必须自动变小（<span class="m">∂|T|/∂U &lt; 0</span>）；频率稍偏高时相移必须变负（<span class="m">∂φ<sub>T</sub>/∂ω &lt; 0</span>），把系统拉回平衡点！</li>
          </ol>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">数字直觉：1 μV 热噪声如何“滚雪球”又自动“踩刹车”？</div>
          <p style="margin:0;">上电瞬间，电阻热噪声在谐振频率上提供 <strong>1 μV</strong> 种子信号。假设小信号环路增益 <span class="m">|T| = 1.5</span>：<br/>
          • 绕环路 <strong>10 圈</strong>：<span class="m">1 μV × 1.5<sup>10</sup> ≈ 58 μV</span>；绕 <strong>35 圈</strong>：暴涨到 <strong>1.46 V</strong>！（在 10 MHz 下 35 个周期只花了 <strong>3.5 微秒</strong>！）<br/>
          • 振幅冲到 1.5 V 后，晶体管逼近截止/饱和区，平均放大倍数自动掉回 <strong><span class="m">|T| = 1.000</span></strong>，滚雪球瞬间停住，此后就永远稳定输出等幅正弦波！既不需要外部输入，也不会无限放大烧毁。</p>
        </div>
      `,
      source: "第 7 章导读 · 对应《高频电子线路》第 5 章振荡器原理",
      nextId: "p07-02"
    },
    {
      id: "p07-02",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "concept",
      typeLabel: "核心法则",
      title: "7.2 三点式振荡器的“射同余异”法则，到底是从哪推出来的？",
      question: "每本教材都在背“射同余异”（或“射同基反”），它到底是人为口诀，还是由相位平衡条件严格推导出来的必然结果？",
      diagram: `
        <svg viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：通用三点式拓扑 -->
          <rect x="16" y="14" width="320" height="156" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="176" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">三点式通用交流等效拓扑</text>
          <!-- 晶体管圆圈 -->
          <circle cx="114" cy="94" r="24" fill="#edf7f5" stroke="#0f766e" stroke-width="1.8"/>
          <text x="114" y="99" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">BJT</text>
          <!-- 三个引脚到三个电抗 X1(be), X2(ce), X3(cb) -->
          <line x1="114" y1="70" x2="114" y2="52" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="114" y1="52" x2="278" y2="52" stroke="#1e293b" stroke-width="1.8"/>
          <text x="128" y="64" font-size="11" fill="#0f766e" font-weight="700">c</text>

          <line x1="90" y1="94" x2="54" y2="94" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="54" y1="94" x2="54" y2="148" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="54" y1="148" x2="218" y2="148" stroke="#1e293b" stroke-width="1.8"/>
          <text x="72" y="88" font-size="11" fill="#0f766e" font-weight="700">b</text>

          <line x1="114" y1="118" x2="114" y2="132" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="114" y1="132" x2="218" y2="132" stroke="#1e293b" stroke-width="1.8"/>
          <text x="128" y="128" font-size="11" fill="#c2410c" font-weight="700">e（公共节点）</text>

          <!-- X2 (c-e) -->
          <rect x="206" y="72" width="24" height="40" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <line x1="218" y1="52" x2="218" y2="72" stroke="#1e293b" stroke-width="1.6"/>
          <line x1="218" y1="112" x2="218" y2="132" stroke="#1e293b" stroke-width="1.6"/>
          <text x="190" y="96" font-size="11" fill="#0f766e" font-weight="700">X₂</text>

          <!-- X1 (b-e) -->
          <rect x="148" y="138" width="38" height="20" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="167" y="152" text-anchor="middle" font-size="11" fill="#0f766e" font-weight="700">X₁</text>
          <line x1="218" y1="132" x2="218" y2="148" stroke="#1e293b" stroke-width="1.6"/>

          <!-- X3 (c-b) -->
          <rect x="266" y="82" width="24" height="40" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="278" y1="52" x2="278" y2="82" stroke="#1e293b" stroke-width="1.6"/>
          <line x1="278" y1="122" x2="278" y2="148" stroke="#1e293b" stroke-width="1.6"/>
          <line x1="218" y1="148" x2="278" y2="148" stroke="#1e293b" stroke-width="1.6"/>
          <text x="304" y="106" font-size="11" fill="#c2410c" font-weight="700">X₃</text>

          <!-- 右：两种经典电路 -->
          <rect x="354" y="14" width="370" height="156" rx="8" fill="#fafcfb" stroke="#dce6e3"/>
          <text x="539" y="36" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">谐振条件 X₁ + X₂ + X₃ = 0 + 正反馈要求</text>
          <rect x="372" y="50" width="334" height="48" rx="6" fill="#edf7f5"/>
          <text x="384" y="70" font-size="12" fill="#0f766e" font-weight="700">① 电容三点式（考毕兹 Colpitts）</text>
          <text x="384" y="88" font-size="11.5" fill="#1e293b">X₁(be)、X₂(ce) 均为电容，X₃(cb) 为电感 → 高次谐波滤除好，波形纯</text>

          <rect x="372" y="108" width="334" height="48" rx="6" fill="#fff6f1"/>
          <text x="384" y="128" font-size="12" fill="#c2410c" font-weight="700">② 电感三点式（哈特莱 Hartley）</text>
          <text x="384" y="146" font-size="11.5" fill="#7c2d12">X₁(be)、X₂(ce) 均为电感，X₃(cb) 为电容 → 易起振、调频方便但波形略差</text>
        </svg>
      `,
      diagramCaption: "图 7-1 三点式振荡器交流通路与“射同余异”本质：X₁、X₂ 同性质，X₃ 异性质。",
      body: `
        <div class="sec-block">
          <h3>两步严格推导“射同余异”</h3>
          <p>设 <span class="m">X<sub>1</sub></span> 接在发射极–基极间（<span class="m">b-e</span>），<span class="m">X<sub>2</sub></span> 接在集电极–发射极间（<span class="m">c-e</span>），<span class="m">X<sub>3</sub></span> 接在集电极–基极间（<span class="m">c-b</span>）。</p>
          <ol>
            <li><strong>回路谐振条件</strong>：三个纯电抗构成闭环谐振，必满足 <strong><span class="m">X<sub>1</sub> + X<sub>2</sub> + X<sub>3</sub> = 0</span></strong>（因此三者绝不可能全同号）。</li>
            <li><strong>相位正反馈条件</strong>：共射管本身反相 180°，因此反馈网络从 <span class="m">c-e</span> 到 <span class="m">b-e</span> 也必须再反相 180°！从图 7-1 看，流过 <span class="m">X<sub>1</sub></span> 和 <span class="m">X<sub>2</sub></span> 的谐振环流方向相反（以 <span class="m">e</span> 为公共参考点，一进一出），所以只要 <strong><span class="m">X<sub>1</sub></span> 与 <span class="m">X<sub>2</sub></span> 性质相同</strong>（同为电容或同为电感），电压 <span class="m">U<sub>be</sub></span> 与 <span class="m">U<sub>ce</sub></span> 就天然反相 180°！再结合 <span class="m">X<sub>1</sub>+X<sub>2</sub>+X<sub>3</sub>=0</span>，剩下的 <strong><span class="m">X<sub>3</sub></span> 必然与它们性质相反</strong>！</li>
          </ol>
          <p>这就是<strong>“射同余异”</strong>（与发射极 e 相连的两个电抗同性质，另一个电抗异性质）的完整物理来源！做交流通路判别题时，<strong>第一步永远是画交流等效电路</strong>（电源、旁路/耦合大电容全视为交流短路，RFC 视为交流开路），再检查 <span class="m">be、ce、cb</span> 三个电抗性质即可秒判！</p>
        </div>

        <div class="sec-block">
          <h3>电容三点式 vs 电感三点式：完全对偶对比</h3>
          <table class="rf-table">
            <thead><tr><th>对比维度</th><th>电容三点式（考毕兹 Colpitts）</th><th>电感三点式（哈特莱 Hartley）</th></tr></thead>
            <tbody>
              <tr><td><strong>发射极两支路 <span class="m">X<sub>1</sub>, X<sub>2</sub></span></strong></td><td>两只电容 <span class="m">C<sub>1</sub>, C<sub>2</sub></span></td><td>两段电感 <span class="m">L<sub>1</sub>, L<sub>2</sub></span>（常带互感 <span class="m">M</span>）</td></tr>
              <tr><td><strong>集-基支路 <span class="m">X<sub>3</sub></span></strong></td><td>电感 <span class="m">L</span></td><td>电容 <span class="m">C</span></td></tr>
              <tr><td><strong>反馈系数 <span class="m">F = U<sub>be</sub>/U<sub>ce</sub></span></strong></td><td><span class="m">C<sub>2</sub> / C<sub>1</sub></span>（与电容反比）</td><td><span class="m">(L<sub>1</sub>+M) / (L<sub>2</sub>+M)</span>（与电感正比）</td></tr>
              <tr><td><strong>输出波形纯度</strong></td><td><strong>好</strong>（电容对高次谐波容抗小，相当于旁路滤除）</td><td>较差（电感对高次谐波感抗大，反馈强）</td></tr>
              <tr><td><strong>调频方便性</strong></td><td>改变单电容会同时改反馈比</td><td><strong>好</strong>（调 <span class="m">C</span> 不影响反馈系数）</td></tr>
            </tbody>
          </table>
          <p style="font-size:13px;color:#64748b;">（以上采用忽略晶体管内部相移的理想低频/中频三端等效电抗模型。）</p>
        </div>
      `,
      source: "第 7 章核心推导 · 对应《高频电子线路》第 5 章三点式振荡器",
      nextId: "p07-02b"
    },
    {
      id: "p07-02b",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "example",
      typeLabel: "老师串讲重点",
      title: "7.2B 专项实战：三点式交流通路判别与“选频支路频段陷阱”",
      question: "考试给你一个完整的带偏置电阻、电源、大电容、RFC 以及局部 LC 并联/串联选频支路的振荡器电路图，怎么保证 100% 判对能不能起振，以及它属于哪种振荡器？",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>四步标准画图法（先化简，再判“射同余异”）</div>
          <ol>
            <li><strong>删直流、短大容</strong>：把直流电源 <span class="m">V<sub>CC</sub></span> 接地，把大耦合电容、大旁路电容画成<strong>短路导线</strong>，把高频扼流圈 RFC 画成<strong>开路</strong>。</li>
            <li><strong>找晶体管三极</strong>：在化简后的交流等效图里标清 <span class="m">b、e、c</span> 三个节点（注意：共基电路的 <span class="m">b</span> 接地，共集电路的 <span class="m">c</span> 接地，但“射同余异”对共射/共基/共集<strong>全部通用</strong>，永远只看与发射极 <span class="m">e</span> 相连的那两个支路！）。</li>
            <li><strong>若某支路本身是 LC 局部回路（老师重点提醒！）</strong>：一定要先算该局部回路的谐振频率 <span class="m">f<sub>局</sub></span>，再与工作频率 <span class="m">f<sub>0</sub></span> 比较来判定它此时等效成电感还是电容：
              <br/>• <strong>局部 LC 串联支路</strong>：<span class="m">f<sub>0</sub> &gt; f<sub>局</sub></span> 呈感性，<span class="m">f<sub>0</sub> &lt; f<sub>局</sub></span> 呈容性；
              <br/>• <strong>局部 LC 并联支路</strong>：<span class="m">f<sub>0</sub> &lt; f<sub>局</sub></span> 呈感性，<span class="m">f<sub>0</sub> &gt; f<sub>局</sub></span> 呈容性！</li>
            <li><strong>套“射同余异”</strong>：<span class="m">X<sub>be</sub></span> 与 <span class="m">X<sub>ce</sub></span> 同性质且与 <span class="m">X<sub>cb</sub></span> 异性质 → 能起振；否则不能起振！</li>
          </ol>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">2</span>快速自检（常见考题陷阱）</div>
          <p>若电路中 <span class="m">b-e</span> 间是电容 <span class="m">C<sub>1</sub></span>，<span class="m">c-e</span> 间是电容 <span class="m">C<sub>2</sub></span>，而 <span class="m">c-b</span> 间是一个谐振在 10 MHz 的 <strong>LC 并联回路</strong>。请问该电路可能在 8 MHz 起振，还是在 12 MHz 起振？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              <strong>只能在 8 MHz（低于 10 MHz）起振！</strong>因为 <span class="m">b-e</span> 和 <span class="m">c-e</span> 均为容性，按“射同余异”要求 <span class="m">c-b</span> 支路必须呈<strong>感性</strong>；而并联 LC 回路只在<strong>低于其谐振频率</strong>（<span class="m">f &lt; 10 MHz</span>）时才呈感性！
            </div>
          </div>
        </div>
      `,
      source: "第 7 章串讲强化 · 精准覆盖三点式交流通路与选频支路判别",
      nextId: "p07-03"
    },
    {
      id: "p07-03",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "concept",
      typeLabel: "稳频演进",
      title: "7.3 克拉泼、西勒与石英晶体振荡器：频率稳定度如何三级跳？",
      question: "电容三点式里，晶体管的结电容直接并联在 C₁、C₂ 两端，温度一变结电容漂移，振荡频率跟着跑。怎么把晶体管的影响隔离掉？",
      body: `
        <div class="sec-block">
          <h3>稳频的统一思路：让决定频率的主电容（或晶体）不受晶体管寄生电容摆布</h3>
          <table class="rf-table">
            <thead><tr><th>改进电路</th><th>改动方法</th><th>为什么更稳 &amp; 适用场景</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>克拉泼（Clapp）</strong></td>
                <td>在电容三点式的电感 <span class="m">L</span> 支路中<strong>串联一个小电容 <span class="m">C<sub>3</sub></span></strong>（<span class="m">C<sub>3</sub> ≪ C<sub>1</sub>, C<sub>2</sub></span>）</td>
                <td>总电容 <span class="m">C<sub>Σ</sub> ≈ C<sub>3</sub></span>，并联在 <span class="m">C<sub>1</sub>, C<sub>2</sub></span> 上的管子结电容几乎不影响 <span class="m">f<sub>0</sub></span>！缺点：调 <span class="m">C<sub>3</sub></span> 变频率时幅度起伏大，适合<strong>固定单频</strong>。</td>
              </tr>
              <tr>
                <td><strong>西勒（Seiler）</strong></td>
                <td>在克拉泼基础上，在电感 <span class="m">L</span> 两端<strong>再并联一个调谐电容 <span class="m">C<sub>4</sub></span></strong></td>
                <td>调 <span class="m">C<sub>4</sub></span> 改变频率时，<span class="m">C<sub>1</sub>, C<sub>2</sub>, C<sub>3</sub></span> 保持不变，振荡幅度平稳，适合<strong>波段可调频</strong>。</td>
              </tr>
              <tr>
                <td><strong>并联型晶体振荡器</strong></td>
                <td>把电容三点式的 <span class="m">L</span>（<span class="m">c-b</span> 支路）直接<strong>换成石英晶体</strong></td>
                <td>晶体仅在极窄区间 <span class="m">f<sub>s</sub> &lt; f &lt; f<sub>p</sub></span> 呈感性（第 4.8 节！），频率死死锁在 <span class="m">f<sub>s</sub>～f<sub>p</sub></span> 之间，稳定度达 <span class="m">10<sup>−6</sup></span>！</td>
              </tr>
              <tr>
                <td><strong>串联型晶体振荡器</strong></td>
                <td>把石英晶体串在正反馈支路里</td>
                <td>晶体仅在 <span class="m">f = f<sub>s</sub></span> 处呈最小纯阻（短路），允许正反馈通过，其他频率均被高电抗阻断。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="checkpoint-box">
          <strong>泛音晶体振荡器：</strong>石英晶片磨得太薄会碎，基频一般不超过 20–30 MHz。想直接振荡出 60 MHz 或 100 MHz，就利用晶体的<strong>奇次机械泛音（3 次、5 次）</strong>，并在外围加一个谐振在泛音频率的 LC 选频回路，把基频压死、只让泛音起振！
        </div>

        <div class="micro-box">
          <div class="micro-box-title">为什么克拉泼加一颗小电容 C₃，就能把晶体管结电容漂移压小 10 倍？</div>
          <p style="margin:0;">把三个串联电容的倒数写出来：<span class="m">1/C<sub>Σ</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> + 1/C<sub>3</sub></span>。<br/>
          设 <span class="m">C<sub>1</sub> = C<sub>2</sub> = 500 pF</span>，小电容 <span class="m">C<sub>3</sub> = 25 pF</span>。算一下每一项的“话语权”：<br/>
          • <span class="m">1/C<sub>1</sub> = 0.002</span>，<span class="m">1/C<sub>2</sub> = 0.002</span>，而 <span class="m">1/C<sub>3</sub> = <strong>0.040</strong></span>（占比高达 <strong>91%</strong>！）。<br/>
          因此即使温度升高让并联在 <span class="m">C<sub>1</sub></span> 上的晶体管结电容漂了 <strong>5 pF</strong>（使 <span class="m">C<sub>1</sub></span> 变 505 pF），总电容 <span class="m">C<sub>Σ</sub></span> 几乎纹丝不动（变化不到 <strong>0.05%</strong>）——这就是串联电容“小电容当家作主”的直觉原理！</p>
        </div>
      `,
      source: "第 7 章稳频演进 · 衔接第 4.8 节石英晶体特性",
      nextId: "p07-04"
    },
    {
      id: "p07-04",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "example",
      typeLabel: "真题级例题",
      title: "7.4 例题：克拉泼电路交流通路判别、振荡频率计算与晶体改造",
      question: "某克拉泼振荡器中，L = 1 μH，C₁ = 500 pF，C₂ = 500 pF，串联电容 C₃ = 25 pF。① 说明为何满足三点式振荡条件；② 计算振荡频率 f₀ 并说明反馈系数 F；③ 若把 L 与 C₃ 支路整体替换为一颗 f_s = 10.000 MHz、f_p = 10.020 MHz 的石英晶体，新电路属于哪类晶振？振荡频率在什么范围？（对标 2020 真题第 6 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>① 画交流通路：集电极–基极（<span class="m">c-b</span>）支路为 <span class="m">L</span> 与 <span class="m">C<sub>3</sub></span> 串联，要求在振荡频率下呈<strong>感性</strong>（<span class="m">ω<sub>0</sub>L &gt; 1/ω<sub>0</sub>C<sub>3</sub></span>）；<span class="m">b-e</span> 为 <span class="m">C<sub>1</sub></span>，<span class="m">c-e</span> 为 <span class="m">C<sub>2</sub></span>（均为容性），满足“射同余异”！② 三个电容串联求总电容 <span class="m">C<sub>Σ</sub></span> 再算 <span class="m">f<sub>0</sub></span>；③ 晶体替代电感支路即并联型晶振。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：求总串联电容 <span class="m">C<sub>Σ</sub></span> 与振荡频率 <span class="m">f<sub>0</sub></span>。</strong></p>
          <div class="math-block">
            <span class="frac"><span class="num">1</span><span class="den">C<sub>Σ</sub></span></span> = <span class="frac"><span class="num">1</span><span class="den">500</span></span> + <span class="frac"><span class="num">1</span><span class="den">500</span></span> + <span class="frac"><span class="num">1</span><span class="den">25</span></span> = <span class="frac"><span class="num">1 + 1 + 20</span><span class="den">500</span></span> = <span class="frac"><span class="num">22</span><span class="den">500</span></span> pF<sup>−1</sup>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            C<sub>Σ</sub> ≈ <strong>22.73 pF</strong>
          </div>
          <div class="math-block">
            f<sub>0</sub> = <span class="frac"><span class="num">1</span><span class="den">2π √(1×10<sup>−6</sup> × 22.73×10<sup>−12</sup>)</span></span> ≈ <strong>33.38 MHz</strong>
          </div>
          <p><strong>第二步：求电压反馈系数 <span class="m">F</span>。</strong></p>
          <div class="math-block">
            F = <span class="frac"><span class="num">U<sub>be</sub></span><span class="den">U<sub>ce</sub></span></span> = <span class="frac"><span class="num">1/(ωC<sub>1</sub>)</span><span class="den">1/(ωC<sub>2</sub>)</span></span> = <span class="frac"><span class="num">C<sub>2</sub></span><span class="den">C<sub>1</sub></span></span> = <span class="frac"><span class="num">500</span><span class="den">500</span></span> = <strong>1.0</strong>
          </div>
          <p><strong>第三步：换装石英晶体后的判断。</strong></p>
          <p>晶体位于 <span class="m">c-b</span> 支路（替代原等效电感），构成<strong>并联型石英晶体振荡器（皮尔斯 Pierce 晶振）</strong>。为满足“射同余异”，晶体必须呈感性，因此振荡频率严格落在 <strong>10.000 MHz &lt; f₀ &lt; 10.020 MHz</strong> 的极窄窗口内！</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <p>验算 <span class="m">c-b</span> 支路在 33.38 MHz 时是否确实呈感性：<span class="m">ω<sub>0</sub>L = 209.7 Ω</span>，<span class="m">1/(ω<sub>0</sub>C<sub>3</sub>) = 190.7 Ω</span>，净电抗 <span class="m">X<sub>3</sub> = +19.0 Ω &gt; 0</span>（感性），恰好与 <span class="m">C<sub>1</sub>、C<sub>2</sub></span> 串联总容抗 <span class="m">−19.0 Ω</span> 精确抵消！</p>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若晶体管结电容使 <span class="m">C<sub>1</sub></span> 漂移了 +5 pF（变成 505 pF），对比克拉泼电路与普通考毕兹电路（无 <span class="m">C<sub>3</sub></span>，只用 <span class="m">C<sub>1</sub>=C<sub>2</sub>=45.5 pF</span>），哪个频偏更小？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              <strong>克拉泼频偏小约 10 倍以上！</strong>因为 <span class="m">C<sub>1</sub> = 500 pF</span> 很大，+5 pF 仅占 1%，且在总倒数 <span class="m">1/C<sub>Σ</sub></span> 中权重只有 <span class="m">1/22</span>，最终总电容变化不到 0.05%；而普通考毕兹里 +5 pF 占 45.5 pF 的 11%，频偏大得多。
            </div>
          </div>
        </div>
      `,
      source: "第 7 章核心例题 · 对标 2020 真题第 6 题（克拉泼与晶振）",
      nextId: "p07-04b"
    },
    {
      id: "p07-04b",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "concept",
      typeLabel: "老师串讲重点",
      title: "7.4B 泛音晶体振荡器判频秘诀 + 频率“精度”与“稳定度”辨析",
      question: "老师考前专门强调：“给你画一颗 5 MHz 的晶体，难道电路就一定工作在 5 MHz 吗？不是！”另外，实测 100 MHz 信号却采出 100.002 MHz，这是精度问题还是稳定度问题？",
      body: `
        <div class="sec-block">
          <h3>① 泛音晶体振荡器：一眼看穿工作在基频还是 3 次 / 5 次泛音</h3>
          <p>标称基频为 <span class="m">f<sub>1</sub> = 5 MHz</span> 的石英晶片，同时存在 3 次泛音（约 15 MHz）、5 次泛音（约 25 MHz）等奇次机械谐振点。要让电路工作在 <strong>3 次泛音（15 MHz）</strong> 而不是 5 MHz 基频，工程上在三点式的某一条支路（通常是集电极 <span class="m">c-e</span> 支路）放一个<strong>并联 LC 选频回路</strong>，将其谐振频率 <span class="m">f<sub>LC</sub></span> 设在 <strong>基频与 3 次泛音之间（例如 10 MHz）</strong>：</p>
          <ul>
            <li>在 <strong>5 MHz（基频，低于 <span class="m">f<sub>LC</sub></span>）</strong>：并联 LC 回路呈<strong>感性</strong>，此时与晶体（感性）同号，破坏“射同余异” → <strong>基频被彻底扼杀，无法起振！</strong></li>
            <li>在 <strong>15 MHz（3 次泛音，高于 <span class="m">f<sub>LC</sub></span>）</strong>：并联 LC 回路呈<strong>容性</strong>，与 <span class="m">b-e</span> 电容同号、与晶体（感性）异号，正好满足“射同余异” → <strong>精准在 15 MHz 泛音起振！</strong></li>
          </ul>
          <p style="font-size:13px;color:#64748b;">（速记：并联 LC 选频回路的谐振频率 <span class="m">f<sub>LC</sub></span> 必须卡在 <strong><span class="m">f<sub>1</sub> &lt; f<sub>LC</sub> &lt; f<sub>3</sub></span></strong> 之间，才能做到“压基频、放三次泛音”！）</p>
        </div>

        <div class="sec-block">
          <h3>② 工程辨析：频率准确度（精度） vs 频率稳定度（老师科研案例）</h3>
          <ul>
            <li><strong>频率准确度（精度）</strong>：实际输出频率偏离标称值（如 100 MHz）有多远。你用自制板卡采标准信号源 100 MHz 却算出 100.002 MHz，是因为两块板子<strong>参考晶振不同源</strong>且绝对精度存在偏差（解决办法：共时钟同源，或定期计量校准）。</li>
            <li><strong>频率稳定度</strong>：在一段时间内（受温度、电源电压、老化影响），输出频率自己<strong>抖动漂移</strong>的程度。普通 LC 约 <span class="m">10<sup>−4</sup></span>，普通晶振约 <span class="m">10<sup>−6</sup></span>，恒温晶振/铷原子钟可达 <span class="m">10<sup>−9</sup>～10<sup>−12</sup></span>。</li>
          </ul>
        </div>
      `,
      source: "第 7 章串讲强化 · 覆盖泛音晶振机制与精度/稳定度工程辨析",
      nextId: "p07-05"
    },
    {
      id: "p07-05",
      chapterId: "ch07",
      chapterNum: 7,
      chapterTitle: "第 7 章 振荡器与石英晶体稳频",
      type: "recon",
      typeLabel: "章末重建",
      title: "7.5 从基础机制重建第 7 章",
      question: "整章振荡器只锚定两条铁律：环路正反馈（相位 2nπ，起振 |T|>1）与“射同余异”。",
      diagram: `
        <svg viewBox="0 0 740 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="16" y="48" width="154" height="60" rx="8" fill="#0f766e"/>
          <text x="93" y="72" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">自激三条件</text>
          <text x="93" y="92" text-anchor="middle" font-size="11" fill="#ccfbf1">起振 |T|&gt;1 · 平衡=1 · 稳定</text>

          <path d="M 170 68 C 202 68, 206 36, 238 36" fill="none" stroke="#0f766e" stroke-width="2"/>
          <rect x="242" y="14" width="478" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="481" y="33" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">画交流通路 → 查 X₁(be), X₂(ce) 同性质，X₃(cb) 异性质（射同余异）</text>
          <text x="481" y="49" text-anchor="middle" font-size="10.5" fill="#475569">电感三点式(哈特莱) vs 电容三点式(考毕兹)</text>

          <path d="M 170 90 C 202 90, 206 122, 238 122" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="242" y="100" width="478" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="481" y="119" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">稳频三级跳：克拉泼(串小 C₃) → 西勒(再并 C₄) → 石英晶体(锁死 f_s~f_p)</text>
          <text x="481" y="135" text-anchor="middle" font-size="10.5" fill="#7c2d12">并联晶振用晶体感性区，串联晶振用 f_s 短路特性</text>
        </svg>
      `,
      diagramCaption: "图 7-2 第 7 章双分支重建图：上支管判别电路能不能振，下支管怎么让频率稳如泰山。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>判别电路能不能振：先画<strong>交流通路</strong>，再查<strong>射同余异</strong>。</li>
              <li>并联晶振把晶体当电感（<span class="m">f<sub>s</sub> &lt; f &lt; f<sub>p</sub></span>）；串联晶振把晶体当短路（<span class="m">f = f<sub>s</sub></span>）。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>忘记把直流电源和耦合/旁路大电容视作交流短路，导致交流通路画错。</li>
              <li>考毕兹/克拉泼的反馈系数是 <span class="m">F = C<sub>2</sub>/C<sub>1</sub></span>（与容抗反比）。</li>
            </ul>
          </div>
        </div>
      `,
      source: "第 7 章重建 · 进入第 8 章：非线性器件与频谱搬移",
      nextId: "p08-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch7Pages);
})();
