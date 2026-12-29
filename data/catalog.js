// 全书目录、真题索引与跨章串讲索引
(function () {
  window.RF_BOOK.meta = {
    title: "射频通信电路：从物理机制到真题实战",
    subtitle: "一页一问 · 图示先行 · 推导不断层 · 章末最小集合重建",
    course: "西安电子科技大学《射频通信电路 / 高频电子线路》自学手册",
    edition: "全书 12 章讲义全覆盖完稿版（含老师考前串讲重点、2020 真题 1–7、16 道精讲例题与 5 个离线交互实验室）"
  };

  window.RF_BOOK.chapters = [
    { id: "ch01", num: 1, title: "信号与电路基础", ready: true, desc: "接收机信号链全景、导线何时变成传输线、相量与功率中的 1/2" },
    { id: "ch02", num: 2, title: "传输线与反射", ready: true, desc: "微元极限到行波、50 Ω 特性阻抗为何不发热、反射与驻波、开槽线与开短路法" },
    { id: "ch03", num: 3, title: "史密斯圆图与匹配", ready: true, desc: "莫比乌斯映射、圆图四类核心操作、交互实验室、单支节匹配与 L 型集总匹配" },
    { id: "ch04", num: 4, title: "谐振回路与抽头变换", ready: true, desc: "串并联谐振、有载 Q 与带宽、电感/电容抽头阻抗变换、交互实验室与石英晶体" },
    { id: "ch05", num: 5, title: "网络参数与接收机噪声", ready: true, desc: "S 参数、热噪声与等效带宽、弗里斯级联交互对比、电缆损耗与灵敏度" },
    { id: "ch06", num: 6, title: "高频小信号与丙类功放", ready: true, desc: "Y 参数与自激中和失配、丙类余弦脉冲交互实验、动特性、馈电改错与功率计算" },
    { id: "ch07", num: 7, title: "振荡器与石英晶体稳频", ready: true, desc: "起振平衡稳定三条件、三点式射同余异、克拉泼/西勒、石英晶体与泛音" },
    { id: "ch08", num: 8, title: "非线性器件与频谱搬移", ready: true, desc: "幂级数与三阶交调 IIP3、变频跨导、单/双平衡环形混频器" },
    { id: "ch09", num: 9, title: "调幅、检波与混频干扰", ready: true, desc: "AM/DSB/SSB、包络检波双失真、镜频/中频/组合频率干扰与零中频 I/Q" },
    { id: "ch10", num: 10, title: "调频、调相与鉴频", ready: true, desc: "FM/PM、贝塞尔频谱交互实验、卡森带宽、倍频混频链与鉴频器" },
    { id: "ch11", num: 11, title: "反馈控制与频率合成", ready: true, desc: "AGC/AFC/PLL 大一统、锁相环传递函数、双模吞脉冲分频与 DDS" },
    { id: "ch12", num: 12, title: "天线基础与无线链路预算", ready: true, desc: "方向图与半功率角、极化匹配、弗里斯传输方程与全书 12 章链路大闭环" }
  ];

  window.RF_BOOK.exams = [
    {
      group: "2020 年《射频通信电路》期末真题（正卷）",
      items: [
        { code: "2020-T1", title: "第一题：开槽线测驻波比与最近波谷求负载阻抗（含开短路法）", chapter: "第 2 章", targetPage: "p02-06", ready: true },
        { code: "2020-T2", title: "第二题：单支节短路并联阻抗匹配设计与史密斯圆图求解", chapter: "第 3 章", targetPage: "p03-06", ready: true },
        { code: "2020-T3", title: "第三题：电容抽头并联谐振回路的接入系数、有载 Q 与通频带", chapter: "第 4 章", targetPage: "p04-07", ready: true },
        { code: "2020-T4", title: "第四题：接收机多级级联噪声系数、馈线损耗与最小可检测信号灵敏度", chapter: "第 5 章", targetPage: "p05-07", ready: true },
        { code: "2020-T5", title: "第五题：丙类谐振功放余弦脉冲分解、输出功率、效率与最佳负载电阻", chapter: "第 6 章", targetPage: "p06-06", ready: true },
        { code: "2020-T6", title: "第六题：克拉泼振荡器交流通路判定、频率计算与石英晶体稳频改造", chapter: "第 7 章", targetPage: "p07-04", ready: true },
        { code: "2020-T7", title: "第七题：倍频混频调频发射链 + 超外差接收机镜频干扰综合计算", chapter: "第 9–10 章", targetPage: "p10-05", ready: true }
      ]
    },
    {
      group: "高频必练典型题（同步嵌入各章 1:1 概念-例题页）",
      items: [
        { code: "例 1-1", title: "FR-4 PCB 走线在 1 MHz 与 2.4 GHz 下的导波波长与电长度判定", chapter: "第 1 章", targetPage: "p01-03", ready: true },
        { code: "例 2-1", title: "50 Ω 开槽线测得 S = 3、相邻波谷 30 cm、最近波谷 12 cm 求负载阻抗", chapter: "第 2 章", targetPage: "p02-06", ready: true },
        { code: "例 2-2", title: "无耗传输线开路/短路输入电抗反求特性阻抗与电长度（含符号判定）", chapter: "第 2 章", targetPage: "p02-08", ready: true },
        { code: "例 3-1", title: "50 Ω 线接 100 − j50 Ω 负载的单支节并联短路匹配与反向验算", chapter: "第 3 章", targetPage: "p03-06", ready: true },
        { code: "例 3-2", title: "L 型集总参数阻抗匹配设计（选拓扑 → 算 Q → 求 L、C 数值与反向验算）", chapter: "第 3 章", targetPage: "p03-07b", ready: true },
        { code: "例 4-1", title: "电容抽头并联谐振回路求 f₀、接入系数 p、有载 Q_L 与通频带", chapter: "第 4 章", targetPage: "p04-07", ready: true },
        { code: "例 5-1", title: "接收机三级级联总噪声系数 NF_总 与灵敏度 MDS（dBm）计算", chapter: "第 5 章", targetPage: "p05-07", ready: true },
        { code: "例 6-1", title: "高频小信号单调谐放大器的增益、多级带宽与稳定因子计算", chapter: "第 6 章", targetPage: "p06-02b", ready: true },
        { code: "例 6-2", title: "临界丙类功放直流功率、输出功率、集电极效率与过压演变分析", chapter: "第 6 章", targetPage: "p06-06", ready: true },
        { code: "例 7-1", title: "三点式振荡器交流通路画图判别与局部选频支路频段陷阱", chapter: "第 7 章", targetPage: "p07-02b", ready: true },
        { code: "例 7-2", title: "克拉泼振荡器总电容、振荡频率、反馈系数与皮尔斯晶振窗口", chapter: "第 7 章", targetPage: "p07-04", ready: true },
        { code: "例 8-1", title: "双音三阶交调截点 IIP3 与混频器变频跨导增益计算", chapter: "第 8 章", targetPage: "p08-03c", ready: true },
        { code: "例 9-1", title: "大信号包络检波器防止对角线与负峰切割双失真的元件设计", chapter: "第 9 章", targetPage: "p09-02b", ready: true },
        { code: "例 9-2", title: "超外差接收机镜频、中频与半中频组合频率干扰排查", chapter: "第 9 章", targetPage: "p09-03b", ready: true },
        { code: "例 10-1", title: "64×48 间接调频发射链卡森带宽 + 10.7 MHz 超外差镜频计算", chapter: "第 10 章", targetPage: "p10-05", ready: true },
        { code: "例 11-1", title: "双模吞脉冲分频（N = PM + A）信道设计与 DDS 分辨率计算", chapter: "第 11 章", targetPage: "p11-03c", ready: true },
        { code: "例 12-1", title: "自由空间路径损耗 + 整机链路预算与灵敏度联合计算", chapter: "第 12 章", targetPage: "p12-02b", ready: true }
      ]
    }
  ];

  window.RF_BOOK.syntheses = [
    { id: "syn-01", title: "一根无耗传输线能改变什么，不能改变什么？", chapters: "第 2–3 章", targetPage: "p02-09", ready: true, desc: "统一理解：沿线移动只旋转反射系数相位，不改模长与驻波比；因此阻抗能变，失配程度不变。" },
    { id: "syn-02", title: "最大功率传输与零反射匹配：什么时候是一回事？", chapters: "第 1–3 章", targetPage: "p03-08", ready: true, desc: "拆解电路课的共轭匹配与射频课的 50 Ω 零反射匹配，看清源阻抗为纯实数与复数时的分岔点。" },
    { id: "syn-03", title: "串并联等效如何打通抽头回路与 L 型匹配？", chapters: "第 3–4 章", targetPage: "p03-07", ready: true, desc: "用同一个品质因数 Q 公式，同时推导 L 型匹配与谐振抽头的阻抗变换。" },
    { id: "syn-04", title: "接收机前端为什么要同时平衡匹配、选频与低噪？", chapters: "第 2–5 章", targetPage: "p05-08", ready: true, desc: "统合传输线匹配、窄带选频与弗里斯级联，看清三项指标的互相成就与掣肘。" },
    { id: "syn-05", title: "全书反馈控制大一统：AGC、AFC 与 PLL", chapters: "第 11 章", targetPage: "p11-01", ready: true, desc: "用一个闭环负反馈模型，一次吃透稳幅、稳频与零频差锁相三大环路。" },
    { id: "syn-06", title: "全书 12 章终章大闭环：从发射功放到接收灵敏度的无线链路预算", chapters: "第 1–12 章", targetPage: "p12-03", ready: true, desc: "用一道 2.4 GHz 完整无线链路预算，将 12 章全部核心概念串成一根线。" }
  ];
})();
