// 第 12 章：天线基础与无线链路预算（终章）
(function () {
  const ch12Pages = [
    {
      id: "p12-01",
      chapterId: "ch12",
      chapterNum: 12,
      chapterTitle: "第 12 章 天线基础与无线链路预算",
      type: "intro",
      typeLabel: "章首导读",
      title: "12.1 怎么把导线里的射频电流“甩”进自由空间？天线增益为什么不能无中生有？",
      question: "传输线拼命把电磁场锁在两根导体之间不让能量漏出去；天线恰好反其道而行之——把末端张开成半波振子，让电磁波彻底脱离金属飞向远方。天线增益 10 dBi 是把功率放大了 10 倍吗？",
      body: `
        <div class="sec-block">
          <h3>天线四大核心指标（一页讲透）</h3>
          <ul>
            <li><strong>方向图与半功率波束宽度（HPBW）</strong>：主瓣功率下降到最大值一半（−3 dB，场强 0.707）两点之间的夹角。波束越窄，能量越集中。</li>
            <li><strong>方向性系数 <span class="m">D</span> 与增益 <span class="m">G = η<sub>a</sub> D</span></strong>：天线是<strong>无源器件</strong>，绝不凭空产生能量！所谓 10 dBi 增益，只是把原本往四面八方（各向同性点源）散射的能量，像手电筒反光碗一样<strong>聚焦到特定方向</strong>（<span class="m">η<sub>a</sub></span> 为辐射效率）。</li>
            <li><strong>输入阻抗与匹配</strong>：理想自由空间半波对称振子（<span class="m">l = λ/2</span>）输入阻抗约为 <strong><span class="m">Z<sub>in</sub> ≈ 73.1 + j42.5 Ω</span></strong>（略缩短至约 <span class="m">0.48λ</span> 可消去感抗成纯阻 73 Ω）。</li>
            <li><strong>极化匹配</strong>：电场矢量的振动方向（线极化：水平/垂直；圆极化：左旋/右旋）。发射水平极化、接收垂直极化时，理论上<strong>完全收不到信号</strong>（极化隔离）！圆极化天线（如卫星导航 GPS）可避免载体翻滚导致的极化失配。</li>
          </ul>
        </div>

        <div class="micro-box">
          <div class="micro-box-title">手电筒直觉：10 W 灯泡套上反光碗，看懂“10 dBi 天线增益”</div>
          <p style="margin:0;">一颗 <strong>10 W</strong> 裸灯泡往四面八方均匀发光（相当于 0 dBi 各向同性点源天线）。给它套上一个聚光反光碗（增益 <strong>10 dBi = 10 倍</strong>）：<br/>
          • 灯泡总发光功率<strong>仍然是 10 W</strong>（无源天线绝不创造能量！）；<br/>
          • 但正前方光束里的亮度相当于一颗 <strong>100 W 裸灯泡</strong>（等效全向辐射功率 <strong>EIRP = P<sub>t</sub> + G<sub>t</sub> = 40 dBm + 10 dBi = 50 dBm</strong>），代价是侧面和背面几乎变黑！<br/>
          （以上采用自由空间远场、无多径遮挡与极化完全匹配的理想天线模型。）</p>
        </div>
      `,
      source: "第 12 章天线基础 · 对应射频无线传输核心概念",
      nextId: "p12-01b"
    },
    {
      id: "p12-01b",
      chapterId: "ch12",
      chapterNum: 12,
      chapterTitle: "第 12 章 天线基础与无线链路预算",
      type: "concept",
      typeLabel: "讲义补全",
      title: "12.1B 电波传播三大方式（地波、天波、空间波）与通信视距公式",
      question: "同样是无线电波，为什么中波广播能绕过山头，短波能越过太平洋传到国外，而 5G 和 Wi-Fi 却连一堵厚墙都穿不过？",
      body: `
        <div class="sec-block">
          <h3>不同频段电波的传播脾气对比</h3>
          <table class="rf-table">
            <thead><tr><th>传播方式</th><th>典型频段</th><th>传播机制与特点</th></tr></thead>
            <tbody>
              <tr><td><strong>地波（表面波）</strong></td><td>长波、中波（&lt; 2 MHz）</td><td>紧贴地球表面绕射传播，受昼夜变化影响小；但频率越高地面吸收越剧烈。</td></tr>
              <tr><td><strong>天波（电离层反射）</strong></td><td>短波（3–30 MHz）</td><td>靠高空电离层反射“多跳”实现数千公里全球通信；缺点是存在衰落、多径与寂静区。</td></tr>
              <tr><td><strong>空间波（视距直射）</strong></td><td>超短波、微波（&gt; 30 MHz，如 FM/4G/5G/卫星）</td><td>直接穿透电离层，只能沿直线传播，受地球曲率与建筑物遮挡限制！</td></tr>
            </tbody>
          </table>
          <p><strong>视距通信最大极限距离公式</strong>（考虑大气折射后等效地球半径取 <span class="m">4/3 R<sub>e</sub></span>，发射与接收天线高度 <span class="m">h<sub>t</sub>, h<sub>r</sub></span> 单位为 <strong>m</strong>，视距 <span class="m">d<sub>max</sub></span> 单位为 <strong>km</strong>）：</p>
          <div class="math-block">
            d<sub>max</sub> (km) = 4.12 ( √h<sub>t</sub> + √h<sub>r</sub> )
            <span class="eq-tag">(12-0)</span>
          </div>
          <p>微型验算：若基站塔高 <span class="m">h<sub>t</sub> = 25 m</span>，手机手持高度 <span class="m">h<sub>r</sub> = 1 m</span>，理论最大视距约为 <span class="m">4.12 × (5 + 1) ≈ 24.7 km</span>。</p>
        </div>
      `,
      source: "第 12 章讲义补全 · 对应第 17 讲电波传播与视距公式",
      nextId: "p12-02"
    },
    {
      id: "p12-02",
      chapterId: "ch12",
      chapterNum: 12,
      chapterTitle: "第 12 章 天线基础与无线链路预算",
      type: "concept",
      typeLabel: "核心推导",
      title: "12.2 弗里斯（Friis）自由空间传输方程：无线电波走 10 公里会衰减多少？",
      question: "发射机送出 1 W（30 dBm）功率，飞过 10 公里自由空间，到达接收天线端口还剩多少功率？为什么频率越高，看起来“自由空间路径损耗”越大？",
      body: `
        <div class="sec-block">
          <h3>球面扩散 + 接收天线有效面积 = 弗里斯传输方程</h3>
          <p>发射功率 <span class="m">P<sub>t</sub></span> 经增益 <span class="m">G<sub>t</sub></span> 的发射天线，在距离 <span class="m">d</span> 的球面（面积 <span class="m">4πd²</span>）上产生的功率密度为 <span class="m">S = P<sub>t</sub> G<sub>t</sub> / (4πd²)</span>。接收天线（增益 <span class="m">G<sub>r</sub></span>）的有效接收口径面积为 <span class="m">A<sub>er</sub> = G<sub>r</sub> λ² / (4π)</span>。两者相乘即得<strong>弗里斯传输方程</strong>：</p>
          <div class="math-block">
            P<sub>r</sub> = P<sub>t</sub> G<sub>t</sub> G<sub>r</sub> <span class="frac"><span class="num">λ</span><span class="den">4π d</span></span><sup>2</sup>
            <span class="eq-tag">(12-1)</span>
          </div>
          <p>定义<strong>自由空间路径损耗</strong> <span class="m">L<sub>fs</sub> = (4πd / λ)²</span>，取分贝写成工程最顺手的链路预算加减法（<span class="m">d</span> 用 km，<span class="m">f</span> 用 MHz）：</p>
          <div class="math-block">
            L<sub>fs</sub> (dB) = 32.44 + 20 lg f<sub>(MHz)</sub> + 20 lg d<sub>(km)</sub>
            <span class="eq-tag">(12-2)</span>
          </div>
          <div class="math-block">
            P<sub>r</sub>(dBm) = P<sub>t</sub>(dBm) + G<sub>t</sub>(dBi) + G<sub>r</sub>(dBi) − L<sub>fs</sub>(dB) − L<sub>其他</sub>(dB)
            <span class="eq-tag">(12-3)</span>
          </div>
        </div>

        <div class="checkpoint-box">
          <strong>反直觉释疑：真空根本不吸收电磁波，为什么频率越高 <span class="m">L<sub>fs</sub></span> 越大？</strong>并不是高频波在真空中“衰减得快”，而是公式默认接收天线增益 <span class="m">G<sub>r</sub></span> 固定——按 <span class="m">A<sub>er</sub> = G<sub>r</sub>λ²/(4π)</span>，频率越高波长越短，<strong>同样增益的接收天线物理尺寸（有效口径面积）按 <span class="m">λ²</span> 缩小</strong>，自然截获的能量就更少！
        </div>

        <div class="micro-box">
          <div class="micro-box-title">工程心算捷径：距离翻倍、频率翻倍，各多亏多少 dB？</div>
          <p style="margin:0;">盯着式 (12-2) 里的 <span class="m">20 lg f</span> 和 <span class="m">20 lg d</span>：<br/>
          • <strong>通信距离 <span class="m">d</span> 翻 1 倍</strong>（比如 1 km → 2 km）：<span class="m">20 lg 2 ≈ <strong>+6 dB</strong></span>（接收功率跌为 1/4，反平方律！）；<br/>
          • <strong>载波频率 <span class="m">f</span> 翻 1 倍</strong>（比如 Wi-Fi 2.4 GHz → 5 GHz）：损耗多出约 <strong>+6.4 dB</strong>——这就是为什么家里 5 GHz Wi-Fi 覆盖距离明显不如 2.4 GHz Wi-Fi 的物理原因！<br/>
          （以上采用自由空间无遮挡、无大气雨衰与无地面多径反射的理想远场传输模型。）</p>
        </div>
      `,
      source: "第 12 章核心推导 · 无线通信链路预算基石",
      nextId: "p12-02b"
    },
    {
      id: "p12-02b",
      chapterId: "ch12",
      chapterNum: 12,
      chapterTitle: "第 12 章 天线基础与无线链路预算",
      type: "example",
      typeLabel: "老师串讲重点",
      title: "12.2B 例题：自由空间路径损耗 + 整机链路预算与灵敏度联合计算",
      question: "某 1 GHz 无线点对点通信系统，发射机输出功率 P_t = 10 W（40 dBm），发射端馈线损耗 1 dB，发射与接收天线增益分别为 G_t = 12 dBi、G_r = 10 dBi，通信距离 d = 50 km。接收端馈线损耗 2 dB，后接总噪声系数 NF = 6 dB、等效带宽 B = 10 MHz、要求最小输出信噪比 (S/N)_o,min = 12 dB 的接收机（室温 290 K）。① 求自由空间路径损耗 L_fs 与到达接收机输入端的信号功率 P_r；② 求接收机灵敏度并判断能否正常通信；③ 简述提高灵敏度的三种物理手段。",
      body: `
        <div class="example-step">
          <div class="example-step-head"><span class="step-num">1</span>代入推导与计算</div>
          <p><strong>第一步：求自由空间路径损耗 <span class="m">L<sub>fs</sub></span>（<span class="m">f = 1000 MHz, d = 50 km</span>）。</strong></p>
          <div class="math-block">
            L<sub>fs</sub> = 32.44 + 20 lg(1000) + 20 lg(50) = 32.44 + 60.00 + 33.98 = <strong>126.42 dB</strong>
          </div>
          <p><strong>第二步：算到达接收机输入端的信号功率 <span class="m">P<sub>r</sub></span>（dBm 链式加减）。</strong></p>
          <div class="math-block">
            P<sub>r</sub> = 40 − 1 + 12 − 126.42 + 10 − 2 = <strong>−67.42 dBm</strong>
          </div>
          <p><strong>第三步：求接收机灵敏度 <span class="m">P<sub>i,min</sub></span> 并判余量（<span class="m">10 lg(10<sup>7</sup>) = 70 dB·Hz</span>）。</strong></p>
          <div class="math-block">
            P<sub>i,min</sub> = −174 + 70 + 6 + 12 = <strong>−86.00 dBm</strong>
          </div>
          <p>因为 <span class="m">P<sub>r</sub> (−67.42 dBm) &gt; P<sub>i,min</sub> (−86.00 dBm)</span>，系统拥有 <strong>18.58 dB 的链路余量</strong>，<strong>可以稳定通信！</strong></p>
        </div>
        <div class="example-step verify">
          <div class="example-step-head"><span class="step-num">2</span>老师串讲重点：提高接收机灵敏度的三种物理手段</div>
          <ol>
            <li><strong>降低整机噪声系数 NF</strong>：把低噪放 LNA 紧贴天线前置，减小前端馈线/滤波器插损；</li>
            <li><strong>压窄等效噪声带宽 B</strong>：在保证信号不失真前提下，带宽每减半，噪声底直降 3 dB；</li>
            <li><strong>降低物理工作温度 T</strong>：深空通信与射电望远镜甚至把前端低噪放<strong>泡进液氮/液氦</strong>里，直接把热噪声底 <span class="m">kTB</span> 压到极低！</li>
          </ol>
        </div>
      `,
      source: "第 12 章增补例题 · 精准对接老师串讲链路损耗与灵敏度联动",
      nextId: "p12-03"
    },
    {
      id: "p12-03",
      chapterId: "ch12",
      chapterNum: 12,
      chapterTitle: "第 12 章 天线基础与无线链路预算",
      type: "synthesis",
      typeLabel: "全书终章串讲",
      title: "12.3 全书大闭环：从发射机功放到接收机灵敏度的完整无线链路预算",
      question: "把全书 12 章串成一根完整的线：一台 2.4 GHz 发射机（第 6 章丙类功放）发出的信号，经过匹配网络（第 2–3 章）、天线与自由空间（第 12 章）、接收机前端（第 4–5 章）与解调（第 8–11 章），到底能传多远？",
      body: `
        <div class="sec-block">
          <h3>用一道贯穿全书的完整链路预算，检验 12 章所有核心概念</h3>
          <ul>
            <li><strong>发射端（第 6/7/10/11 章）</strong>：PLL 合成 2.4 GHz 载波 → 调频/调相 → 丙类功放输出 <span class="m">P<sub>t</sub> = +20 dBm</span>（100 mW）→ 阻抗匹配到 50 Ω → 发射天线增益 <span class="m">G<sub>t</sub> = 3 dBi</span>。</li>
            <li><strong>自由空间信道（第 12 章）</strong>：传输距离 <span class="m">d = 1 km</span>，路径损耗 <span class="m">L<sub>fs</sub> = 32.44 + 20 lg(2400) + 20 lg(1) ≈ 100.0 dB</span>。</li>
            <li><strong>接收端（第 2/3/4/5/9 章）</strong>：接收天线增益 <span class="m">G<sub>r</sub> = 3 dBi</span>，收到功率 <span class="m">P<sub>r</sub> = 20 + 3 + 3 − 100.0 = <strong>−74.0 dBm</strong></span>；对比第 5.7 节算出的接收机灵敏度 <span class="m">P<sub>i,min</sub> = −98.6 dBm</span>，系统拥有高达 <strong>24.6 dB 的链路余量</strong>，通信稳健可靠！</li>
          </ul>
        </div>

        <div class="recon-grid">
          <div class="recon-card">
            <h4>全书 12 章的 4 根支柱（读完后大脑只需留这 4 件事）</h4>
            <ul>
              <li><strong>波与阻抗（1–3 章）</strong>：电长度 <span class="m">l/λ</span>、反射旋转 <span class="m">Γ(l)=Γ<sub>L</sub>e<sup>−j2βl</sup></span>、先实后虚匹配。</li>
              <li><strong>选频与噪声（4–5 章）</strong>：抽头 <span class="m">R'=R/p²</span> 保 <span class="m">Q<sub>L</sub></span>；弗里斯级联先低噪放大再损耗。</li>
              <li><strong>放大与振荡（6–7 章）</strong>：丙类脉冲对齐电压谷底提效；三点式“射同余异”+ 晶体稳频。</li>
              <li><strong>搬频与闭环（8–12 章）</strong>：相乘搬频防镜频；倍频扩频偏；PLL 零频差锁相；弗里斯链路预算。</li>
            </ul>
          </div>
          <div class="recon-card accent">
            <h4>致独立自学的你</h4>
            <p style="margin:0;font-size:13.5px;">恭喜你走完了整本《射频通信电路》交互自学手册！考前复习时，只需点击顶部栏的<strong>「按章 → 章末重建图」</strong>和<strong>「题目 → 2020 真题 1–7」</strong>，把 7 道真题级例题亲手遮住答案做一遍并完成反向验算，整门课就已经牢牢握在手里了。</p>
          </div>
        </div>
      `,
      source: "全书终章 · 12 章完整知识体系大闭环",
      nextId: null
    }
  ];

  window.RF_BOOK.pages.push(...ch12Pages);
})();
