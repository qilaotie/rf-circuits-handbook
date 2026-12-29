// 射频通信电路交互电子书 · 前端阅读引擎与史密斯圆图实验室
(function () {
  const BOOK = window.RF_BOOK;
  const state = {
    view: "cover",       // cover | toc | exams | synthesis | chapters | page
    pageId: BOOK.pages.length ? BOOK.pages[0].id : null,
    search: "",
    labMode: "slotted",  // slotted | line
    lab: {
      S: 3.0,
      lminLam: 0.20,
      RL: 100,
      XL: -50,
      lineLam: 0.051
    },
    resLab: {
      p: 0.25,
      RL_kohm: 2.0
    },
    friisLab: {
      cableLossDb: 3.0,
      lnaGainDb: 20.0,
      lnaNfDb: 2.0,
      mixerNfDb: 10.0
    },
    classCLab: {
      thetaDeg: 70,
      xi: 0.90
    },
    fmLab: {
      mf: 2.40,
      F_kHz: 15
    }
  };

  // DOM 缓存
  const elCard = document.getElementById("page-card");
  const elTree = document.getElementById("sidebar-tree");
  const elSidebar = document.getElementById("sidebar");
  const elCrumb = document.getElementById("nav-crumb");
  const elBadge = document.getElementById("page-badge");
  const elPagerBar = document.getElementById("pager-bar");
  const elPagerInfo = document.getElementById("pager-info");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnChStart = document.getElementById("btn-goto-ch-start");
  const btnChRecon = document.getElementById("btn-goto-ch-recon");

  function getPageIndex(id) {
    return BOOK.pages.findIndex(p => p.id === id);
  }
  function getPage(id) {
    return BOOK.pages.find(p => p.id === id) || null;
  }

  // ---------- 渲染侧边栏目录树 ----------
  function renderSidebar() {
    const q = state.search.trim().toLowerCase();
    let html = "";
    BOOK.chapters.forEach(ch => {
      const chPages = BOOK.pages.filter(p => p.chapterId === ch.id);
      const filtered = q
        ? chPages.filter(p =>
            p.title.toLowerCase().includes(q) ||
            (p.question && p.question.toLowerCase().includes(q)) ||
            (p.typeLabel && p.typeLabel.toLowerCase().includes(q))
          )
        : chPages;

      if (q && filtered.length === 0) return;

      html += `<div class="tree-ch">
        <div class="tree-ch-title">
          <span>第 ${ch.num} 章 ${ch.title}</span>
          <span class="tree-ch-badge ${ch.ready ? "" : "pending"}">${ch.ready ? chPages.length + " 页" : "待扩充"}</span>
        </div>`;

      if (ch.ready) {
        filtered.forEach(p => {
          const active = state.view === "page" && state.pageId === p.id ? "active" : "";
          const tagCls =
            p.type === "example" ? "ex" :
            p.type === "lab" ? "lab" :
            p.type === "synthesis" ? "syn" :
            p.type === "recon" ? "rec" : "";
          const shortTag =
            p.type === "intro" ? "章首" :
            p.type === "example" ? "例题" :
            p.type === "lab" ? "实验" :
            p.type === "synthesis" ? "串讲" :
            p.type === "recon" ? "重建" : "概念";
          html += `<button class="tree-item ${active}" data-goto-page="${p.id}">
            <span class="tree-tag ${tagCls}">${shortTag}</span>
            <span>${p.title}</span>
          </button>`;
        });
      } else {
        html += `<div style="padding:3px 14px;font-size:12px;color:#94a3b8;">${ch.desc}</div>`;
      }
      html += `</div>`;
    });

    elTree.innerHTML = html || `<div style="padding:16px;color:#94a3b8;font-size:13px;">未找到匹配的页面</div>`;
  }

  // ---------- 更新顶部栏与翻页器状态 ----------
  function updateChrome() {
    document.querySelectorAll(".topbar-nav .nav-link[data-view]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.view === state.view);
    });

    if (state.view === "page") {
      const idx = getPageIndex(state.pageId);
      const p = BOOK.pages[idx];
      elCrumb.textContent = p ? `${p.chapterTitle} · ${p.typeLabel}` : "";
      elBadge.textContent = `第 ${idx + 1} / ${BOOK.pages.length} 页`;
      elPagerBar.style.display = "flex";
      elPagerInfo.textContent = `第 ${idx + 1} / ${BOOK.pages.length} 页`;
      btnPrev.disabled = idx <= 0;
      btnNext.disabled = idx >= BOOK.pages.length - 1;

      const chPages = BOOK.pages.filter(x => x.chapterId === p.chapterId);
      const startPage = chPages[0];
      const reconPage = chPages.find(x => x.type === "recon");
      btnChStart.disabled = !startPage;
      btnChRecon.disabled = !reconPage;
      btnChStart.dataset.target = startPage ? startPage.id : "";
      btnChRecon.dataset.target = reconPage ? reconPage.id : "";
    } else {
      const mapName = {
        cover: "封面导览",
        toc: "全书知识目录",
        exams: "真题与典型题索引",
        synthesis: "跨章串讲索引",
        chapters: "按章节浏览"
      };
      elCrumb.textContent = mapName[state.view] || "";
      elBadge.textContent = mapName[state.view] || "";
      elPagerBar.style.display = "none";
      btnChStart.disabled = true;
      btnChRecon.disabled = true;
    }
  }

  // ---------- 视图渲染器 ----------
  function renderCover() {
    const m = BOOK.meta;
    const readyCount = BOOK.chapters.filter(c => c.ready).length;
    elCard.innerHTML = `
      <div class="cover-hero">
        <div class="cover-kicker">${m.course}</div>
        <h1 class="cover-title">${m.title}</h1>
        <p class="cover-sub">${m.subtitle}</p>
        <div class="cover-actions">
          <button class="btn-primary" data-goto-page="p01-01">从第 1 页开始阅读 →</button>
          <button class="btn-secondary" data-goto-page="p03-04">直接体验：史密斯圆图交互实验室</button>
          <button class="btn-secondary" data-view="exams">按 2020 真题直达例题</button>
        </div>

        <div class="question-card">
          <strong>这本电子书怎么帮你降低学习负荷？</strong><br/>
          每一页只回答<strong>一个明确问题</strong>：先用微型例子和矢量图建立直觉，再做不跳步的严格推导；每个重要概念后面紧跟 1:1 实战例题（<code>选模型 → 计算 → 反向验算 → 变式</code>）；每章末尾把整章压缩成一张<strong>双分支重建推导图</strong>，让你读完后真正需要背的东西极少。
        </div>

        <div class="sec-block">
          <h3>当前版本进度（已完稿 ${readyCount} / 12 章，共 ${BOOK.pages.length} 页精选微单元）</h3>
          <p style="font-size:13.5px;color:#64748b;margin-bottom:8px;">${m.edition}。点击下方任意已完稿章节卡片即可进入阅读：</p>
          <div class="index-grid">
            ${BOOK.chapters.map(ch => {
              const first = BOOK.pages.find(p => p.chapterId === ch.id);
              return `<div class="index-card ${ch.ready ? "" : "pending"}" ${first ? `data-goto-page="${first.id}"` : ""}>
                <div class="index-card-top">
                  <span class="index-card-title">第 ${ch.num} 章 · ${ch.title}</span>
                  <span class="tree-ch-badge ${ch.ready ? "" : "pending"}">${ch.ready ? "可阅读" : "待扩充"}</span>
                </div>
                <p class="index-card-desc">${ch.desc}</p>
              </div>`;
            }).join("")}
          </div>
        </div>
      </div>
    `;
  }

  function renderToc() {
    let html = `
      <div class="page-meta-row"><span><span class="page-type-pill">全局索引</span>知识目录（按问题浏览）</span><span>共 ${BOOK.pages.length} 页已完稿</span></div>
      <h1 class="page-title">全书知识目录</h1>
      <div class="question-card">每一节标题本身就是一个具体问题——复习时先看标题试着口头回答，答不上来再点进去看。</div>
    `;
    BOOK.chapters.forEach(ch => {
      const chPages = BOOK.pages.filter(p => p.chapterId === ch.id);
      html += `<div class="sec-block"><h3>第 ${ch.num} 章 ${ch.title} ${ch.ready ? "" : "（待扩充）"}</h3>`;
      if (ch.ready) {
        html += `<ul class="toc-list">`;
        chPages.forEach(p => {
          const pNum = getPageIndex(p.id) + 1;
          html += `<li data-goto-page="${p.id}">
            <span><span class="page-type-pill ${p.type}">${p.typeLabel}</span>${p.title}</span>
            <span style="color:#64748b;font-size:12.5px;">第 ${pNum} 页 →</span>
          </li>`;
        });
        html += `</ul>`;
      } else {
        html += `<p style="font-size:13.5px;color:#64748b;">规划内容：${ch.desc}</p>`;
      }
      html += `</div>`;
    });
    elCard.innerHTML = html;
  }

  function renderExams() {
    let html = `
      <div class="page-meta-row"><span><span class="page-type-pill example">真题导航</span>考试与典型题索引</span><span>对标 2020 正卷与课程要点</span></div>
      <h1 class="page-title">真题与必练典型题索引</h1>
      <div class="question-card example-q">刷题卡壳时，从这里直接跳到对应的例题页——每道例题都按“选模型 → 计算 → 反向验算 → 变式”四步讲透。</div>
    `;
    BOOK.exams.forEach(grp => {
      html += `<div class="sec-block orange"><h3>${grp.group}</h3><ul class="toc-list">`;
      grp.items.forEach(it => {
        if (it.ready && it.targetPage) {
          html += `<li data-goto-page="${it.targetPage}">
            <span><strong style="color:#c2410c;margin-right:8px;">${it.code}</strong>${it.title}</span>
            <span style="color:#0f766e;font-size:12.5px;white-space:nowrap;">${it.chapter} · 查看详解 →</span>
          </li>`;
        } else {
          html += `<li class="disabled">
            <span><strong style="margin-right:8px;">${it.code}</strong>${it.title}</span>
            <span style="font-size:12px;">${it.chapter}（待扩充）</span>
          </li>`;
        }
      });
      html += `</ul></div>`;
    });
    elCard.innerHTML = html;
  }

  function renderSynthesis() {
    let html = `
      <div class="page-meta-row"><span><span class="page-type-pill synthesis">跨章串讲</span>打破章节壁垒</span><span>建立可迁移思维框架</span></div>
      <h1 class="page-title">跨章串讲专题</h1>
      <div class="question-card">真正拉开理解差距的，往往不是单个公式，而是把不同章节里“长得一样”的物理机制连成一张网。</div>
      <div class="index-grid">
        ${BOOK.syntheses.map(s => `
          <div class="index-card ${s.ready ? "" : "pending"}" ${s.ready && s.targetPage ? `data-goto-page="${s.targetPage}"` : ""}>
            <div class="index-card-top">
              <span class="index-card-title">${s.title}</span>
              <span class="tree-ch-badge ${s.ready ? "" : "pending"}">${s.chapters}</span>
            </div>
            <p class="index-card-desc">${s.desc}</p>
          </div>
        `).join("")}
      </div>
    `;
    elCard.innerHTML = html;
  }

  function renderChapters() {
    let html = `
      <div class="page-meta-row"><span><span class="page-type-pill">按章浏览</span>章首导读与章末重建</span><span>12 章完整结构</span></div>
      <h1 class="page-title">按章节快速入口</h1>
      <div class="question-card">每章提供两个快捷入口：从<strong>章首导读</strong>顺着学，或直接跳到<strong>章末重建图</strong>做考前压缩复习。</div>
      <div class="index-grid">
        ${BOOK.chapters.map(ch => {
          const chPages = BOOK.pages.filter(p => p.chapterId === ch.id);
          const start = chPages[0];
          const recon = chPages.find(p => p.type === "recon");
          return `<div class="index-card ${ch.ready ? "" : "pending"}" style="cursor:default;">
            <div class="index-card-top">
              <span class="index-card-title">第 ${ch.num} 章 · ${ch.title}</span>
              <span class="tree-ch-badge ${ch.ready ? "" : "pending"}">${ch.ready ? chPages.length + " 页" : "待扩充"}</span>
            </div>
            <p class="index-card-desc" style="margin-bottom:10px;">${ch.desc}</p>
            ${ch.ready ? `<div style="display:flex;gap:8px;">
              <button class="reveal-btn" data-goto-page="${start.id}">章首导读</button>
              ${recon ? `<button class="reveal-btn" data-goto-page="${recon.id}">章末重建图</button>` : ""}
            </div>` : ""}
          </div>`;
        }).join("")}
      </div>
    `;
    elCard.innerHTML = html;
  }

  function renderPage() {
    const idx = getPageIndex(state.pageId);
    const p = BOOK.pages[idx];
    if (!p) {
      renderCover();
      return;
    }
    const nextP = p.nextId ? getPage(p.nextId) : (idx < BOOK.pages.length - 1 ? BOOK.pages[idx + 1] : null);
    const qClass = p.type === "example" ? "question-card example-q" : "question-card";

    elCard.innerHTML = `
      <div class="page-meta-row">
        <span><span class="page-type-pill ${p.type}">${p.typeLabel}</span>${p.chapterTitle}</span>
        <span>第 ${idx + 1} / ${BOOK.pages.length} 页</span>
      </div>
      <h1 class="page-title">${p.title}</h1>
      <div class="${qClass}"><strong>${p.type === "example" ? "题目：" : "核心问题："}</strong>${p.question}</div>
      ${p.diagram ? `<div class="diagram-box">${p.diagram}${p.diagramCaption ? `<div class="diagram-caption">${p.diagramCaption}</div>` : ""}</div>` : ""}
      ${p.body}
      <div class="page-footer-hook">
        <span class="hook-source">${p.source || ""}</span>
        ${nextP
          ? `<button class="hook-next" data-goto-page="${nextP.id}">接着想 · ${nextP.title} →</button>`
          : `<button class="hook-next" data-view="toc">已读完当前预览版 · 返回全书目录 →</button>`}
      </div>
    `;

    if (p.isLab) {
      if (p.labType === "resonance") initResonanceLab();
      else if (p.labType === "friis") initFriisLab();
      else if (p.labType === "classC") initClassCLab();
      else if (p.labType === "fmBessel") initFmLab();
      else initSmithLab();
    }
  }

  function render() {
    updateChrome();
    renderSidebar();
    if (state.view === "cover") renderCover();
    else if (state.view === "toc") renderToc();
    else if (state.view === "exams") renderExams();
    else if (state.view === "synthesis") renderSynthesis();
    else if (state.view === "chapters") renderChapters();
    else renderPage();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- 交互式史密斯圆图 & 驻波实验室 ----------
  function initSmithLab() {
    const panel = document.getElementById("smith-lab");
    if (!panel) return;
    panel.querySelectorAll(".lab-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.labMode === state.labMode);
      btn.onclick = () => {
        state.labMode = btn.dataset.labMode;
        initSmithLab();
      };
    });

    const controlsEl = document.getElementById("lab-controls");
    if (state.labMode === "slotted") {
      controlsEl.innerHTML = `
        <div class="ctrl-item">
          <div class="ctrl-label"><span>驻波比 S</span><span class="ctrl-val" id="val-S">${state.lab.S.toFixed(2)}</span></div>
          <input type="range" id="inp-S" min="1.05" max="6.00" step="0.05" value="${state.lab.S}" />
        </div>
        <div class="ctrl-item">
          <div class="ctrl-label"><span>最近波谷电长度 l_min / λ</span><span class="ctrl-val" id="val-lmin">${state.lab.lminLam.toFixed(3)}</span></div>
          <input type="range" id="inp-lmin" min="0.000" max="0.500" step="0.005" value="${state.lab.lminLam}" />
        </div>
      `;
      document.getElementById("inp-S").oninput = e => {
        state.lab.S = parseFloat(e.target.value);
        document.getElementById("val-S").textContent = state.lab.S.toFixed(2);
        drawLab();
      };
      document.getElementById("inp-lmin").oninput = e => {
        state.lab.lminLam = parseFloat(e.target.value);
        document.getElementById("val-lmin").textContent = state.lab.lminLam.toFixed(3);
        drawLab();
      };
    } else {
      controlsEl.innerHTML = `
        <div class="ctrl-item">
          <div class="ctrl-label"><span>负载电阻 R_L (Ω)</span><span class="ctrl-val" id="val-RL">${state.lab.RL} Ω</span></div>
          <input type="range" id="inp-RL" min="5" max="200" step="5" value="${state.lab.RL}" />
        </div>
        <div class="ctrl-item">
          <div class="ctrl-label"><span>负载电抗 X_L (Ω)</span><span class="ctrl-val" id="val-XL">${state.lab.XL} Ω</span></div>
          <input type="range" id="inp-XL" min="-150" max="150" step="5" value="${state.lab.XL}" />
        </div>
        <div class="ctrl-item" style="grid-column: 1 / -1;">
          <div class="ctrl-label"><span>向信源移动的线长 l / λ</span><span class="ctrl-val" id="val-line">${state.lab.lineLam.toFixed(3)} λ</span></div>
          <input type="range" id="inp-line" min="0.000" max="0.500" step="0.005" value="${state.lab.lineLam}" />
        </div>
      `;
      document.getElementById("inp-RL").oninput = e => {
        state.lab.RL = parseFloat(e.target.value);
        document.getElementById("val-RL").textContent = state.lab.RL + " Ω";
        drawLab();
      };
      document.getElementById("inp-XL").oninput = e => {
        state.lab.XL = parseFloat(e.target.value);
        document.getElementById("val-XL").textContent = state.lab.XL + " Ω";
        drawLab();
      };
      document.getElementById("inp-line").oninput = e => {
        state.lab.lineLam = parseFloat(e.target.value);
        document.getElementById("val-line").textContent = state.lab.lineLam.toFixed(3) + " λ";
        drawLab();
      };
    }

    drawLab();
  }

  function cDiv(a, b) {
    const d = b.r * b.r + b.i * b.i;
    return { r: (a.r * b.r + a.i * b.i) / d, i: (a.i * b.r - a.r * b.i) / d };
  }
  function gammaToZ(g, Z0) {
    const z = cDiv({ r: 1 + g.r, i: g.i }, { r: 1 - g.r, i: -g.i });
    return { r: z.r * Z0, i: z.i * Z0 };
  }
  function zToGamma(Z, Z0) {
    return cDiv({ r: Z.r - Z0, i: Z.i }, { r: Z.r + Z0, i: Z.i });
  }
  function fmtComplex(c, unit) {
    const sign = c.i >= 0 ? "+" : "−";
    return `${c.r.toFixed(1)} ${sign} j${Math.abs(c.i).toFixed(1)}${unit ? " " + unit : ""}`;
  }

  function drawLab() {
    const Z0 = 50;
    let gammaL, gammaTarget, S, mag, thetaL, lminLam, Zload, Ztarget;

    if (state.labMode === "slotted") {
      S = state.lab.S;
      mag = (S - 1) / (S + 1);
      lminLam = state.lab.lminLam;
      // 波谷处 Γ = -mag (180°)，逆时针退回负载加 4π * lminLam
      thetaL = Math.PI + 4 * Math.PI * lminLam;
      gammaL = { r: mag * Math.cos(thetaL), i: mag * Math.sin(thetaL) };
      gammaTarget = { r: -mag, i: 0 }; // 波谷点 A
      Zload = gammaToZ(gammaL, Z0);
      Ztarget = gammaToZ(gammaTarget, Z0);
    } else {
      Zload = { r: state.lab.RL, i: state.lab.XL };
      gammaL = zToGamma(Zload, Z0);
      mag = Math.hypot(gammaL.r, gammaL.i);
      S = (1 + mag) / Math.max(1e-4, 1 - mag);
      thetaL = Math.atan2(gammaL.i, gammaL.r);
      const rot = -4 * Math.PI * state.lab.lineLam;
      gammaTarget = {
        r: mag * Math.cos(thetaL + rot),
        i: mag * Math.sin(thetaL + rot)
      };
      Ztarget = gammaToZ(gammaTarget, Z0);
      // 最近波谷：thetaL - 4π lmin = -π (mod 2π)
      let diff = thetaL - Math.PI;
      while (diff < 0) diff += 2 * Math.PI;
      while (diff >= 2 * Math.PI) diff -= 2 * Math.PI;
      lminLam = diff / (4 * Math.PI);
    }

    // 规范化负载相角到 (-180°, 180°]
    let degL = (Math.atan2(gammaL.i, gammaL.r) * 180) / Math.PI;
    if (degL <= -180) degL += 360;
    if (degL > 180) degL -= 360;

    drawSmithCanvas(gammaL, gammaTarget, mag);
    drawVswrCanvas(mag, Math.atan2(gammaL.i, gammaL.r), lminLam);

    const readoutEl = document.getElementById("lab-readout");
    if (state.labMode === "slotted") {
      readoutEl.innerHTML = `
        <div class="readout-cell"><div class="readout-k">反射系数模 |Γ|</div><div class="readout-v">${mag.toFixed(3)}</div></div>
        <div class="readout-cell"><div class="readout-k">负载相位 θ_L</div><div class="readout-v">${degL.toFixed(1)}°</div></div>
        <div class="readout-cell"><div class="readout-k">反推负载阻抗 Z_L</div><div class="readout-v">${fmtComplex(Zload, "Ω")}</div></div>
        <div class="readout-cell"><div class="readout-k">负载性质</div><div class="readout-v" style="color:${Zload.i < -0.2 ? "#c2410c" : Zload.i > 0.2 ? "#0f766e" : "#15803d"};">${Zload.i < -0.2 ? "容性 (X<0)" : Zload.i > 0.2 ? "感性 (X>0)" : "纯阻"}</div></div>
      `;
    } else {
      readoutEl.innerHTML = `
        <div class="readout-cell"><div class="readout-k">驻波比 S（恒定）</div><div class="readout-v">${S.toFixed(2)}</div></div>
        <div class="readout-cell"><div class="readout-k">反射系数模 |Γ|</div><div class="readout-v">${mag.toFixed(3)}</div></div>
        <div class="readout-cell"><div class="readout-k">输入阻抗 Z_in(l)</div><div class="readout-v">${fmtComplex(Ztarget, "Ω")}</div></div>
        <div class="readout-cell"><div class="readout-k">归一化 z_in</div><div class="readout-v">${fmtComplex({ r: Ztarget.r / Z0, i: Ztarget.i / Z0 }, "")}</div></div>
      `;
    }
  }

  function drawSmithCanvas(gL, gT, mag) {
    const cv = document.getElementById("canvas-smith");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    const cx = W / 2, cy = H / 2, R = 148;
    ctx.clearRect(0, 0, W, H);

    // 裁剪单位圆
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.clip();

    // 等电阻圆 r = 0.2, 0.5, 1, 2, 5
    [0.2, 0.5, 1, 2, 5].forEach(r => {
      const rr = R / (r + 1);
      const u = (r / (r + 1)) * R;
      ctx.beginPath();
      ctx.arc(cx + u, cy, rr, 0, Math.PI * 2);
      ctx.strokeStyle = r === 1 ? "rgba(15,118,110,0.55)" : "rgba(15,118,110,0.22)";
      ctx.lineWidth = r === 1 ? 1.8 : 1;
      ctx.stroke();
    });

    // 等电抗圆 x = ±0.5, ±1, ±2
    [0.5, 1, 2, -0.5, -1, -2].forEach(x => {
      const rx = R / Math.abs(x);
      const vx = (1 / x) * R;
      ctx.beginPath();
      ctx.arc(cx + R, cy - vx, rx, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(194,65,12,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    // 实轴
    ctx.beginPath();
    ctx.moveTo(cx - R, cy);
    ctx.lineTo(cx + R, cy);
    ctx.strokeStyle = "#64748b";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 等驻波比圆
    ctx.beginPath();
    ctx.arc(cx, cy, mag * R, 0, Math.PI * 2);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 画旋转弧线
    const aL = Math.atan2(gL.i, gL.r);
    const aT = Math.atan2(gT.i, gT.r);
    ctx.beginPath();
    if (state.labMode === "slotted") {
      // 从波谷 (-mag,0) 逆时针到负载 gL (Canvas y轴向下，逆时针为 anticlockwise=true)
      ctx.arc(cx, cy, mag * R, Math.PI, -aL, true);
    } else {
      // 从负载 gL 顺时针到 gT
      ctx.arc(cx, cy, mag * R, -aL, -aT, false);
    }
    ctx.strokeStyle = "#c2410c";
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.restore();

    // 外圈
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2;
    ctx.stroke();

    // 圆心
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = "#0f766e";
    ctx.fill();

    // 负载点
    const xL = cx + gL.r * R, yL = cy - gL.i * R;
    const xT = cx + gT.r * R, yT = cy - gT.i * R;

    // 次点（波谷或输入阻抗点）
    ctx.beginPath();
    ctx.arc(xT, yT, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#0f766e";
    ctx.fill();
    ctx.fillStyle = "#115e59";
    ctx.font = "bold 12px Microsoft YaHei";
    ctx.fillText(state.labMode === "slotted" ? "波谷 A" : "Z_in(l)", xT + 8, yT - 8);

    // 负载点
    ctx.beginPath();
    ctx.arc(xL, yL, 6.5, 0, Math.PI * 2);
    ctx.fillStyle = "#c2410c";
    ctx.fill();
    ctx.fillStyle = "#c2410c";
    ctx.fillText("负载 Z_L", xL + 8, yL + 14);

    // 简短图例
    ctx.fillStyle = "#64748b";
    ctx.font = "11px Microsoft YaHei";
    ctx.fillText("短路", 4, cy + 4);
    ctx.fillText("开路", W - 28, cy + 4);
    ctx.fillText("感性 (+jx)", cx - 26, 14);
    ctx.fillText("容性 (−jx)", cx - 26, H - 6);
  }

  function drawVswrCanvas(mag, thetaL, lminLam) {
    const cv = document.getElementById("canvas-vswr");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const padL = 42, padR = 24, padT = 32, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxLam = 1.0; // 显示 1 个波长（含 2 个周期）

    // 坐标轴
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // 负载边界线（右侧 l = 0）
    ctx.strokeStyle = "#c2410c";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padL + plotW, padT);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // 绘制驻波包络 |1 + |Γ| e^{j(θ_L - 4π l/λ)}| / 2 (归一化到 0..2)
    ctx.beginPath();
    for (let i = 0; i <= 240; i++) {
      const lam = (i / 240) * maxLam; // 距负载的波长数，右侧为 0，左侧为 1.0λ
      const ang = thetaL - 4 * Math.PI * lam;
      const amp = Math.sqrt(1 + mag * mag + 2 * mag * Math.cos(ang)); // 范围 [0, 2]
      const px = padL + plotW * (1 - lam / maxLam);
      const py = padT + plotH * (1 - amp / 2.1);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // 标出最近波谷 l_min
    const xMin = padL + plotW * (1 - lminLam / maxLam);
    const yMin = padT + plotH * (1 - (1 - mag) / 2.1);
    ctx.beginPath();
    ctx.setLineDash([4, 3]);
    ctx.moveTo(xMin, yMin);
    ctx.lineTo(xMin, padT + plotH);
    ctx.strokeStyle = "#c2410c";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.arc(xMin, yMin, 5.5, 0, Math.PI * 2);
    ctx.fillStyle = "#c2410c";
    ctx.fill();

    // 若在模式二，标出当前观察点 l
    if (state.labMode === "line") {
      const xl = padL + plotW * (1 - state.lab.lineLam / maxLam);
      const ang = thetaL - 4 * Math.PI * state.lab.lineLam;
      const amp = Math.sqrt(1 + mag * mag + 2 * mag * Math.cos(ang));
      const yl = padT + plotH * (1 - amp / 2.1);
      ctx.beginPath();
      ctx.arc(xl, yl, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#0f766e";
      ctx.fill();
    }

    // 文字标注
    ctx.fillStyle = "#c2410c";
    ctx.font = "bold 11.5px Microsoft YaHei";
    ctx.fillText("负载 l=0", padL + plotW - 44, padT - 10);
    ctx.fillText(`最近波谷 ${lminLam.toFixed(2)}λ`, Math.max(padL + 4, Math.min(xMin - 36, padL + plotW - 92)), padT + plotH + 18);

    ctx.fillStyle = "#475569";
    ctx.font = "11px Microsoft YaHei";
    ctx.fillText("← 向信源 (1.0λ)", padL, padT + plotH + 34);
    ctx.fillText("|V|max", 4, padT + plotH * (1 - (1 + mag) / 2.1) + 4);
    ctx.fillText("|V|min", 4, yMin + 4);
  }

  // ---------- 第 4 章：谐振与抽头交互实验室 ----------
  function initResonanceLab() {
    const controlsEl = document.getElementById("res-controls");
    if (!controlsEl) return;
    controlsEl.innerHTML = `
      <div class="ctrl-item">
        <div class="ctrl-label"><span>抽头接入系数 p</span><span class="ctrl-val" id="val-p">${state.resLab.p.toFixed(2)}</span></div>
        <input type="range" id="inp-p" min="0.05" max="1.00" step="0.01" value="${state.resLab.p}" />
      </div>
      <div class="ctrl-item">
        <div class="ctrl-label"><span>外部负载电阻 R_L (kΩ)</span><span class="ctrl-val" id="val-resRL">${state.resLab.RL_kohm.toFixed(1)} kΩ</span></div>
        <input type="range" id="inp-resRL" min="0.5" max="10.0" step="0.5" value="${state.resLab.RL_kohm}" />
      </div>
    `;
    document.getElementById("inp-p").oninput = e => {
      state.resLab.p = parseFloat(e.target.value);
      document.getElementById("val-p").textContent = state.resLab.p.toFixed(2);
      drawResonanceLab();
    };
    document.getElementById("inp-resRL").oninput = e => {
      state.resLab.RL_kohm = parseFloat(e.target.value);
      document.getElementById("val-resRL").textContent = state.resLab.RL_kohm.toFixed(1) + " kΩ";
      drawResonanceLab();
    };
    drawResonanceLab();
  }

  function drawResonanceLab() {
    const cv = document.getElementById("canvas-res");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const f0 = 10.0; // MHz
    const Q0 = 100.0;
    const Rp = 50.0; // kΩ
    const p = state.resLab.p;
    const RL = state.resLab.RL_kohm;
    const RL_eff = RL / (p * p);
    const R_sum = (Rp * RL_eff) / (Rp + RL_eff);
    const QL = Q0 * (R_sum / Rp);
    const B07_kHz = (f0 * 1000) / QL;

    const padL = 56, padR = 24, padT = 22, padB = 40;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const spanMHz = 2.0; // 显示 f0 ± 1.0 MHz

    // 坐标轴
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    // 0.707 水平虚线
    const y07 = padT + plotH * (1 - 0.707);
    ctx.strokeStyle = "rgba(194,65,12,0.45)";
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(padL, y07);
    ctx.lineTo(padL + plotW, y07);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#c2410c";
    ctx.font = "11px Microsoft YaHei";
    ctx.fillText("0.707", 14, y07 + 4);

    // 对比参考：空载 Q0=100 虚线
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const df = -spanMHz / 2 + (i / 300) * spanMHz;
      const yVal = 1 / Math.sqrt(1 + Math.pow((2 * Q0 * df) / f0, 2));
      const px = padL + (i / 300) * plotW;
      const py = padT + plotH * (1 - yVal);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "rgba(100,116,139,0.45)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 当前有载曲线
    ctx.beginPath();
    for (let i = 0; i <= 300; i++) {
      const df = -spanMHz / 2 + (i / 300) * spanMHz;
      const yVal = 1 / Math.sqrt(1 + Math.pow((2 * QL * df) / f0, 2));
      const px = padL + (i / 300) * plotW;
      const py = padT + plotH * (1 - yVal);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2.8;
    ctx.stroke();

    // 标注横轴
    ctx.fillStyle = "#475569";
    ctx.font = "11.5px Microsoft YaHei";
    [-1.0, -0.5, 0, 0.5, 1.0].forEach(d => {
      const px = padL + ((d + spanMHz / 2) / spanMHz) * plotW;
      ctx.fillText((f0 + d).toFixed(1) + " MHz", px - 22, padT + plotH + 22);
    });
    ctx.fillStyle = "#64748b";
    ctx.fillText("灰虚线：空载 Q₀=100", padL + 10, padT + 16);
    ctx.fillStyle = "#0f766e";
    ctx.fillText("青实线：当前有载 Q_L=" + QL.toFixed(1), padL + 10, padT + 34);

    const readoutEl = document.getElementById("res-readout");
    readoutEl.innerHTML = `
      <div class="readout-cell"><div class="readout-k">折算电阻 R_L' = R_L/p²</div><div class="readout-v">${RL_eff >= 1000 ? (RL_eff/1000).toFixed(2) + " MΩ" : RL_eff.toFixed(1) + " kΩ"}</div></div>
      <div class="readout-cell"><div class="readout-k">总并联电阻 R_Σ</div><div class="readout-v">${R_sum.toFixed(2)} kΩ</div></div>
      <div class="readout-cell"><div class="readout-k">有载品质因数 Q_L</div><div class="readout-v">${QL.toFixed(1)}</div></div>
      <div class="readout-cell"><div class="readout-k">通频带 B₀.₇</div><div class="readout-v" style="color:#c2410c;">${B07_kHz >= 1000 ? (B07_kHz/1000).toFixed(2) + " MHz" : B07_kHz.toFixed(0) + " kHz"}</div></div>
    `;
  }

  // ---------- 第 5 章：弗里斯级联噪声交互实验室 ----------
  function initFriisLab() {
    const controlsEl = document.getElementById("friis-controls");
    if (!controlsEl) return;
    const f = state.friisLab;
    controlsEl.innerHTML = `
      <div class="ctrl-item">
        <div class="ctrl-label"><span>电缆损耗 L (dB)</span><span class="ctrl-val" id="val-cable">${f.cableLossDb.toFixed(1)} dB</span></div>
        <input type="range" id="inp-cable" min="0.5" max="8.0" step="0.5" value="${f.cableLossDb}" />
      </div>
      <div class="ctrl-item">
        <div class="ctrl-label"><span>LNA 增益 G (dB)</span><span class="ctrl-val" id="val-lnag">${f.lnaGainDb.toFixed(0)} dB</span></div>
        <input type="range" id="inp-lnag" min="6" max="30" step="1" value="${f.lnaGainDb}" />
      </div>
    `;
    document.getElementById("inp-cable").oninput = e => {
      state.friisLab.cableLossDb = parseFloat(e.target.value);
      document.getElementById("val-cable").textContent = state.friisLab.cableLossDb.toFixed(1) + " dB";
      drawFriisLab();
    };
    document.getElementById("inp-lnag").oninput = e => {
      state.friisLab.lnaGainDb = parseFloat(e.target.value);
      document.getElementById("val-lnag").textContent = state.friisLab.lnaGainDb.toFixed(0) + " dB";
      drawFriisLab();
    };
    drawFriisLab();
  }

  function drawFriisLab() {
    const cv = document.getElementById("canvas-friis");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const f = state.friisLab;
    const L = Math.pow(10, f.cableLossDb / 10);
    const G_lna = Math.pow(10, f.lnaGainDb / 10);
    const NF_lna = Math.pow(10, f.lnaNfDb / 10);
    const NF_mix = Math.pow(10, f.mixerNfDb / 10);

    // 方案 A：电缆 → LNA → 混频器
    const A1 = L;
    const A2 = (NF_lna - 1) * L;
    const A3 = (NF_mix - 1) / ((1 / L) * G_lna);
    const NF_A = A1 + A2 + A3;
    const NF_A_dB = 10 * Math.log10(NF_A);

    // 方案 B：LNA → 电缆 → 混频器
    const B1 = NF_lna;
    const B2 = (L - 1) / G_lna;
    const B3 = (NF_mix - 1) / (G_lna / L);
    const NF_B = B1 + B2 + B3;
    const NF_B_dB = 10 * Math.log10(NF_B);

    const maxBar = Math.max(NF_A, NF_B, 4);
    const padL = 170, padR = 90, barH = 42;

    function drawStacked(y, label, segs, totalDb) {
      ctx.fillStyle = "#1e293b";
      ctx.font = "bold 13px Microsoft YaHei";
      ctx.fillText(label, 14, y + 26);

      let curX = padL;
      const availW = W - padL - padR;
      const colors = ["#0f766e", "#f59e0b", "#c2410c"];
      segs.forEach((v, idx) => {
        const w = (v / maxBar) * availW;
        ctx.fillStyle = colors[idx];
        ctx.fillRect(curX, y, Math.max(w, 2), barH);
        curX += w;
      });
      ctx.fillStyle = "#115e59";
      ctx.font = "bold 14px Consolas, Microsoft YaHei";
      ctx.fillText(totalDb.toFixed(2) + " dB", curX + 10, y + 26);
    }

    drawStacked(48, "方案A：电缆在 LNA 前", [A1, A2, A3], NF_A_dB);
    drawStacked(126, "方案B：LNA 紧贴天线", [B1, B2, B3], NF_B_dB);

    // 图例
    const legY = 212;
    const labels = ["第 1 级贡献", "第 2 级贡献", "第 3 级（混频器）贡献"];
    const colors = ["#0f766e", "#f59e0b", "#c2410c"];
    labels.forEach((t, i) => {
      ctx.fillStyle = colors[i];
      ctx.fillRect(padL + i * 160, legY - 11, 14, 14);
      ctx.fillStyle = "#475569";
      ctx.font = "12px Microsoft YaHei";
      ctx.fillText(t, padL + i * 160 + 20, legY);
    });

    const readoutEl = document.getElementById("friis-readout");
    readoutEl.innerHTML = `
      <div class="readout-cell"><div class="readout-k">方案A 总噪声系数</div><div class="readout-v" style="color:#c2410c;">${NF_A_dB.toFixed(2)} dB</div></div>
      <div class="readout-cell"><div class="readout-k">方案B 总噪声系数</div><div class="readout-v">${NF_B_dB.toFixed(2)} dB</div></div>
      <div class="readout-cell"><div class="readout-k">LNA 前置净改善</div><div class="readout-v" style="color:#15803d;">+${(NF_A_dB - NF_B_dB).toFixed(2)} dB</div></div>
      <div class="readout-cell"><div class="readout-k">信噪比提升倍数</div><div class="readout-v">${(NF_A / NF_B).toFixed(2)} 倍</div></div>
    `;
  }

  // ---------- 第 6 章：丙类功放导通角交互实验室 ----------
  function alpha0(rad) {
    if (rad < 0.02) return 0;
    return (Math.sin(rad) - rad * Math.cos(rad)) / (Math.PI * (1 - Math.cos(rad)));
  }
  function alpha1(rad) {
    if (rad < 0.02) return 0;
    return (rad - Math.sin(rad) * Math.cos(rad)) / (Math.PI * (1 - Math.cos(rad)));
  }

  function initClassCLab() {
    const controlsEl = document.getElementById("classc-controls");
    if (!controlsEl) return;
    const c = state.classCLab;
    controlsEl.innerHTML = `
      <div class="ctrl-item">
        <div class="ctrl-label"><span>半导通角 θ (°)</span><span class="ctrl-val" id="val-theta">${c.thetaDeg}°</span></div>
        <input type="range" id="inp-theta" min="30" max="180" step="2" value="${c.thetaDeg}" />
      </div>
      <div class="ctrl-item">
        <div class="ctrl-label"><span>电压利用系数 ξ = U_cm/V_CC</span><span class="ctrl-val" id="val-xi">${c.xi.toFixed(2)}</span></div>
        <input type="range" id="inp-xi" min="0.40" max="1.00" step="0.02" value="${c.xi}" />
      </div>
    `;
    document.getElementById("inp-theta").oninput = e => {
      state.classCLab.thetaDeg = parseFloat(e.target.value);
      document.getElementById("val-theta").textContent = state.classCLab.thetaDeg + "°";
      drawClassCLab();
    };
    document.getElementById("inp-xi").oninput = e => {
      state.classCLab.xi = parseFloat(e.target.value);
      document.getElementById("val-xi").textContent = state.classCLab.xi.toFixed(2);
      drawClassCLab();
    };
    drawClassCLab();
  }

  function drawClassCLab() {
    const cv = document.getElementById("canvas-classc");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const th = (state.classCLab.thetaDeg * Math.PI) / 180;
    const a0 = alpha0(th), a1 = alpha1(th);
    const g1 = a0 > 1e-6 ? a1 / a0 : 0;
    const eta = 0.5 * state.classCLab.xi * g1;

    // 左半区：余弦脉冲波形 [-π, π]
    const lx = 34, ly = 24, lw = 300, lh = 180;
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(lx, ly + lh);
    ctx.lineTo(lx + lw, ly + lh);
    ctx.stroke();

    ctx.beginPath();
    const denom = Math.max(1e-4, 1 - Math.cos(th));
    for (let i = 0; i <= 200; i++) {
      const ang = -Math.PI + (i / 200) * 2 * Math.PI;
      const val = Math.abs(ang) <= th ? (Math.cos(ang) - Math.cos(th)) / denom : 0;
      const px = lx + (i / 200) * lw;
      const py = ly + lh - val * (lh - 16);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.lineTo(lx + lw, ly + lh);
    ctx.lineTo(lx, ly + lh);
    ctx.closePath();
    ctx.fillStyle = "rgba(15,118,110,0.16)";
    ctx.fill();
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.fillStyle = "#475569";
    ctx.font = "11px Microsoft YaHei";
    ctx.fillText("−π", lx, ly + lh + 16);
    ctx.fillText("0", lx + lw / 2 - 3, ly + lh + 16);
    ctx.fillText("+π", lx + lw - 14, ly + lh + 16);

    // 右半区：α1(θ) 与 效率 η_c(θ) 随 θ 曲线 (30°..180°)
    const rx = 388, ry = 24, rw = 306, rh = 180;
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx, ry + rh);
    ctx.lineTo(rx + rw, ry + rh);
    ctx.stroke();

    // 画效率曲线
    ctx.beginPath();
    for (let deg = 30; deg <= 180; deg += 2) {
      const r = (deg * Math.PI) / 180;
      const e = 0.5 * state.classCLab.xi * (alpha1(r) / alpha0(r));
      const px = rx + ((deg - 30) / 150) * rw;
      const py = ry + rh - e * rh;
      if (deg === 30) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#c2410c";
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // 画 α1 曲线
    ctx.beginPath();
    for (let deg = 30; deg <= 180; deg += 2) {
      const r = (deg * Math.PI) / 180;
      const v = alpha1(r);
      const px = rx + ((deg - 30) / 150) * rw;
      const py = ry + rh - v * rh;
      if (deg === 30) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // 当前 θ 垂线
    const curX = rx + ((state.classCLab.thetaDeg - 30) / 150) * rw;
    ctx.strokeStyle = "#1e293b";
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(curX, ry);
    ctx.lineTo(curX, ry + rh);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = "#c2410c";
    ctx.fillText("橘线：效率 η_c", rx + 10, ry + 16);
    ctx.fillStyle = "#0f766e";
    ctx.fillText("青线：基波系数 α₁", rx + 10, ry + 34);
    ctx.fillStyle = "#475569";
    ctx.fillText("30°", rx, ry + rh + 16);
    ctx.fillText("90°(乙类)", rx + rw * 0.4 - 20, ry + rh + 16);
    ctx.fillText("180°(甲类)", rx + rw - 44, ry + rh + 16);

    const clsName = state.classCLab.thetaDeg < 88 ? "丙类" : state.classCLab.thetaDeg <= 92 ? "乙类" : state.classCLab.thetaDeg < 178 ? "甲乙类" : "甲类";
    document.getElementById("classc-readout").innerHTML = `
      <div class="readout-cell"><div class="readout-k">工作类别</div><div class="readout-v">${clsName} (${state.classCLab.thetaDeg}°)</div></div>
      <div class="readout-cell"><div class="readout-k">直流系数 α₀</div><div class="readout-v">${a0.toFixed(3)}</div></div>
      <div class="readout-cell"><div class="readout-k">基波系数 α₁</div><div class="readout-v">${a1.toFixed(3)}</div></div>
      <div class="readout-cell"><div class="readout-k">集电极效率 η_c</div><div class="readout-v" style="color:#c2410c;">${(eta * 100).toFixed(1)}%</div></div>
    `;
  }

  // ---------- 第 10 章：FM 贝塞尔频谱交互实验室 ----------
  function besselJ(n, x) {
    const absN = Math.abs(n);
    let sum = 0;
    let factK = 1;
    let factNK = 1;
    for (let i = 1; i <= absN; i++) factNK *= i;
    for (let k = 0; k <= 24; k++) {
      if (k > 0) {
        factK *= k;
        factNK *= absN + k;
      }
      const term = (k % 2 === 0 ? 1 : -1) * Math.pow(x / 2, absN + 2 * k) / (factK * factNK);
      sum += term;
      if (Math.abs(term) < 1e-10) break;
    }
    return n < 0 && absN % 2 === 1 ? -sum : sum;
  }

  function initFmLab() {
    const controlsEl = document.getElementById("fm-controls");
    if (!controlsEl) return;
    const f = state.fmLab;
    controlsEl.innerHTML = `
      <div class="ctrl-item">
        <div class="ctrl-label"><span>调频指数 m_f = Δf_m / F</span><span class="ctrl-val" id="val-mf">${f.mf.toFixed(2)}</span></div>
        <input type="range" id="inp-mf" min="0.10" max="5.50" step="0.05" value="${f.mf}" />
      </div>
      <div class="ctrl-item">
        <div class="ctrl-label"><span>调制音频频率 F (kHz)</span><span class="ctrl-val" id="val-fmF">${f.F_kHz} kHz</span></div>
        <input type="range" id="inp-fmF" min="1" max="20" step="1" value="${f.F_kHz}" />
      </div>
    `;
    document.getElementById("inp-mf").oninput = e => {
      state.fmLab.mf = parseFloat(e.target.value);
      document.getElementById("val-mf").textContent = state.fmLab.mf.toFixed(2);
      drawFmLab();
    };
    document.getElementById("inp-fmF").oninput = e => {
      state.fmLab.F_kHz = parseFloat(e.target.value);
      document.getElementById("val-fmF").textContent = state.fmLab.F_kHz + " kHz";
      drawFmLab();
    };
    drawFmLab();
  }

  function drawFmLab() {
    const cv = document.getElementById("canvas-fm");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    const mf = state.fmLab.mf;
    const F = state.fmLab.F_kHz;
    const maxN = 9;
    const padL = 46, padR = 26, padT = 24, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    // 坐标轴
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(padL, padT + plotH);
    ctx.lineTo(padL + plotW, padT + plotH);
    ctx.stroke();

    const carsonN = Math.ceil(mf + 1);
    let sigCount = 0;
    for (let n = -maxN; n <= maxN; n++) {
      const val = Math.abs(besselJ(n, mf));
      if (val >= 0.01) sigCount++;
      const cx = padL + ((n + maxN) / (2 * maxN)) * plotW;
      const bh = val * (plotH - 12);
      ctx.fillStyle = n === 0 ? "#c2410c" : Math.abs(n) <= carsonN ? "#0f766e" : "#cbd5e1";
      ctx.fillRect(cx - 8, padT + plotH - bh, 16, bh);

      if (n % 2 === 0 || n === 0) {
        ctx.fillStyle = "#475569";
        ctx.font = "11px Microsoft YaHei";
        ctx.fillText(n === 0 ? "f_c" : (n > 0 ? `+${n}F` : `${n}F`), cx - 10, padT + plotH + 18);
      }
    }

    const j0 = Math.abs(besselJ(0, mf));
    const dfm = mf * F;
    const carsonBw = 2 * (dfm + F);
    document.getElementById("fm-readout").innerHTML = `
      <div class="readout-cell"><div class="readout-k">载波幅度 |J₀(m_f)|</div><div class="readout-v" style="color:${j0 < 0.05 ? "#c2410c" : "#0f766e"};">${j0.toFixed(3)}${j0 < 0.05 ? " (零点!)" : ""}</div></div>
      <div class="readout-cell"><div class="readout-k">最大频偏 Δf_m</div><div class="readout-v">${dfm.toFixed(1)} kHz</div></div>
      <div class="readout-cell"><div class="readout-k">卡森带宽 B_FM</div><div class="readout-v" style="color:#c2410c;">${carsonBw.toFixed(1)} kHz</div></div>
      <div class="readout-cell"><div class="readout-k">有效谱线数(|J|≥0.01)</div><div class="readout-v">${sigCount} 条</div></div>
    `;
  }

  // ---------- 全局事件委托 ----------
  document.addEventListener("click", e => {
    const gotoPageBtn = e.target.closest("[data-goto-page]");
    if (gotoPageBtn) {
      const pid = gotoPageBtn.dataset.gotoPage;
      if (getPage(pid)) {
        state.view = "page";
        state.pageId = pid;
        render();
      }
      return;
    }

    const viewBtn = e.target.closest("[data-view]");
    if (viewBtn) {
      state.view = viewBtn.dataset.view;
      render();
      return;
    }

    const revealBtn = e.target.closest("[data-reveal]");
    if (revealBtn) {
      const box = revealBtn.nextElementSibling;
      if (box) {
        const isOpen = box.classList.toggle("open");
        revealBtn.textContent = isOpen ? "收起解析" : "查看解析";
      }
      return;
    }
  });

  btnChStart.addEventListener("click", () => {
    if (btnChStart.dataset.target) {
      state.view = "page";
      state.pageId = btnChStart.dataset.target;
      render();
    }
  });
  btnChRecon.addEventListener("click", () => {
    if (btnChRecon.dataset.target) {
      state.view = "page";
      state.pageId = btnChRecon.dataset.target;
      render();
    }
  });

  btnPrev.addEventListener("click", () => {
    const idx = getPageIndex(state.pageId);
    if (idx > 0) {
      state.pageId = BOOK.pages[idx - 1].id;
      render();
    }
  });
  btnNext.addEventListener("click", () => {
    const idx = getPageIndex(state.pageId);
    if (idx < BOOK.pages.length - 1) {
      state.pageId = BOOK.pages[idx + 1].id;
      render();
    }
  });

  document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
    elSidebar.classList.toggle("collapsed");
  });
  document.getElementById("btn-close-sidebar").addEventListener("click", () => {
    elSidebar.classList.add("collapsed");
  });
  document.getElementById("sidebar-search").addEventListener("input", e => {
    state.search = e.target.value;
    renderSidebar();
  });
  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });

  // 键盘左右翻页
  document.addEventListener("keydown", e => {
    if (document.activeElement && document.activeElement.tagName === "INPUT") return;
    if (state.view !== "page") return;
    if (e.key === "ArrowLeft") btnPrev.click();
    if (e.key === "ArrowRight") btnNext.click();
  });

  // 初始渲染
  render();
})();
