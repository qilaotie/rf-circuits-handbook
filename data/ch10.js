// 第 10 章：调频、调相与鉴频
(function () {
  const ch10Pages = [
    {
      id: "p10-01",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "intro",
      typeLabel: "章首导读",
      title: "10.1 为什么 FM 调频广播抗干扰能力远胜 AM？瞬时频率和相位怎么互转？",
      question: "雷雨天的闪电噪声会把 AM 广播的振幅劈得噼啪作响。如果干脆把载波振幅锁死不变，把信息藏进波的疏密（频率或相位）里，会带来什么神奇变化？",
      body: `
        <div class="sec-block">
          <h3>FM 与 PM 的同源关系：频率是相位的导数，相位是频率的积分</h3>
          <p>恒幅调角波统一写成 <span class="m">u(t) = U<sub>cm</sub> cos[ ω<sub>c</sub> t + φ(t) ]</span>，其瞬时角频率为 <span class="m">ω(t) = ω<sub>c</sub> + dφ(t)/dt</span>。对单音调制信号 <span class="m">u<sub>Ω</sub>(t) = U<sub>Ωm</sub> cos(Ωt)</span>：</p>
          <table class="rf-table">
            <thead><tr><th>体制</th><th>瞬时相位偏移 <span class="m">φ(t)</span></th><th>调制指数（最大相偏）</th><th>最大频偏 <span class="m">Δf<sub>m</sub></span></th></tr></thead>
            <tbody>
              <tr>
                <td><strong>调相 PM</strong></td>
                <td><span class="m">m<sub>p</sub> cos(Ωt)</span>（正比于 <span class="m">u<sub>Ω</sub></span>）</td>
                <td><span class="m">m<sub>p</sub> = k<sub>p</sub> U<sub>Ωm</sub></span>（与调制频率 <span class="m">F</span> 无关）</td>
                <td><span class="m">Δf<sub>m</sub> = m<sub>p</sub> · F</span>（正比于 <span class="m">F</span>）</td>
              </tr>
              <tr>
                <td><strong>调频 FM</strong></td>
                <td><span class="m">m<sub>f</sub> sin(Ωt)</span>（正比于 <span class="m">∫u<sub>Ω</sub>dt</span>）</td>
                <td><strong><span class="m">m<sub>f</sub> = Δf<sub>m</sub> / F</span></strong>（反比于 <span class="m">F</span>）</td>
                <td><span class="m">Δf<sub>m</sub> = k<sub>f</sub> U<sub>Ωm</sub> / (2π)</span>（与 <span class="m">F</span> 无关）</td>
              </tr>
            </tbody>
          </table>
          <p><strong>抗噪本质</strong>：因为信息藏在过零点疏密里，接收端鉴频前可以先加一级<strong>限幅器</strong>，把叠加在振幅上的雷电脉冲噪声一刀切平！代价是需要更宽的射频带宽（用带宽换信噪比）。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">高频必考微型对质：把调制音频频率 F 从 1 kHz 翻倍到 2 kHz（振幅不变），FM 与 PM 谁变了？</div>
          <p style="margin:0;">假设原本 <span class="m">F = 1 kHz</span> 时，FM 和 PM 的最大频偏都是 <strong>10 kHz</strong>、调制指数都是 <strong>10</strong>。现在只把音频频率翻倍到 <strong>2 kHz</strong>：<br/>
          • <strong>FM（调频）</strong>：最大频偏 <span class="m">Δf<sub>m</sub></span> 只认音频振幅 → <strong>保持 10 kHz 不变</strong>；但 <span class="m">m<sub>f</sub> = Δf<sub>m</sub>/F</span> → <strong>减半为 5</strong>！<br/>
          • <strong>PM（调相）</strong>：最大相偏 <span class="m">m<sub>p</sub></span> 只认音频振幅 → <strong>保持 10 不变</strong>；但 <span class="m">Δf<sub>m</sub> = m<sub>p</sub>·F</span> → <strong>翻倍暴涨到 20 kHz</strong>！<br/>
          （这一组数字彻底杜绝 FM/PM 概念混淆；以上基于单音正弦理想调角模型。）</p>
        </div>
      `,
      source: "第 10 章导读 · 对应《高频电子线路》第 13–14 讲",
      nextId: "p10-02"
    },
    {
      id: "p10-02",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "concept",
      typeLabel: "核心推导",
      title: "10.2 贝塞尔边频谱与卡森（Carson）带宽公式（含原课件勘误）",
      question: "AM 只有一对边频，带宽固定 2F；为什么单音调频波居然会冒出无穷多对边频？工程上怎么截断出实用带宽？",
      body: `
        <div class="sec-block">
          <h3>贝塞尔展开：调角是非线性调制，能量分散到各阶边频</h3>
          <p>将 <span class="m">u<sub>FM</sub>(t) = U<sub>cm</sub> cos(ω<sub>c</sub>t + m<sub>f</sub> sin Ωt)</span> 按第一类贝塞尔函数 <span class="m">J<sub>n</sub>(m<sub>f</sub>)</span> 展开：</p>
          <div class="math-block">
            u<sub>FM</sub>(t) = U<sub>cm</sub> ∑<sub>n=−∞</sub><sup>+∞</sup> J<sub>n</sub>(m<sub>f</sub>) cos(ω<sub>c</sub> + nΩ)t
            <span class="eq-tag">(10-1)</span>
          </div>
          <p>记住三条极有用的物理性质：① <strong>总功率恒定</strong>（<span class="m">∑ J<sub>n</sub>²(m<sub>f</sub>) = 1</span>），调频绝不增加总发射功率，只是把载波功率搬到了边频上；② 当 <span class="m">m<sub>f</sub> = 2.405</span> 时，<span class="m">J<sub>0</sub>(2.405) = 0</span>，<strong>载波分量竟会完全消失</strong>（实验室常用“载波零点法”精确标定频偏！）；③ 工程上把振幅小于未调载波 <strong>1%（即 <span class="m">|J<sub>n</sub>(m<sub>f</sub>)| ≥ 0.01</span>）</strong> 以外的高阶边频忽略，由此得到万能的<strong>卡森（Carson）带宽公式</strong>：</p>
          <div class="math-block">
            B<sub>FM</sub> = 2 (m<sub>f</sub> + 1) F = <strong>2 (Δf<sub>m</sub> + F)</strong>
            <span class="eq-tag">(10-2)</span>
          </div>
          <p>两个极限检验：窄带调频（<span class="m">m<sub>f</sub> ≪ 1</span>）时 <span class="m">B<sub>FM</sub> ≈ 2F</span>（与 AM 相同）；宽带调频（<span class="m">m<sub>f</sub> ≫ 1</span>，如 88–108 MHz 广播 <span class="m">Δf<sub>m</sub>=75 kHz, F=15 kHz</span>）时 <span class="m">B<sub>FM</sub> = 2(75+15) = 180 kHz ≈ 2Δf<sub>m</sub></span>。</p>
        </div>

        <div class="warn-box">
          <strong>原课件印刷勘误提醒：</strong>原课件《高频电子线路-第 14 讲》第 10 页把有效边频判据误印为 <span class="m">|J<sub>n</sub>(m<sub>f</sub>)| ≥ 1</span>（贝塞尔函数幅值本身都不超过 1！），正确判据应为 <strong><span class="m">|J<sub>n</sub>(m<sub>f</sub>)| ≥ 0.01</span></strong>（即未调载波的 1%）。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">总功率守恒验证：m_f = 2.405 时载波完全消失，它的能量去哪了？</div>
          <p style="margin:0;">查贝塞尔表：在 <span class="m">m<sub>f</sub> = 2.405</span> 处，载波 <span class="m">J<sub>0</sub> = <strong>0.000</strong></span>，但各对边频幅度为 <span class="m">|J<sub>±1</sub>| = 0.519</span>、<span class="m">|J<sub>±2</sub>| = 0.432</span>、<span class="m">|J<sub>±3</sub>| = 0.200</span>、<span class="m">|J<sub>±4</sub>| = 0.065</span>……<br/>
          把它们的功率（平方和）全加起来：<span class="m">0² + 2×(0.519² + 0.432² + 0.200² + 0.065² + …) = <strong>1.000</strong></span>！<br/>
          调频波是<strong>恒幅波</strong>，不管怎么调制，总发射功率一瓦不多、一瓦不少，载波只是把自己的能量 100% 搬运到了各个边频上。</p>
        </div>
      `,
      source: "第 10 章核心推导 · 含原课件《第14讲》P10 勘误",
      nextId: "p10-03"
    },
    {
      id: "p10-03",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "lab",
      typeLabel: "交互实验室",
      title: "10.3 动手调一调：实时观察 FM 贝塞尔边频谱与载波零点",
      question: "拖动调频指数 m_f 从 0.2 一路拉到 5.0，亲眼看看边频如何向外扩散、总功率如何守恒，以及在 m_f ≈ 2.40 处载波如何神奇消失！",
      isLab: true,
      labType: "fmBessel",
      body: `
        <div class="lab-panel" id="fm-lab">
          <div class="lab-canvas-wrap" style="margin-bottom:12px;">
            <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">单音 FM 归一化幅度谱 |J_n(m_f)|（青色：卡森带宽内有效边频；橘色：载波 J₀）</div>
            <canvas id="canvas-fm" width="720" height="245"></canvas>
          </div>
          <div class="lab-controls" id="fm-controls"></div>
          <div class="lab-readout" id="fm-readout"></div>
        </div>
      `,
      source: "第 10 章交互实验室 · 实时级数计算贝塞尔函数 J_n(m_f)",
      nextId: "p10-04"
    },
    {
      id: "p10-04",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "concept",
      typeLabel: "发射与解调",
      title: "10.4 倍频混频链（间接调频扩展频偏）与鉴频器工作原理",
      question: "晶体稳频的间接调频器最大频偏只有几十 Hz，怎么变成 75 kHz 的宽带广播 FM？接收端又怎么把“频率变化”变回“电压变化”？",
      body: `
        <div class="sec-block">
          <h3>倍频器 vs 混频器对载频和频偏的不同脾气（考试大题核心！）</h3>
          <table class="rf-table">
            <thead><tr><th>功能模块</th><th>中心载频 <span class="m">f<sub>c</sub></span> 怎么变？</th><th>最大频偏 <span class="m">Δf<sub>m</sub></span> 怎么变？</th><th>调制频率 <span class="m">F</span> 变不变？</th></tr></thead>
            <tbody>
              <tr>
                <td><strong><span class="m">N</span> 倍频器</strong></td>
                <td>乘以 <span class="m">N</span>：<span class="m">f<sub>c</sub>' = N f<sub>c</sub></span></td>
                <td><strong>同步乘以 <span class="m">N</span>：<span class="m">Δf<sub>m</sub>' = N Δf<sub>m</sub></span></strong>（<span class="m">m<sub>f</sub></span> 也乘 <span class="m">N</span>！）</td>
                <td><strong>不变！</strong></td>
              </tr>
              <tr>
                <td><strong>混频器（加本振 <span class="m">f<sub>L</sub></span>）</strong></td>
                <td>平移：<span class="m">f<sub>c</sub>' = |f<sub>c</sub> ± f<sub>L</sub>|</span></td>
                <td><strong>绝对不变：<span class="m">Δf<sub>m</sub>' = Δf<sub>m</sub></span></strong>（本振固定不调制）</td>
                <td><strong>不变！</strong></td>
              </tr>
            </tbody>
          </table>
          <p><strong>阿姆斯特朗间接调频的绝妙配合</strong>：先用几级倍频把微小的 <span class="m">Δf<sub>m</sub></span> 猛放大到目标值，但这会把载频 <span class="m">f<sub>c</sub></span> 顶得太高——于是中间插一级<strong>下混频器</strong>把载频拽下来，而<strong>已放大的频偏 <span class="m">Δf<sub>m</sub></span> 毫发无损</strong>，接着再继续倍频！</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">一行相位公式看穿：为什么倍频改频偏，而混频绝不改频偏？</div>
          <p style="margin:0;">输入调频波瞬时相位为 <span class="m">Φ(t) = ω<sub>c</sub>t + m<sub>f</sub> sin(Ωt)</span>：<br/>
          • <strong>经过 <span class="m">N</span> 倍频器</strong>：整个相位被整体乘以 <span class="m">N</span> → <span class="m">N·Φ(t) = (Nω<sub>c</sub>)t + (N m<sub>f</sub>) sin(Ωt)</span>，求导得载频和频偏<strong>双双乘 <span class="m">N</span></strong>；<br/>
          • <strong>经过固定本振混频器</strong>：只把相位减去 <span class="m">ω<sub>L</sub>t</span> → <span class="m">(ω<sub>c</sub> − ω<sub>L</sub>)t + m<sub>f</sub> sin(Ωt)</span>，调制项 <span class="m">m<sub>f</sub> sin(Ωt)</span> 纹丝不动，所以频偏<strong>绝对不变</strong>！</p>
        </div>

        <div class="sec-block">
          <h3>鉴频器的唯一套路：先 FM → AM（或 PM），再检波</h3>
          <ul>
            <li><strong>斜率鉴频器</strong>：利用失谐谐振回路的倾斜幅频特性，把频率变化转成振幅变化，再包络检波（单失谐线性差 → 改双失谐平衡斜率鉴频）。</li>
            <li><strong>相位鉴频器（互感耦合 / 乘积鉴频）</strong>：利用谐振回路在 <span class="m">f<sub>0</sub></span> 附近的线性相频特性（偏频产生相移 <span class="m">Δφ ∝ Δf</span>），再用二极管或乘法器鉴相输出音频电压！<strong>比例鉴频器</strong>自带限幅作用，在传统 FM 收音机中极其经典。</li>
          </ul>
        </div>
      `,
      source: "第 10 章发射与解调 · 对应《高频电子线路》第 14–15 讲",
      nextId: "p10-04b"
    },
    {
      id: "p10-04b",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "concept",
      typeLabel: "讲义补全",
      title: "10.4B 变容二极管直接调频 vs 阿姆斯特朗间接调频电路",
      question: "同样要产生宽带调频波，用一颗变容二极管直接改变振荡器频率（直接调频）和先调相再倍频（间接调频），各自有什么绝活和软肋？",
      body: `
        <div class="sec-block">
          <h3>两种调频发射方案全面对比</h3>
          <table class="rf-table">
            <thead><tr><th>方案</th><th>核心器件与工作原理</th><th>最大优点</th><th>主要缺点与补救</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>直接调频（变容二极管）</strong></td>
                <td>把反偏变容二极管（结电容 <span class="m">C<sub>j</sub> ∝ (V<sub>0</sub>+u<sub>R</sub>)<sup>−γ</sup></span>，当 <span class="m">γ = 2</span> 超突变结时频率与电压严格线性！）并入 LC 振荡器谐振回路，用音频电压直接改变振荡频率</td>
                <td>电路极其简单，<strong>一次就能获得很大频偏</strong></td>
                <td>振荡器本身不能直接锁死在晶振上，<strong>中心频率稳定度较低</strong> → 必须外加 <strong>AFC 或 PLL 稳频环路</strong>（第 11 章！）。</td>
              </tr>
              <tr>
                <td><strong>间接调频（阿姆斯特朗法）</strong></td>
                <td>先把音频积分，再对高稳定度<strong>晶体振荡器</strong>的输出做窄带调相（最大相偏 <span class="m">m<sub>f</sub> ≤ 0.5 rad</span>），最后经多级<strong>倍频 + 混频链</strong>把频偏放大到 75 kHz</td>
                <td>中心载频由石英晶体直接决定，<strong>频率稳定度极高</strong></td>
                <td>需要大量倍频器与混频器，电路复杂、杂散多。</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      source: "第 10 章讲义补全 · 对应第 14 讲直接/间接调频电路",
      nextId: "p10-04c"
    },
    {
      id: "p10-04c",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "concept",
      typeLabel: "老师串讲重点",
      title: "10.4C 鉴频器（S 曲线）与鉴相器的核心对比",
      question: "老师考前专门叮嘱：“鉴频器和鉴相器一定要对比着搞清楚，因为后面锁相环里立刻要用到鉴相器！”它们的结构和输出曲线有什么共性与区别？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：鉴频 S 曲线 -->
          <rect x="16" y="14" width="340" height="138" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="186" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">鉴频特性曲线（S 型曲线）：u_o(Δf)</text>
          <line x1="48" y1="88" x2="324" y2="88" stroke="#94a3b8" stroke-width="1.3"/>
          <line x1="186" y1="44" x2="186" y2="136" stroke="#94a3b8" stroke-width="1.3"/>
          <!-- S 曲线 -->
          <path d="M 56 96 C 90 100, 118 130, 140 124 C 162 118, 174 100, 186 88 C 198 76, 210 58, 232 52 C 254 46, 282 76, 316 80" fill="none" stroke="#0f766e" stroke-width="2.6"/>
          <circle cx="186" cy="88" r="3.5" fill="#c2410c"/>
          <text x="194" y="102" font-size="11" fill="#c2410c" font-weight="700">f₀ (u_o=0)</text>
          <text x="186" y="144" text-anchor="middle" font-size="11" fill="#475569">中间直线段斜率 K_f = du_o / df（鉴频灵敏度）</text>

          <!-- 右：鉴频 vs 鉴相模块对比 -->
          <rect x="374" y="14" width="350" height="138" rx="8" fill="#fafcfb" stroke="#dce6e3"/>
          <text x="549" y="36" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">相位鉴频器 = 频相变换网络 + 鉴相器</text>
          <rect x="392" y="50" width="314" height="40" rx="6" fill="#edf7f5"/>
          <text x="404" y="68" font-size="11.5" fill="#0f766e" font-weight="700">① 鉴相器 PD（乘积型 / 二极管平衡型）</text>
          <text x="404" y="84" font-size="11" fill="#1e293b">输入两路同频信号，直接输出 u_o = K_d · sin(Δφ)（或 cos）</text>
          <rect x="392" y="98" width="314" height="44" rx="6" fill="#fff6f1"/>
          <text x="404" y="116" font-size="11.5" fill="#c2410c" font-weight="700">② 相位鉴频 / 比例鉴频</text>
          <text x="404" y="132" font-size="11" fill="#7c2d12">先用双调谐耦合回路把 Δf 变成 90°+Δφ，再送入鉴相器！</text>
        </svg>
      `,
      diagramCaption: "图 10-1 鉴频 S 曲线与相位鉴频本质：记住“比例鉴频器”通过大电容稳压自带限幅功能，无需前级限幅器。",
      body: `
        <div class="sec-block">
          <h3>三种经典鉴频器一句话抓住区别</h3>
          <ul>
            <li><strong>双失谐斜率鉴频器</strong>：两个分别失谐在 <span class="m">f<sub>0</sub>+Δf</span> 和 <span class="m">f<sub>0</sub>−Δf</span> 的回路各接一个包络检波器再相减，拼出对称 S 曲线。</li>
            <li><strong>互感耦合相位鉴频器</strong>：初级与次级均调谐在 <span class="m">f<sub>0</sub></span>，谐振时次级电压与初级正好相差 90°，频率偏离 <span class="m">Δf</span> 时附加相移 <span class="m">Δφ ∝ Δf</span>，由双二极管平衡鉴相输出 S 曲线（需前级加限幅器）。</li>
            <li><strong>比例鉴频器</strong>：把相位鉴频器中一只二极管反接并在总负载两端并一个大电解电容，使两路电压之和恒定、输出只取决于两路电压的<strong>比例</strong>，因此<strong>自带优异的抑制寄生调幅（限幅）能力</strong>！</li>
          </ul>
        </div>
      `,
      source: "第 10 章串讲强化 · 精准覆盖鉴频 S 曲线与鉴频/鉴相器对比",
      nextId: "p10-05"
    },
    {
      id: "p10-05",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "example",
      typeLabel: "真题级例题",
      title: "10.5 例题：倍频混频调频发射链 + 超外差接收机镜频与中频干扰综合计算",
      question: "（1）某间接调频发射机起始载频 f₁ = 200 kHz，最大频偏 Δf₁ = 25 Hz，调制最高频率 F = 15 kHz。信号依次经过 64 倍频、与固定本振 f_L1 = 10.9 MHz 下混频、再经 48 倍频后发射。求最终载频 f_t、最终最大频偏 Δf_t 及卡森带宽 B_FM。（2）若超外差调频接收机接收该电台，采用高本振且固定中频 f_I = 10.7 MHz，求接收机本振频率 f_L 及镜频干扰频率 f_n。（对标 2020 真题第 7 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>牢记上节表格两句话：<strong>倍频器把载频和频偏一起乘，混频器只改载频不改频偏</strong>；接收机高本振记住<strong>本振在中间（<span class="m">f<sub>L</sub> = f<sub>t</sub> + f<sub>I</sub></span>），镜频在另一侧对称（<span class="m">f<sub>n</sub> = f<sub>t</sub> + 2f<sub>I</sub></span>）</strong>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>逐步代入计算</div>
          <p><strong>（1）发射机倍频混频链逐级追踪：</strong></p>
          <ul>
            <li><strong>经第一级 64 倍频后</strong>：<span class="m">f<sub>2</sub> = 64 × 0.2 MHz = 12.8 MHz</span>；<span class="m">Δf<sub>2</sub> = 64 × 25 Hz = 1.6 kHz</span>。</li>
            <li><strong>经下混频（减 <span class="m">f<sub>L1</sub> = 10.9 MHz</span>）后</strong>：<span class="m">f<sub>3</sub> = 12.8 − 10.9 = 1.9 MHz</span>；<strong><span class="m">Δf<sub>3</sub> = 1.6 kHz</span>（不变！）</strong>。</li>
            <li><strong>经第二级 48 倍频后</strong>：<span class="m">f<sub>t</sub> = 48 × 1.9 MHz = <strong>91.2 MHz</strong></span>；<span class="m">Δf<sub>t</sub> = 48 × 1.6 kHz = <strong>76.8 kHz</strong></span>。</li>
          </ul>
          <p><strong>最终卡森带宽</strong>（<span class="m">F = 15 kHz</span> 始终不变）：</p>
          <div class="math-block">
            B<sub>FM</sub> = 2 (Δf<sub>t</sub> + F) = 2 × (76.8 + 15) = <strong>183.6 kHz</strong>
          </div>
          <p><strong>（2）超外差接收机本振与镜频干扰：</strong></p>
          <div class="math-block">
            f<sub>L</sub> = f<sub>t</sub> + f<sub>I</sub> = 91.2 + 10.7 = <strong>101.9 MHz</strong>，
            &nbsp;&nbsp;
            f<sub>n</sub> = f<sub>t</sub> + 2 f<sub>I</sub> = 91.2 + 21.4 = <strong>112.6 MHz</strong>
          </div>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li>总倍频次数 <span class="m">N<sub>总</sub> = 64 × 48 = 3072</span>，验算 <span class="m">Δf<sub>t</sub> = 3072 × 25 Hz = 76800 Hz = 76.8 kHz</span>，精确无误！</li>
            <li>镜频验算：<span class="m">f<sub>n</sub> − f<sub>L</sub> = 112.6 − 101.9 = 10.7 MHz = f<sub>I</sub></span>，正好掉进中频通带！</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若接收机中频改用 465 kHz（中波标准）去接收 91.2 MHz 的 FM 广播，镜频距离有用信号有多近？为什么 FM 接收机必须把中频选在高达 10.7 MHz？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              若用 465 kHz，镜频在 <span class="m">91.2 + 0.93 = 92.13 MHz</span>，相对频差仅 1%，前端高放 LC 回路根本滤不掉！抬高到 10.7 MHz 后，镜频被推远到 21.4 MHz 之外（相对频差 &gt;23%），前端高放轻松滤除。
            </div>
          </div>
        </div>
      `,
      source: "第 10 章综合真题 · 对标 2020 真题第 7 题",
      nextId: "p10-06"
    },
    {
      id: "p10-06",
      chapterId: "ch10",
      chapterNum: 10,
      chapterTitle: "第 10 章 调频、调相与鉴频",
      type: "recon",
      typeLabel: "章末重建",
      title: "10.6 从基础机制重建第 10 章",
      question: "调角全章只围绕两件事：频偏变宽（卡森带宽 + 倍频扩展）与频偏还原（限幅 + 鉴频）。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li><span class="m">m<sub>f</sub> = Δf<sub>m</sub> / F</span>；卡森带宽 <span class="m">B<sub>FM</sub> = 2(Δf<sub>m</sub> + F)</span>。</li>
              <li>倍频：载频与频偏同乘 <span class="m">N</span>；混频：只改载频不改频偏。</li>
              <li>FM 接收机：限幅削噪 + 鉴频还原。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>有效边频判据是 <span class="m">|J<sub>n</sub>(m<sub>f</sub>)| ≥ 0.01</span>（1%），不是 ≥ 1。</li>
              <li>倍频、混频都不会改变最高调制音频频率 <span class="m">F</span>。</li>
            </ul>
          </div>
        </div>
      `,
      source: "第 10 章重建 · 进入第 11 章：反馈控制与频率合成",
      nextId: "p11-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch10Pages);
})();
