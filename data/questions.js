/* KMTI 剑玉型人格测试 2.0 — 单问题 7 档 MBTI 程度量表（轻量 18 题 / 完整 36 题） */

export const LIKERT_VALUES = [3, 2, 1, 0, -1, -2, -3];

export const QUIZ_MODES = {
  quick: { id: "quick", count: 18 },
  full: { id: "full", count: 36 },
};

/**
 * 进度鼓励语（按答题比例 ratio = (idx + 1) / total 匹配，同时适配 18 题与 36 题）
 */
export const MILESTONE_QUIPS = [
  { maxRatio: 0.17, text: "膝盖微屈，热身中…" },
  { maxRatio: 0.34, text: "正在扫描你的漆面玄学指数…" },
  { maxRatio: 0.52, text: "已过半！别选幻想中招招 First Try 的自己…" },
  { maxRatio: 0.72, text: "正在测算你的战损与死磕纯度…" },
  { maxRatio: 0.88, text: "你的 Kendamaer 轮廓快显形了，稳住呼吸…" },
  { maxRatio: 1.01, text: "最后校准！马上开出你的精准四维判词…" },
];

/**
 * 评分约定（单题只测单一维度，杜绝跨维串味）：
 * - axis:
 *   - "style":  +1 = 稳(W 稳态平衡)   -1 = 花(H 空中花活)
 *   - "grind":  +1 = 卷(J 死磕进击)   -1 = 佛(F 随缘养生)
 *   - "social": +1 = 演(Y 街头显眼)   -1 = 宅(Z 深夜独修)
 *   - "gear":   +1 = 氪(K 装备玄学)   -1 = 糙(C 战损传家)
 * - polarity: +1 表示“非常同意”偏向左极(W/J/Y/K)，-1 表示“非常同意”偏向右极(H/F/Z/C)
 * - bipolar:  true 表示两端直选维度校准题（左端=左极，中=平衡，右端=右极），彻底消除赞同偏差
 * - quick:    true 表示入选 18 题轻量版（每轴 2+/2- 共 16 题 + 风格/投入 2 题校准 = 18 题）
 */
export const QUESTIONS = [
  /* ===== 第一轮：核心正极（W+ / J+ / Y+ / K+）===== */
  {
    id: 1,
    axis: "style",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "招式本命",
    title: "相比剑球满天飞的抛转招，我更沉迷大鸟、月面、灯台这种“把球稳稳钉在边缘”的静止平衡感。",
  },
  {
    id: 2,
    axis: "grind",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "最后亿遍",
    title: "一个新招只要觉得“就差最后一下”，我经常会不知不觉原地死磕几十分钟甚至忘了时间。",
  },
  {
    id: 3,
    axis: "social",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "线下聚会",
    title: "一听说附近有剑玉线下 Jam 聚会或比赛，我通常都很想冲去跟大家面基、打 Game of KEN。",
  },
  {
    id: 4,
    axis: "gear",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "漆面阻尼",
    title: "我对球漆的手感（黏漆、哑光、防滑、摩擦漆等）非常敏感，漆面不对真的会明显影响我的发挥。",
  },

  /* ===== 第二轮：核心负极（H- / F- / Z- / C-）===== */
  {
    id: 5,
    axis: "style",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "空中多巴胺",
    title: "离转、小丑、Tap、抛剑接球这类让剑和球一起飞起来的空中连击，才最让我上头。",
  },
  {
    id: 6,
    axis: "grind",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "佛系原则",
    title: "玩剑玉对我来说纯粹是解压消遣，我基本不会给自己定“今天必须学会某招”的硬指标。",
  },
  {
    id: 7,
    axis: "social",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "独修舒适区",
    title: "比起在人群里切磋，我更享受一个人戴着耳机、在安静角落慢慢练球的沉浸感。",
  },
  {
    id: 8,
    axis: "gear",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "战损主义",
    title: "剑玉本来就是拿来摔和磕的，只要没断成两截，战损成月球表面照样能打，完全不心疼。",
  },

  /* ===== 第三轮：深度正极（W+ / J+ / Y+ / K+）===== */
  {
    id: 9,
    axis: "style",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "膝盖节奏",
    title: "我玩招时很讲究放慢节奏、深蹲卸力和拉球垂直度，动作干净利落比速度快更重要。",
  },
  {
    id: 10,
    axis: "grind",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "进阶执念",
    title: "我会主动对照 KWC 招表、段位或进阶清单，系统性地攻克自己还不会的高难动作。",
  },
  {
    id: 11,
    axis: "social",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "围观 Buff",
    title: "在公园、街头或聚会上被路人和朋友围观时，我会更有表现欲，甚至状态比平时更兴奋。",
  },
  {
    id: 12,
    axis: "gear",
    polarity: 1,
    weight: 1,
    quick: true,
    scene: "克重参数",
    title: "买新剑玉或换配置前，我会认真研究木材、剑型、皿口尺寸，甚至在意剑和球的克重差。",
  },

  /* ===== 第四轮：深度负极（H- / F- / Z- / C-）===== */
  {
    id: 13,
    axis: "style",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "动态流畅",
    title: "比起屏住呼吸一动不动地停球，我更喜欢把剑玉甩得虎虎生风、大开大合的流畅动态感。",
  },
  {
    id: 14,
    axis: "grind",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "放过自己",
    title: "某个招连摔十来把还是进不去时，我会很爽快地换个顺手的老招玩，或者直接歇会儿。",
  },
  {
    id: 15,
    axis: "social",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "视线压力",
    title: "只要感觉旁边有人盯着看或者架着手机在拍我，我的手就会莫名发紧，成招率直线下降。",
  },
  {
    id: 16,
    axis: "gear",
    polarity: -1,
    weight: 1,
    quick: true,
    scene: "务实主义",
    title: "动辄四五百以上的限量联名款对我吸引力不大，一把顺手、耐造的常规款就够我玩很久。",
  },

  /* ===== 第五轮（36 题完整版专属）：进阶正极（W+ / J+ / Y+ / K+）===== */
  {
    id: 17,
    axis: "style",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "卡点美学",
    title: "哪怕只是稳稳停住一个高难鸟渡或直立（Stilt），我的成就感也远大于连抛三下小丑。",
  },
  {
    id: 18,
    axis: "grind",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "细节死抠",
    title: "为了把一个招练稳，我愿意专门录慢动作回放，反复抠膝盖时机、拉球高度和手腕角度。",
  },
  {
    id: 19,
    axis: "social",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "发片分享",
    title: "练出帅招或拿到新剑玉后，我很有动力剪成 Clip 或拍照发小红书、朋友圈、IG 或群里晒一下。",
  },
  {
    id: 20,
    axis: "gear",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "多把轮换",
    title: "看到高颜值拼木或心仪品牌发新品就很容易心动，我觉得手里养好几把不同手感的剑玉很正常。",
  },

  /* ===== 第六轮（36 题完整版专属）：进阶负极（H- / F- / Z- / C-）===== */
  {
    id: 21,
    axis: "style",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "出招直觉",
    title: "拿不准怎么收尾时，我的身体本能总是想多加一个离转、旋球或空中花活来炫一下。",
  },
  {
    id: 22,
    axis: "grind",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "随手盘木",
    title: "很多时候我拿起剑玉只是在工位或沙发边随便接几下大小皿和止剑，听听木头声就很满足。",
  },
  {
    id: 23,
    axis: "social",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "纯自娱派",
    title: "我几乎不怎么为了发社交媒体专门架三脚架录 Clip，成招那一刻自己爽到就足够了。",
  },
  {
    id: 24,
    axis: "gear",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "一剑传家",
    title: "我不爱频繁换新剑玉，反而更偏爱把同一把老伙计盘出包浆、磨到完全合手的感觉。",
  },

  /* ===== 第七轮（36 题完整版专属）：细节正极（W+ / J+ / Y+ / K+）===== */
  {
    id: 25,
    axis: "style",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "刷片偏好",
    title: "刷大神视频时，我最常反复拉进度条研究的是平衡停球、翻面控球和毫米级精准止剑。",
  },
  {
    id: 26,
    axis: "grind",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "收工强迫",
    title: "每次练完收工前，如果最后一把没干脆利落地止剑，我心里会非常难受，非得补成一发才肯停。",
  },
  {
    id: 27,
    axis: "social",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "安利体质",
    title: "只要有人好奇问我手里拿的是什么，我都特别乐意顺手递过去教两下，拉人入坑超有成就感。",
  },
  {
    id: 28,
    axis: "gear",
    polarity: 1,
    weight: 1,
    quick: false,
    scene: "装备洁癖",
    title: "新球刚买回来如果摔在水泥地上磕掉一块漆，或者线旧了、轴承涩了，我会立刻想打理换新。",
  },

  /* ===== 第八轮（36 题完整版专属）：细节负极（H- / F- / Z- / C-）===== */
  {
    id: 29,
    axis: "style",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "自由连招",
    title: "如果让我即兴来一段 15 秒 Freestyle，我的套路里肯定塞满各种空中抛接、翻转和爆发招。",
  },
  {
    id: 30,
    axis: "grind",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "零内耗局",
    title: "就算整整一周只重复玩自己最熟练的基础连招、没解锁任何新招，我也完全不会焦虑。",
  },
  {
    id: 31,
    axis: "social",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "低调出行",
    title: "出门在外就算带了剑玉，我也更倾向找个人少的空地自己甩，不太喜欢成为全场焦点。",
  },
  {
    id: 32,
    axis: "gear",
    polarity: -1,
    weight: 1,
    quick: false,
    scene: "手活至上",
    title: "说到底练招靠的还是手和膝盖，大部分时候我懒得折腾装备参数，随便抓起一把能甩就行。",
  },

  /* ===== 终极维度直选校准（无赞同偏差：33-34 入选 18 题轻量版，33-36 全入 36 题完整版）===== */
  {
    id: 33,
    axis: "style",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    quick: true,
    scene: "流派总校准",
    title: "总体来说，在“稳态平衡停球”与“空中花活抛转”之间，你的真实喜好更偏向哪一端？",
    leftPole: "偏稳态平衡",
    centerPole: "刚好五五开",
    rightPole: "偏空中花活",
  },
  {
    id: 34,
    axis: "grind",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    quick: true,
    scene: "心态总校准",
    title: "总体来说，你日常玩剑玉的心态更偏向“死磕进阶突破”还是“随缘解压养生”？",
    leftPole: "死磕进击派",
    centerPole: "看当天心情",
    rightPole: "随缘养生派",
  },
  {
    id: 35,
    axis: "social",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    quick: false,
    scene: "社交总校准",
    title: "总体来说，你更享受“聚会/街头/发片社交”还是“一个人安静独修自娱”？",
    leftPole: "街头聚会派",
    centerPole: "动静皆宜",
    rightPole: "深夜独修派",
  },
  {
    id: 36,
    axis: "gear",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    quick: false,
    scene: "装备总校准",
    title: "总体来说，在“讲究漆面克重配置”与“一把战损走天下”之间，你更靠近哪一端？",
    leftPole: "参数漆面党",
    centerPole: "顺手就行",
    rightPole: "战损传家党",
  },
];

export function getQuestionsForMode(mode = "full", list = QUESTIONS) {
  if (mode === "quick") {
    return list.filter((q) => q.quick);
  }
  return list;
}
