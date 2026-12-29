// 第 4 章：谐振回路与抽头变换
(function () {
  const ch4Pages = [
    {
      id: "p04-01",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "intro",
      typeLabel: "章首导读",
      title: "4.1 一个电感加一个电容，凭什么能从几百个电台里挑出一个？",
      question: "天线把空间里成百上千个频率的无线电波一股脑全灌进了接收机。为什么简简单单把一个电感 L 和一个电容 C 并联在一起，就能只放行目标频率 f₀、把其他频率统统挡在门外？",
      diagram: `
        <svg viewBox="0 0 740 155" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <!-- 左：混合频谱 -->
          <rect x="16" y="20" width="164" height="114" rx="7" fill="#ffffff" stroke="#dce6e3"/>
          <text x="98" y="40" text-anchor="middle" font-size="12" fill="#475569" font-weight="700">天线送来的混合信号</text>
          <line x1="34" y1="112" x2="164" y2="112" stroke="#64748b" stroke-width="1.4"/>
          <line x1="56" y1="112" x2="56" y2="66" stroke="#94a3b8" stroke-width="3"/>
          <line x1="80" y1="112" x2="80" y2="74" stroke="#94a3b8" stroke-width="3"/>
          <line x1="104" y1="112" x2="104" y2="54" stroke="#c2410c" stroke-width="3.5"/>
          <line x1="128" y1="112" x2="128" y2="70" stroke="#94a3b8" stroke-width="3"/>
          <line x1="148" y1="112" x2="148" y2="78" stroke="#94a3b8" stroke-width="3"/>
          <text x="104" y="126" text-anchor="middle" font-size="11" fill="#c2410c" font-weight="700">目标 f₀</text>

          <line x1="180" y1="77" x2="218" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#arr4)"/>

          <!-- 中：LC 并联谐振选频 -->
          <rect x="224" y="20" width="276" height="114" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-width="1.8"/>
          <text x="362" y="42" text-anchor="middle" font-size="13" fill="#115e59" font-weight="700">并联 LC 谐振回路（选频窗口）</text>
          <path d="M 250 112 C 310 112, 336 52, 362 52 C 388 52, 414 112, 474 112" fill="none" stroke="#0f766e" stroke-width="2.6"/>
          <line x1="336" y1="78" x2="388" y2="78" stroke="#c2410c" stroke-width="1.6" stroke-dasharray="3,2"/>
          <text x="362" y="96" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">通频带 B₀.₇ = f₀ / Q_L</text>
          <text x="362" y="124" text-anchor="middle" font-size="11" fill="#475569">仅在 f₀ 处呈最大纯阻，偏离即被短路</text>

          <line x1="500" y1="77" x2="538" y2="77" stroke="#0f766e" stroke-width="2" marker-end="url(#arr4)"/>

          <!-- 右：挑出的单一信号 -->
          <rect x="544" y="20" width="178" height="114" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="633" y="40" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">选出的纯净目标信号</text>
          <line x1="564" y1="112" x2="704" y2="112" stroke="#64748b" stroke-width="1.4"/>
          <line x1="586" y1="112" x2="586" y2="106" stroke="#cbd5e1" stroke-width="2.5"/>
          <line x1="634" y1="112" x2="634" y2="54" stroke="#0f766e" stroke-width="3.8"/>
          <line x1="680" y1="112" x2="680" y2="106" stroke="#cbd5e1" stroke-width="2.5"/>
          <text x="634" y="126" text-anchor="middle" font-size="11" fill="#0f766e" font-weight="700">仅保留 f₀</text>
        </svg>
      `,
      diagramCaption: "图 4-1 谐振回路的使命：利用电感与电容对频率的相反脾气，在目标频率 f₀ 处开出一扇极窄的窗口。",
      body: `
        <div class="sec-block">
          <h3>本章的四个递进问题</h3>
          <ol>
            <li><strong>为什么能选频？</strong>电感挡高频、电容挡低频，在唯一频率 <span class="m">f<sub>0</sub> = 1/(2π√LC)</span> 处两者的电抗/电纳恰好抵消。</li>
            <li><strong>为什么一接上负载，选频窗口就变宽（变钝）了？</strong>因为负载电阻消耗能量，拉低了有载品质因数 <span class="m">Q<sub>L</sub></span>。</li>
            <li><strong>怎么既把信号接出来，又不把 <span class="m">Q<sub>L</sub></span> 拉垮？</strong>用<strong>部分接入（电容抽头或电感抽头）</strong>——本质上只是交流分压与阻抗倍增（<span class="m">R' = R/p²</span>）。</li>
            <li><strong>LC 线圈不够稳怎么办？</strong>换上物理结构如音叉般稳定的<strong>石英晶体谐振器</strong>。</li>
          </ol>
        </div>
      `,
      source: "第 4 章导读 · 对应《高频电子线路》第 1–2 章谐振与抽头",
      nextId: "p04-02"
    },
    {
      id: "p04-02",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "核心机制",
      title: "4.2 串联谐振：电压相量如何反相抵消？1 V 输入为何能在电感上变出 50 V？",
      question: "同样是 ω₀L = 1/(ω₀C)，为什么串联谐振时电感和电容并非没有电压，反而各自顶着比电源高出 Q 倍的高压，却丝毫不违反 KVL 和能量守恒？",
      diagram: `
        <svg viewBox="0 0 740 195" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-p4t" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
            <marker id="arr-p4o" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#c2410c"/>
            </marker>
          </defs>
          <!-- 左：串联谐振电压相量图 -->
          <rect x="16" y="14" width="338" height="168" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="185" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">串联谐振电压相量图（U_L 与 U_C 相差 180° 抵消）</text>
          <!-- 基准电流 I 与 U_R -->
          <line x1="150" y1="104" x2="295" y2="104" stroke="#0f766e" stroke-width="2.6" marker-end="url(#arr-p4t)"/>
          <text x="232" y="96" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">U̇ = U̇_R = R İ（同相）</text>
          <!-- U_L 向上 90° -->
          <line x1="150" y1="104" x2="150" y2="46" stroke="#c2410c" stroke-width="2.8" marker-end="url(#arr-p4o)"/>
          <text x="138" y="64" text-anchor="end" font-size="11.5" fill="#c2410c" font-weight="700">U̇_L = +jQU</text>
          <text x="138" y="79" text-anchor="end" font-size="10.5" fill="#64748b">超前 90°</text>
          <!-- U_C 向下 90° -->
          <line x1="150" y1="104" x2="150" y2="162" stroke="#c2410c" stroke-width="2.8" marker-end="url(#arr-p4o)"/>
          <text x="138" y="146" text-anchor="end" font-size="11.5" fill="#c2410c" font-weight="700">U̇_C = −jQU</text>
          <text x="138" y="161" text-anchor="end" font-size="10.5" fill="#64748b">滞后 90°</text>
          <text x="238" y="156" text-anchor="middle" font-size="11.5" fill="#115e59" font-weight="700">U̇_L + U̇_C = 0</text>

          <!-- 右：串联阻抗 V 型曲线 vs 电流峰形曲线 -->
          <rect x="374" y="14" width="350" height="168" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="549" y="34" text-anchor="middle" font-size="12.5" fill="#115e59" font-weight="700">串联选频：阻抗呈谷形 |Z|，电流呈峰形 |I|</text>
          <line x1="404" y1="146" x2="696" y2="146" stroke="#94a3b8" stroke-width="1.2"/>
          <!-- 阻抗谷形 -->
          <path d="M 416 54 C 480 68, 518 128, 549 128 C 580 128, 618 68, 684 54" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,3"/>
          <!-- 电流峰形 -->
          <path d="M 416 138 C 480 134, 520 52, 549 52 C 578 52, 618 134, 684 138" fill="none" stroke="#0f766e" stroke-width="2.8"/>
          <circle cx="549" cy="52" r="4" fill="#c2410c"/>
          <text x="549" y="164" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">f₀ 处 |Z| 最小 = R → |I| 最大 = U/R</text>
          <text x="454" y="96" font-size="11" fill="#64748b">容性 (f&lt;f₀)</text>
          <text x="614" y="96" font-size="11" fill="#64748b">感性 (f&gt;f₀)</text>
        </svg>
      `,
      diagramCaption: "图 4-2A 串联谐振（电压谐振）：电感与电容电压幅值均放大为 Q 倍，但相位正好相反 180°，对外表现为纯电阻 R。",
      body: `
        <div class="sec-block">
          <h3>从串联阻抗出发：虚部归零，相量反相抵消</h3>
          <p>将理想电阻 <span class="m">R</span>、电感 <span class="m">L</span>、电容 <span class="m">C</span> 串联并由恒压源驱动，三者流过相同电流 <span class="m">İ</span>，总阻抗为：</p>
          <div class="math-block">
            Z = R + j ( ωL − <span class="frac"><span class="num">1</span><span class="den">ωC</span></span> )
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            谐振时 ω<sub>0</sub>L = <span class="frac"><span class="num">1</span><span class="den">ω<sub>0</sub>C</span></span>，&nbsp; Z = R，&nbsp; I<sub>max</sub> = <span class="frac"><span class="num">U</span><span class="den">R</span></span>
          </div>
          <p>此时电感电压 <span class="m">U̇<sub>L</sub> = jω<sub>0</sub>L İ</span> 超前电流 90°，电容电压 <span class="m">U̇<sub>C</sub> = −j/(ω<sub>0</sub>C) İ</span> 滞后电流 90°，两者相位正好相差 180°。所以 <strong><span class="m">U̇<sub>L</sub> + U̇<sub>C</sub> = 0</span></strong>，总电压全落在电阻上 <span class="m">U̇ = U̇<sub>R</sub></span>。</p>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">反直觉微型例子：串联谐振的“电压放大”现象（为什么又称电压谐振）</div>
          <p style="margin:0;">定义串联品质因数 <span class="m">Q = ω<sub>0</sub>L / R = 1 / (ω<sub>0</sub>CR)</span>。谐振时电感与电容两端的电压幅值为 <span class="m">U<sub>L</sub> = U<sub>C</sub> = I<sub>max</sub> · ω<sub>0</sub>L = (U/R)·ω<sub>0</sub>L = <strong>Q · U</strong></span>！<br/>
          代入简单数字：若输入电压只有 <strong>1 V</strong>，而回路 <span class="m">Q = 50</span>，那么谐振瞬间：电阻电压 <strong>1 V</strong>，而电感和电容两端竟各有 <strong>50 V</strong>！<br/>
          • <strong>不违反 KVL</strong>：这两个 50 V 相位相差 180°，相量相加恰好抵消为 0；<br/>
          • <strong>不违反能量守恒</strong>：功率没有被放大，只是电磁能量在电感磁场与电容电场之间高频反复互换，外部电源只负责补充电阻 <span class="m">R</span> 消耗的那一点点热损耗。</p>
        </div>
      `,
      source: "第 4 章核心机制 · 串联谐振（理想 RLC 集中损耗模型）",
      nextId: "p04-02b"
    },
    {
      id: "p04-02b",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "对偶统一",
      title: "4.2B 串并联谐振的完全对偶：懂一个，就能现场推出另一个",
      question: "不需要把串联谐振和并联谐振当成两套独立的知识去死背——从阻抗 Z 与导纳 Y 的对偶关系出发，怎么一张表把它们彻底打通？",
      body: `
        <div class="sec-block">
          <h3>对偶核心：串联看阻抗 Z，并联看导纳 Y，谐振都是虚部归零</h3>
          <div class="math-block">
            串联：Z = R + j ( ωL − <span class="frac"><span class="num">1</span><span class="den">ωC</span></span> )
            &nbsp;&nbsp;&nbsp;&nbsp;⟷&nbsp;&nbsp;&nbsp;&nbsp;
            并联：Y = <span class="frac"><span class="num">1</span><span class="den">R<sub>p</sub></span></span> + j ( ωC − <span class="frac"><span class="num">1</span><span class="den">ωL</span></span> )
          </div>
          <table class="rf-table">
            <thead><tr><th>对比维度</th><th>串联谐振（电压谐振）</th><th>并联谐振（电流谐振）</th></tr></thead>
            <tbody>
              <tr><td><strong>相互抵消的物理量</strong></td><td>电感与电容的<strong>电压相量</strong>（<span class="m">U̇<sub>L</sub>+U̇<sub>C</sub>=0</span>）</td><td>电感与电容的<strong>电流相量</strong>（<span class="m">İ<sub>L</sub>+İ<sub>C</sub>=0</span>）</td></tr>
              <tr><td><strong>谐振时阻抗 / 导纳</strong></td><td>阻抗最小（<span class="m">R</span>），导纳最大</td><td>导纳最小（<span class="m">1/R<sub>p</sub></span>），<strong>阻抗最大（<span class="m">R<sub>p</sub></span>）</strong></td></tr>
              <tr><td><strong>低于 / 高于 <span class="m">f<sub>0</sub></span> 性质</strong></td><td>低于呈<strong>容性</strong>，高于呈<strong>感性</strong></td><td>低于呈<strong>感性</strong>，高于呈<strong>容性</strong></td></tr>
              <tr><td><strong>典型驱动与选频</strong></td><td>恒压源驱动，取电流（或 <span class="m">R</span> 压降）</td><td>恒流源驱动（晶体管集电极），取端电压</td></tr>
              <tr><td><strong>内部放大现象</strong></td><td><strong>电压放大</strong>：<span class="m">U<sub>L</sub> = U<sub>C</sub> = Q U</span></td><td><strong>电流放大</strong>：<span class="m">I<sub>L</sub> = I<sub>C</sub> = Q I</span></td></tr>
              <tr><td><strong>品质因数 <span class="m">Q</span> 公式</strong></td><td><span class="m">Q = ω<sub>0</sub>L / R</span>（串联 <span class="m">R</span> 越大，<span class="m">Q</span> 越小）</td><td><span class="m">Q = R<sub>p</sub> / (ω<sub>0</sub>L)</span>（并联 <span class="m">R<sub>p</sub></span> 越大，<span class="m">Q</span> 越大）</td></tr>
              <tr><td><strong>通频带 <span class="m">B<sub>0.7</sub></span></strong></td><td><span class="m">f<sub>0</sub> / Q</span></td><td><span class="m">f<sub>0</sub> / Q</span></td></tr>
            </tbody>
          </table>
        </div>

        <div class="sec-block">
          <h3>真实线圈的串并转换：为什么 <span class="m">R<sub>p</sub> = Q<sub>0</sub>² r = Q<sub>0</sub> ω<sub>0</sub> L</span>？</h3>
          <p>真实高频电感线圈带有微小串联铜损电阻 <span class="m">r</span>。直接套用第 3 章 3.7 节的串并联等效公式（式 3-1）：在 <span class="m">Q<sub>0</sub> = ω<sub>0</sub>L / r ≫ 1</span>（高 Q 条件）下，串联 <span class="m">r</span> 折算为并联谐振电阻：</p>
          <div class="math-block">
            R<sub>p</sub> = r (1 + Q<sub>0</sub>²) ≈ Q<sub>0</sub>² r = Q<sub>0</sub> ω<sub>0</sub> L = <span class="frac"><span class="num">Q<sub>0</sub></span><span class="den">ω<sub>0</sub> C</span></span> = <span class="frac"><span class="num">L</span><span class="den">r C</span></span>
            <span class="eq-tag">(4-1)</span>
          </div>
          <p style="font-size:13px;color:#64748b;">（以上均基于理想电感、电容与集中等效损耗电阻的 RLC 模型。）</p>
        </div>
      `,
      source: "第 4 章对偶统一 · 用阻抗/导纳对偶把串并联谐振合二为一",
      nextId: "p04-03"
    },
    {
      id: "p04-03",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "核心推导",
      title: "4.3 品质因数 Q、通频带 B₀.₇ 与矩形系数：选频为何越尖越窄？",
      question: "为什么通频带公式一定是 B₀.₇ = f₀ / Q_L？把负载电阻 R_L 接进并联回路后，为什么通频带一定会变宽？",
      body: `
        <div class="sec-block">
          <h3>在谐振频率附近做归一化：一条通用曲线统治所有单调谐回路</h3>
          <p>设并联回路接入信号源内阻与负载电阻后的总并联电导为 <span class="m">G<sub>Σ</sub> = G<sub>0</sub> + G<sub>s</sub>' + G<sub>L</sub>' = 1/R<sub>Σ</sub></span>，定义<strong>有载品质因数</strong>：</p>
          <div class="math-block">
            Q<sub>L</sub> = <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">ω<sub>0</sub> L</span></span> = ω<sub>0</sub> C R<sub>Σ</sub> = <span class="frac"><span class="num">1</span><span class="den">ω<sub>0</sub> L G<sub>Σ</sub></span></span>
            <span class="eq-tag">(4-2)</span>
          </div>
          <p>当信号频率偏离 <span class="m">f<sub>0</sub></span> 一小段 <span class="m">Δf = f − f<sub>0</sub></span>（<span class="m">|Δf| ≪ f<sub>0</sub></span>）时，总导纳 <span class="m">Y(f) ≈ G<sub>Σ</sub> (1 + j · 2 Q<sub>L</sub> Δf / f<sub>0</sub>)</span>。于是归一化谐振曲线（电压幅度与谐振峰值之比）为：</p>
          <div class="math-block">
            <span class="frac"><span class="num">|U(f)|</span><span class="den">|U(f<sub>0</sub>)|</span></span>
            = <span class="frac"><span class="num">1</span><span class="den">√[ 1 + (2 Q<sub>L</sub> Δf / f<sub>0</sub>)² ]</span></span>
            <span class="eq-tag">(4-3)</span>
          </div>
        </div>

        <div class="sec-block">
          <h3>令幅度降到 0.707（1/√2），直接解出通频带 B₀.₇</h3>
          <p>功率降为一半（−3 dB）即电压降为 <span class="m">1/√2 ≈ 0.707</span>，令分母根号里的平方项等于 1：<span class="m">|2 Q<sub>L</sub> Δf / f<sub>0</sub>| = 1</span>，得半带宽 <span class="m">|Δf| = f<sub>0</sub> / (2Q<sub>L</sub>)</span>。左右两边加起来就是总通频带：</p>
          <div class="math-block">
            B<sub>0.7</sub> = 2 |Δf<sub>0.7</sub>| = <span class="frac"><span class="num">f<sub>0</sub></span><span class="den">Q<sub>L</sub></span></span>
            <span class="eq-tag">(4-4)</span>
          </div>
          <p><strong>完整因果链：</strong>接入较低的外部负载电阻 <span class="m">R<sub>L</sub></span> → 总并联电导 <span class="m">G<sub>Σ</sub></span> 增大（总等效电阻 <span class="m">R<sub>Σ</sub></span> 减小） → 每周期被负载抽走的能量比例变大 → <strong><span class="m">Q<sub>L</sub></span> 下降</strong> → 谐振峰变矮变胖 → <strong>通频带 <span class="m">B<sub>0.7</sub></span> 变宽</strong>，邻道干扰更容易漏进来！</p>
        </div>

        <div class="checkpoint-box">
          <strong>矩形系数 <span class="m">K<sub>r0.1</sub></span>（衡量曲线像不像理想矩形）：</strong>定义为幅度降到 0.1 时的带宽与 0.707 带宽之比。由式 (4-3) 令 <span class="m">1/√(1+ξ²) = 0.1</span> 得 <span class="m">ξ = √99 ≈ 9.95</span>，因此<strong>任何单调谐回路的矩形系数恒为 <span class="m">K<sub>r0.1</sub> = B<sub>0.1</sub> / B<sub>0.7</sub> = √99 ≈ 9.95</span></strong>（远大于理想的 1，说明单回路裙边拖尾较宽，需要多级或双调谐才能更接近矩形）。
        </div>
      `,
      source: "第 4 章核心推导 · 对应《高频电子线路》第 2 讲谐振曲线与通频带",
      nextId: "p04-04"
    },
    {
      id: "p04-04",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "直觉还原",
      title: "4.4 为什么要做抽头（部分接入）？把它还原成你早就懂的交流分压",
      question: "上节看到，把 1 kΩ 的负载直接并到高 Q 谐振回路两端，瞬间就把 Q_L 拉垮了。怎么把外部低阻负载“变大”十倍再接进回路？",
      body: `
        <div class="sec-block">
          <h3>物理直觉：不要让负载跨接在最高电压两端，只让它分走一小段电压</h3>
          <p>设整个并联谐振回路顶端的总电压为 <span class="m">U<sub>1</sub></span>。如果不把负载电阻 <span class="m">R<sub>L</sub></span> 直接跨接在 1–3 满电压两端，而是只跨接在回路的某一段抽头 2–3 上，使负载两端拿到的电压只有总电压的 <span class="m">p</span> 倍（<strong>接入系数 <span class="m">p = U<sub>2</sub> / U<sub>1</sub> &lt; 1</span></strong>）。</p>
          <p>用能量守恒（功率相等）一步算出：从回路顶端 1–3 看下去，这个负载等效成了多大的并联电阻 <span class="m">R<sub>L</sub>'</span>？</p>
          <div class="math-block">
            P<sub>L</sub> = <span class="frac"><span class="num">U<sub>2</sub>²</span><span class="den">R<sub>L</sub></span></span>
            = <span class="frac"><span class="num">(p U<sub>1</sub>)²</span><span class="den">R<sub>L</sub></span></span>
            = <span class="frac"><span class="num">U<sub>1</sub>²</span><span class="den">R<sub>L</sub> / p²</span></span>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            R<sub>L</sub>' = <span class="frac"><span class="num">R<sub>L</sub></span><span class="den">p²</span></span>，
            &nbsp;&nbsp;
            G<sub>L</sub>' = p² G<sub>L</sub>
            <span class="eq-tag">(4-5)</span>
          </div>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">微型数值验证：抽头怎么瞬间拯救 Q_L</div>
          <p style="margin:0;">假设回路本身空载谐振电阻 <span class="m">R<sub>p</sub> = 50 kΩ</span>，外部负载 <span class="m">R<sub>L</sub> = 2 kΩ</span>。<br/>
          • <strong>直接全接入（<span class="m">p = 1</span>）</strong>：并联后 <span class="m">R<sub>Σ</sub> = 50 kΩ ∥ 2 kΩ ≈ 1.92 kΩ</span>，<span class="m">Q<sub>L</sub></span> 暴跌至空载的 3.8%！<br/>
          • <strong>改用 <span class="m">p = 0.2</span> 抽头接入</strong>：负载折算到回路顶端的等效电阻暴增 <span class="m">1/p² = 25</span> 倍，变成 <span class="m">R<sub>L</sub>' = 2 kΩ / 0.04 = 50 kΩ</span>！此时 <span class="m">R<sub>Σ</sub> = 50 kΩ ∥ 50 kΩ = 25 kΩ</span>，<span class="m">Q<sub>L</sub></span> 立刻保住了一半，同时正好与回路达成<strong>功率匹配</strong>！</p>
        </div>

        <div class="checkpoint-box">
          <strong>电抗元件同样服从 <span class="m">p²</span> 折算规律：</strong>如果负载端除了电阻 <span class="m">R<sub>L</sub></span> 还并联了一个寄生电容 <span class="m">C<sub>L</sub></span>，由容纳 <span class="m">B<sub>L</sub> = ωC<sub>L</sub></span> 与电导同属导纳可知，折算到回路顶端的等效电容会缩小为 <strong><span class="m">C<sub>L</sub>' = p² C<sub>L</sub></span></strong>——抽头不仅保护了 <span class="m">Q<sub>L</sub></span>，还大幅削弱了后级晶体管寄生电容对谐振频率的漂移影响！
        </div>
      `,
      source: "第 4 章核心机制 · 用功率守恒统一解释部分接入",
      nextId: "p04-05"
    },
    {
      id: "p04-05",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "对比精讲",
      title: "4.5 电容抽头与三种电感抽头的接入系数 p 怎么算？",
      question: "考试给的抽头电路有时是两个电容串联、有时是自耦变压器、有时是两个电感带互感 M。接入系数 p 的公式为什么长得不一样，怎样保证绝不混淆？",
      diagram: `
        <svg viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
          <!-- 图A：电容抽头 -->
          <rect x="14" y="14" width="228" height="158" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="128" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">① 电容抽头（交流容抗分压）</text>
          <!-- 左侧电感 L -->
          <line x1="48" y1="52" x2="180" y2="52" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="48" y1="146" x2="180" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="56" y1="52" x2="56" y2="74" stroke="#1e293b" stroke-width="1.8"/>
          <path d="M 56 74 q 10 6 0 12 q 10 6 0 12 q 10 6 0 12 q 10 6 0 12" fill="none" stroke="#0f766e" stroke-width="2"/>
          <line x1="56" y1="122" x2="56" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <text x="36" y="102" font-size="11.5" fill="#0f766e" font-weight="700">L</text>
          <!-- 右侧 C1 上、C2 下 -->
          <line x1="122" y1="52" x2="122" y2="72" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="110" y1="72" x2="134" y2="72" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="110" y1="80" x2="134" y2="80" stroke="#c2410c" stroke-width="2.2"/>
          <text x="98" y="80" font-size="11" fill="#c2410c">C₁</text>
          <line x1="122" y1="80" x2="122" y2="112" stroke="#1e293b" stroke-width="1.8"/>
          <circle cx="122" cy="96" r="3.5" fill="#c2410c"/>
          <line x1="122" y1="96" x2="180" y2="96" stroke="#c2410c" stroke-width="1.8"/>
          <line x1="110" y1="112" x2="134" y2="112" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="110" y1="120" x2="134" y2="120" stroke="#c2410c" stroke-width="2.2"/>
          <text x="98" y="120" font-size="11" fill="#c2410c">C₂</text>
          <line x1="122" y1="120" x2="122" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <!-- 负载 R_L 并联在 C2 两端 -->
          <rect x="172" y="106" width="16" height="28" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="180" y1="96" x2="180" y2="106" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="180" y1="134" x2="180" y2="146" stroke="#c2410c" stroke-width="1.6"/>
          <text x="205" y="124" font-size="11.5" fill="#c2410c" font-weight="700">R_L</text>
          <text x="128" y="164" text-anchor="middle" font-size="11.5" fill="#115e59" font-weight="700">p = C₁ / (C₁ + C₂)</text>

          <!-- 图B：电感抽头 -->
          <rect x="256" y="14" width="228" height="158" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="370" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">② 电感抽头（三种情况分清）</text>
          <line x1="292" y1="52" x2="424" y2="52" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="292" y1="146" x2="424" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <!-- 左侧电容 C -->
          <line x1="302" y1="52" x2="302" y2="94" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="290" y1="94" x2="314" y2="94" stroke="#0f766e" stroke-width="2.2"/>
          <line x1="290" y1="102" x2="314" y2="102" stroke="#0f766e" stroke-width="2.2"/>
          <line x1="302" y1="102" x2="302" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <text x="278" y="102" font-size="11.5" fill="#0f766e" font-weight="700">C</text>
          <!-- 右侧电感 L2 上、L1 下（负载并 L1） -->
          <line x1="364" y1="52" x2="364" y2="62" stroke="#1e293b" stroke-width="1.8"/>
          <path d="M 364 62 q 10 5 0 10 q 10 5 0 10 q 10 5 0 10" fill="none" stroke="#c2410c" stroke-width="2"/>
          <text x="342" y="80" font-size="11" fill="#c2410c">L₂</text>
          <circle cx="364" cy="96" r="3.5" fill="#c2410c"/>
          <line x1="364" y1="96" x2="424" y2="96" stroke="#c2410c" stroke-width="1.8"/>
          <path d="M 364 102 q 10 5 0 10 q 10 5 0 10 q 10 5 0 10" fill="none" stroke="#c2410c" stroke-width="2"/>
          <text x="342" y="122" font-size="11" fill="#c2410c">L₁</text>
          <line x1="364" y1="132" x2="364" y2="146" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="416" y="106" width="16" height="28" fill="#fff6f1" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="424" y1="96" x2="424" y2="106" stroke="#c2410c" stroke-width="1.6"/>
          <line x1="424" y1="134" x2="424" y2="146" stroke="#c2410c" stroke-width="1.6"/>
          <text x="450" y="124" font-size="11.5" fill="#c2410c" font-weight="700">R_L</text>
          <text x="370" y="164" text-anchor="middle" font-size="11" fill="#115e59" font-weight="700">无互感 L₁/(L₁+L₂) · 紧耦合 N₁/N</text>

          <!-- 图C：变压器耦合 -->
          <rect x="498" y="14" width="228" height="158" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="612" y="34" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">③ 互感变压器耦合</text>
          <path d="M 556 64 q 10 6 0 12 q 10 6 0 12 q 10 6 0 12 q 10 6 0 12" fill="none" stroke="#0f766e" stroke-width="2"/>
          <line x1="582" y1="62" x2="582" y2="122" stroke="#64748b" stroke-width="1.8"/>
          <line x1="588" y1="62" x2="588" y2="122" stroke="#64748b" stroke-width="1.8"/>
          <path d="M 614 72 q -10 6 0 12 q -10 6 0 12 q -10 6 0 12" fill="none" stroke="#c2410c" stroke-width="2"/>
          <text x="536" y="96" font-size="11.5" fill="#0f766e" font-weight="700">N₁</text>
          <text x="632" y="96" font-size="11.5" fill="#c2410c" font-weight="700">N₂</text>
          <text x="612" y="142" text-anchor="middle" font-size="11.5" fill="#475569">全耦合互感 M = k√(L₁L₂)</text>
          <text x="612" y="164" text-anchor="middle" font-size="11.5" fill="#115e59" font-weight="700">p = N₂ / N₁（全耦合）</text>
        </svg>
      `,
      diagramCaption: "图 4-3 三种高频抽头结构：无一例外，全都在算“负载两端电压 U₂ 与回路总电压 U₁ 之比”。",
      body: `
        <div class="sec-block">
          <h3>不用死记：全部还原成“交流阻抗分压”</h3>
          <p>在谐振且高 <span class="m">Q</span> 条件下，抽头支路主要流过回路的无功环流，因此负载两端电压与总电压之比就是两个串联电抗的分压比：</p>
          <table class="rf-table">
            <thead><tr><th>抽头类型</th><th>接入系数 <span class="m">p = U<sub>2</sub> / U<sub>1</sub></span></th><th>关键提醒（极易写反！）</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>电容抽头</strong>（负载并 <span class="m">C<sub>2</sub></span>）</td>
                <td><span class="m">p = (1/ωC<sub>2</sub>) / (1/ωC<sub>1</sub> + 1/ωC<sub>2</sub>) = <strong>C<sub>1</sub> / (C<sub>1</sub> + C<sub>2</sub>)</strong></span></td>
                <td>容抗与电容成反比！分子是<strong>没接负载的那个电容 <span class="m">C<sub>1</sub></span></strong>！</td>
              </tr>
              <tr>
                <td><strong>独立串联电感</strong>（无互感 <span class="m">M=0</span>，负载并 <span class="m">L<sub>1</sub></span>）</td>
                <td><span class="m">p = ωL<sub>1</sub> / (ωL<sub>1</sub> + ωL<sub>2</sub>) = <strong>L<sub>1</sub> / (L<sub>1</sub> + L<sub>2</sub>)</strong></span></td>
                <td>感抗与电感成正比，分子是<strong>接负载的电感 <span class="m">L<sub>1</sub></span></strong>。</td>
              </tr>
              <tr>
                <td><strong>顺向互感电感</strong>（互感 <span class="m">M &gt; 0</span>）</td>
                <td><span class="m">p = <strong>(L<sub>1</sub> + M) / (L<sub>1</sub> + L<sub>2</sub> + 2M)</strong></span></td>
                <td>上下两段都感应出互感电动势，总电感为 <span class="m">L<sub>1</sub>+L<sub>2</sub>+2M</span>。</td>
              </tr>
              <tr>
                <td><strong>紧耦合自耦变压器</strong>（<span class="m">k = 1</span>）</td>
                <td><span class="m">p = <strong>N<sub>1</sub> / (N<sub>1</sub> + N<sub>2</sub>) = N<sub>1</sub> / N</strong></span></td>
                <td>由 <span class="m">L ∝ N²</span> 且 <span class="m">M = √(L<sub>1</sub>L<sub>2</sub>)</span> 代入上式自动约简得到！</td>
              </tr>
            </tbody>
          </table>
        </div>
      `,
      source: "第 4 章核心对比 · 严格区分电容抽头与三种电感抽头",
      nextId: "p04-06"
    },
    {
      id: "p04-06",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "lab",
      typeLabel: "交互实验室",
      title: "4.6 动手调一调：抽头系数 p 如何同时改写有载 Q_L 与通频带",
      question: "把接入系数 p 从 1.0 慢慢往回调小，观察谐振曲线怎么瞬间从“矮胖”变得“尖锐”，通频带怎么急剧收窄。",
      isLab: true,
      labType: "resonance",
      body: `
        <div class="lab-panel" id="res-lab">
          <div class="lab-canvas-wrap" style="margin-bottom:12px;">
            <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">并联谐振回路归一化幅频响应 |U(f)| / |U(f₀)|（中心频率 f₀ = 10 MHz，空载 Q₀ = 100，R_p = 50 kΩ）</div>
            <canvas id="canvas-res" width="720" height="270"></canvas>
          </div>
          <div class="lab-controls" id="res-controls"></div>
          <div class="lab-readout" id="res-readout"></div>
        </div>
        <div class="micro-box">
          <div class="micro-box-title">建议观察的 2 个现象</div>
          <ol style="margin:4px 0 0;padding-left:20px;">
            <li>先看 <strong><span class="m">p = 1.0</span>（全接入）</strong> 时，2 kΩ 负载把通频带撑宽到了超过 2.6 MHz（几乎丧失选频能力）；再把 <span class="m">p</span> 拖到 <strong>0.20</strong>，观察通频带瞬间收窄到 200 kHz！</li>
            <li>继续把 <span class="m">p</span> 拖到 <strong>0.05</strong>，看有载 <span class="m">Q<sub>L</sub></span> 无限逼近空载 <span class="m">Q<sub>0</sub> = 100</span>——但代价值得思考：负载拿到的信号功率会变小（失配），这就是选频与功率传输的工程权衡。</li>
          </ol>
        </div>
      `,
      source: "第 4 章交互实验室 · 直观理解抽头与有载 Q_L 的因果链",
      nextId: "p04-07"
    },
    {
      id: "p04-07",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "example",
      typeLabel: "真题级例题",
      title: "4.7 例题：电容抽头并联谐振回路求 f₀、接入系数 p、有载 Q_L 与通频带",
      question: "某高频放大器采用电容抽头并联谐振回路：电感 L = 2 μH（空载品质因数 Q₀ = 100），串联抽头电容 C₁ = 60 pF，C₂ = 240 pF。信号源内阻 R_s = 10 kΩ 直接接在回路顶端（1–3 端），负载电阻 R_L = 1 kΩ 接在电容 C₂ 两端（2–3 端）。求谐振频率 f₀、负载接入系数 p、有载品质因数 Q_L 及通频带 B₀.₇。（对标 2020 真题第 3 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>按固定四步顺序拆解，绝不乱套：</p>
          <p>① 回路总谐振电容 <span class="m">C<sub>Σ</sub></span> 是 <span class="m">C<sub>1</sub></span> 与 <span class="m">C<sub>2</sub></span> 的<strong>串联</strong> → 算 <span class="m">f<sub>0</sub></span>；② 算空载并联谐振电阻 <span class="m">R<sub>p</sub> = Q<sub>0</sub> ω<sub>0</sub> L</span>；③ 算负载接入系数 <span class="m">p = C<sub>1</sub>/(C<sub>1</sub>+C<sub>2</sub>)</span>，把 <span class="m">R<sub>L</sub></span> 折算到回路顶端得 <span class="m">R<sub>L</sub>' = R<sub>L</sub>/p²</span>；④ 求总并联电阻 <span class="m">R<sub>Σ</sub> = R<sub>p</sub> ∥ R<sub>s</sub> ∥ R<sub>L</sub>'</span> → 得 <span class="m">Q<sub>L</sub></span> 与 <span class="m">B<sub>0.7</sub></span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：求总电容 <span class="m">C<sub>Σ</sub></span> 与谐振频率 <span class="m">f<sub>0</sub></span>。</strong></p>
          <div class="math-block">
            C<sub>Σ</sub> = <span class="frac"><span class="num">C<sub>1</sub> C<sub>2</sub></span><span class="den">C<sub>1</sub> + C<sub>2</sub></span></span> = <span class="frac"><span class="num">60 × 240</span><span class="den">60 + 240</span></span> = 48 pF
          </div>
          <div class="math-block">
            f<sub>0</sub> = <span class="frac"><span class="num">1</span><span class="den">2π √(L C<sub>Σ</sub>)</span></span> = <span class="frac"><span class="num">1</span><span class="den">2π √(2×10<sup>−6</sup> × 48×10<sup>−12</sup>)</span></span> ≈ <strong>16.24 MHz</strong>
          </div>
          <p><strong>第二步：求空载谐振电阻 <span class="m">R<sub>p</sub></span>。</strong></p>
          <p>特征感抗 <span class="m">ω<sub>0</sub>L = 2π × 16.24×10<sup>6</sup> × 2×10<sup>−6</sup> ≈ 204.1 Ω</span>，故：</p>
          <div class="math-block">
            R<sub>p</sub> = Q<sub>0</sub> ω<sub>0</sub> L = 100 × 204.1 Ω ≈ <strong>20.41 kΩ</strong>
          </div>
          <p><strong>第三步：求负载接入系数 <span class="m">p</span> 与折算电阻 <span class="m">R<sub>L</sub>'</span>。</strong></p>
          <div class="math-block">
            p = <span class="frac"><span class="num">C<sub>1</sub></span><span class="den">C<sub>1</sub> + C<sub>2</sub></span></span> = <span class="frac"><span class="num">60</span><span class="den">60 + 240</span></span> = <strong>0.20</strong>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            R<sub>L</sub>' = <span class="frac"><span class="num">R<sub>L</sub></span><span class="den">p²</span></span> = <span class="frac"><span class="num">1 kΩ</span><span class="den">0.04</span></span> = <strong>25.0 kΩ</strong>
          </div>
          <p><strong>第四步：求总并联电阻 <span class="m">R<sub>Σ</sub></span>、有载 <span class="m">Q<sub>L</sub></span> 与通频带 <span class="m">B<sub>0.7</sub></span>。</strong></p>
          <div class="math-block">
            G<sub>Σ</sub> = <span class="frac"><span class="num">1</span><span class="den">20.41</span></span> + <span class="frac"><span class="num">1</span><span class="den">10.0</span></span> + <span class="frac"><span class="num">1</span><span class="den">25.0</span></span> = 0.0490 + 0.1000 + 0.0400 = 0.1890 mS
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            R<sub>Σ</sub> ≈ <strong>5.29 kΩ</strong>
          </div>
          <div class="math-block">
            Q<sub>L</sub> = <span class="frac"><span class="num">R<sub>Σ</sub></span><span class="den">ω<sub>0</sub> L</span></span> = <span class="frac"><span class="num">5291</span><span class="den">204.1</span></span> ≈ <strong>25.9</strong>，
            &nbsp;&nbsp;
            B<sub>0.7</sub> = <span class="frac"><span class="num">f<sub>0</sub></span><span class="den">Q<sub>L</sub></span></span> = <span class="frac"><span class="num">16.24 MHz</span><span class="den">25.9</span></span> ≈ <strong>627 kHz</strong>
          </div>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>怎样检查与反向验算</div>
          <ul>
            <li><strong>比例快速校验</strong>：<span class="m">Q<sub>L</sub> / Q<sub>0</sub> = R<sub>Σ</sub> / R<sub>p</sub> = 5.29 / 20.41 ≈ 0.259</span>，乘以 <span class="m">Q<sub>0</sub> = 100</span> 正好得 25.9，无须再除 <span class="m">ω<sub>0</sub>L</span> 即可交叉印证！</li>
            <li><strong>防写反检查</strong>：<span class="m">C<sub>2</sub> = 240 pF</span> 较大，所以它的容抗较小，分得的电压较小（<span class="m">p = 0.2 &lt; 0.5</span>），合理！若误写成 <span class="m">C<sub>2</sub>/(C<sub>1</sub>+C<sub>2</sub>) = 0.8</span> 会违背“大电容分小压”的物理直觉。</li>
          </ul>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>若本题中在负载 <span class="m">R<sub>L</sub></span> 两端还并联了后级晶体管的输入电容 <span class="m">C<sub>L</sub> = 50 pF</span>，它会把谐振电容 <span class="m">C<sub>Σ</sub></span> 增大多少？谐振频率会升高还是降低？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              折算到回路顶端的等效电容为 <span class="m">C<sub>L</sub>' = p² C<sub>L</sub> = 0.04 × 50 pF = <strong>2 pF</strong></span>，总电容从 48 pF 变为 50 pF，谐振频率略微<strong>降低</strong>到约 15.92 MHz（可见抽头把 50 pF 的剧烈影响压小到了 2 pF！）。
            </div>
          </div>
        </div>
      `,
      source: "第 4 章核心例题 · 对标 2020 真题第 3 题（电容抽头并联谐振回路）",
      nextId: "p04-08"
    },
    {
      id: "p04-08",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "concept",
      typeLabel: "稳频基石",
      title: "4.8 石英晶体的串并联双谐振：为什么它能把频率稳到百万分之一？",
      question: "普通 LC 线圈随温度热胀冷缩，频率很容易漂移千分之一。石英晶体在电路里为什么等效成一大串极端数值的 L_q、C_q、C_0，又凭什么只在极窄的窗口里呈感性？",
      diagram: `
        <svg viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：等效电路 -->
          <rect x="16" y="16" width="286" height="152" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="159" y="38" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">石英晶体等效电路（压电机械振动）</text>
          <line x1="36" y1="96" x2="72" y2="96" stroke="#1e293b" stroke-width="2"/>
          <line x1="72" y1="68" x2="72" y2="128" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="244" y1="68" x2="244" y2="128" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="244" y1="96" x2="280" y2="96" stroke="#1e293b" stroke-width="2"/>
          <!-- 上支路：L_q, C_q, r_q -->
          <line x1="72" y1="68" x2="90" y2="68" stroke="#1e293b" stroke-width="1.8"/>
          <path d="M 90 68 q 6 -10 12 0 q 6 -10 12 0 q 6 -10 12 0" fill="none" stroke="#0f766e" stroke-width="2"/>
          <text x="108" y="54" text-anchor="middle" font-size="10.5" fill="#0f766e">L_q(很大)</text>
          <line x1="126" y1="68" x2="148" y2="68" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="148" y1="58" x2="148" y2="78" stroke="#0f766e" stroke-width="2.2"/>
          <line x1="156" y1="58" x2="156" y2="78" stroke="#0f766e" stroke-width="2.2"/>
          <text x="152" y="54" text-anchor="middle" font-size="10.5" fill="#0f766e">C_q(极小)</text>
          <line x1="156" y1="68" x2="184" y2="68" stroke="#1e293b" stroke-width="1.8"/>
          <rect x="184" y="61" width="34" height="14" fill="#edf7f5" stroke="#0f766e" stroke-width="1.5"/>
          <text x="201" y="54" text-anchor="middle" font-size="10.5" fill="#0f766e">r_q</text>
          <line x1="218" y1="68" x2="244" y2="68" stroke="#1e293b" stroke-width="1.8"/>
          <!-- 下支路：静态电容 C_0 -->
          <line x1="72" y1="128" x2="148" y2="128" stroke="#1e293b" stroke-width="1.8"/>
          <line x1="148" y1="118" x2="148" y2="138" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="156" y1="118" x2="156" y2="138" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="156" y1="128" x2="244" y2="128" stroke="#1e293b" stroke-width="1.8"/>
          <text x="152" y="152" text-anchor="middle" font-size="11" fill="#c2410c">静态电极电容 C₀ (C₀ ≫ C_q)</text>

          <!-- 右：电抗-频率曲线 -->
          <rect x="320" y="16" width="402" height="152" rx="8" fill="#ffffff" stroke="#0f766e"/>
          <text x="521" y="38" text-anchor="middle" font-size="12.5" fill="#0f766e" font-weight="700">无耗近似电抗曲线 X(f)（仅在 f_s 与 f_p 间呈感性！）</text>
          <line x1="348" y1="102" x2="696" y2="102" stroke="#64748b" stroke-width="1.4"/>
          <!-- 渐近线 f_p -->
          <line x1="546" y1="48" x2="546" y2="156" stroke="#c2410c" stroke-width="1.4" stroke-dasharray="4,3"/>
          <!-- 感性窗口阴影 -->
          <rect x="492" y="48" width="54" height="54" fill="#edf7f5" opacity="0.9"/>
          <!-- 曲线左段 (f < f_p) -->
          <path d="M 358 148 C 430 138, 472 122, 492 102 C 516 78, 536 62, 541 48" fill="none" stroke="#0f766e" stroke-width="2.6"/>
          <!-- 曲线右段 (f > f_p) -->
          <path d="M 552 156 C 562 122, 608 110, 686 106" fill="none" stroke="#c2410c" stroke-width="2.6"/>
          <circle cx="492" cy="102" r="4" fill="#0f766e"/>
          <text x="492" y="118" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">f_s</text>
          <text x="546" y="118" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">f_p</text>
          <text x="519" y="64" text-anchor="middle" font-size="11" fill="#0f766e" font-weight="700">感性区</text>
          <text x="414" y="130" font-size="11" fill="#64748b">容性 (X&lt;0)</text>
          <text x="612" y="130" font-size="11" fill="#64748b">容性 (X&lt;0)</text>
        </svg>
      `,
      diagramCaption: "图 4-4 石英晶体等效电路与电抗曲线：因 C_q ≪ C₀，f_s 与 f_p 紧挨在一起，构成极其陡峭的感性稳频窗口。",
      body: `
        <div class="sec-block">
          <h3>为什么有两个谐振频率 <span class="m">f<sub>s</sub></span> 和 <span class="m">f<sub>p</sub></span>？</h3>
          <ul>
            <li><strong>串联谐振频率 <span class="m">f<sub>s</sub> = 1 / [2π√(L<sub>q</sub> C<sub>q</sub>)]</span></strong>：上支路 <span class="m">L<sub>q</sub>, C<sub>q</sub></span> 串联谐振，电抗为零（近似短路）。</li>
            <li><strong>并联谐振频率 <span class="m">f<sub>p</sub> = f<sub>s</sub> √(1 + C<sub>q</sub> / C<sub>0</sub>) ≈ f<sub>s</sub> (1 + C<sub>q</sub> / 2C<sub>0</sub>)</span></strong>：上支路呈感性与静态电容 <span class="m">C<sub>0</sub></span> 发生并联谐振，电抗趋于无穷大。</li>
          </ul>
          <p>由于石英机械振动的等效动电容 <span class="m">C<sub>q</sub></span> 极小（约 0.01 pF），而引脚静态电容 <span class="m">C<sub>0</sub></span> 约几 pF（<span class="m">C<sub>q</sub>/C<sub>0</sub> ≈ 10<sup>−3</sup></span>），导致：</p>
          <p>① 晶体的空载 <span class="m">Q<sub>0</sub></span> 高达 <strong>10⁴～10⁶</strong>（普通 LC 线圈仅几十到几百）；② <strong>仅在极窄的区间 <span class="m">f<sub>s</sub> &lt; f &lt; f<sub>p</sub></span> 内晶体呈感性</strong>——第 7 章的<strong>并联型晶体振荡器</strong>，正是把石英晶体当作一颗“电感值随频率变化极其陡峭的高 Q 电感”来锁死振荡频率的！</p>
        </div>
      `,
      source: "第 4 章稳频基石 · 为第 7 章石英晶体振荡器做铺垫",
      nextId: "p04-09"
    },
    {
      id: "p04-09",
      chapterId: "ch04",
      chapterNum: 4,
      chapterTitle: "第 4 章 谐振回路与抽头变换",
      type: "recon",
      typeLabel: "章末重建",
      title: "4.9 从基础机制重建第 4 章",
      question: "第 4 章的公式看似有串联、并联、抽头、晶体四块，其实核心全靠两条基础机制撑起来。",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-r4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <rect x="16" y="56" width="150" height="60" rx="8" fill="#0f766e"/>
          <text x="91" y="80" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">LC 谐振与损耗</text>
          <text x="91" y="100" text-anchor="middle" font-size="11" fill="#ccfbf1">ω₀L = 1/(ω₀C)</text>

          <!-- 上支：Q 与带宽 -->
          <path d="M 166 74 C 198 74, 200 40, 232 40" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r4)"/>
          <rect x="238" y="18" width="204" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="340" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">高 Q 等效：R_p = Q₀ ω₀ L</text>
          <text x="340" y="53" text-anchor="middle" font-size="10.5" fill="#475569">接外阻 → R_Σ 降 → Q_L = R_Σ/(ω₀L)</text>

          <line x1="442" y1="40" x2="472" y2="40" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r4)"/>
          <rect x="478" y="18" width="244" height="44" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="600" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">通频带 B₀.₇ = f₀ / Q_L</text>
          <text x="600" y="53" text-anchor="middle" font-size="10.5" fill="#475569">单回路矩形系数恒为 √99 ≈ 9.95</text>

          <!-- 下支：抽头变换 -->
          <path d="M 166 98 C 198 98, 200 132, 232 132" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="238" y="110" width="204" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="340" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">交流分压定接入系数 p = U₂/U₁</text>
          <text x="340" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">电容抽头 C₁/(C₁+C₂)；电感看有无互感</text>

          <line x1="442" y1="132" x2="472" y2="132" stroke="#c2410c" stroke-width="2"/>
          <rect x="478" y="110" width="244" height="44" rx="7" fill="#ffffff" stroke="#c2410c"/>
          <text x="600" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">功率守恒 → 阻抗倍增 R' = R/p²</text>
          <text x="600" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">电导/电容折算均乘 p²，保住 Q_L</text>
        </svg>
      `,
      diagramCaption: "图 4-5 第 4 章双分支重建图：上支管带宽与选频，下支管部分接入保 Q。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li><span class="m">B<sub>0.7</sub> = f<sub>0</sub> / Q<sub>L</sub></span>，<span class="m">Q<sub>L</sub> = R<sub>Σ</sub> / (ω<sub>0</sub>L)</span>。</li>
              <li>接入系数 <span class="m">p = U<sub>2</sub> / U<sub>1</sub></span> → 功率守恒推得 <span class="m">R' = R / p²</span>。</li>
              <li>石英晶体仅在极窄窗口 <span class="m">f<sub>s</sub> &lt; f &lt; f<sub>p</sub></span> 内呈高 Q 感性。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>哪些可以现场推</h4>
            <ul>
              <li><span class="m">R<sub>p</sub> = Q<sub>0</sub>² r = Q<sub>0</sub> ω<sub>0</sub> L</span>（直接由第 3 章 <span class="m">R<sub>p</sub>=R<sub>s</sub>(1+Q²)</span> 得）。</li>
              <li>所有抽头 <span class="m">p</span> 公式（画分压器即可写出，不用死背）。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>电容抽头分子是<strong>未接负载</strong>的 <span class="m">C<sub>1</sub></span>（大电容容抗小、分压小）。</li>
              <li>电感抽头必须先看题干是否<strong>紧耦合</strong>或<strong>带互感 M</strong>。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>一个月后从这里重建</h4>
            <p style="margin:0;font-size:13.5px;">忘掉所有公式时，只问自己：“分压比 <span class="m">p</span> 让负载电压降为 <span class="m">p</span> 倍，那它消耗的功率 <span class="m">U²/R</span> 降了 <span class="m">p²</span> 倍，等效电阻自然变大 <span class="m">1/p²</span> 倍！”整章计算题迎刃而解。</p>
          </div>
        </div>
      `,
      source: "第 4 章重建 · 进入第 5 章：网络参数与接收机噪声",
      nextId: "p05-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch4Pages);
})();
