// 第 5 章：网络参数与接收机噪声
(function () {
  const ch5Pages = [
    {
      id: "p05-01",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "intro",
      typeLabel: "章首导读",
      title: "5.1 为什么把收音机音量拧到最大，微弱电台还是被“沙沙”声淹没？",
      question: "既然我们可以把放大器一级接一级串联起来，把微伏级信号放大一亿倍，那接收机的灵敏度岂不是可以无限高？究竟是什么物理天花板卡住了我们？",
      body: `
        <div class="sec-block">
          <h3>物理天花板：连电阻自己都在不停地“热骚动”</h3>
          <p>只要电路不是处在绝对零度（0 K），导体里的自由电子就会因热运动随机碰撞，在任何有电阻的器件两端凭空产生随机起伏的<strong>热噪声</strong>。当你把放大器增益拧大时，信号和噪声被一起放大；更糟的是，<strong>每一级放大器自己也会往里掺入新的内部噪声</strong>！</p>
        </div>
        <div class="sec-block">
          <h3>本章两条主线</h3>
          <ul>
            <li><strong>高频网络怎么测（5.2 节）</strong>：在 GHz 频段，传统开路/短路测 Z、Y 参数会失效甚至烧管，必须改用基于行波的<strong>散射参数（S 参数）</strong>。</li>
            <li><strong>微弱信号能收多小（5.3–5.7 节）</strong>：从热噪声 <span class="m">kTB</span> 出发，建立噪声系数 <span class="m">N<sub>F</sub></span>、无源损耗公式、弗里斯（Friis）多级级联公式，最终精准算出<strong>接收机灵敏度（MDS）</strong>——直通 2020 真题第 4 题。</li>
          </ul>
        </div>
      `,
      source: "第 5 章导读 · 对应 Lecture 6–7 与《高频电子线路》第 2 章噪声",
      nextId: "p05-02"
    },
    {
      id: "p05-02",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "concept",
      typeLabel: "核心概念",
      title: "5.2 高频下为什么改用 S 参数，而不用电路课的 Z / Y 参数？",
      question: "电路分析课学过 Z、Y、H 参数，为什么射频仪器（矢量网络分析仪 VNA）和芯片手册一律只给 S₁₁、S₂₁、S₁₂、S₂₂？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-s1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
            <marker id="arr-s2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
            </marker>
          </defs>
          <!-- 二端口网络 -->
          <rect x="260" y="34" width="220" height="96" rx="10" fill="#edf7f5" stroke="#0f766e" stroke-width="2"/>
          <text x="370" y="76" text-anchor="middle" font-size="14" fill="#115e59" font-weight="700">高频二端口网络</text>
          <text x="370" y="98" text-anchor="middle" font-size="11.5" fill="#475569">两端均接 50 Ω 匹配测试端口</text>

          <!-- 端口1 入射 a1 / 反射 b1 -->
          <line x1="88" y1="62" x2="254" y2="62" stroke="#0f766e" stroke-width="2.4" marker-end="url(#arr-s1)"/>
          <text x="170" y="54" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">入射功率波 a₁</text>
          <line x1="254" y1="104" x2="88" y2="104" stroke="#c2410c" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#arr-s2)"/>
          <text x="170" y="122" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">反射波 b₁ = S₁₁a₁ + S₁₂a₂</text>

          <!-- 端口2 透射 b2 / 反向入射 a2 -->
          <line x1="486" y1="62" x2="652" y2="62" stroke="#0f766e" stroke-width="2.4" marker-end="url(#arr-s1)"/>
          <text x="570" y="54" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">透射波 b₂ = S₂₁a₁ + S₂₂a₂</text>
          <line x1="652" y1="104" x2="486" y2="104" stroke="#c2410c" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#arr-s2)"/>
          <text x="570" y="122" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">端口2入射波 a₂</text>

          <text x="370" y="152" text-anchor="middle" font-size="11.5" fill="#475569">端口2接 50 Ω 匹配负载（a₂=0）时：S₁₁ = b₁/a₁（输入反射系数），S₂₁ = b₂/a₁（正向传输增益）</text>
        </svg>
      `,
      diagramCaption: "图 5-1 二端口散射参数（S 参数）物理模型：用 50 Ω 匹配终端取代危险的开路和短路。",
      body: `
        <div class="sec-block">
          <h3>Z / Y 参数在高频碰到的两堵死墙</h3>
          <ol>
            <li><strong>做不出真正的宽带开路/短路</strong>：一根 1 cm 的短路引线在 5 GHz 下就带有几十欧姆感抗，寄生电容又会让开路漏电。</li>
            <li><strong>有源晶体管一开路/短路就容易自激甚至烧毁</strong>：把放大器输出直接短路，反馈能量全弹回去，电路立刻起振失控。</li>
          </ol>
          <p><strong>S 参数的破局</strong>：测试端口一律接最安全、最好做的 <strong>50 Ω 匹配负载</strong>（使 <span class="m">a<sub>2</sub> = 0</span>），直接测量归一化入射波 <span class="m">a<sub>i</sub> = V<sub>i</sub><sup>+</sup>/√Z<sub>0</sub></span> 与出射波 <span class="m">b<sub>i</sub> = V<sub>i</sub><sup>−</sup>/√Z<sub>0</sub></span> 之比：</p>
          <div class="math-block">
            S<sub>11</sub> = <span class="frac"><span class="num">b<sub>1</sub></span><span class="den">a<sub>1</sub></span></span>|<sub>a<sub>2</sub>=0</sub>（输入反射系数），
            &nbsp;&nbsp;
            S<sub>21</sub> = <span class="frac"><span class="num">b<sub>2</sub></span><span class="den">a<sub>1</sub></span></span>|<sub>a<sub>2</sub>=0</sub>（正向传输增益）
            <span class="eq-tag">(5-1)</span>
          </div>
          <p><strong>逐项拆解与功率含义</strong>：因为 <span class="m">|a<sub>1</sub>|²/2</span> 正好等于入射功率，所以 <strong><span class="m">|S<sub>11</sub>|²</span> 是反射功率占比</strong>，<strong><span class="m">|S<sub>21</sub>|²</span> 是正向传输功率增益</strong>！</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">微型数值演示：看懂芯片手册里 “S₁₁ = −10 dB，S₂₁ = +20 dB” 到底意味着什么</div>
          <p style="margin:0;">假设你往这颗低噪放（LNA）的输入端送入 <strong>1 mW（0 dBm）</strong>射频信号：<br/>
          • <strong>看 <span class="m">S<sub>11</sub> = −10 dB</span></strong>：<span class="m">|S<sub>11</sub>|² = 10<sup>−10/10</sup> = 0.10</span> → 输入端有 <strong>10%（0.1 mW）</strong>被反射弹回，其余 <strong>90%（0.9 mW）</strong>顺利进入芯片（回波损耗 RL = 10 dB）；<br/>
          • <strong>看 <span class="m">S<sub>21</sub> = +20 dB</span></strong>：<span class="m">|S<sub>21</sub>|² = 10<sup>20/10</sup> = 100</span> → 输出端送出 <strong>100 mW（+20 dBm）</strong>放大后的信号；<br/>
          • <strong>若是无源滤波器（如 <span class="m">S<sub>21</sub> = −3 dB</span>）</strong>：<span class="m">|S<sub>21</sub>|² = 0.50</span> → 功率丢掉一半（插入损耗 IL = 3 dB）。若是理想无耗互易器件，还必满足能量守恒 <strong><span class="m">|S<sub>11</sub>|² + |S<sub>21</sub>|² = 1</span></strong>。<br/>
          （以上采用线性时不变、端口参考阻抗均为 50 Ω 且输出接匹配负载的 S 参数模型。）</p>
        </div>
      `,
      source: "第 5 章网络参数 · 对应 Lecture 6–7 S 参数与功率增益",
      nextId: "p05-03"
    },
    {
      id: "p05-03",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "concept",
      typeLabel: "核心机制",
      title: "5.3 为什么电阻的额定热噪声功率 P_na = kTB 居然与阻值 R 无关？",
      question: "1 Ω 的电阻和 1 MΩ 的电阻，在室温下能送给匹配负载的最大热噪声功率居然一模一样！这听起来违反直觉，到底怎么回事？",
      body: `
        <div class="sec-block">
          <h3>奈奎斯特公式：电阻越大，噪声电压越高，但内阻分压也越狠</h3>
          <p>在绝对温度 <span class="m">T</span>（K）和等效噪声带宽 <span class="m">B</span>（Hz）内，一个阻值为 <span class="m">R</span> 的电阻两端产生的热噪声<strong>均方根开路电压</strong>（注意：噪声天然用均方值/有效值，<strong>功率公式无 1/2</strong>）满足奈奎斯特（Nyquist）公式：</p>
          <div class="math-block">
            <span style="text-decoration:overline;">v<sub>n</sub>²</span> = 4 k T B R
            <span class="eq-tag">(5-2)</span>
          </div>
          <p>其中玻尔兹曼常数 <span class="m">k = 1.38 × 10<sup>−23</sup> J/K</span>。现在给这个电阻接上共轭匹配负载 <span class="m">R<sub>L</sub> = R</span>，负载分得一半电压 <span class="m">v<sub>L</sub> = v<sub>n</sub> / 2</span>，于是负载拿到的<strong>额定（最大可用）噪声功率</strong>为：</p>
          <div class="math-block">
            P<sub>na</sub> = <span class="frac"><span class="num"><span style="text-decoration:overline;">v<sub>L</sub>²</span></span><span class="den">R</span></span>
            = <span class="frac"><span class="num"><span style="text-decoration:overline;">v<sub>n</sub>²</span></span><span class="den">4 R</span></span>
            = <span class="frac"><span class="num">4 k T B R</span><span class="den">4 R</span></span>
            = <strong>k T B</strong>
            <span class="eq-tag">(5-3)</span>
          </div>
          <p><strong>因果一目了然</strong>：电阻 <span class="m">R</span> 在分子和分母里精确约掉了！只要热平衡温度 <span class="m">T</span> 和带宽 <span class="m">B</span> 相同，任何纯电阻向外辐射的极限热噪声功率都严格等于 <span class="m">kTB</span>（在标准室温 <span class="m">T<sub>0</sub> = 290 K</span> 下，每 1 Hz 带宽的噪声底是 <span class="m">kT<sub>0</sub> = 4.00×10<sup>−21</sup> W/Hz = −174 dBm/Hz</span>，这是全射频界最重要的黄金基准数字！）。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">反直觉微型对质：1 Ω 电阻 vs 1 MΩ 电阻（室温 290 K，带宽 1 Hz）</div>
          <p style="margin:0;">• <strong>1 Ω 电阻</strong>：开路噪声有效值电压仅 <strong>0.126 nV</strong>，接 1 Ω 匹配负载得功率 <span class="m">(0.063 nV)² / 1 Ω = <strong>4.00×10<sup>−21</sup> W</strong></span>；<br/>
          • <strong>1 MΩ 电阻</strong>：开路噪声有效值电压暴涨 1000 倍到 <strong>126 nV</strong>，但接 1 MΩ 匹配负载后功率 <span class="m">(63 nV)² / 10<sup>6</sup> Ω = <strong>4.00×10<sup>−21</sup> W</strong></span>——一模一样！<br/>
          （以上采用处于热平衡、且频率远低于量子截止频率 <span class="m">kT/h ≈ 6 THz</span> 的理想纯阻热噪声模型。）</p>
        </div>

        <div class="checkpoint-box">
          <strong>等效噪声带宽 <span class="m">B<sub>n</sub></span> 是什么？</strong>实际滤波器的幅频曲线不是理想方框。把实际功率传输曲线 <span class="m">|H(f)|²</span> 下的总面积，等效折算成一个与峰值等高（<span class="m">|H(f<sub>0</sub>)|²</span>）的矩形，该矩形的宽度就是等效噪声带宽 <span class="m">B<sub>n</sub></span>。对单调谐 LC 回路，<span class="m">B<sub>n</sub> = (π/2) B<sub>0.7</sub> ≈ 1.57 B<sub>0.7</sub></span>。
        </div>
      `,
      source: "第 5 章核心机制 · 对应《高频电子线路》第 2 章热噪声与 kTB",
      nextId: "p05-04"
    },
    {
      id: "p05-04",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "concept",
      typeLabel: "核心推导",
      title: "5.4 噪声系数 N_F 怎么定义？为什么标准室温下无源衰减器 N_F = L？",
      question: "噪声系数用来衡量电路把信噪比“弄脏”了多少倍。可是一段无源同轴电缆自己又不通电，为什么它的噪声系数居然等于它的功率衰减倍数 L？",
      body: `
        <div class="sec-block">
          <h3>噪声系数的统一定义：输入信噪比除以输出信噪比</h3>
          <p>在标准输入噪声温度 <span class="m">T<sub>0</sub> = 290 K</span> 下，定义线性的<strong>噪声系数</strong> <span class="m">N<sub>F</sub></span>（取分贝称噪声系数 <span class="m">NF = 10 lg N<sub>F</sub></span>，dB）：</p>
          <div class="math-block">
            N<sub>F</sub> = <span class="frac"><span class="num">(S/N)<sub>i</sub></span><span class="den">(S/N)<sub>o</sub></span></span>
            = <span class="frac"><span class="num">N<sub>o</sub></span><span class="den">K<sub>P</sub> N<sub>i</sub></span></span>
            = 1 + <span class="frac"><span class="num">N<sub>add</sub></span><span class="den">K<sub>P</sub> k T<sub>0</sub> B</span></span>
            <span class="eq-tag">(5-4)</span>
          </div>
          <p>其中 <span class="m">K<sub>P</sub></span> 是该级的额定功率增益，<span class="m">N<sub>add</sub></span> 是该级内部额外产生并送到输出端的噪声功率。理想无噪声放大器 <span class="m">N<sub>add</sub> = 0</span>，故 <span class="m">N<sub>F</sub> = 1</span>（0 dB）；实际电路必有 <span class="m">N<sub>F</sub> &gt; 1</span>。</p>
        </div>

        <div class="sec-block">
          <h3>无源损耗网络（馈线/衰减器）的机制推导</h3>
          <p>设一段馈线/衰减器的功率衰减倍数为 <span class="m">L &gt; 1</span>（即功率增益 <span class="m">K<sub>P</sub> = 1/L</span>），其自身物理温度为 <span class="m">T<sub>p</sub></span>。当它处于热平衡且输出匹配时，输出端呈现的仍是纯电阻，其总输出噪声由两部分组成：输入噪声衰减后剩下的 <span class="m">kT<sub>0</sub>B / L</span>，以及衰减器自身电阻产生的热噪声 <span class="m">(1 − 1/L) kT<sub>p</sub>B</span>（可用热平衡条件 <span class="m">T<sub>p</sub>=T<sub>0</sub></span> 时总输出必仍等于 <span class="m">kT<sub>0</sub>B</span> 立刻验证！）。代入式 (5-4)：</p>
          <div class="math-block">
            N<sub>F</sub> = <span class="frac"><span class="num">k T<sub>0</sub> B / L + (1 − 1/L) k T<sub>p</sub> B</span><span class="den">(1/L) k T<sub>0</sub> B</span></span>
            = <strong>1 + (L − 1) <span class="frac"><span class="num">T<sub>p</sub></span><span class="den">T<sub>0</sub></span></span></strong>
            <span class="eq-tag">(5-5)</span>
          </div>
        </div>

        <div class="warn-box">
          <strong>严格条件提醒：</strong>只有当无源衰减器/电缆的物理温度恰好等于标准室温 <strong><span class="m">T<sub>p</sub> = T<sub>0</sub> = 290 K</span></strong> 时，式 (5-5) 才退化为最常用的简洁结论 <strong><span class="m">N<sub>F</sub> = L</span></strong>（用分贝表示即 <span class="m">NF(dB) = L(dB)</span>，衰减 3 dB 噪声系数就恶化 3 dB）。若器件工作在高温或低温环境（<span class="m">T<sub>p</sub> ≠ 290 K</span>），必须回到通用式 (5-5)！
        </div>

        <div class="micro-box">
          <div class="micro-box-title">热力学直觉：为什么无源电缆绝不可能“只衰减信号而不产噪声”？</div>
          <p style="margin:0;">把一根 290 K 的衰减电缆两端分别接上 290 K 的 50 Ω 电阻并封进绝热箱。左侧电阻送来的 <span class="m">kT<sub>0</sub>B</span> 被电缆吃掉了一半（3 dB），如果电缆自己不补发同样的一半热噪声 <span class="m">0.5 kT<sub>0</sub>B</span> 出去，右侧电阻就会净散热变冷、电缆自己净吸热变烫——这公然违背<strong>热力学第二定律</strong>！所以有损耗就必然伴生热噪声，这就是“衰减倍数 = 噪声系数”的底层物理原因。</p>
        </div>
      `,
      source: "第 5 章核心推导 · 明确无源衰减器 N_F = L 的温度前提",
      nextId: "p05-05"
    },
    {
      id: "p05-05",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "concept",
      typeLabel: "核心推导",
      title: "5.5 弗里斯级联公式：为什么低噪声放大器必须死死贴着天线放？",
      question: "把好几级电路串联成整台接收机时，每一级的噪声系数怎么合成总噪声系数？为什么第一级坏一点全盘皆输，而最后一级差一点却无关痛痒？",
      diagram: `
        <svg viewBox="0 0 740 140" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <text x="48" y="64" text-anchor="middle" font-size="12" fill="#475569" font-weight="700">输入噪声</text>
          <text x="48" y="82" text-anchor="middle" font-size="11.5" fill="#0f766e">N_i = kT₀B</text>
          <line x1="88" y1="70" x2="128" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr5)"/>

          <rect x="134" y="34" width="146" height="72" rx="8" fill="#edf7f5" stroke="#0f766e" stroke-width="2"/>
          <text x="207" y="60" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">第 1 级（LNA）</text>
          <text x="207" y="82" text-anchor="middle" font-size="11.5" fill="#475569">N_F1，增益 K_P1</text>

          <line x1="280" y1="70" x2="320" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr5)"/>

          <rect x="326" y="34" width="146" height="72" rx="8" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
          <text x="399" y="60" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">第 2 级（混频器）</text>
          <text x="399" y="82" text-anchor="middle" font-size="11.5" fill="#475569">N_F2，增益 K_P2</text>

          <line x1="472" y1="70" x2="512" y2="70" stroke="#0f766e" stroke-width="2" marker-end="url(#arr5)"/>

          <rect x="518" y="34" width="154" height="72" rx="8" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <text x="595" y="60" text-anchor="middle" font-size="13" fill="#c2410c" font-weight="700">第 3 级（中放）</text>
          <text x="595" y="82" text-anchor="middle" font-size="11.5" fill="#7c2d12">N_F3，增益 K_P3</text>

          <text x="370" y="128" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">权重：第 1 级全额计入 → 第 2 级除以 K_P1 → 第 3 级除以 K_P1·K_P2（注意分母只乘到前一级！）</text>
        </svg>
      `,
      diagramCaption: "图 5-2 多级级联接收机噪声传递：前级增益越猛，后级噪声折算到输入端时就被压得越扁。",
      body: `
        <div class="sec-block">
          <h3>三行推导弗里斯（Friis）级联公式</h3>
          <p>由式 (5-4)，第 1 级自身引入并折算到其输出端的噪声为 <span class="m">N<sub>add1</sub> = (N<sub>F1</sub> − 1) K<sub>P1</sub> N<sub>i</sub></span>，第 2 级自身引入噪声为 <span class="m">N<sub>add2</sub> = (N<sub>F2</sub> − 1) K<sub>P2</sub> N<sub>i</sub></span>。把两级串起来，总输出噪声等于“输入噪声放大两级 + 第 1 级噪声放大第 2 级 + 第 2 级自身噪声”：</p>
          <div class="math-block">
            N<sub>o,总</sub> = K<sub>P1</sub> K<sub>P2</sub> N<sub>i</sub> + (N<sub>F1</sub> − 1) K<sub>P1</sub> K<sub>P2</sub> N<sub>i</sub> + (N<sub>F2</sub> − 1) K<sub>P2</sub> N<sub>i</sub>
          </div>
          <p>两边同时除以总增益乘输入噪声 <span class="m">K<sub>P1</sub> K<sub>P2</sub> N<sub>i</sub></span>，并推广到 <span class="m">N</span> 级级联：</p>
          <div class="math-block">
            N<sub>F总</sub> = N<sub>F1</sub>
            + <span class="frac"><span class="num">N<sub>F2</sub> − 1</span><span class="den">K<sub>P1</sub></span></span>
            + <span class="frac"><span class="num">N<sub>F3</sub> − 1</span><span class="den">K<sub>P1</sub> K<sub>P2</sub></span></span>
            + … + <span class="frac"><span class="num">N<sub>FN</sub> − 1</span><span class="den">K<sub>P1</sub> K<sub>P2</sub> … K<sub>P(N−1)</sub></span></span>
            <span class="eq-tag">(5-6)</span>
          </div>
        </div>

        <div class="warn-box">
          <strong>原课件印刷勘误与计算铁律：</strong>
          <br/>① <strong>课件勘误</strong>：原课程 PPT《第 2 章》第 55 页把最后一项分母误印为 <span class="m">K<sub>PmN</sub></span>，正确应为乘到前一级 <strong><span class="m">K<sub>P(N−1)</sub></span></strong>（最后一级自己的增益不影响总噪声系数！）。
          <br/>② <strong>计算铁律</strong>：代入式 (5-6) 时，所有 <span class="m">N<sub>Fi</sub></span> 和 <span class="m">K<sub>Pi</sub></span> <strong>必须全部换成线性倍数（真值）</strong>，绝对不能直接把 dB 数塞进加法公式！算完总 <span class="m">N<sub>F总</sub></span> 后再统一取 <span class="m">10 lg</span> 转回 dB。
        </div>

        <div class="micro-box">
          <div class="micro-box-title">一眼看穿权重的微型数字：好放大器（NF=2, G=100）配烂混频器（NF=10）</div>
          <p style="margin:0;">注意这里直接用线性倍数算，感受一下第一级增益的统治力：<br/>
          • <strong>正确顺序（LNA 在前，混频在后）</strong>：<span class="m">N<sub>F总</sub> = 2 + (10 − 1) / 100 = 2 + 0.09 = <strong>2.09</strong></span>（烂混频器几乎被彻底屏蔽！）；<br/>
          • <strong>装反顺序（假设混频无损耗 G=1 在前，LNA 在后）</strong>：<span class="m">N<sub>F总</sub> = 10 + (2 − 1) / 1 = <strong>11.0</strong></span>（整机噪声暴涨 5 倍多！）。<br/>
          （以上采用各级端口均实现阻抗匹配、且噪声源彼此统计不相关的级联模型。）</p>
        </div>
      `,
      source: "第 5 章核心推导 · 含原课件《第2章》P55 印刷错误勘误",
      nextId: "p05-06"
    },
    {
      id: "p05-06",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "lab",
      typeLabel: "交互实验室",
      title: "5.6 动手调一调：把 3 dB 电缆放在低噪放前面 vs 后面，差别有多大？",
      question: "同样是一根 3 dB 损耗的同轴电缆、一台低噪放（NF=2 dB, G=20 dB）和一台混频器（NF=10 dB），只换一下电缆的位置，总噪声系数会发生什么惊人变化？",
      isLab: true,
      labType: "friis",
      body: `
        <div class="lab-panel" id="friis-lab">
          <div class="lab-canvas-wrap" style="margin-bottom:12px;">
            <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">弗里斯级联各级噪声贡献对比（方案 A：电缆在 LNA 前 vs 方案 B：电缆在 LNA 后）</div>
            <canvas id="canvas-friis" width="720" height="250"></canvas>
          </div>
          <div class="lab-controls" id="friis-controls"></div>
          <div class="lab-readout" id="friis-readout"></div>
        </div>
        <div class="micro-box">
          <div class="micro-box-title">一眼看穿卫星接收锅（LNB）为什么要把放大器挂在室外天线上</div>
          <p style="margin:0;">如果先走一段 3 dB（2 倍损耗）的室外同轴线再进室内的 LNA，电缆作为第一级，总噪声系数立刻直接加上 3 dB（从 2.0 dB 暴涨到 5.0 dB 以上，信号白白丢掉一半多！）；而把 LNA 移到天线出口、让电缆退到 LNA 后面，电缆的噪声贡献被 LNA 的 20 dB（100 倍）增益一除，几乎变成了 0.01，总噪声系数几乎纹丝不动！</p>
        </div>
      `,
      source: "第 5 章交互实验室 · 直观对比电缆前置与后置的巨大差异",
      nextId: "p05-07"
    },
    {
      id: "p05-07",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "example",
      typeLabel: "真题级例题",
      title: "5.7 例题：接收机三级级联总噪声系数与最小可检测信号灵敏度（MDS）",
      question: "某室温（T₀ = 290 K）接收机前端由三级级联组成：① 天线馈线（功率损耗 L₁ = 2 dB）；② 低噪声放大器 LNA（NF₂ = 3 dB，功率增益 G₂ = 17 dB）；③ 混频及中放级（NF₃ = 10 dB）。已知接收机等效噪声带宽 B = 1 MHz，解调要求输出信噪比 (S/N)_o,min = 10 dB。求整机总噪声系数 NF_总（dB）以及最小可检测输入信号功率 P_i,min（dBm）。（对标 2020 真题第 4 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>分两大步走，牢记<strong>“算级联用线性真值，算灵敏度用 dBm 加减”</strong>：</p>
          <p>① 把三级的 <span class="m">NF</span> 与 <span class="m">G</span> 全转成线性倍数，代入弗里斯公式 (5-6) 求 <span class="m">N<sub>F总</sub></span>，再转回 dB；<br/>
          ② 由噪声系数定义 <span class="m">(S/N)<sub>i</sub> = N<sub>F总</sub> · (S/N)<sub>o</sub></span>，立刻得到灵敏度公式：<span class="m">P<sub>i,min</sub>(dBm) = −174 dBm/Hz + 10 lg B(Hz) + NF<sub>总</sub>(dB) + (S/N)<sub>o,min</sub>(dB)</span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：dB 全部换算为线性倍数（真值）。</strong></p>
          <ul>
            <li>第 1 级（室温无源馈线，<span class="m">T<sub>p</sub> = T<sub>0</sub></span>）：<span class="m">N<sub>F1</sub> = L<sub>1</sub> = 10<sup>2/10</sup> ≈ 1.585</span>，功率增益 <span class="m">K<sub>P1</sub> = 1/L<sub>1</sub> ≈ 0.631</span>。</li>
            <li>第 2 级（LNA）：<span class="m">N<sub>F2</sub> = 10<sup>3/10</sup> ≈ 1.995 ≈ 2.00</span>，功率增益 <span class="m">K<sub>P2</sub> = 10<sup>17/10</sup> ≈ 50.12</span>。</li>
            <li>第 3 级（混频及中放）：<span class="m">N<sub>F3</sub> = 10<sup>10/10</sup> = 10.0</span>。</li>
          </ul>
          <p><strong>第二步：代入弗里斯公式 (5-6) 求总噪声系数。</strong></p>
          <div class="math-block">
            N<sub>F总</sub> = 1.585 + <span class="frac"><span class="num">2.00 − 1</span><span class="den">0.631</span></span> + <span class="frac"><span class="num">10.0 − 1</span><span class="den">0.631 × 50.12</span></span>
            = 1.585 + 1.585 + 0.285 = <strong>3.455</strong>
          </div>
          <div class="math-block">
            NF<sub>总</sub> = 10 lg(3.455) ≈ <strong>5.38 dB</strong>
          </div>
          <p><strong>第三步：求接收机灵敏度（最小可检测输入信号功率）。</strong></p>
          <p>已知 <span class="m">B = 1 MHz = 10<sup>6</sup> Hz</span>，故 <span class="m">10 lg B = 60 dB·Hz</span>。代入 dBm 链式加法：</p>
          <div class="math-block">
            P<sub>i,min</sub> = −174 + 60 + 5.38 + 10 = <strong>−98.62 dBm</strong>
          </div>
          <p>（换算成瓦特约 <span class="m">1.37 × 10<sup>−13</sup> W</span>，在 50 Ω 端口对应的有效值电压仅约 <span class="m">2.62 μV</span>！）</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li><strong>巧妙捷径验算</strong>：第一级是室温无源衰减器（损耗 2 dB），它在物理上把后级整体信噪比恰好压低 2 dB，因此必然满足 <strong><span class="m">NF<sub>总</sub>(dB) = L<sub>1</sub>(dB) + NF<sub>后级整体</sub>(dB)</span></strong>！验算后级：<span class="m">N<sub>F,23</sub> = 2.00 + (10−1)/50.12 = 2.180 → 3.38 dB</span>，加上 2.00 dB 正好等于 <strong>5.38 dB</strong>！</li>
            <li><strong>物理合理性检查</strong>：灵敏度 −98.6 dBm 落在常见无线通信接收机 −90～−110 dBm 的正常量级内。</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>如果把 2 dB 的馈线挪到 LNA 和混频器之间（即 LNA 紧贴天线），总噪声系数会降到多少 dB？灵敏度能改善多少？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              此时第 1 级为 LNA（<span class="m">N<sub>F1</sub>=2.0, K<sub>P1</sub>=50.12</span>），第 2 级为馈线（<span class="m">N<sub>F2</sub>=1.585, K<sub>P2</sub>=0.631</span>），第 3 级为混频器（<span class="m">N<sub>F3</sub>=10</span>）：<br/>
              <span class="m">N<sub>F总</sub> = 2.00 + (1.585−1)/50.12 + (10−1)/(50.12×0.631) = 2.00 + 0.012 + 0.285 = 2.297 → <strong>3.61 dB</strong></span>。总噪声系数直接改善了 <strong>1.77 dB</strong>，灵敏度同步提升到 <strong>−100.39 dBm</strong>！
            </div>
          </div>
        </div>
      `,
      source: "第 5 章核心例题 · 对标 2020 真题第 4 题（级联噪声与灵敏度）",
      nextId: "p05-08"
    },
    {
      id: "p05-08",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "synthesis",
      typeLabel: "跨章串讲",
      title: "5.8 跨章串讲：接收机前端为什么要同时平衡“匹配、选频、低噪”？",
      question: "学完第 2–5 章，我们已经凑齐了射频前端的全部拼图。这三件事在真实电路里是互相帮忙，还是互相打架？",
      body: `
        <div class="sec-block">
          <h3>三项指标的真实关系：既互相成就，又彼此掣肘</h3>
          <table class="rf-table">
            <thead><tr><th>前端需求</th><th>对应章节工具</th><th>它对另外两项的影响</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>① 阻抗匹配</strong></td>
                <td>第 2–3 章：传输线、圆图、L/单支节匹配</td>
                <td>匹配不好导致信号反射（增益下降），但注意：晶体管<strong>最小噪声匹配阻抗 <span class="m">Z<sub>opt</sub></span></strong> 往往不等于最大增益共轭匹配阻抗 <span class="m">Z<sub>in</sub><sup>*</sup></span>，LNA 输入端需折中设计。</td>
              </tr>
              <tr>
                <td><strong>② 窄带选频</strong></td>
                <td>第 4 章：LC 谐振、抽头、滤波器</td>
                <td>带宽 <span class="m">B</span> 越窄，灌进来的热噪声 <span class="m">kTB</span> 越小（提升灵敏度）；但前端滤波器自身带插入损耗 <span class="m">L</span>，插损太大又会按弗里斯公式直接恶化 <span class="m">NF<sub>总</sub></span>！</td>
              </tr>
              <tr>
                <td><strong>③ 低噪前置</strong></td>
                <td>第 5 章：弗里斯级联与 LNA 增益</td>
                <td>LNA 增益高能压住后级噪声，但增益过高会让强邻道干扰把后级混频器顶到非线性饱和（第 8 章三阶交调问题）。</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      source: "跨章串讲 03 · 统合第 2–5 章射频接收机前端设计权衡",
      nextId: "p05-09"
    },
    {
      id: "p05-09",
      chapterId: "ch05",
      chapterNum: 5,
      chapterTitle: "第 5 章 网络参数与接收机噪声",
      type: "recon",
      typeLabel: "章末重建",
      title: "5.9 从基础机制重建第 5 章",
      question: "整章噪声分析只锚定一个物理基准：室温下每 1 Hz 带宽的热噪声底 kT₀ = −174 dBm/Hz。",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-r5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <rect x="16" y="56" width="150" height="60" rx="8" fill="#0f766e"/>
          <text x="91" y="80" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">热噪声基准</text>
          <text x="91" y="100" text-anchor="middle" font-size="11" fill="#ccfbf1">P_na = kTB (−174 dBm/Hz)</text>

          <!-- 上支：级联噪声 -->
          <path d="M 166 74 C 198 74, 200 40, 232 40" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r5)"/>
          <rect x="238" y="18" width="210" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="343" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">信噪比恶化度 → N_F = (S/N)i/(S/N)o</text>
          <text x="343" y="53" text-anchor="middle" font-size="10.5" fill="#475569">无源衰减器(T_p=T₀)：N_F = L</text>

          <line x1="448" y1="40" x2="478" y2="40" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r5)"/>
          <rect x="484" y="18" width="238" height="44" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="603" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">弗里斯级联（真值相加）</text>
          <text x="603" y="53" text-anchor="middle" font-size="10.5" fill="#475569">第k级噪声除以 K_P1…K_P(k−1)</text>

          <!-- 下支：灵敏度与 S 参数 -->
          <path d="M 166 98 C 198 98, 200 132, 232 132" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="238" y="110" width="210" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="343" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">接收机灵敏度（dBm 链式加）</text>
          <text x="343" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">−174 + 10lgB + NF_总 + (S/N)o,min</text>

          <line x1="448" y1="132" x2="478" y2="132" stroke="#c2410c" stroke-width="2"/>
          <rect x="484" y="110" width="238" height="44" rx="7" fill="#ffffff" stroke="#c2410c"/>
          <text x="603" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">高频测试统一用 S 参数</text>
          <text x="603" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">50 Ω 匹配端测 S₁₁（反射）与 S₂₁（增益）</text>
        </svg>
      `,
      diagramCaption: "图 5-3 第 5 章双分支重建图：一切噪声计算都归结为“真值算弗里斯，dBm 算灵敏度”。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>室温噪声底 <span class="m">kT<sub>0</sub> = −174 dBm/Hz</span>（与阻值无关）。</li>
              <li>弗里斯级联：后级噪声被前级总增益除小。</li>
              <li><span class="m">P<sub>i,min</sub> = −174 + 10 lg B + NF<sub>总</sub> + (S/N)<sub>o,min</sub></span>。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>哪些可以现场推</h4>
            <ul>
              <li><span class="m">P<sub>na</sub> = (4kTBR)/(4R) = kTB</span>（匹配分压得）。</li>
              <li>灵敏度 dBm 公式（把 <span class="m">N<sub>F</sub> = (S/N)<sub>i</sub>/(S/N)<sub>o</sub></span> 取对数即得）。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>弗里斯公式<strong>严禁直接代入 dB</strong>；末项分母只乘到 <span class="m">K<sub>P(N−1)</sub></span>。</li>
              <li>无源衰减器 <span class="m">N<sub>F</sub> = L</span> 仅在 <span class="m">T<sub>p</sub> = 290 K</span> 下成立。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>一个月后从这里重建</h4>
            <p style="margin:0;font-size:13.5px;">记住一句话：<strong>“先放大、再损耗，噪声压得住；先损耗、再放大，损耗全算进噪声系数。”</strong>然后用真值写弗里斯、用 dBm 写灵敏度。</p>
          </div>
        </div>
      `,
      source: "第 5 章重建 · 进入第 6 章：高频小信号与丙类功放",
      nextId: "p06-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch5Pages);
})();
