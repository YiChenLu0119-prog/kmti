/* KMTI 3.0 剑玉型人格测试 — 44 题动态自适应 8 字母量表（轻量 18 题动态聚焦 / 完整 36 题动态抽取） */

export const LIKERT_VALUES = [3, 2, 1, 0, -1, -2, -3];

export const QUIZ_MODES = {
  quick: { id: "quick", count: 18, seedPerAxis: 2, adaptiveSlots: 6 },
  full: { id: "full", count: 36, seedPerAxis: 6, adaptiveSlots: 8 },
};

/**
 * 进度鼓励语（按答题比例 ratio = (idx + 1) / total 匹配，同时适配 18 题与 36 题）
 */
export const MILESTONE_QUIPS = [
  { maxRatio: 0.17, text: "膝盖微屈，热身中…" },
  { maxRatio: 0.36, text: "正在扫描你的做招审美与练球节奏…" },
  { maxRatio: 0.56, text: "动态题库已启动：正在针对你的临界维度精准追问…" },
  { maxRatio: 0.76, text: "正在捕捉你的隐藏剑玉圈高梗 IP 信号…" },
  { maxRatio: 0.90, text: "你的 4 字母剑玉人格和专属 IP 快显形了…" },
  { maxRatio: 1.01, text: "终极四维校准！马上揭晓你的四字母代号 + 有梗 IP…" },
];

/**
 * KMTI 3.0 动态题库（共 44 题 = 40 道场景 Likert 题 + 4 道终极双极校准题）：
 * - 每轴严格 5 道正向 (+1) + 5 道反向 (-1) 场景题 + 1 道双极校准题，零赞同偏差
 * - axis:
 *   - "social": +1 = E (团练派 / 不团练会死)   -1 = I (独修派 / 独自练习)
 *   - "trick":  +1 = T (技术派 / 追求难度)     -1 = F (风格派 / 感觉至上)
 *   - "grind":  +1 = G (进击派 / 练习狂魔)     -1 = C (松弛派 / 佛系玩剑)
 *   - "gear":   +1 = P (品鉴派 / 一定要买好剑) -1 = B (本色派 / 不挑剑)
 * - core: true 表示优先进入初始探测池的高区分度核心题
 * - ipHints: { pos: [...] } 当用户选择同意(+2/+3)时，为对应爆梗剑玉 IP 注入亲和信号
 */
export const QUESTIONS = [
  /* ===== 核心探测池 A：强信号正极（E+ / T+ / G+ / P+）===== */
  {
    id: 1,
    axis: "social",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["DUEL", "JAM"] },
    scene: "线下团练",
    title: "只要同城有剑玉线下 Jam 聚会或比赛，我通常都很想冲去跟大家一起甩球、打 Game of KEN。",
  },
  {
    id: 2,
    axis: "trick",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["KWC", "FLIP"] },
    scene: "难度上头",
    title: "哪怕动作看起来稍微紧绷一点，只要攻克了一个超高难度的新招，那股爽感对我来说无可替代。",
  },
  {
    id: 3,
    axis: "grind",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["CLIP", "KWC"] },
    scene: "最后亿遍",
    title: "一个招只要感觉“就差一点点”，我经常会不知不觉原地死磕几十分钟甚至忘了时间。",
  },
  {
    id: 4,
    axis: "gear",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["LUNA"] },
    scene: "漆面挑剔",
    title: "我对球漆配方（黏漆、哑光、摩擦漆、防滑度）非常挑剔，漆面不合胃口我真的很难玩痛快。",
  },

  /* ===== 核心探测池 B：强信号负极（I- / F- / C- / B-）===== */
  {
    id: 5,
    axis: "social",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["KWC", "KNEE"] },
    scene: "独自心流",
    title: "比起在人群里切磋互动，我更享受一个人戴上耳机、在安静角落进入心流慢慢练球。",
  },
  {
    id: 6,
    axis: "trick",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["BIRD", "CLIP"] },
    scene: "丝滑至上",
    title: "相比死拼极高难度，我更看重整套连招做得干净、舒展、有节奏感——做帅了比做难了更爽。",
  },
  {
    id: 7,
    axis: "grind",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["ZZZZ", "CAFE"] },
    scene: "绝不内耗",
    title: "玩剑玉对我来说主打开心和解压，我几乎不会给自己立“今天必须成某招”的硬指标。",
  },
  {
    id: 8,
    axis: "gear",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["FLIP", "JAM"] },
    scene: "顺手就行",
    title: "只要结构没坏、不是太离谱的劣质玩具，不管什么品牌什么漆，我拿起来磨合几分钟照样能玩。",
  },

  /* ===== 核心探测池 C：深度正极（E+ / T+ / G+ / P+）===== */
  {
    id: 9,
    axis: "social",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["JAM", "LUCK"] },
    scene: "团练 Buff",
    title: "跟剑玉搭子面对面一起练招、互相起哄喊 Nice 时，我的状态和干劲明显比自己在家练高得多。",
  },
  {
    id: 10,
    axis: "trick",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["LUCK", "KWC"] },
    scene: "挑战上限",
    title: "我练球很喜欢挑战明确的高难门槛（比如多连小丑、高阶月面翻、KWC 高等级招式），越难越来劲。",
  },
  {
    id: 11,
    axis: "grind",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["KWC", "GLUE"] },
    scene: "高频投入",
    title: "只要手头有空我几乎每天都会摸剑玉，而且每次开练都希望带着明确目标、真正练出点长进。",
  },
  {
    id: 12,
    axis: "gear",
    polarity: 1,
    weight: 1,
    core: true,
    ipHints: { pos: ["SPEC"] },
    scene: "参数克重",
    title: "入手新剑玉前，我会认真对比木材、剑型、皿口尺寸，甚至很在意剑与球的克重配比差几克。",
  },

  /* ===== 核心探测池 D：深度负极（I- / F- / C- / B-）===== */
  {
    id: 13,
    axis: "social",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["WOOD", "ZZZZ"] },
    scene: "视线发紧",
    title: "一旦感觉旁边有人盯着看，或者在聚会里被大家围观，我的手容易发紧、更想回角落自己玩。",
  },
  {
    id: 14,
    axis: "trick",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["BIRD", "KNOT"] },
    scene: "创意感觉",
    title: "比起照本宣科刷高难招表，我更喜欢凭手感自由 Freestyle，琢磨顺眼、丝滑、带个人风格的连招。",
  },
  {
    id: 15,
    axis: "grind",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["CAFE", "WOOD"] },
    scene: "见好就收",
    title: "同一个招连失误十几次还进不去时，我会很淡定地切回顺手的飞机、灯台或世界一周玩，绝不较劲。",
  },
  {
    id: 16,
    axis: "gear",
    polarity: -1,
    weight: 1,
    core: true,
    ipHints: { pos: ["KNEE", "ZZZZ"] },
    scene: "实用主义",
    title: "四五百往上的高端限量款和特调漆对我吸引力不大，一把皮实耐造的常规款就够我玩很久。",
  },

  /* ===== 动态拓展池 E：进阶正极（E+ / T+ / G+ / P+）===== */
  {
    id: 17,
    axis: "social",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["CLIP", "TOUR"] },
    scene: "晒招分享",
    title: "练出漂亮的新连招或收了新剑玉，我很有分享欲，喜欢拍个 Clip 或发群里、小红书/IG 跟同好互动。",
  },
  {
    id: 18,
    axis: "trick",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["DUEL", "BONG"] },
    scene: "看片焦点",
    title: "刷大神 Edit 视频时，最让我惊呼“卧槽”的往往是超乎想象的技术上限和变态级高难操作。",
  },
  {
    id: 19,
    axis: "grind",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["KNEE", "SPEC"] },
    scene: "死抠细节",
    title: "为了提高成招率，我愿意专门录慢放回放，反复纠结膝盖缓冲时机、拉球高度和发力角度。",
  },
  {
    id: 20,
    axis: "gear",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["WALL", "GIFT"] },
    scene: "新品雷达",
    title: "刷到心仪品牌出高颜值拼木、联名款或新漆面就很容易心动，手里养好几把不同手感的剑玉轮着玩很正常。",
  },

  /* ===== 动态拓展池 F：进阶负极（I- / F- / C- / B-）===== */
  {
    id: 21,
    axis: "social",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["WOOD", "ZZZZ"] },
    scene: "纯粹自娱",
    title: "我玩剑玉基本是自己的私人解压时光，很少为了社交或发平台专门架机位录视频、找人凑局。",
  },
  {
    id: 22,
    axis: "trick",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["CAFE", "BIRD"] },
    scene: "画面美学",
    title: "我看大神视频时，最容易被圈粉的是行云流水的 Flow、松弛的身体律动和独一无二的个人风格。",
  },
  {
    id: 23,
    axis: "grind",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["NONE", "WOOD"] },
    scene: "随兴上手",
    title: "我玩剑玉全看当天兴致——兴致来了甩半小时，忙起来放桌上摆几天也完全不会焦虑。",
  },
  {
    id: 24,
    axis: "gear",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["KNEE", "FLIP"] },
    scene: "一剑战损",
    title: "我不爱频繁换新剑玉，反而更偏爱把同一把老伙计摔出战损痕迹、磨到彻底合手的感觉。",
  },

  /* ===== 动态拓展池 G：细节正极（E+ / T+ / G+ / P+）===== */
  {
    id: 25,
    axis: "social",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["TEACH", "JAM"] },
    scene: "街头安利",
    title: "在公园或街头甩球时，只要有人好奇凑过来问，我都挺乐意顺手递过去教两下、聊上几句。",
  },
  {
    id: 26,
    axis: "trick",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["LUCK", "DUEL"] },
    scene: "进阶标准",
    title: "衡量自己最近有没有进步，我最直觉的标准就是“又解锁了几个以前根本做不到的高难大招”。",
  },
  {
    id: 27,
    axis: "grind",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["CLIP", "GLUE"] },
    scene: "收工执念",
    title: "每次练完准备收工时，如果最后几把状态很差没干脆止剑，我心里会贼难受，非得补成一发才肯放下。",
  },
  {
    id: 28,
    axis: "gear",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["GLUE", "DIY"] },
    scene: "品相维护",
    title: "如果新买的爱剑在水泥地上磕掉一大块漆，或者线旧了、轴承有点涩，我会浑身难受想立刻打理换新。",
  },

  /* ===== 动态拓展池 H：细节负极（I- / F- / C- / B-）===== */
  {
    id: 29,
    axis: "social",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["TOUR", "WOOD"] },
    scene: "独处充电",
    title: "出门在外就算带了剑玉，我也更倾向找个人少安静的角落自己甩，不太喜欢成为全场焦点。",
  },
  {
    id: 30,
    axis: "trick",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["BIRD", "CAFE"] },
    scene: "舒服第一",
    title: "如果一个高难招练起来姿势别扭、手感不顺，我宁愿去把那些节奏舒服、视觉漂亮的招打磨得更丝滑。",
  },
  {
    id: 31,
    axis: "grind",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["ZZZZ", "JAM"] },
    scene: "开心就好",
    title: "就算整整两周只玩自己最顺手的那几套经典连招、没解锁新招，只要手爽心情好我就超满足。",
  },
  {
    id: 32,
    axis: "gear",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["KNEE", "BONG"] },
    scene: "功夫在手",
    title: "说到底成招靠的是手感和膝盖，我不太相信“换把贵剑就能突飞猛进”，平时懒得折腾装备参数。",
  },

  /* ===== 动态高梗 IP 专属池 I（E+ / T+ / G+ / P+ · 精准捕捉 6 大新增高梗习惯）===== */
  {
    id: 33,
    axis: "social",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["TEACH"] },
    scene: "传教安利",
    title: "我经常恨不得给身边朋友都安利剑玉，甚至包里会多带一把备用剑，随时准备拉好奇的新人入坑。",
  },
  {
    id: 34,
    axis: "trick",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["DUEL"] },
    scene: "约战上头",
    title: "只要有人喊一句「来打局 Game of KEN」，我立马进入战斗状态，专挑狠招想一击定胜负。",
  },
  {
    id: 35,
    axis: "grind",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["GLUE"] },
    scene: "502 护尖",
    title: "为了扛住高频练招、保持剑尖锋利顺滑，我会专门给新剑尖点 502 胶水续命并定期检查养护。",
  },
  {
    id: 36,
    axis: "gear",
    polarity: 1,
    weight: 1,
    core: false,
    ipHints: { pos: ["DROP"] },
    scene: "蹲点秒杀",
    title: "遇到心仪品牌的限量 Drop 发售，我真的会提前定闹钟蹲点狂刷网页，就怕晚两秒售罄拍断大腿。",
  },

  /* ===== 动态高梗 IP 专属池 J（I- / F- / C- / B- · 精准捕捉旅行/爆改/随缘/战损习惯）===== */
  {
    id: 37,
    axis: "social",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["TOUR", "CAFE"] },
    scene: "地标打卡",
    title: "出游或旅行时我很爱把剑玉挂在背包扣上，在海边、山顶或城市地标前独自悠闲甩几把留念。",
  },
  {
    id: 38,
    axis: "trick",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["DIY", "KNOT"] },
    scene: "爆改混搭",
    title: "相比照着竞赛招表死刷，我更享受自己换荧光彩线、陶瓷轴承、跨品牌剑球混搭，玩出独一份风格。",
  },
  {
    id: 39,
    axis: "grind",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["NONE", "ZZZZ"] },
    scene: "随缘欧气",
    title: "我平时绝不熬夜苦练，全靠松弛手气——心血来潮随手一甩莫名 First Try 进了，能暗爽一整晚。",
  },
  {
    id: 40,
    axis: "gear",
    polarity: -1,
    weight: 1,
    core: false,
    ipHints: { pos: ["BONG", "FLIP"] },
    scene: "战损勋章",
    title: "剑尖磨平、球身磕满坑洼对我来说根本不是瑕疵，反而是实战打出来的荣耀战损勋章。",
  },

  /* ===== 终极四维双极直选校准（无赞同偏差：18 题与 36 题模式均压轴出场）===== */
  {
    id: 41,
    axis: "social",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    scene: "社交总校准",
    title: "总体来说，你更像「不团练会死 / 爱凑局互动」还是「独自练习 / 享受安静独修」？",
    leftPole: "E · 团练派",
    centerPole: "动静皆宜",
    rightPole: "I · 独修派",
  },
  {
    id: 42,
    axis: "trick",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    scene: "做招总校准",
    title: "总体来说，你做招时更偏「追求高阶硬核难度（Tech）」还是「感觉、流畅与风格至上（Flow）」？",
    leftPole: "T · 追求难度",
    centerPole: "难度风格兼修",
    rightPole: "F · 感觉至上",
  },
  {
    id: 43,
    axis: "grind",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    scene: "练法总校准",
    title: "总体来说，你日常玩剑玉更像「死磕进阶的练习狂魔」还是「开心解压的佛系松弛派」？",
    leftPole: "G · 练习狂魔",
    centerPole: "看心情切换",
    rightPole: "C · 佛系松弛",
  },
  {
    id: 44,
    axis: "gear",
    polarity: 1,
    weight: 1.2,
    bipolar: true,
    scene: "装备总校准",
    title: "总体来说，你更像「一定要买好剑、讲究漆面配置」还是「不挑剑、给把木头就能打」？",
    leftPole: "P · 一定要好剑",
    centerPole: "适度讲究",
    rightPole: "B · 不挑剑",
  },
];

const AXES_ORDER = ["social", "trick", "grind", "gear"];

function shuffleCopy(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * 构建动态自适应初始种子题序列：
 * - Quick (18题): 每轴先抽取 1正+1反 共 8 题种子（后续 6 题按用户实时不确定度动态追问 + 4 题终极双极校准 = 18 题）
 * - Full  (36题): 每轴先抽取 3正+3反 共 24 题种子（后续 8 题按实时临界度与平衡度动态补齐 + 4 题终极双极校准 = 36 题）
 */
export function buildInitialSeedIds(mode = "full", list = QUESTIONS, rng = Math.random) {
  const cfg = QUIZ_MODES[mode] || QUIZ_MODES.full;
  const pairsPerAxis = Math.max(1, Math.floor(cfg.seedPerAxis / 2));
  const perAxisPicks = {};

  for (const axis of AXES_ORDER) {
    const posPool = list.filter((q) => !q.bipolar && q.axis === axis && q.polarity === 1);
    const negPool = list.filter((q) => !q.bipolar && q.axis === axis && q.polarity === -1);
    const pickBalanced = (pool, n) => {
      const core = shuffleCopy(pool.filter((q) => q.core), rng);
      const extra = shuffleCopy(pool.filter((q) => !q.core), rng);
      return [...core, ...extra].slice(0, n);
    };
    const chosenPos = pickBalanced(posPool, pairsPerAxis);
    const chosenNeg = pickBalanced(negPool, pairsPerAxis);
    // Interleave +1, -1 pairs so polarity alternates cleanly
    const interleaved = [];
    for (let i = 0; i < pairsPerAxis; i++) {
      if (chosenPos[i]) interleaved.push(chosenPos[i].id);
      if (chosenNeg[i]) interleaved.push(chosenNeg[i].id);
    }
    perAxisPicks[axis] = interleaved;
  }

  // Round-robin across the 4 axes so consecutive questions never feel repetitive
  const seedIds = [];
  for (let round = 0; round < pairsPerAxis * 2; round++) {
    const roundAxes = round % 2 === 0 ? AXES_ORDER : [...AXES_ORDER].reverse();
    for (const axis of roundAxes) {
      const id = perAxisPicks[axis][round];
      if (id != null) seedIds.push(id);
    }
  }
  return seedIds;
}

/**
 * 动态自适应选题核心（每次进入自适应槽位时实时调用）：
 * 依据当前所有已答题目的四维得分，优先挑出最接近 50/50（最模糊/最具区分价值）的维度，
 * 并自动选择反向极性题目来维持极性平衡、消除赞同偏差。
 */
export function pickNextAdaptiveQuestionId(
  mode,
  usedIds,
  answersById,
  list = QUESTIONS,
  rng = Math.random
) {
  const cfg = QUIZ_MODES[mode] || QUIZ_MODES.full;
  const usedSet = new Set(usedIds);
  const nonBipolarTarget = cfg.count - 4;

  // Once non-bipolar quota is filled, return the next remaining bipolar calibration anchor
  if (usedIds.length >= nonBipolarTarget) {
    const nextBipolar = list.find((q) => q.bipolar && !usedSet.has(q.id));
    return nextBipolar ? nextBipolar.id : null;
  }

  const byId = new Map(list.map((q) => [q.id, q]));
  const stats = {};
  for (const axis of AXES_ORDER) {
    stats[axis] = { count: 0, raw: 0, maxAbs: 0, polSum: 0 };
  }

  for (const qid of usedIds) {
    const q = byId.get(qid);
    if (!q || q.bipolar) continue;
    const st = stats[q.axis];
    st.count += 1;
    st.polSum += q.polarity;
    const ans = answersById[qid];
    if (ans != null) {
      const w = q.weight || 1;
      st.raw += ans * q.polarity * w;
      st.maxAbs += 3 * w;
    }
  }

  // Cap per-axis non-bipolar count so every dimension stays well-measured
  const maxPerAxis = mode === "quick" ? 5 : 9;
  const lastQ = usedIds.length ? byId.get(usedIds[usedIds.length - 1]) : null;
  const lastAxis = lastQ?.axis;

  const candidates = AXES_ORDER.map((axis) => {
    const remaining = list.filter((q) => !q.bipolar && q.axis === axis && !usedSet.has(q.id));
    if (!remaining.length) return null;
    const st = stats[axis];
    const certainty = st.maxAbs > 0 ? Math.abs(st.raw) / st.maxAbs : 0; // 0 = 50/50 ambiguous, 1 = extreme
    const underSampledBoost = (maxPerAxis - st.count) * 0.16;
    const overCapPenalty = st.count >= maxPerAxis ? -10 : 0;
    const repeatAxisPenalty = axis === lastAxis ? -1.15 : 0;
    // Higher priority = more ambiguous (1 - certainty) + balanced coverage
    const priority = (1 - certainty) * 1.45 + underSampledBoost + overCapPenalty + repeatAxisPenalty;
    return { axis, remaining, st, priority };
  })
    .filter(Boolean)
    .sort((a, b) => b.priority - a.priority);

  if (!candidates.length) {
    const fallback = list.find((q) => !usedSet.has(q.id));
    return fallback ? fallback.id : null;
  }

  const best = candidates[0];
  // Auto-balance polarity: if polSum > 0 prefer -1; if polSum < 0 prefer +1
  const preferredPol = best.st.polSum > 0 ? -1 : best.st.polSum < 0 ? 1 : null;
  let pool = preferredPol
    ? best.remaining.filter((q) => q.polarity === preferredPol)
    : best.remaining;
  if (!pool.length) pool = best.remaining;

  // Prefer high-flavor IP-hint questions that haven't been seen yet
  const flavored = shuffleCopy(
    pool.filter((q) => q.ipHints && q.ipHints.pos && q.ipHints.pos.length > 0),
    rng
  );
  const plain = shuffleCopy(
    pool.filter((q) => !(q.ipHints && q.ipHints.pos && q.ipHints.pos.length > 0)),
    rng
  );
  const ordered = [...flavored, ...plain];
  return ordered[0]?.id ?? null;
}

export function getBipolarIds(list = QUESTIONS) {
  return list.filter((q) => q.bipolar).map((q) => q.id);
}

// Legacy helper retained for deterministic audit checks (returns default balanced subset of length 18 or 36)
export function getQuestionsForMode(mode = "full", list = QUESTIONS) {
  const cfg = QUIZ_MODES[mode] || QUIZ_MODES.full;
  const seed = buildInitialSeedIds(mode, list, () => 0.17);
  const used = [...seed];
  const dummy = {};
  while (used.length < cfg.count) {
    const nextId = pickNextAdaptiveQuestionId(mode, used, dummy, list, () => 0.23);
    if (nextId == null) break;
    used.push(nextId);
  }
  const byId = new Map(list.map((q) => [q.id, q]));
  return used.map((id) => byId.get(id)).filter(Boolean);
}
