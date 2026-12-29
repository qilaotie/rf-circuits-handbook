// 第 3 章：史密斯圆图与阻抗匹配（含交互实验室）
(function () {
  const ch3Pages = [
    {
      id: "p03-01",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "intro",
      typeLabel: "章首导读",
      title: "3.1 史密斯圆图不是玄学：它只是把复数分式搬到了圆纸上",
      question: "第 2 章我们已经有了精确的输入阻抗公式，为什么射频工程师和期末考试还要画一张密密麻麻的史密斯圆图？",
      body: `
        <div class="sec-block">
          <h3>旧方法的痛点：设计匹配时，复数分式反解太痛苦</h3>
          <p>如果你只是“已知负载和线长，算输入阻抗”，按计算器就行。但工程设计往往是反过来的：<strong>“现在负载不匹配，我该先走多长一段线、再并联多长一根短截线，才能让总输入阻抗恰好等于 50 Ω？”</strong>如果硬解复数分式方程，每次调参数都得重算一遍三角函数，既慢又看不到全局趋势。</p>
        </div>
        <div class="sec-block">
          <h3>新工具的破局：在反射系数平面上，沿线移动只是画同心圆</h3>
          <p>我们在 2.9 节发现：沿无耗线移动时，<span class="m">Γ(l) = Γ<sub>L</sub> e<sup>−j2βl</sup></span> 只是绕原点匀速画圆！史密斯的天才想法就是：<strong>干脆以复平面 <span class="m">Γ = u + jv</span> 为画布，把每个点对应的归一化阻抗 <span class="m">z = r + jx</span> 直接印成坐标网格！</strong>从此以后，复杂的双曲正切与复数除法，全都退化成了“绕圆心转角度”和“顺着网格线滑行”。</p>
        </div>
      `,
      source: "第 3 章导读 · 对应 Lecture 4–5 史密斯圆图与匹配",
      nextId: "p03-02"
    },
    {
      id: "p03-02",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "concept",
      typeLabel: "对象建立",
      title: "3.2 史密斯圆图是怎么画出来的？先认清 5 个地标",
      question: "面对满屏交错的圆弧，怎么一眼看懂哪个圆是电阻、哪个弧是电抗、哪里是匹配点、哪里是开路和短路？",
      diagram: `
        <svg viewBox="0 0 740 270" xmlns="http://www.w3.org/2000/svg">
          <!-- 左：史密斯圆图核心骨架 (圆心 cx=210, cy=135, R=108) -->
          <circle cx="210" cy="135" r="108" fill="#ffffff" stroke="#0f766e" stroke-width="2.2"/>
          <!-- 实轴 x=0 -->
          <line x1="102" y1="135" x2="318" y2="135" stroke="#1e293b" stroke-width="1.6"/>
          <!-- 等电阻圆 r=1 (圆心 u=0.5 → 210+54=264, 半径 0.5*108=54) -->
          <circle cx="264" cy="135" r="54" fill="none" stroke="#0f766e" stroke-width="2"/>
          <!-- 等电阻圆 r=0.5 (圆心 u=1/3 → 246, 半径 2/3*108=72) -->
          <circle cx="246" cy="135" r="72" fill="none" stroke="#0f766e" stroke-width="1" stroke-dasharray="4,3"/>
          <!-- 等电阻圆 r=2 (圆心 u=2/3 → 282, 半径 1/3*108=36) -->
          <circle cx="282" cy="135" r="36" fill="none" stroke="#0f766e" stroke-width="1" stroke-dasharray="4,3"/>

          <!-- 等电抗弧 x=+1 (圆心 u=1, v=1 → 318, 27, 半径 108，裁剪在单位圆内) -->
          <clipPath id="clip-smith">
            <circle cx="210" cy="135" r="108"/>
          </clipPath>
          <g clip-path="url(#clip-smith)">
            <circle cx="318" cy="27" r="108" fill="none" stroke="#c2410c" stroke-width="1.8"/>
            <circle cx="318" cy="243" r="108" fill="none" stroke="#c2410c" stroke-width="1.8"/>
          </g>

          <!-- 五大关键地标点 -->
          <circle cx="210" cy="135" r="4.5" fill="#0f766e"/>
          <text x="198" y="152" text-anchor="end" font-size="11.5" fill="#0f766e" font-weight="700">匹配点 z=1 (Γ=0)</text>

          <circle cx="102" cy="135" r="4.5" fill="#c2410c"/>
          <text x="95" y="130" text-anchor="end" font-size="11.5" fill="#c2410c" font-weight="700">短路 z=0</text>
          <text x="95" y="146" text-anchor="end" font-size="10.5" fill="#64748b">(Γ=−1, 波谷)</text>

          <circle cx="318" cy="135" r="4.5" fill="#c2410c"/>
          <text x="325" y="130" text-anchor="start" font-size="11.5" fill="#c2410c" font-weight="700">开路 z=∞</text>
          <text x="325" y="146" text-anchor="start" font-size="10.5" fill="#64748b">(Γ=+1, 波峰)</text>

          <circle cx="210" cy="27" r="4" fill="#c2410c"/>
          <text x="210" y="18" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">感性上半圆 (x &gt; 0，如 +j1)</text>

          <circle cx="210" cy="243" r="4" fill="#c2410c"/>
          <text x="210" y="261" text-anchor="middle" font-size="11.5" fill="#c2410c" font-weight="700">容性下半圆 (x &lt; 0，如 −j1)</text>

          <!-- 右侧：两类圆的数学方程卡片 -->
          <rect x="425" y="24" width="298" height="222" rx="8" fill="#ffffff" stroke="#dce6e3"/>
          <text x="574" y="48" text-anchor="middle" font-size="13.5" fill="#115e59" font-weight="700">两条网格方程（从 Γ = (z−1)/(z+1) 整理）</text>

          <rect x="442" y="64" width="264" height="68" rx="6" fill="#edf7f5"/>
          <text x="454" y="84" font-size="12" fill="#0f766e" font-weight="700">① 等电阻圆（r ≥ 0，全部内切于最右点）</text>
          <text x="454" y="105" font-size="12" fill="#1e293b">圆心：( r/(r+1) , 0 )，半径：1/(r+1)</text>
          <text x="454" y="122" font-size="11" fill="#475569">r=0 是外边界大圆；r=1 过圆心（匹配关键圆）</text>

          <rect x="442" y="146" width="264" height="84" rx="6" fill="#fff6f1"/>
          <text x="454" y="166" font-size="12" fill="#c2410c" font-weight="700">② 等电抗圆（限定 x ≠ 0）</text>
          <text x="454" y="187" font-size="12" fill="#1e293b">圆心：( 1 , 1/x )，半径：1/|x|</text>
          <text x="454" y="205" font-size="11" fill="#7c2d12">x &gt; 0 在上半圆（感性），x &lt; 0 在下半圆（容性）</text>
          <text x="454" y="221" font-size="11" fill="#7c2d12">注：x = 0 不构成圆，对应水平实轴（纯电阻）</text>
        </svg>
      `,
      diagramCaption: "图 3-1 史密斯圆图的完整骨架：先记住左短、右开、中匹配、上感、下容这 5 个地标。",
      body: `
        <div class="sec-block">
          <h3>为什么要先“归一化” <span class="m">z = Z / Z<sub>0</sub></span>？</h3>
          <p>现实中有 50 Ω、75 Ω、100 Ω 各种传输线。只要把阻抗除以 <span class="m">Z<sub>0</sub></span> 变成无量纲的归一化阻抗 <span class="m">z = r + jx = Z/Z<sub>0</sub></span>，反射系数就变成与具体 <span class="m">Z<sub>0</sub></span> 无关的统一映射 <span class="m">Γ = (z−1)/(z+1)</span>——<strong>全世界的传输线就能共用同一张史密斯圆图！</strong></p>
        </div>
        <div class="sec-block">
          <h3>重要边界条件：无源阻抗都在单位圆内</h3>
          <p>只要负载是无源网络（<span class="m">r ≥ 0</span>），反射波能量不可能大于入射波，必有 <span class="m">|Γ| ≤ 1</span>，因此整个无源右半复阻抗平面被优雅地压缩进了半径为 1 的单位圆内。注意等电抗圆公式 <span class="m">(u−1)² + (v−1/x)² = (1/x)²</span> 仅在 <strong><span class="m">x ≠ 0</span></strong> 时成立；<strong><span class="m">x = 0</span> 对应水平实轴</strong>。</p>
        </div>
      `,
      source: "第 3 章核心对象 · 对应 Lecture 4 史密斯圆图构造",
      nextId: "p03-03"
    },
    {
      id: "p03-03",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "concept",
      typeLabel: "操作规范",
      title: "3.3 史密斯圆图上的 4 类核心操作（做题全部靠它们组合）",
      question: "读懂网格后，真正解题时在圆图上动笔，究竟有哪几种合法动作？",
      body: `
        <div class="sec-block">
          <h3>把所有圆图题拆解成 4 个原子动作</h3>
          <table class="rf-table">
            <thead>
              <tr><th>操作编号</th><th>电路里的物理动作</th><th>圆图上的几何轨迹</th><th>易错点提醒</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>① 归一与标点</strong></td>
                <td>把实际负载 <span class="m">Z<sub>L</sub></span> 换算进圆图</td>
                <td>算 <span class="m">z<sub>L</sub> = Z<sub>L</sub>/Z<sub>0</sub> = r + jx</span>，找 <span class="m">r</span> 圆与 <span class="m">x</span> 弧交点</td>
                <td>读完最终结果别忘了乘回 <span class="m">Z<sub>0</sub></span>（反归一化）</td>
              </tr>
              <tr>
                <td><strong>② 沿传输线移动</strong></td>
                <td>在负载前串联一段长度 <span class="m">l</span> 的无耗主线</td>
                <td>绕圆心画<strong>等驻波比圆</strong>（半径 <span class="m">|Γ|</span> 不变），转角 <span class="m">2βl = 360°×(l / 0.5λ)</span></td>
                <td><strong>向信源顺时针，向负载逆时针</strong>；转一圈是 <span class="m">0.5λ</span> 不是 <span class="m">1λ</span></td>
              </tr>
              <tr>
                <td><strong>③ 阻抗 ↔ 导纳互换</strong></td>
                <td>准备做<strong>并联</strong>操作，把 <span class="m">z</span> 换成 <span class="m">y = 1/z</span></td>
                <td>把当前点<strong>关于圆心中心对称</strong>（旋转 <span class="m">180°</span>，等价于走 <span class="m">λ/4</span>）</td>
                <td>依据：<span class="m">Γ(1/z) = (1/z − 1)/(1/z + 1) = −Γ(z)</span>，反号即转 180°</td>
              </tr>
              <tr>
                <td><strong>④ 串联或并联电抗</strong></td>
                <td>串联电感/电容，或并联短截线/电纳</td>
                <td><strong>串联</strong>：沿当前<strong>等电阻圆 <span class="m">r</span></strong> 滑动（<span class="m">+j</span> 顺时针，<span class="m">−j</span> 逆时针）；<br/><strong>并联</strong>：在导纳图上沿当前<strong>等电导圆 <span class="m">g</span></strong> 滑动</td>
                <td>串联不改实部 <span class="m">r</span>，并联不改实部 <span class="m">g</span>——绝对不要在阻抗图上直接加并联电纳！</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="checkpoint-box">
          <strong>一句话记住方向：</strong>为什么“向信源移动是顺时针”？因为式 (2-5) <span class="m">Γ(l) = Γ<sub>L</sub> e<sup>−j2βl</sup></span> 里有一个<strong>负号</strong>，距离 <span class="m">l</span> 增大时辐角减小，复平面上辐角减小就是<strong>顺时针</strong>！反过来从波谷退回负载，辐角增大，就是<strong>逆时针</strong>。
        </div>
      `,
      source: "第 3 章操作规范 · 对应 Lecture 4–5 四类标准操作",
      nextId: "p03-04"
    },
    {
      id: "p03-04",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "lab",
      typeLabel: "交互实验室",
      title: "3.4 动手拖一拖：驻波分布与史密斯圆图实时联动实验室",
      question: "拖动滑块改变负载阻抗或驻波比，亲眼看看“波谷移动”与“圆图顺/逆时针旋转”是如何严格一一对应的。",
      isLab: true,
      body: `
        <div class="lab-panel" id="smith-lab">
          <div class="lab-tabs">
            <button class="lab-tab active" data-lab-mode="slotted">模式一：开槽线反推负载（调 S 与 l_min）</button>
            <button class="lab-tab" data-lab-mode="line">模式二：沿线阻抗变换（调 Z_L 与线长 l）</button>
          </div>

          <div class="lab-grid">
            <div class="lab-canvas-wrap">
              <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">史密斯圆图（Z₀ = 50 Ω）</div>
              <canvas id="canvas-smith" width="360" height="360"></canvas>
            </div>
            <div class="lab-canvas-wrap">
              <div style="font-size:12.5px;font-weight:700;color:#0f766e;margin-bottom:4px;">传输线驻波电压包络 |V(l)|</div>
              <canvas id="canvas-vswr" width="360" height="360"></canvas>
            </div>
          </div>

          <div class="lab-controls" id="lab-controls"></div>
          <div class="lab-readout" id="lab-readout"></div>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">建议亲手做的 3 个小实验</div>
          <ol style="margin:4px 0 0;padding-left:20px;">
            <li><strong>验证 2.6 节例题</strong>：在模式一中保持默认 <span class="m">S = 3.0</span>、<span class="m">l<sub>min</sub>/λ = 0.20</span>，观察读数栏是否正好给出 <span class="m">Z<sub>L</sub> ≈ 85.0 − j66.6 Ω</span>。</li>
            <li><strong>观察感性/容性切换</strong>：拖动 <span class="m">l<sub>min</sub>/λ</span> 越过 <span class="m">0.25</span>，看圆图上的负载点如何从下半圆（容性）跨入上半圆（感性）。</li>
            <li><strong>验证“一根无耗线改不了驻波比”</strong>：切到模式二，固定 <span class="m">Z<sub>L</sub> = 100 − j50 Ω</span>，慢慢拖动线长 <span class="m">l/λ</span> 从 0 到 0.5，观察输入阻抗点始终锁死在同一个同心圆上，而且会两次穿过 <span class="m">g = 1</span> 圆！</li>
          </ol>
        </div>
      `,
      source: "第 3 章交互实验室 · 离线实时计算，无需联网",
      nextId: "p03-05"
    },
    {
      id: "p03-05",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "concept",
      typeLabel: "核心机制",
      title: "3.5 单支节并联匹配：为什么要先走一段线，再并一根短截线？",
      question: "一般复负载的阻抗有两个未知数（实部和虚部）。单支节匹配为什么分成两步？匹配之后，是不是整根传输线上都没有驻波了？",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <!-- 左侧无反射区 -->
          <rect x="20" y="18" width="278" height="136" rx="7" fill="#edf7f5" stroke="#0f766e" stroke-dasharray="4,3"/>
          <text x="159" y="38" text-anchor="middle" font-size="12" fill="#0f766e" font-weight="700">匹配面左侧：无反射纯行波 (S = 1)</text>
          <text x="159" y="142" text-anchor="middle" font-size="11.5" fill="#115e59">向右看总导纳 y_in = (1+jb) + (−jb) = 1+j0</text>

          <!-- 右侧仍有驻波区 -->
          <rect x="314" y="18" width="406" height="136" rx="7" fill="#fff6f1" stroke="#c2410c" stroke-dasharray="4,3"/>
          <text x="517" y="38" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">匹配面右侧：仍存在由原负载决定的驻波 (S &gt; 1)</text>
          <text x="517" y="142" text-anchor="middle" font-size="11.5" fill="#7c2d12">主线长 d 把 y_L 旋到 g=1 圆上；短截线 l 提供 −jb</text>

          <!-- 主传输线 -->
          <line x1="40" y1="68" x2="585" y2="68" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="40" y1="108" x2="585" y2="108" stroke="#1e293b" stroke-width="2.5"/>

          <!-- 匹配面垂直虚线 -->
          <line x1="306" y1="14" x2="306" y2="162" stroke="#0f766e" stroke-width="2" stroke-dasharray="5,3"/>
          <circle cx="306" cy="68" r="4" fill="#0f766e"/>
          <circle cx="306" cy="108" r="4" fill="#0f766e"/>

          <!-- 并联短路短截线（向下引出） -->
          <line x1="306" y1="68" x2="338" y2="68" stroke="#1e293b" stroke-width="2"/>
          <line x1="358" y1="68" x2="358" y2="126" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="382" y1="108" x2="382" y2="126" stroke="#c2410c" stroke-width="2.2"/>
          <line x1="358" y1="126" x2="382" y2="126" stroke="#c2410c" stroke-width="3"/>
          <text x="415" y="124" font-size="11" fill="#c2410c" font-weight="700">短路支节 l</text>

          <!-- 距离 d 标注 -->
          <line x1="312" y1="54" x2="578" y2="54" stroke="#0f766e" stroke-width="1.5"/>
          <text x="445" y="50" text-anchor="middle" font-size="11.5" fill="#0f766e" font-weight="700">主线距离 d</text>

          <!-- 负载 -->
          <rect x="585" y="56" width="96" height="62" rx="6" fill="#ffffff" stroke="#c2410c" stroke-width="2"/>
          <text x="633" y="84" text-anchor="middle" font-size="13" fill="#c2410c" font-weight="700">负载 Z_L</text>
          <text x="633" y="103" text-anchor="middle" font-size="11" fill="#7c2d12">(R_L &gt; 0)</text>
        </svg>
      `,
      diagramCaption: "图 3-2 单支节并联匹配结构与驻波分布区域：左侧总导纳等于 Y₀ 而无反射，右侧驻波依然存在。",
      body: `
        <div class="sec-block">
          <h3>两步分工：分别解决实部与虚部两个自由度</h3>
          <p>对于一般的复数无源负载，想把归一化导纳 <span class="m">y<sub>L</sub> = g<sub>L</sub> + jb<sub>L</sub></span> 变成 <span class="m">1 + j0</span>，通常需要两个可调自由度（特例负载如已落在 <span class="m">g = 1</span> 圆上时只需一个自由度）：</p>
          <ol>
            <li><strong>主线距离 <span class="m">d</span> 管实部</strong>：把 <span class="m">y<sub>L</sub></span> 沿等驻波比圆<strong>顺时针（向信源）</strong>旋转，直到撞上 <strong><span class="m">g = 1</span> 圆</strong>，此时导纳变为 <span class="m">y<sub>d</sub> = 1 + jb</span>。</li>
            <li><strong>并联短截线 <span class="m">l</span> 管虚部</strong>：在匹配面并联一根无耗短截线，让它的纯电纳恰好等于 <strong><span class="m">j b<sub>s</sub> = −jb</span></strong>，于是总导纳 <span class="m">y<sub>in</sub> = (1 + jb) + (−jb) = 1 + j0</span>！</li>
          </ol>
        </div>

        <div class="warn-box">
          <strong>三个必须说准的严谨结论（考试与面试高频易错点）：</strong>
          <br/>① <strong>两个交点的前提条件</strong>：只有当负载是<strong>具有正实部且未匹配的无源负载</strong>（<span class="m">R<sub>L</sub> &gt; 0</span> 且 <span class="m">0 &lt; |Γ<sub>L</sub>| &lt; 1</span>）时，等驻波比圆才与 <span class="m">g = 1</span> 圆有两个不同交点（对应两组可行解）。纯电抗负载（<span class="m">|Γ<sub>L</sub>| = 1</span>）只在最右开路点相切，无法匹配。
          <br/>② <strong>匹配后无反射的准确物理解释</strong>：从匹配面向右看进去的总导纳等于特性导纳 <span class="m">Y<sub>0</sub></span>，因此信源侧的总反射系数为零（纯行波）；但<strong>匹配面右侧（d 段主线与短截线内）仍然存在由原负载和短截线边界条件决定的驻波</strong>，切忌误以为两列波相遇就凭空消失。
          <br/>③ <strong>关于带宽</strong>：工程上常优先选较短的主线与支节以减小尺寸和损耗，但<strong>较短的匹配支节并不必然具有更宽的匹配带宽</strong>，带宽还取决于支节电纳随频率的变化斜率与匹配点位置。
        </div>
      `,
      source: "第 3 章核心机制 · 对应 Lecture 5 单支节匹配原理",
      nextId: "p03-06"
    },
    {
      id: "p03-06",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "example",
      typeLabel: "真题级例题",
      title: "3.6 例题：50 Ω 线接负载 Z_L = 100 − j50 Ω，设计单支节并联短路匹配",
      question: "在 Z₀ = 50 Ω 无耗传输线上接有负载 Z_L = 100 − j50 Ω，要求在负载前采用单根并联短路短截线（特性阻抗同为 50 Ω）实现匹配。求离负载最近的一组主线长度 d 与短路支节长度 l，并进行完整反向验算。（对标 2020 真题第 2 题）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>负载是<strong>并联</strong>支节匹配，必须全程在<strong>归一化导纳</strong>下操作：先算 <span class="m">z<sub>L</sub> → y<sub>L</sub></span>，再求等驻波比圆与 <span class="m">g = 1</span> 圆的最近顺时针交点得 <span class="m">d</span> 与 <span class="m">b</span>，最后找一根纯电纳为 <span class="m">−jb</span> 的短路支节长度 <span class="m">l</span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：归一化并转导纳。</strong></p>
          <div class="math-block">
            z<sub>L</sub> = <span class="frac"><span class="num">100 − j50</span><span class="den">50</span></span> = 2 − j1
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            y<sub>L</sub> = <span class="frac"><span class="num">1</span><span class="den">2 − j1</span></span> = <span class="frac"><span class="num">2 + j1</span><span class="den">5</span></span> = 0.4 + j0.2
          </div>
          <p>（在圆图上，标出 <span class="m">z<sub>L</sub> = 2 − j1</span>，过圆心旋转 180° 即可直接读出 <span class="m">y<sub>L</sub> = 0.4 + j0.2</span>。）</p>
          <p><strong>第二步：沿等驻波比圆顺时针转到 <span class="m">g = 1</span> 圆，求主线长度 <span class="m">d</span>。</strong></p>
          <p>算出电压反射系数（导纳视角下 <span class="m">Γ<sub>y</sub> = −Γ<sub>z</sub> = (1−y<sub>L</sub>)/(1+y<sub>L</sub>)</span>）：</p>
          <div class="math-block">
            Γ<sub>L</sub> = <span class="frac"><span class="num">z<sub>L</sub> − 1</span><span class="den">z<sub>L</sub> + 1</span></span> = <span class="frac"><span class="num">1 − j1</span><span class="den">3 − j1</span></span> = 0.4 − j0.2 = 0.4472 ∠−26.57°
          </div>
          <p>则导纳图上的起点向量 <span class="m">Γ<sub>yL</sub> = −Γ<sub>L</sub> = 0.4472 ∠153.43°</span>（圆图读数：向信源刻度约 <span class="m">0.037λ</span>）。</p>
          <p>等驻波比圆（<span class="m">|Γ| = 0.4472</span>）与 <span class="m">g = 1</span> 圆相交时，由几何关系得交点电纳 <span class="m">b = ±2|Γ| / √(1−|Γ|²) = ±1.000</span>，交点辐角满足 <span class="m">cosφ = −|Γ|</span>，即 <span class="m">φ<sub>1</sub> = +116.57°</span>（对应 <span class="m">y<sub>d1</sub> = 1 + j1.000</span>，向信源刻度 <span class="m">0.088λ</span>）和 <span class="m">φ<sub>2</sub> = −116.57°</span>（对应 <span class="m">y<sub>d2</sub> = 1 − j1.000</span>）。</p>
          <p>取顺时针最近交点 <span class="m">y<sub>d1</sub> = 1 + j1.000</span>，顺时针转角 <span class="m">Δθ = 153.43° − 116.57° = 36.86°</span>，因此：</p>
          <div class="math-block">
            d = <span class="frac"><span class="num">36.86°</span><span class="den">360°</span></span> × 0.5λ ≈ <strong>0.051λ</strong>
          </div>
          <p><strong>第三步：求短路支节长度 <span class="m">l</span>，使 <span class="m">y<sub>s</sub> = −j1.000</span>。</strong></p>
          <p>无耗短路支节的归一化输入导纳为 <span class="m">y<sub>s</sub> = −j cot(βl)</span>。令 <span class="m">−j cot(βl) = −j1.000</span>，得 <span class="m">cot(βl) = 1</span>，即 <span class="m">βl = 45°</span>：</p>
          <div class="math-block">
            l = <span class="frac"><span class="num">45°</span><span class="den">360°</span></span> λ = <strong>0.125λ</strong>（即 λ / 8）
          </div>
          <p>（圆图操作：导纳图上短路点在最右端 <span class="m">y = ∞</span>，向信源刻度 <span class="m">0.25λ</span>；顺时针走到 <span class="m">b = −1.0</span> 处刻度为 <span class="m">0.375λ</span>，差值 <span class="m">0.375λ − 0.25λ = 0.125λ</span>！）</p>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>完整反向验算（确认最终总导纳确为 1 + j0）</div>
          <p>用归一化导纳传输公式 <span class="m">y<sub>d</sub> = [y<sub>L</sub> + j tan(βd)] / [1 + j y<sub>L</sub> tan(βd)]</span> 代回检验：</p>
          <p>已知 <span class="m">βd = 18.43°</span>，<span class="m">tan(18.43°) = 1/3 ≈ 0.3333</span>，代入 <span class="m">y<sub>L</sub> = 0.4 + j0.2</span>：</p>
          <div class="math-block">
            y<sub>d</sub> = <span class="frac"><span class="num">(0.4 + j0.2) + j(1/3)</span><span class="den">1 + j(0.4 + j0.2)(1/3)</span></span>
            = <span class="frac"><span class="num">0.4 + j0.5333</span><span class="den">0.9333 + j0.1333</span></span>
            = <strong>1.000 + j1.000</strong>
          </div>
          <p>再并联短路支节 <span class="m">y<sub>s</sub> = −j cot(45°) = −j1.000</span>，得最终总归一化输入导纳：</p>
          <div class="math-block">
            y<sub>in</sub> = y<sub>d</sub> + y<sub>s</sub> = (1.000 + j1.000) + (−j1.000) = <strong>1 + j0</strong> &nbsp;✓ 完全匹配！
          </div>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>如果把本题中的“短路支节”换成“开路支节”，主线长度 <span class="m">d</span> 变不变？支节长度 <span class="m">l</span> 怎么变？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              主线长度 <span class="m">d = 0.051λ</span> <strong>不变</strong>（仍需抵消 <span class="m">+j1</span>）。开路支节满足 <span class="m">y<sub>s</sub> = +j tan(βl) = −j1</span>，得 <span class="m">βl = 135°</span>，即 <span class="m">l = 0.375λ</span>（恰好比短路支节长 <span class="m">λ/4</span>）。
            </div>
          </div>
        </div>
      `,
      source: "第 3 章核心例题 · 对标 2020 真题第 2 题（单支节匹配与反向验算）",
      nextId: "p03-07"
    },
    {
      id: "p03-07",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "concept",
      typeLabel: "桥梁概念",
      title: "3.7 串并联等效怎样自然长出 L 型集总参数匹配？",
      question: "在几十到几百 MHz 的板级电路里，四分之一波长动辄几十厘米，根本画不下短截线。怎么只用一颗电感和一颗电容，就把低阻和高阻精确匹配起来？",
      body: `
        <div class="sec-block">
          <h3>唯一核心工具：同一个电阻的串联/并联等效变换</h3>
          <p>在单一工作频率 <span class="m">ω</span> 下，把一个“串联 <span class="m">R<sub>s</sub> + jX<sub>s</sub></span>”网络换算成等效的“并联 <span class="m">R<sub>p</sub> ∥ jX<sub>p</sub></span>”网络，只需定义品质因数 <span class="m">Q = |X<sub>s</sub>|/R<sub>s</sub> = R<sub>p</sub>/|X<sub>p</sub>|</span>，立刻得到：</p>
          <div class="math-block">
            R<sub>p</sub> = R<sub>s</sub> (1 + Q²)，
            &nbsp;&nbsp;&nbsp;
            X<sub>p</sub> = X<sub>s</sub> <span class="frac"><span class="num">1 + Q²</span><span class="den">Q²</span></span>
            <span class="eq-tag">(3-1)</span>
          </div>
          <p>盯紧 <span class="m">R<sub>p</sub> = R<sub>s</sub>(1 + Q²)</span>！因为 <span class="m">1 + Q² &gt; 1</span>，<strong>并联等效电阻 <span class="m">R<sub>p</sub></span> 永远大于串联电阻 <span class="m">R<sub>s</sub></span></strong>。</p>
        </div>

        <div class="sec-block">
          <h3>L 型匹配设计的三步口诀（全靠式 3-1 推出）</h3>
          <p>假设要把纯电阻 <span class="m">R<sub>低</sub></span> 和 <span class="m">R<sub>高</sub></span> 匹配起来（例如把 12.5 Ω 功放管输出匹配到 50 Ω 天线）：</p>
          <ol>
            <li><strong>并联元件必须靠在“高阻端”</strong>，串联元件靠在“低阻端”（因为 <span class="m">R<sub>p</sub> &gt; R<sub>s</sub></span>）。</li>
            <li>由 <span class="m">R<sub>高</sub> = R<sub>低</sub>(1 + Q²)</span> 算出所需品质因数：<span class="m">Q = √(R<sub>高</sub>/R<sub>低</sub> − 1)</span>。上例中 <span class="m">Q = √(50/12.5 − 1) = √3 ≈ 1.732</span>。</li>
            <li>先算串联电抗 <span class="m">|X<sub>s</sub>| = Q · R<sub>低</sub> = 21.65 Ω</span>，再算并联电抗 <span class="m">|X<sub>p</sub>| = R<sub>高</sub> / Q = 28.87 Ω</span>，两者取<strong>异号</strong>（一个电感一个电容）把剩余虚部抵消，匹配完成！</li>
          </ol>
        </div>

        <div class="checkpoint-box">
          <strong>L 型匹配的局限与 T/π 型的诞生：</strong>L 型网络只有两个元件，一旦 <span class="m">R<sub>高</sub>/R<sub>低</sub></span> 确定，品质因数 <span class="m">Q</span> 就被锁死了，无法独立控制带宽。如果既要匹配阻抗、又要自由指定带宽（<span class="m">Q</span> 值），就再加一个元件，变成两个背靠背的 L 型网络——这就是 <strong>T 型</strong> 与 <strong>π 型</strong> 匹配网络。
        </div>
      `,
      source: "第 3 章核心机制 · 串联/并联等效直接打通第 4 章抽头回路",
      nextId: "p03-07b"
    },
    {
      id: "p03-07b",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "example",
      typeLabel: "老师串讲重点",
      title: "3.7B 例题：L 型集总参数阻抗匹配设计（选拓扑 → 算 Q → 求 L、C 数值）",
      question: "工作频率 f = 100 MHz，需要将晶体管输出电阻 R_s = 12.5 Ω 匹配到天线负载 R_L = 50 Ω。要求采用低通型（串联电感 + 并联电容）L 型匹配网络，画出拓扑结构并计算电感 L 与电容 C 的精确数值，最后进行反向验算。（对应老师串讲重点：看源/负载谁大谁小选结构，由 Q 求 L、C）",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>先选模型与破题思路</div>
          <p>牢记唯一铁律：由 <span class="m">R<sub>p</sub> = R<sub>s</sub>(1 + Q²)</span> 可知，<strong>并联元件必须靠在高阻端（50 Ω），串联元件必须靠在低阻端（12.5 Ω）</strong>！题目要求低通型，因此 12.5 Ω 端串联电感 <span class="m">L</span>，50 Ω 端并联电容 <span class="m">C</span>。</p>
        </div>

        <div class="example-step">
          <div class="example-step-head"><span class="step-num">2</span>代入推导与计算</div>
          <p><strong>第一步：由高低阻比求匹配网络品质因数 <span class="m">Q</span>。</strong></p>
          <div class="math-block">
            Q = √(<span class="frac"><span class="num">R<sub>高</sub></span><span class="den">R<sub>低</sub></span></span> − 1) = √(<span class="frac"><span class="num">50</span><span class="den">12.5</span></span> − 1) = √3 ≈ <strong>1.732</strong>
          </div>
          <p><strong>第二步：求串联电感感抗 <span class="m">X<sub>L</sub></span> 与电感值 <span class="m">L</span>。</strong></p>
          <div class="math-block">
            X<sub>L</sub> = Q · R<sub>低</sub> = 1.732 × 12.5 ≈ <strong>21.65 Ω</strong>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            L = <span class="frac"><span class="num">X<sub>L</sub></span><span class="den">2π f</span></span> = <span class="frac"><span class="num">21.65</span><span class="den">2π × 10<sup>8</sup></span></span> ≈ <strong>34.46 nH</strong>
          </div>
          <p><strong>第三步：求并联电容容抗 <span class="m">|X<sub>C</sub>|</span> 与电容值 <span class="m">C</span>。</strong></p>
          <div class="math-block">
            |X<sub>C</sub>| = <span class="frac"><span class="num">R<sub>高</sub></span><span class="den">Q</span></span> = <span class="frac"><span class="num">50</span><span class="den">1.732</span></span> ≈ <strong>28.87 Ω</strong>
            &nbsp;&nbsp;⇒&nbsp;&nbsp;
            C = <span class="frac"><span class="num">1</span><span class="den">2π f |X<sub>C</sub>|</span></span> = <span class="frac"><span class="num">1</span><span class="den">2π × 10<sup>8</sup> × 28.87</span></span> ≈ <strong>55.13 pF</strong>
          </div>
        </div>

        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">3</span>反向验算（从 12.5 Ω 端往右看总输入阻抗）</div>
          <p>先算 50 Ω 负载并联容抗 <span class="m">−j28.87 Ω</span>：</p>
          <div class="math-block">
            Z<sub>并</sub> = <span class="frac"><span class="num">50 × (−j28.87)</span><span class="den">50 − j28.87</span></span>
            = <span class="frac"><span class="num">−j1443.5 (50 + j28.87)</span><span class="den">2500 + 833.5</span></span>
            = <strong>12.50 − j21.65 Ω</strong>
          </div>
          <p>再串联电感 <span class="m">+j21.65 Ω</span>，得 <span class="m">Z<sub>in</sub> = (12.50 − j21.65) + j21.65 = <strong>12.50 + j0 Ω</strong></span> ✓ 完美匹配！</p>
        </div>

        <div class="example-step variant">
          <div class="example-step-head"><span class="step-num">4</span>变式练习</div>
          <p>如果要求在 100 MHz 时既要把 12.5 Ω 匹配到 50 Ω，又要把回路有载品质因数指定为 <span class="m">Q = 5</span>（更窄带滤除谐波），L 型还够用吗？该怎么改？</p>
          <div class="reveal-box">
            <button class="reveal-btn" data-reveal>查看解析</button>
            <div class="reveal-content">
              L 型不够用（它的 <span class="m">Q</span> 被阻值比锁死在 1.732）。改用 <strong>π 型或 T 型匹配</strong>：选一个比两端电阻都小的虚拟中间电阻 <span class="m">R<sub>虚</sub> = R<sub>高</sub>/(1+Q²) = 50/26 ≈ 1.92 Ω</span>（π 型），用两个背靠背 L 型把 50 Ω→1.92 Ω→12.5 Ω 接起来即可！
            </div>
          </div>
        </div>
      `,
      source: "第 3 章增补例题 · 精准覆盖老师串讲重点（L/T/π 型匹配计算）",
      nextId: "p03-07c"
    },
    {
      id: "p03-07c",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "concept",
      typeLabel: "讲义补全",
      title: "3.7C 四分之一波长变换器与双支节匹配的盲区",
      question: "除了单支节和 L 型网络，讲义里还讲了四分之一波长变换器和双支节调配器。它们各自适合什么场景，双支节为什么会出现“匹配盲区”？",
      body: `
        <div class="sec-block">
          <h3>① 四分之一波长（λ/4）阻抗变换器</h3>
          <p>由第 2 章式 (2-8) 的 <span class="m">λ/4</span> 倒数性质 <span class="m">Z<sub>in</sub> = Z<sub>01</sub>² / R<sub>L</sub></span>，想把纯电阻负载 <span class="m">R<sub>L</sub></span> 匹配到主线 <span class="m">Z<sub>0</sub></span>，只需在两者间插入一段长度 <span class="m">λ/4</span>、特性阻抗满足下式的过渡线：</p>
          <div class="math-block">
            Z<sub>01</sub> = √(Z<sub>0</sub> · R<sub>L</sub>)
            <span class="eq-tag">(3-2)</span>
          </div>
          <p>若负载是复阻抗 <span class="m">Z<sub>L</sub></span>，可先走一段主线转到实轴（波峰或波谷，呈纯阻），再接 <span class="m">λ/4</span> 变换器！</p>
        </div>
        <div class="sec-block">
          <h3>② 双支节匹配与盲区（Forbidden Region）</h3>
          <p>单支节需要沿着主线滑动找位置 <span class="m">d</span>，在封装好的同轴/波导系统里很难移动支节位置。<strong>双支节匹配</strong>把两根可调长度的短截线固定在相距 <span class="m">d</span>（常取 <span class="m">3λ/8</span> 或 <span class="m">λ/8</span>）的位置上：靠负载侧支节把导纳滑到“旋转后的辅助 <span class="m">g=1</span> 圆”上，走完固定距离 <span class="m">d</span> 后正好落在 <span class="m">g=1</span> 圆上，再由信源侧支节消电纳。</p>
          <p><strong>盲区成因</strong>：辅助 <span class="m">g=1</span> 圆并不覆盖整个史密斯圆图！如果负载导纳的电导 <span class="m">g<sub>L</sub></span> 过大、落在某等电导圆内部（如 <span class="m">d = 3λ/8</span> 时 <span class="m">g<sub>L</sub> &gt; 2</span>），无论怎么调第一根支节都碰不到辅助圆——这就是<strong>双支节匹配盲区</strong>（工程上可通过在负载前加一段适当长度的主线，或改用三支节彻底消除盲区）。</p>
        </div>
      `,
      source: "第 3 章讲义补全 · 对应 Lecture 5 & 7",
      nextId: "p03-08"
    },
    {
      id: "p03-08",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "synthesis",
      typeLabel: "跨章串讲",
      title: "3.8 跨章串讲：最大功率传输 vs 零反射匹配，什么时候是一回事？",
      question: "电路课学过“最大功率传输要求 Z_L = Z_s*（共轭匹配）”，而射频课天天喊“匹配就是 Z_in = Z₀ = 50 Ω（零反射）”。这两个匹配到底是不是一回事？",
      body: `
        <div class="sec-block">
          <h3>把两套条件放在同一张图下对质</h3>
          <table class="rf-table">
            <thead>
              <tr><th>比较维度</th><th>零反射匹配（传输线视角）</th><th>共轭匹配（最大功率传输视角）</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>数学条件</strong></td><td><span class="m">Z<sub>L</sub> = Z<sub>0</sub></span>（无耗线时 <span class="m">Z<sub>0</sub></span> 为纯实数）</td><td><span class="m">Z<sub>in</sub> = Z<sub>s</sub><sup>*</sup></span>（实部相等，虚部反号）</td></tr>
              <tr><td><strong>核心目的</strong></td><td>消除传输线上的反射波与驻波（<span class="m">S = 1</span>）</td><td>让信号源向后级交出最大可用功率 <span class="m">P<sub>av</sub></span></td></tr>
              <tr><td><strong>两者何时完全等价？</strong></td>
                <td colspan="2"><strong>当信源内阻恰好等于无耗线特性阻抗（<span class="m">Z<sub>s</sub> = Z<sub>0</sub> = 50 Ω</span>，纯实数）时！</strong>此时 <span class="m">Z<sub>s</sub><sup>*</sup> = Z<sub>0</sub></span>，零反射与最大功率传输合二为一。</td>
              </tr>
              <tr><td><strong>何时分道扬镳？</strong></td>
                <td colspan="2">当信源本身带复内阻（例如晶体管输出阻抗 <span class="m">Z<sub>s</sub> = 20 + j30 Ω</span>）时，共轭匹配要求 <span class="m">Z<sub>in</sub> = 20 − j30 Ω ≠ 50 Ω</span>：此时线上虽然有驻波，但负载拿到的功率反而比强行令 <span class="m">Z<sub>L</sub> = 50 Ω</span> 更大！</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="checkpoint-box">
          <strong>工程总结：</strong>长距离馈线系统先把源和负载各自匹配到统一的 50 Ω 标准接口（既零反射又最大功率）；而在芯片或板级紧挨着晶体管的短距离级间匹配（第 6 章放大器），则直接按<strong>共轭匹配</strong>设计。
        </div>
      `,
      source: "跨章串讲 02 · 打通电路分析、传输线与高频放大器",
      nextId: "p03-09"
    },
    {
      id: "p03-09",
      chapterId: "ch03",
      chapterNum: 3,
      chapterTitle: "第 3 章 史密斯圆图与匹配",
      type: "recon",
      typeLabel: "章末重建",
      title: "3.9 从基础机制重建第 3 章",
      question: "史密斯圆图与集总匹配看似一分布、一集总，其实都在干同一件事：先调实部达标，再消多余虚部。",
      diagram: `
        <svg viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr-r3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
            </marker>
          </defs>
          <rect x="16" y="56" width="154" height="60" rx="8" fill="#0f766e"/>
          <text x="93" y="80" text-anchor="middle" font-size="13" fill="#ffffff" font-weight="700">唯一映射起点</text>
          <text x="93" y="100" text-anchor="middle" font-size="11" fill="#ccfbf1">Γ = (z−1)/(z+1)</text>

          <!-- 上支：分布参数匹配 -->
          <path d="M 170 74 C 202 74, 204 40, 236 40" fill="none" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r3)"/>
          <rect x="242" y="18" width="194" height="44" rx="7" fill="#edf7f5" stroke="#0f766e"/>
          <text x="339" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">史密斯圆图四类操作</text>
          <text x="339" y="53" text-anchor="middle" font-size="10.5" fill="#475569">标点 · 顺源逆载 · 对称换导纳 · 沿圆滑行</text>

          <line x1="436" y1="40" x2="468" y2="40" stroke="#0f766e" stroke-width="2" marker-end="url(#arr-r3)"/>
          <rect x="474" y="18" width="248" height="44" rx="7" fill="#ffffff" stroke="#0f766e"/>
          <text x="598" y="37" text-anchor="middle" font-size="12" fill="#115e59" font-weight="700">单支节匹配：转到 g=1 + 并联消 b</text>
          <text x="598" y="53" text-anchor="middle" font-size="10.5" fill="#475569">最后必做反向验算 y_in = 1 + j0</text>

          <!-- 下支：集总参数匹配 -->
          <path d="M 170 98 C 202 98, 204 132, 236 132" fill="none" stroke="#c2410c" stroke-width="2"/>
          <rect x="242" y="110" width="194" height="44" rx="7" fill="#fff6f1" stroke="#c2410c"/>
          <text x="339" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">串并联等效 R_p = R_s(1+Q²)</text>
          <text x="339" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">高阻端并联，低阻端串联</text>

          <line x1="436" y1="132" x2="468" y2="132" stroke="#c2410c" stroke-width="2"/>
          <rect x="474" y="110" width="248" height="44" rx="7" fill="#ffffff" stroke="#c2410c"/>
          <text x="598" y="129" text-anchor="middle" font-size="12" fill="#c2410c" font-weight="700">L 型匹配 → T/π 型自由控带宽</text>
          <text x="598" y="145" text-anchor="middle" font-size="10.5" fill="#7c2d12">与第 4 章抽头变换共用同一套 Q 逻辑</text>
        </svg>
      `,
      diagramCaption: "图 3-3 第 3 章双分支重建图：分布参数圆图与集总参数 L 匹配在“先实后虚”上完全同构。",
      body: `
        <div class="recon-grid">
          <div class="recon-card">
            <h4>核心机制（最小锚点）</h4>
            <ul>
              <li>圆图五地标：左短、右开、中匹配、上感、下容。</li>
              <li>方向锚点：<span class="m">e<sup>−j2βl</sup></span> 决定<strong>向信源顺时针</strong>，半波长转一圈。</li>
              <li>导纳互换：<span class="m">Γ(1/z) = −Γ(z)</span>，过圆心转 180°。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>哪些可以现场推</h4>
            <ul>
              <li>单支节匹配两步法（<span class="m">d</span> 调到 <span class="m">g=1</span>，<span class="m">l</span> 消去 <span class="m">b</span>）。</li>
              <li>L 型匹配元件选型与 <span class="m">Q = √(R<sub>高</sub>/R<sub>低</sub> − 1)</span>。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>需要单独留意的陷阱</h4>
            <ul>
              <li>等电抗圆要求 <span class="m">x ≠ 0</span>；<span class="m">g = 1</span> 两交点需 <span class="m">R<sub>L</sub> &gt; 0</span> 且未匹配。</li>
              <li>匹配面右侧仍有驻波；较短支节不必然更宽带。</li>
            </ul>
          </div>
          <div class="recon-card">
            <h4>一个月后从这里重建</h4>
            <p style="margin:0;font-size:13.5px;">只记住“串联不改 <span class="m">r</span>、并联不改 <span class="m">g</span>、走线不改 <span class="m">|Γ|</span>”，任何圆图轨迹和匹配电路都能现场推演出来。</p>
          </div>
        </div>
      `,
      source: "第 3 章重建 · 进入第 4 章：谐振回路与抽头变换",
      nextId: "p04-01"
    }
  ];

  window.RF_BOOK.pages.push(...ch3Pages);
})();
