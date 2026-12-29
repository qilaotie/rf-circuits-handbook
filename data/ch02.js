// 第 2 章：传输线与反射
(function () {
  const ch2Pages = [
    {
      id: "p02-01",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "intro",
      typeLabel: "章首导读",
      title: "2.1 这一章只追一条主线：波怎么走、撞墙怎么弹、线长怎么变阻抗",
      question: "既然导线长到不能当成“等电位点”，我们是不是得抛弃电路基础从头学麦克斯韦方程组？其实不必——把导线切成无限短的微元，老朋友基尔霍夫定律就能长出整套行波与驻波理论。",
      diagram: `
        <svg viewBox="0 0 740 135" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <rect x="14" y="34" width="128" height="62" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="78" y="60" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">1. 微元KVL/KCL</text>
          <text x="78" y="80" text-anchor="middle" font-size="11" fill="#475569">Δz→0 得行波与 Z₀</text>

          <line x1="142" y1="65" x2="176" y2="65" stroke="#0f766e" stroke-width="2" marker-end="url(#arr2)"/>

          <rect x="182" y="34" width="132" height="62" rx="7" fill="#ffffff" stroke="#0f766e" stroke-width="1.6"/>
          <text x="248" y="60" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">2. 负载边界条件</text>
          <text x="248" y="80" text-anchor="middle" font-size="11" fill="#475569">Z_L≠Z₀ 强迫产生 Γ_L</text>

          <line x1="314" y1="65" x2="348" y2="65" stroke="#0f766e" stroke-width="2" marker-end="url(#arr2)"/>

          <rect x="354" y="34" width="132" height="62" rx="7" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <text x="420" y="60" text-anchor="middle" font-size="13" fill="#c2410c" font-weight="700">3. 驻波与开槽线</text>
          <text x="420" y="80" text-anchor="middle" font-size="11" fill="#7c2d12">S 给模长，l_min 给相位</text>

          <line x1="486" y1="65" x2="520" y2="65" stroke="#0f766e" stroke-width="2" marker-end="url(#arr2)"/>

          <rect x="526" y="34" width="196" height="62" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.6"/>
          <text x="624" y="60" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">4. 输入阻抗变换</text>
          <text x="624" y="80" text-anchor="middle" font-size="11" fill="#475569">λ/4 倒数、λ/2 复现、开短路法</text>
        </svg>
      `,
      diagramCaption: "图 2-1 第 2 章逻辑主链：所有公式都沿着这四步自然生长，没有一条是凭空规定的。",
      body: `
        <div class="sec-block">
          <h3>贯穿本章的唯一情境</h3>
          <p>为了让你不必反复切换背景，本章从头到尾紧盯一根最常见的 <strong>50 Ω 无耗射频同轴线（或微带线）</strong>：先看它无限长时波怎么走，再在末端接上一个不等于 50 Ω 的负载看波怎么反弹，最后用开槽线和开短路法把未知负载与线参数反推出来。</p>
        </div>
        <div class="sec-block">
          <h3>本章与考试的对应关系</h3>
          <p>2020 年期末真题第一题以及历年高频大题，核心考法只有两类：<strong>① 开槽线测驻波反推负载阻抗</strong>（2.6 节精讲），<strong>② 开短路法测特性阻抗与电长度</strong>（2.8 节精讲）。掌握这一章，第 3 章的史密斯圆图就只是把这里的复数公式画到了一张圆纸上。</p>
        </div>
      `,
      source: "第 2 章导读 · 对应 Lecture 1–5",
      nextId: "p02-02"
    },
    {
      id: "p02-02",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "concept",
      typeLabel: "核心推导",
      title: "2.2 从微元电路的基尔霍夫定律，长出行波与传播常数",
      question: "既然整根长导线不能用传统集总模型，怎么把熟悉的 R、L、C 和基尔霍夫定律救回来，推导出沿线传播的电压波？",
      diagram: `
        <svg viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
          <!-- 微元等效电路 -->
          <text x="190" y="22" text-anchor="middle" font-size="13" fill="#0f766e" font-weight="700">一段极短导线 Δz 的分布参数微元模型</text>
          <!-- 左端口 -->
          <circle cx="44" cy="64" r="3.5" fill="#0f766e"/>
          <circle cx="44" cy="144" r="3.5" fill="#0f766e"/>
          <text x="26" y="108" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="600">V(z)</text>
          <line x1="44" y1="64" x2="88" y2="64" stroke="#1e293b" stroke-width="2"/>
          <!-- 串联电阻 R'Δz -->
          <rect x="88" y="55" width="44" height="18" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
          <text x="110" y="47" text-anchor="middle" font-size="11.5" fill="#0f766e">R'Δz</text>
          <line x1="132" y1="64" x2="154" y2="64" stroke="#1e293b" stroke-width="2"/>
          <!-- 串联电感 L'Δz -->
          <path d="M 154 64 q 7 -14 14 0 q 7 -14 14 0 q 7 -14 14 0 q 7 -14 14 0" fill="none" stroke="#0f766e" stroke-width="2"/>
          <text x="182" y="47" text-anchor="middle" font-size="11.5" fill="#0f766e">L'Δz</text>
          <line x1="210" y1="64" x2="326" y2="64" stroke="#1e293b" stroke-width="2"/>
          <!-- 并联电导 G'Δz -->
          <line x1="248" y1="64" x2="248" y2="86" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="240" y="86" width="16" height="36" fill="#ffffff" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="248" y1="122" x2="248" y2="144" stroke="#1e293b" stroke-width="1.8"/>
          <text x="225" y="108" text-anchor="middle" font-size="11" fill="#c2410c">G'Δz</text>
          <!-- 并联电容 C'Δz -->
          <line x1="296" y1="64" x2="296" y2="98" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="284" y1="98" x2="308" y2="98" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="284" y1="108" x2="308" y2="108" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="296" y1="108" x2="296" y2="144" stroke="#1e293b" stroke-width="1.8"/>
          <text x="322" y="108" text-anchor="middle" font-size="11" fill="#c2410c">C'Δz</text>
          <!-- 地线与右端口 -->
          <line x1="44" y1="144" x2="326" y2="144" stroke="#1e293b" stroke-width="2"/>
          <circle cx="326" cy="64" r="3.5" fill="#0f766e"/>
          <circle cx="326" cy="144" r="3.5" fill="#0f766e"/>
          <text x="364" y="108" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="600">V(z+Δz)</text>

          <!-- 右侧：γ = α + jβ 物理分解 -->
          <rect x="415" y="18" width="308" height="150" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="569" y="40" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">行波因子 e^(−γz) = e^(−αz) · e^(−jβz)</text>
          <path d="M 438 106 Q 456 54, 474 106 T 510 106 T 546 106 T 582 106 T 618 106 T 654 106 T 690 106" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,3"/>
          <!-- 衰减正弦 -->
          <path d="M 438 106 Q 454 58, 470 106 Q 486 146, 502 106 Q 518 72, 534 106 Q 550 134, 566 106 Q 582 82, 598 106 Q 614 125, 630 106 Q 646 90, 662 106 Q 678 119, 694 106" fill="none" stroke="#0f766e" stroke-width="2.4"/>
          <!-- 包络线 -->
          <path d="M 438 66 Q 560 82, 694 95" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-dasharray="5,3"/>
          <text x="646" y="76" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="600">α 管幅度衰减</text>
          <text x="569" y="156" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="600">β = 2π/λ 管空间相位滞后（每走 λ 滞后 2π）</text>
        </svg>
      `,
      diagramCaption: "图 2-2 左：有限长度 Δz 的微元近似电路（取极限 Δz→0 得电报方程）；右：复传播常数 γ 的实部与虚部分别控制衰减与相移。",
      body: `
        <div class="sec-block">
          <h3>物理模型：把长线切成无限多段，再取极限 Δz → 0</h3>
          <p>双导线必然存在导体电阻 <span class="m">R'</span>（Ω/m）、载流磁场产生的电感 <span class="m">L'</span>（H/m）、介质漏电导 <span class="m">G'</span>（S/m）以及两导体间电场产生的电容 <span class="m">C'</span>（F/m）。</p>
          <p>对一小段 <span class="m">Δz</span> 用集总电路近似写出 KVL 与 KCL，再令 <strong><span class="m">Δz → 0</span> 取极限</strong>，就得到精确的<strong>电报方程</strong>（相量形式）：</p>
          <div class="math-block">
            <span class="frac"><span class="num">dV(z)</span><span class="den">dz</span></span> = −(R' + jωL') I(z)，
            &nbsp;&nbsp;&nbsp;
            <span class="frac"><span class="num">dI(z)</span><span class="den">dz</span></span> = −(G' + jωC') V(z)
            <span class="eq-tag">(2-1)</span>
          </div>
        </div>

        <div class="sec-block">
          <h3>消元得波动方程：解天然分成“向右走”和“向左走”两列波</h3>
          <p>对第一式再求导并代入第二式，令复传播常数 <span class="m">γ = √[(R'+jωL')(G'+jωC')] = α + jβ</span>，得到二阶微分方程 <span class="m">d²V/dz² − γ²V = 0</span>，其通解为：</p>
          <div class="math-block">
            V(z) = V<sup>+</sup> e<sup>−γz</sup> + V<sup>−</sup> e<sup>+γz</sup>，
            &nbsp;&nbsp;&nbsp;
            I(z) = <span class="frac"><span class="num">V<sup>+</sup></span><span class="den">Z<sub>0</sub></span></span> e<sup>−γz</sup> − <span class="frac"><span class="num">V<sup>−</sup></span><span class="den">Z<sub>0</sub></span></span> e<sup>+γz</sup>
            <span class="eq-tag">(2-2)</span>
          </div>
          <p><strong>符号逐项对应</strong>：<span class="m">e<sup>−αz</sup></span> 控制波幅按指数衰减（<span class="m">α</span> 为衰减常数，单位 Np/m）；<span class="m">e<sup>−jβz</sup></span> 控制相位随位置滞后（<span class="m">β = 2π/λ</span> 为相位常数，单位 rad/m）。无耗线（<span class="m">R'=0, G'=0</span>）时，<span class="m">α = 0</span>，<span class="m">β = ω√(L'C')</span>。</p>
        </div>

        <div class="warn-box">
          <strong>准确条件提醒：</strong>
          <br/>① <strong>TEM 波</strong>（横电磁波）是指<strong>电场 E 与磁场 H 均垂直于传播方向</strong>，不是“电磁波横向传播”。
          <br/>② 关系式 <span class="m">L'C' = με</span> 及 <span class="m">v<sub>p</sub> = 1/√(L'C') = 1/√(με)</span> 仅在<strong>均匀各向同性介质、理想无耗 TEM 模型</strong>下严格成立；像微带线这类非均匀介质（准 TEM）需改用有效介电常数 <span class="m">ε<sub>eff</sub></span>。
        </div>
      `,
      source: "第 2 章核心推导 · 对应 Lecture 1–2 电报方程与行波解",
      nextId: "p02-03"
    },
    {
      id: "p02-03",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "concept",
      typeLabel: "直觉破冰",
      title: "2.3 为什么 50 Ω 特性阻抗的同轴线自己并不发热？",
      question: "听到“50 Ω”，初学者第一反应往往是“里面藏了个 50 Ω 电阻会发热耗电”。可一根理想无耗同轴线明明只有电感 L' 和电容 C'，这个实数 50 Ω 到底是什么？",
      body: `
        <div class="sec-block">
          <h3>从行波解直接读出特性阻抗 Z₀ 的真面目</h3>
          <p>把式 (2-2) 中单独向右行进的入射波拿出来，求任意位置处“入射电压”与“入射电流”之比，你会发现位置因子 <span class="m">e<sup>−γz</sup></span> 干净地约掉了：</p>
          <div class="math-block">
            Z<sub>0</sub> = <span class="frac"><span class="num">V<sup>+</sup>(z)</span><span class="den">I<sup>+</sup>(z)</span></span>
            = √<span class="frac"><span class="num">R' + jωL'</span><span class="den">G' + jωC'</span></span>
            &nbsp;&nbsp;→&nbsp;&nbsp;
            <span style="color:#0f766e;font-weight:700;">无耗线：Z<sub>0</sub> = √(L' / C')</span>
            <span class="eq-tag">(2-3)</span>
          </div>
          <p>看到了吗？无耗线的 <span class="m">Z<sub>0</sub></span> 由单位长度的<strong>电感与电容比值</strong>决定，是一个纯实数（如 50 Ω 或 75 Ω），与线长无关、与频率无关。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">微型数值直觉：能量是被“搬运”走了，不是被“烧掉”了</div>
          <p style="margin:0;">想象一根无限长的 50 Ω 无耗同轴线，端口接上峰值 10 V 的正弦源。源端需要不断给前方新一段的分布电容 <span class="m">C'</span> 充电、给分布电感 <span class="m">L'</span> 建磁场，因此必须源源不断输出电流 <span class="m">I<sup>+</sup> = 10 V / 50 Ω = 0.2 A</span>。从电源视角看，流出去的电流与电压同相、一去不复返，表现得<strong>活脱脱像一个 50 Ω 电阻</strong>——区别在于：电阻把能量变成了热，而无耗传输线把电磁能量顺着导线一路送往远方负载！</p>
        </div>

        <div class="checkpoint-box">
          <strong>理解检查点：</strong>为什么反向波的电流项前面带一个<strong>负号</strong>（式 2-2 中的 <span class="m">−V<sup>−</sup>/Z<sub>0</sub></span>）？因为我们预先规定电流正方向一律向右（从信源指向负载）；向左传播的反射波，电压极性不变而能量/电荷净流动方向向左，所以它的电流数值是负的。
        </div>
      `,
      source: "第 2 章概念 · 破除“特性阻抗是耗能电阻”的常见误解",
      nextId: "p02-04"
    },
    {
      id: "p02-04",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "concept",
      typeLabel: "核心机制",
      title: "2.4 阻抗不匹配时，为什么波一定会反弹？",
      question: "为什么负载 Z_L 只要不等于 Z₀，传输线上就必然凭空冒出一列往回走的反射波？反射功率是不是就白白烧掉了？",
      diagram: `
        <svg viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-t4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
            <marker id="arr-o4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
            </marker>
          </defs>
          <!-- 传输线 -->
          <line x1="60" y1="54" x2="510" y2="54" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="60" y1="114" x2="510" y2="114" stroke="#1e293b" stroke-width="2.5"/>
          <text x="275" y="138" text-anchor="middle" font-size="12.5" fill="#475569">无耗传输线：特性阻抗 Z₀ = 50 Ω</text>

          <!-- 入射波 -->
          <line x1="110" y1="74" x2="430" y2="74" stroke="#0f766e" stroke-width="2.5" marker-end="url(#arr-t4)"/>
          <text x="270" y="68" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">入射波 V⁺，比值固定为 V⁺/I⁺ = Z₀</text>

          <!-- 反射波 -->
          <line x1="430" y1="98" x2="110" y2="98" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="6,3" marker-end="url(#arr-o4)"/>
          <text x="270" y="110" text-anchor="middle" font-size="12.5" fill="#c2410c" font-weight="700">反射波 V⁻ = Γ_L · V⁺（被迫诞生来调和边界矛盾）</text>

          <!-- 负载边界 -->
          <line x1="510" y1="36" x2="510" y2="130" stroke="#94a3b8" stroke-dasharray="4,3"/>
          <rect x="536" y="50" width="90" height="68" rx="7" fill="#fff6f1" stroke="#c2410c" stroke-width="2"/>
          <text x="581" y="79" text-anchor="middle" font-size="14" fill="#c2410c" font-weight="700">负载 Z_L</text>
          <text x="581" y="100" text-anchor="middle" font-size="11.5" fill="#7c2d12">强制 V_L/I_L = Z_L</text>
          <line x1="510" y1="54" x2="536" y2="54" stroke="#1e293b" stroke-width="2"/>
          <line x1="510" y1="114" x2="536" y2="114" stroke="#1e293b" stroke-width="2"/>
          <text x="510" y="26" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">z = 0（负载面）</text>
        </svg>
      `,
      diagramCaption: "图 2-3 反射的本质不是“撞到一堵物理墙”，而是两个欧姆定律在负载面 z=0 上无法同时满足，迫使反向波出现。",
      body: `
        <div class="sec-block">
          <h3>矛盾产生：两套规矩在负载面打架</h3>
          <p>设负载位于坐标 <span class="m">z = 0</span>。向右奔跑的入射波在传输线上只认一条规矩：<span class="m">V<sup>+</sup>/I<sup>+</sup> = Z<sub>0</sub></span>。可一旦抵达负载端，负载两端电压与电流必须服从欧姆定律：<span class="m">V(0)/I(0) = Z<sub>L</sub></span>。</p>
          <p>如果 <span class="m">Z<sub>L</sub> ≠ Z<sub>0</sub></span>，光靠一列入射波绝不可能同时满足两个不同的比值！唯一的出路，就是在负载处激发一列向左走的反射波 <span class="m">V<sup>−</sup></span>（带负电流 <span class="m">−V<sup>−</sup>/Z<sub>0</sub></span>），联立边界条件解出<strong>负载电压反射系数</strong>：</p>
          <div class="math-block">
            <span class="frac"><span class="num">V<sup>+</sup> + V<sup>−</sup></span><span class="den">(V<sup>+</sup> − V<sup>−</sup>) / Z<sub>0</sub></span></span> = Z<sub>L</sub>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            Γ<sub>L</sub> = <span class="frac"><span class="num">V<sup>−</sup></span><span class="den">V<sup>+</sup></span></span> = <span class="frac"><span class="num">Z<sub>L</sub> − Z<sub>0</sub></span><span class="den">Z<sub>L</sub> + Z<sub>0</sub></span></span>
            <span class="eq-tag">(2-4)</span>
          </div>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">三个极端特例，立刻检验公式直觉</div>
          <ul style="margin:4px 0 0;padding-left:20px;">
            <li><strong>完全匹配</strong> <span class="m">Z<sub>L</sub> = Z<sub>0</sub></span>：<span class="m">Γ<sub>L</sub> = 0</span>，没有矛盾，零反射。</li>
            <li><strong>末端开路</strong> <span class="m">Z<sub>L</sub> → ∞</span>：<span class="m">Γ<sub>L</sub> = +1</span>，电流必须为零，于是反射波电压与入射波同相叠加成双倍电压。</li>
            <li><strong>末端短路</strong> <span class="m">Z<sub>L</sub> = 0</span>：<span class="m">Γ<sub>L</sub> = −1</span>，电压必须为零，于是反射波电压与入射波反相抵消。</li>
          </ul>
        </div>

        <div class="warn-box">
          <strong>功率公式与常见误解纠正（采用峰值相量）：</strong>
          <br/>入射平均功率 <span class="m">P<sup>+</sup> = |V<sup>+</sup>|² / (2Z<sub>0</sub>)</span>，反射平均功率 <span class="m">P<sup>−</sup> = |Γ<sub>L</sub>|² P<sup>+</sup></span>，负载净吸收功率 <span class="m">P<sub>L</sub> = (1 − |Γ<sub>L</sub>|²) P<sup>+</sup></span>。
          <br/><strong>注意：</strong>反射功率 <span class="m">P<sup>−</sup></span> 是<strong>返回信源侧的功率</strong>，并不一定等于“白白耗散掉的功率”——它最终是否耗散为热，取决于信源内阻与匹配情况（但确实会导致负载收不到满额功率，严重时还会打坏功放管）。
        </div>
      `,
      source: "第 2 章核心机制 · 对应 Lecture 2 反射系数与功率分配",
      nextId: "p02-05"
    },
    {
      id: "p02-05",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "concept",
      typeLabel: "核心机制",
      title: "2.5 驻波怎么叠出来？驻波比 S 和波谷位置各管什么？",
      question: "我们在实验里没法拿万用表直接测出“入射波”和“反射波”各自多大，只能沿线量总电压幅度 |V(l)|。怎么从总电压的波峰与波谷，反推出复数反射系数 Γ_L？",
      diagram: `
        <svg viewBox="0 0 740 180" xmlns="http://www.w3.org/2000/svg">
          <!-- 坐标轴 -->
          <line x1="60" y1="142" x2="680" y2="142" stroke="#475569" stroke-width="1.5"/>
          <line x1="680" y1="24" x2="680" y2="142" stroke="#c2410c" stroke-width="2"/>
          <text x="680" y="18" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">负载 l = 0</text>
          <text x="72" y="158" font-size="11.5" fill="#475569">← 向信源（l 增大）</text>

          <!-- 驻波电压包络 |V(l)|，设 λ/2 = 240px，最近波谷在 l_min = 0.2λ = 96px (x=584)，下一波谷在 x=344，再下一在 x=104 -->
          <path d="M 104 114 C 144 114, 174 38, 224 38 C 274 38, 304 114, 344 114 C 384 114, 414 38, 464 38 C 514 38, 544 114, 584 114 C 624 114, 650 56, 680 45" fill="none" stroke="#0f766e" stroke-width="2.8"/>

          <!-- 波峰虚线 -->
          <line x1="60" y1="38" x2="680" y2="38" stroke="#0f766e" stroke-dasharray="4,4" stroke-opacity="0.5"/>
          <text x="48" y="42" text-anchor="end" font-size="11" fill="#0f766e">|V|_max</text>
          <!-- 波谷虚线 -->
          <line x1="60" y1="114" x2="680" y2="114" stroke="#c2410c" stroke-dasharray="4,4" stroke-opacity="0.5"/>
          <text x="48" y="118" text-anchor="end" font-size="11" fill="#c2410c">|V|_min</text>

          <!-- 标注 λ/2 -->
          <line x1="344" y1="114" x2="344" y2="138" stroke="#c2410c" stroke-dasharray="3,2"/>
          <line x1="584" y1="114" x2="584" y2="138" stroke="#c2410c" stroke-dasharray="3,2"/>
          <line x1="348" y1="130" x2="580" y2="130" stroke="#0f766e" stroke-width="1.6"/>
          <text x="464" y="126" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">相邻波谷间距 Δl = λ / 2</text>

          <!-- 标注 l_min -->
          <line x1="588" y1="130" x2="676" y2="130" stroke="#c2410c" stroke-width="1.8"/>
          <text x="632" y="158" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">最近波谷 l_min</text>

          <!-- 标记圆点 -->
          <circle cx="584" cy="114" r="4.5" fill="#c2410c"/>
          <circle cx="344" cy="114" r="4.5" fill="#c2410c"/>
          <circle cx="464" cy="38" r="4.5" fill="#0f766e"/>
          <text x="464" y="28" text-anchor="middle" font-size="11" fill="#0f766e">同相叠加：Γ = +|Γ|</text>
          <text x="584" y="102" text-anchor="middle" font-size="11" fill="#c2410c">反相相消：Γ = −|Γ|</text>
        </svg>
      `,
      diagramCaption: "图 2-4 无耗线上的驻波电压分布 |V(l)|：三个可测几何量（波峰/波谷比值、相邻波谷间距、最近波谷位置）精确锁定未知负载。",
      body: `
        <div class="sec-block">
          <h3>为什么沿线反射系数会按 2βl 旋转？</h3>
          <p>改用“距负载的距离 <span class="m">l = −z</span>”来标位置。从负载向信源退后距离 <span class="m">l</span> 时，入射波早出发了一段（相位超前 <span class="m">+βl</span>），反射波多走了一段（相位滞后 <span class="m">−βl</span>）。两者一除，相位差正好拉开了两倍：</p>
          <div class="math-block">
            Γ(l) = <span class="frac"><span class="num">V<sup>−</sup> e<sup>−jβl</sup></span><span class="den">V<sup>+</sup> e<sup>+jβl</sup></span></span>
            = Γ<sub>L</sub> e<sup>−j2βl</sup>
            = |Γ<sub>L</sub>| e<sup>j(θ<sub>L</sub> − 2βl)</sup>
            <span class="eq-tag">(2-5)</span>
          </div>
          <p>每移动半个波长（<span class="m">Δl = λ/2</span>），<span class="m">2βΔl = 2π</span>，相位转完一整圈，总电压幅度就精确重复一次——这就是<strong>驻波半波长周期性</strong>的根源。</p>
        </div>

        <div class="sec-block">
          <h3>驻波比 S 锁定模长，波谷位置 l_min 锁定相位</h3>
          <p>任意处总电压幅度 <span class="m">|V(l)| = |V<sup>+</sup>| · |1 + Γ(l)|</span>。当入射与反射同相（<span class="m">Γ = +|Γ|</span>）时出现波峰 <span class="m">|V|<sub>max</sub></span>；反相（<span class="m">Γ = −|Γ|</span>）时出现波谷 <span class="m">|V|<sub>min</sub></span>。定义<strong>电压驻波比</strong>：</p>
          <div class="math-block">
            S = <span class="frac"><span class="num">|V|<sub>max</sub></span><span class="den">|V|<sub>min</sub></span></span> = <span class="frac"><span class="num">1 + |Γ|</span><span class="den">1 − |Γ|</span></span>
            &nbsp;&nbsp;⇔&nbsp;&nbsp;
            |Γ| = <span class="frac"><span class="num">S − 1</span><span class="den">S + 1</span></span>
            <span class="eq-tag">(2-6)</span>
          </div>
          <p>而在电压最小值（波谷）<span class="m">l<sub>min</sub></span> 处，由于反相相消，此处反射系数必为负实数 <strong><span class="m">Γ(l<sub>min</sub>) = −|Γ|</span></strong>（归一化阻抗 <span class="m">z<sub>min</sub> = 1/S</span>）。代回式 (2-5) 立刻反解出负载反射系数：</p>
          <div class="math-block">
            Γ<sub>L</sub> = Γ(l<sub>min</sub>) e<sup>+j2βl<sub>min</sub></sup> = −|Γ| e<sup>j2βl<sub>min</sub></sup>
            <span class="eq-tag">(2-7)</span>
          </div>
        </div>
      `,
      source: "第 2 章核心机制 · 对应 Lecture 3 驻波与开槽线原理",
      nextId: "p02-06"
    },
    {
      id: "p02-06",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "example",
      typeLabel: "真题级例题",
      title: "2.6 例题：50 Ω 开槽线测得 S=3、相邻波谷 30 cm、最近波谷 12 cm，求负载阻抗",
      question: "某 Z₀ = 50 Ω 无耗开槽线测得电压驻波比 S = 3，相邻两个电压最小值相距 Δl = 30 cm，距负载最近的电压最小值位于 l_min = 12 cm 处。求未知负载复阻抗 Z_L。（与 2020 真题第 1 题同型）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>三个测量条件各司其职，缺一不可：</p>
          <table class="rf-table">
            <thead><tr><th>已知测量量</th><th>直接锁定的物理量</th><th>依据原理</th></tr></thead>
            <tbody>
              <tr><td>相邻波谷间距 <span class="m">Δl = 30 cm</span></td><td>波长 <span class="m">λ = 2Δl = 60 cm</span></td><td>驻波半波长周期性</td></tr>
              <tr><td>驻波比 <span class="m">S = 3</span></td><td>反射系数模 <span class="m">|Γ| = (S−1)/(S+1)</span></td><td>波峰波谷幅度比</td></tr>
              <tr><td>最近波谷 <span class="m">l<sub>min</sub> = 12 cm</span></td><td>反射系数相位 <span class="m">θ<sub>L</sub></span></td><td>波谷处 <span class="m">Γ(l<sub>min</sub>) = −|Γ|</span>，再退回负载</td></tr>
            </tbody>
          </table>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算（公式法，与圆图法完全等价）</div>
          <p><strong>第一步：求波长与相对电长度。</strong></p>
          <div class="math-block">
            λ = 2Δl = 60 cm = 0.6 m，
            &nbsp;&nbsp;
            <span class="frac"><span class="num">l<sub>min</sub></span><span class="den">λ</span></span> = <span class="frac"><span class="num">12</span><span class="den">60</span></span> = 0.2（无量纲，即 l<sub>min</sub> = 0.2λ）
          </div>
          <p><strong>第二步：求反射系数模长。</strong></p>
          <div class="math-block">
            |Γ| = <span class="frac"><span class="num">S − 1</span><span class="den">S + 1</span></span> = <span class="frac"><span class="num">3 − 1</span><span class="den">3 + 1</span></span> = 0.5
          </div>
          <p><strong>第三步：从波谷 <span class="m">Γ(l<sub>min</sub>) = −0.5 = 0.5∠180°</span> 退回负载求 <span class="m">Γ<sub>L</sub></span>。</strong></p>
          <p>相位角改变量 <span class="m">2βl<sub>min</sub> = 4π × (l<sub>min</sub>/λ) = 4π × 0.2 = 0.8π = 144°</span>。由式 (2-7)：</p>
          <div class="math-block">
            Γ<sub>L</sub> = 0.5 ∠(180° + 144°) = 0.5 ∠324° = 0.5 ∠−36° ≈ 0.4045 − j0.2939
          </div>
          <p><strong>第四步：由 <span class="m">Γ<sub>L</sub></span> 反求负载阻抗 <span class="m">Z<sub>L</sub></span>。</strong></p>
          <div class="math-block">
            Z<sub>L</sub> = Z<sub>0</sub> <span class="frac"><span class="num">1 + Γ<sub>L</sub></span><span class="den">1 − Γ<sub>L</sub></span></span>
            = 50 × <span class="frac"><span class="num">1.4045 − j0.2939</span><span class="den">0.5955 + j0.2939</span></span>
            = 50 × <span class="frac"><span class="num">0.7500 − j0.5878</span><span class="den">0.4410</span></span>
            ≈ <strong>85.0 − j66.6 Ω</strong>
          </div>
          <p><strong>物理意义</strong>：虚部为负，说明未知负载呈<strong>容性</strong>；实部 85.0 Ω 大于 50 Ω，失配导致 25%（<span class="m">|Γ|² = 0.25</span>）的入射功率被反射回信源侧。</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li><strong>极限/符号定性检查</strong>：波谷到负载的距离 <span class="m">0.2λ &lt; 0.25λ</span>（不到四分之一波长）。从波谷（圆图负实轴 <span class="m">180°</span>）逆时针往负载转 <span class="m">144°</span>，必然落在第四象限（下半圆），下半圆恒为容性（<span class="m">X<sub>L</sub> &lt; 0</span>），符号无误！</li>
            <li><strong>代回验算</strong>：算 <span class="m">|(85−j66.6−50)/(85−j66.6+50)| = |35−j66.6| / |135−j66.6| = 75.24 / 150.53 ≈ 0.500</span>，精确还原 <span class="m">S = 3</span>！</li>
            <li><strong>量纲自查</strong>：务必写 <span class="m">l<sub>min</sub>/λ = 0.2</span> 或 <span class="m">l<sub>min</sub> = 0.2λ</span>，切忌写成 <span class="m">l<sub>min</sub>/λ = 0.2λ</span>。</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>如果题目改给“距负载最近的<strong>电压最大值（波峰）</strong>在 12 cm 处”，其他条件不变，负载阻抗会变成感性还是容性？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看思路与答案</button>
            <div class="reveal-content">
              波峰处 <span class="m">Γ(l<sub>max</sub>) = +0.5 = 0.5∠0°</span>。退回负载逆时针加 <span class="m">144°</span>，得 <span class="m">Γ<sub>L</sub> = 0.5∠+144°</span>（落在上半圆第二象限），因此负载变为<strong>感性</strong>（<span class="m">Z<sub>L</sub> ≈ 19.3 + j15.1 Ω</span>）。你也可以直接跳到第 3 章 3.4 节交互实验室拖动滑块亲眼验证！
            </div>
          </div>
        </div>
      `,
      source: "第 2 章核心例题 · 对标 2020 真题第 1 题（开槽线反推负载）",
      nextId: "p02-07"
    },
    {
      id: "p02-07",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "concept",
      typeLabel: "核心推导",
      title: "2.7 一段传输线怎么改变输入阻抗？开短路法如何测参数？",
      question: "既然沿线移动会让反射系数旋转，那么从距离负载 l 处往负载看进去，等效输入阻抗 Z_in(l) 会变成什么？怎么只用开路和短路两次测量，就能把未知传输线的特性阻抗测出来？",
      body: `
        <div class="sec-block">
          <h3>输入阻抗公式：把 Γ(l) 换回阻抗的直接结果</h3>
          <p>把式 (2-5) 的 <span class="m">Γ(l) = Γ<sub>L</sub> e<sup>−j2βl</sup></span> 代入 <span class="m">Z<sub>in</sub>(l) = Z<sub>0</sub> [1+Γ(l)]/[1−Γ(l)]</span>，利用欧拉公式化简，即得无耗传输线的<strong>输入阻抗变换公式</strong>：</p>
          <div class="math-block">
            Z<sub>in</sub>(l) = Z<sub>0</sub> <span class="frac"><span class="num">Z<sub>L</sub> + j Z<sub>0</sub> tan(βl)</span><span class="den">Z<sub>0</sub> + j Z<sub>L</sub> tan(βl)</span></span>
            <span class="eq-tag">(2-8)</span>
          </div>
          <p>记住两个最常用、能直接省去大量计算的特殊长度：</p>
          <ul>
            <li><strong>半波长复现</strong>（<span class="m">l = λ/2</span>，<span class="m">tan(βl) = 0</span>）：<span class="m">Z<sub>in</sub> = Z<sub>L</sub></span>，像一根透明延长线。</li>
            <li><strong>四分之一波长倒数变换</strong>（<span class="m">l = λ/4</span>，<span class="m">tan(βl) → ∞</span>）：<span class="m">Z<sub>in</sub> = Z<sub>0</sub>² / Z<sub>L</sub></span>，能把短路变开路、把低阻变高阻！</li>
          </ul>
        </div>

        <div class="sec-block">
          <h3>开短路法：末端分别短路与开路，消掉一切未知数</h3>
          <p>在式 (2-8) 中分别令 <span class="m">Z<sub>L</sub> = 0</span>（短路）和 <span class="m">Z<sub>L</sub> → ∞</span>（开路），得到两个纯电抗：</p>
          <div class="math-block">
            Z<sub>in</sub><sup>sc</sup> = j Z<sub>0</sub> tan(βl)，
            &nbsp;&nbsp;&nbsp;
            Z<sub>in</sub><sup>oc</sup> = −j Z<sub>0</sub> cot(βl)
            <span class="eq-tag">(2-9)</span>
          </div>
          <p>把两式<strong>一乘一除</strong>，立刻得到工程测量中最经典的开短路法公式：</p>
          <div class="math-block">
            Z<sub>0</sub> = √( Z<sub>in</sub><sup>sc</sup> · Z<sub>in</sub><sup>oc</sup> )，
            &nbsp;&nbsp;&nbsp;
            tan(βl) = ± √<span class="frac"><span class="num">−Z<sub>in</sub><sup>sc</sup></span><span class="den">Z<sub>in</sub><sup>oc</sup></span></span>
            <span class="eq-tag">(2-10)</span>
          </div>
        </div>

        <div class="warn-box">
          <strong>极易丢分的符号与周期细节：</strong>
          <br/>开平方求 <span class="m">tan(βl)</span> 时<strong>必须保留正负号</strong>！具体怎么定符号？不需要瞎猜：
          <br/>① 由 <span class="m">Z<sub>in</sub><sup>sc</sup> = j X<sub>in</sub><sup>sc</sup> = j Z<sub>0</sub> tan(βl)</span> 可知，<strong><span class="m">tan(βl)</span> 的正负号与已知短路电抗 <span class="m">X<sub>in</sub><sup>sc</sup></span> 的正负号完全一致</strong>（感性取正，容性取负）。
          <br/>② 确定正切值后，再利用题目给出的线长范围（如 <span class="m">0 &lt; l &lt; λ/2</span>）消除 <span class="m">βl + kπ</span> 的<strong>周期歧义</strong>。
        </div>
      `,
      source: "第 2 章核心推导 · 对应 Lecture 3–4 输入阻抗与开短路法",
      nextId: "p02-08"
    },
    {
      id: "p02-08",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "example",
      typeLabel: "典型例题",
      title: "2.8 例题：用开短路法求未知无耗线的特性阻抗与电长度",
      question: "测得某段未知无耗传输线（已知线长满足 0 < l < λ/2）在末端短路时的输入阻抗为 Z_in^sc = −j100 Ω，末端开路时的输入阻抗为 Z_in^oc = +j25 Ω。求该传输线的特性阻抗 Z₀ 和电长度 l / λ。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>已知无耗线的开路与短路输入阻抗，直接选用开短路法式 (2-10)。同时先看一眼短路电抗符号：<span class="m">X<sub>in</sub><sup>sc</sup> = −100 Ω &lt; 0</span>（容性），立刻预警：<span class="m">tan(βl)</span> 必为负，线长必然落在 <span class="m">(λ/4, λ/2)</span> 之间！</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：求特性阻抗 <span class="m">Z<sub>0</sub></span>。</strong></p>
          <div class="math-block">
            Z<sub>0</sub> = √( (−j100) × (+j25) ) = √( −j² × 2500 ) = √2500 = <strong>50 Ω</strong>
          </div>
          <p><strong>第二步：求 <span class="m">tan(βl)</span>（保留正负号并据短路电抗定号）。</strong></p>
          <div class="math-block">
            tan(βl) = ± √<span class="frac"><span class="num">−(−j100)</span><span class="den">+j25</span></span> = ± √4 = ±2
          </div>
          <p>因为 <span class="m">Z<sub>in</sub><sup>sc</sup> = j Z<sub>0</sub> tan(βl) = −j100 Ω</span>，且 <span class="m">Z<sub>0</sub> = 50 Ω &gt; 0</span>，所以必须取<strong>负号</strong>：<span class="m">tan(βl) = −2</span>。</p>
          <p><strong>第三步：结合线长范围消除周期歧义。</strong></p>
          <p>由 <span class="m">0 &lt; l &lt; λ/2</span> 得 <span class="m">0° &lt; βl &lt; 180°</span>。在此区间内满足 <span class="m">tan(βl) = −2</span> 的唯一角度为：</p>
          <div class="math-block">
            βl = 180° − arctan(2) ≈ 180° − 63.43° = 116.57°
          </div>
          <p>换算为电长度：<span class="m">l / λ = βl / 360° = 116.57° / 360° ≈ <strong>0.324</strong></span>（即 <span class="m">l ≈ 0.324λ</span>）。</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <p>代回式 (2-9) 验算：<span class="m">Z<sub>in</sub><sup>sc</sup> = j · 50 · tan(116.57°) = j · 50 · (−2) = −j100 Ω</span>；<span class="m">Z<sub>in</sub><sup>oc</sup> = −j · 50 / (−2) = +j25 Ω</span>，与题设分毫不差！</p>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若题目没有给出 <span class="m">l &lt; λ/2</span>，而是告诉你 <span class="m">λ/2 &lt; l &lt; λ</span>，答案中的 <span class="m">Z<sub>0</sub></span> 和 <span class="m">l</span> 分别怎么变？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              <span class="m">Z<sub>0</sub></span> 仍为 <strong>50 Ω</strong>（特性阻抗与线长无关）；而 <span class="m">βl</span> 需加一个周期 <span class="m">180°</span>（即加半个波长），得 <span class="m">l = (0.324 + 0.5)λ = 0.824λ</span>。
            </div>
          </div>
        </div>
      `,
      source: "第 2 章核心例题 · 强化开短路法正负号与周期歧义处理",
      nextId: "p02-09"
    },
    {
      id: "p02-09",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "synthesis",
      typeLabel: "跨章串讲",
      title: "2.9 跨章串讲：一根无耗传输线能改变什么，不能改变什么？",
      question: "为什么我们能用一段传输线把 100 − j50 Ω 的负载变出 50 Ω 的实部，却永远不可能单靠加长一根无耗线就把失配的负载变成完全匹配？",
      body: `
        <div class="sec-block">
          <h3>一条贯穿第 2 章与第 3 章的守恒律</h3>
          <p>盯紧式 (2-5)：<span class="m">Γ(l) = Γ<sub>L</sub> e<sup>−j2βl</sup></span>。因子 <span class="m">e<sup>−j2βl</sup></span> 的模恒等于 1，它是一个纯旋转算子。由此立刻把传输线的本事划清界限：</p>
          <table class="rf-table">
            <thead><tr><th>一根无耗传输线“能改变的”</th><th>一根无耗传输线“绝对改不了的”</th></tr></thead>
            <tbody>
              <tr>
                <td>
                  • 反射系数的<strong>相位</strong>（每走 <span class="m">λ/2</span> 顺时针转一圈）<br/>
                  • 输入阻抗 <span class="m">Z<sub>in</sub>(l)</span> 的实部与虚部（感性/容性可互换）<br/>
                  • 输入导纳 <span class="m">Y<sub>in</sub>(l)</span> 的电导与电纳（可调到 <span class="m">g = 1</span>）
                </td>
                <td>
                  • 反射系数的<strong>模长 <span class="m">|Γ|</span></strong>（永远锁定在同一圆周上）<br/>
                  • <strong>驻波比 S</strong>（线上失配程度不变）<br/>
                  • 反射回信源侧的功率比例 <span class="m">|Γ|²</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="checkpoint-box">
          <strong>通往第 3 章的钥匙：</strong>既然单靠一根主传输线只能沿“等驻波比圆”转圈、永远进不了圆心（<span class="m">Γ = 0</span>），那怎么把阻抗拉进圆心？答案呼之欲出：<strong>先靠主线转到 <span class="m">g = 1</span>（实部达标），再并联一根短截线（或电抗元件）把剩下的虚部抵消掉！</strong>这就是第 3 章单支节匹配的完整逻辑。
        </div>
      `,
      source: "跨章串讲 01 · 连接第 2 章传输线与第 3 章史密斯圆图匹配",
      nextId: "p02-10"
    },
    {
      id: "p02-10",
      chapterId: "ch02",
      chapterNum: 2,
      chapterTitle: "第 2 章 传输线与反射",
      type: "recon",
      typeLabel: "章末重建",
      title: "2.10 从基础机制重建第 2 章",
      question: "第 2 章公式看似有十几条，但全部是从同一个起点分两路推出来的。",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-r2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <rect x="16" y="56" width="150" height="60" rx="8" fill="#0f766e"/>
          <text x="91" y="80" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">微元 KVL/KCL</text>
          <text x="91" y="100" text-anchor="middle" font-size="11" fill="#ccfbf1">Δz→0 得行波与 Z₀</text>

          <!-- 上支：边界→反射→驻波 -->
          <path d="M 166 74 C 198 74, 200 40, 232 40" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r2)"/>
          <rect x="238" y="18" width="196" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="336" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">负载边界 → Γ_L = (Z_L−Z₀)/(Z_L+Z₀)</text>
          <text x="336" y="53" text-anchor="middle" font-size="10.5" fill="#475569">沿线旋转：Γ(l) = Γ_L · e^(−j2βl)</text>

          <line x1="434" y1="40" x2="466" y2="40" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r2)"/>
          <rect x="472" y="18" width="250" height="44" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="597" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">同相峰/反相谷 → S 与开槽线反推</text>
          <text x="597" y="53" text-anchor="middle" font-size="10.5" fill="#475569">Δl=λ/2，|Γ|=(S−1)/(S+1)，Γ(l_min)=−|Γ|</text>

          <!-- 下支：Γ(l)→Z_in→特例 -->
          <path d="M 166 98 C 198 98, 200 132, 232 132" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="238" y="110" width="196" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="336" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">Γ(l) 换回阻抗 → 输入阻抗 Z_in(l)</text>
          <text x="336" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">Z_in = Z₀(1+Γ)/(1−Γ)</text>

          <line x1="434" y1="132" x2="466" y2="132" stroke="#c2410c" stroke-width="2"/>
          <rect x="472" y="110" width="250" height="44" rx="7" fill="#ffffff" stroke="#c2410c"/>
          <text x="597" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">代 Z_L = 0 / ∞ → 开短路法与 λ/4 变换</text>
          <text x="597" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">Z₀ = √(Z_sc·Z_oc)，由 X_sc 定 tan(βl) 符号</text>
        </svg>
      `,
      diagramCaption: "图 2-5 第 2 章双分支重建图：一切都从“微元行波 + 反射系数旋转”长出来。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>行波比值 <span class="m">Z<sub>0</sub> = √(L'/C')</span>（无耗）。</li>
              <li>反射系数定义 <span class="m">Γ<sub>L</sub> = (Z<sub>L</sub>−Z<sub>0</sub>)/(Z<sub>L</sub>+Z<sub>0</sub>)</span>。</li>
              <li>沿线向信源退 <span class="m">l</span>：相位滞后 <span class="m">2βl</span>。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>哪些可以现场推</h4>
            <ul>
              <li><span class="m">S = (1+|Γ|)/(1−|Γ|)</span> 及反解 <span class="m">|Γ| = (S−1)/(S+1)</span>。</li>
              <li>波谷处 <span class="m">Γ = −|Γ|</span>、波峰处 <span class="m">Γ = +|Γ|</span>。</li>
              <li><span class="m">λ/4</span> 倒数、<span class="m">λ/2</span> 复现及开短路法两式。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>开短路法开平方保留 <span class="m">±</span>，由 <span class="m">X<sub>in</sub><sup>sc</sup></span> 定号、线长范围消周期歧义。</li>
              <li>峰值相量功率带 <span class="m">1/2</span>；反射功率不是必然耗散功率。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>一个月后从这里重建</h4>
            <p style="margin:0;font-size:13.5px;">忘掉所有公式后，只写下 <span class="m">Γ = (Z−Z<sub>0</sub>)/(Z+Z<sub>0</sub>)</span> 和 <span class="m">Γ(l) = Γ<sub>L</sub> e<sup>−j2βl</sup></span>，整章的驻波比、开槽线、输入阻抗与开短路法都能现场推回。</p>
          </div>
        </div>
      `,
      source: "第 2 章重建 · 进入第 3 章：史密斯圆图与匹配",
      nextId: "p03-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch2Pages);
})();
