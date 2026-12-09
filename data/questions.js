/* KMTI 剑玉型人格测试 — 28 道剑玉圈灵魂拷问（四维均衡 16 型人格） */

export const MILESTONE_QUIPS = [
  { max: 4, text: "膝盖微屈，热身中…" },
  { max: 9, text: "正在扫描你的漆面玄学指数…" },
  { max: 14, text: "已过半！别选你幻想中随手出 Level 12 招的自己…" },
  { max: 19, text: "正在测算你的战损与死磕纯度…" },
  { max: 24, text: "你的 Kendamaer 轮廓快显形了，稳住呼吸…" },
  { max: 28, text: "最后几发！马上开出你的专属判词…" },
];

/**
 * 评分约定：
 * - style:  正值(+)=稳(W 稳态平衡)   负值(-)=花(H 空中花活)
 * - grind:  正值(+)=卷(J 死磕录片)   负值(-)=佛(F 随缘盘木)
 * - social: 正值(+)=演(Y 街头显眼)   负值(-)=宅(Z 深夜独修)
 * - gear:   正值(+)=氪(K 漆面玄学)   负值(-)=糙(C 战损传家)
 */
export const QUESTIONS = [
  {
    id: 1,
    scene: "开箱第一秒",
    title: "新买的一把剑玉刚拆开快递，你第一秒会干嘛？",
    options: [
      {
        label: "先摸球漆阻尼手感，顺手拿电子秤称一下剑和球差了几克",
        scores: { gear: 2, style: 0.4 },
      },
      {
        label: "先在窗边找好光线拍九宫格，再配一根同色系挂绳扣在腰间",
        scores: { gear: 1.5, social: 0.6 },
      },
      {
        label: "拆完包装直接甩起来开球！木头不磕出第一道坑怎么算我的",
        scores: { gear: -2, grind: 0.3 },
      },
      {
        label: "先随手接两下大皿听听木头清脆的响声，舒服了就放桌上欣赏",
        scores: { gear: -0.8, grind: -0.6 },
      },
    ],
  },
  {
    id: 2,
    scene: "招式偏心眼",
    title: "如果今天只能挑一种风格的招式练到爽，你的心会偏向哪边？",
    options: [
      {
        label: "大鸟、鸟渡、月面、灯台——把球稳稳钉在毫米级边缘那一刻简直封神",
        scores: { style: 2 },
      },
      {
        label: "世界一周、一回转灯台这种干净利落、看着就极度舒适的标准连招",
        scores: { style: 1.2, grind: 0.3 },
      },
      {
        label: "离转、小丑、Tap、离转地球——剑和球不在空中乱飞我浑身难受",
        scores: { style: -2 },
      },
      {
        label: "哪管什么流派，反正一通乱甩、怎么帅怎么离谱就怎么来",
        scores: { style: -1.3, grind: -0.4 },
      },
    ],
  },
  {
    id: 3,
    scene: "最后亿遍魔咒",
    title: "一个新招练了四十分钟，每次都差最后一下止剑，此时你心里想的是：",
    options: [
      {
        label: "“今天不止剑我名字倒着写！”——结果天黑了还在开手电筒死磕",
        scores: { grind: 2.2, social: -0.6 },
      },
      {
        label: "冷静下来回放慢动作，分析是膝盖没跟上还是拉球角度歪了 5 度",
        scores: { grind: 1.4, style: 0.4 },
      },
      {
        label: "“行吧今天缘分未到”，果断切回拿手的皿上来回找回一点自信",
        scores: { grind: -1.4 },
      },
      {
        label: "直接把剑玉往沙发上一扔：累了，先刷会儿手机明天再说",
        scores: { grind: -2 },
      },
    ],
  },
  {
    id: 4,
    scene: "街头围观时刻",
    title: "你在公园或露营地甩剑玉，突然有三个路人停下来盯着你看，你的真实状态是：",
    options: [
      {
        label: "肾上腺素瞬间拉满！暗暗切出压箱底招牌连招，止剑必须帅气收尾",
        scores: { social: 2 },
      },
      {
        label: "嘴角藏不住笑意，顺便热情招呼：“这叫剑玉，要不要来试两下？”",
        scores: { social: 1.3, grind: -0.3 },
      },
      {
        label: "表面镇定自若，实际膝盖僵硬、成招率暴跌 70%，只想快点走开",
        scores: { social: -1.5 },
      },
      {
        label: "不可能被围观——我压根只在自家卧室、阳台或没人的角落戴耳机练",
        scores: { social: -2 },
      },
    ],
  },
  {
    id: 5,
    scene: "限量发售警报",
    title: "喜欢的品牌官宣了一款限量拼木+特调涂装剑玉，售价 588 元，你会：",
    options: [
      {
        label: "定好闹钟准点蹲守！抢不到难受一周，抢到了先供洞洞板上再说",
        scores: { gear: 2 },
      },
      {
        label: "疯狂刷全网测评：什么木材？什么漆？重不重？重心偏月面吗？合适就冲",
        scores: { gear: 1.4, style: 0.3 },
      },
      {
        label: "欣赏两秒然后关掉网页：我手里这把战损老伙计还能再战三年",
        scores: { gear: -1.5 },
      },
      {
        label: "五百多买块木头加根线？！不如拿去吃三顿潮汕牛肉火锅",
        scores: { gear: -2, grind: -0.3 },
      },
    ],
  },
  {
    id: 6,
    scene: "拍 Clip 玄学",
    title: "平时玩剑玉的时候，你和手机镜头的关系更像哪一种？",
    options: [
      {
        label: "三脚架、广角机位、夕阳光线全配齐，相册 256G 全是拍 Clip 废片",
        scores: { social: 2, grind: 0.6 },
      },
      {
        label: "不太发朋友圈，但偶尔会架手机录下来自己看回放纠动作细节",
        scores: { social: -1.2, grind: 0.5 },
      },
      {
        label: "录招太费劲了，拍一张剑玉配穿搭/咖啡的精致氛围照就足够发小红书",
        scores: { social: 1.3, gear: 0.5 },
      },
      {
        label: "从来不录，玩剑玉就是图自己手爽，给谁看啊",
        scores: { social: -2 },
      },
    ],
  },
  {
    id: 7,
    scene: "看大神视频反应",
    title: "半夜刷到世界冠军一镜到底丝滑出 KWC Level 12 招的视频，你的第一反应是：",
    options: [
      {
        label: "立刻收藏 + 0.25 倍速逐帧拆解，明天就开始分段攻克",
        scores: { grind: 2.2, style: -0.3, social: -0.6 },
      },
      {
        label: "重点盯人家那个稳如泰山的平衡停球与膝盖节奏，太优雅了",
        scores: { style: 1.8, grind: 0.8 },
      },
      {
        label: "嘴上喊着“卧槽太炸了！”，立刻起身模仿结果把球甩到了床底",
        scores: { style: -1.6, grind: -0.5 },
      },
      {
        label: "发一条“眼睛学会了，手已报警”，点个赞然后心安理得去睡觉",
        scores: { grind: -2 },
      },
    ],
  },
  {
    id: 8,
    scene: "漆面掉块心碎局",
    title: "你不小心把剑玉摔在水泥地上，球面磕掉了一块指甲盖大小的漆，你会：",
    options: [
      {
        label: "心痛到呼吸暂停三秒，开始怀疑这颗球以后停月面会不会打滑",
        scores: { gear: 2 },
      },
      {
        label: "叹口气贴个心疼表情包发群里，暗暗决定把它转为日常练习球",
        scores: { gear: 1.1 },
      },
      {
        label: "反而松了口气：第一道战损磕痕终于来了，以后再也不用供着，可以彻底放飞练招了",
        scores: { gear: -1.5 },
      },
      {
        label: "啥？我这颗球早啃成月球表面了，多一个坑我都找不到在哪儿",
        scores: { gear: -2 },
      },
    ],
  },
  {
    id: 9,
    scene: "膝盖的真相",
    title: "老 Kendamaer 天天念叨“玩剑玉最重要的是用膝盖”，你实际玩的时候：",
    options: [
      {
        label: "深蹲缓冲早已刻进 DNA，每次停球顺滑得像装了空气悬挂",
        scores: { style: 2, grind: 0.4 },
      },
      {
        label: "练静止平衡时会乖乖蹲，但一上头玩小丑离转就忍不住原地起跳乱甩",
        scores: { style: -1.3 },
      },
      {
        label: "全程笔直站立全靠手腕生拉硬拽，全凭一股蛮力和玄学接球",
        scores: { style: -1.8, grind: -0.4 },
      },
      {
        label: "蹲两下膝盖咔咔响，算了，养生局还是保护半月板要紧",
        scores: { style: 0.8, grind: -1.6 },
      },
    ],
  },
  {
    id: 10,
    scene: "线下 Jam 聚会",
    title: "周末城市里有场 20 人的剑玉线下 Jam 聚会，你大概率会扮演什么角色？",
    options: [
      {
        label: "提前到场热身的气氛担当，拉着大家打 Game of KEN、给每个成招尖叫鼓掌",
        scores: { social: 2 },
      },
      {
        label: "带一包自己珍藏的剑玉跟啃大嘛er 们互相试手感、唠嗑拍大合照",
        scores: { social: 1.3, gear: 0.5 },
      },
      {
        label: "先在群里报名，到了现场默默缩在边上自己练，等人搭话才开口",
        scores: { social: -1.4 },
      },
      {
        label: "婉拒了哈，在家吹着空调听着歌一个人练它不香吗",
        scores: { social: -2 },
      },
    ],
  },
  {
    id: 11,
    scene: "球线打结危机",
    title: "玩到兴头上，剑玉的球线突然扭成了一团麻花死结，你会怎么处理？",
    options: [
      {
        label: "掏出常备的备用线和迷你滚珠轴承，三分钟丝滑换新，顺便量好 10 指长度",
        scores: { gear: 1.8, grind: 1.0 },
      },
      {
        label: "像拆定时炸弹一样耐心坐下来一根根挑开，解不开绝不甘心",
        scores: { style: 1.4, grind: 1.1 },
      },
      {
        label: "凑合着短一截继续瞎甩，反正不影响我接大皿",
        scores: { gear: -1.6, grind: -0.8 },
      },
      {
        label: "盯着这团三维拓扑学死结沉默五秒，决定直接掏剪刀物理超度换新线接着练",
        scores: { gear: -1.2, style: -1.0 },
      },
    ],
  },
  {
    id: 12,
    scene: "下班/下课疲惫值",
    title: "忙了一整天回到家累得像条咸鱼，看到桌上立着的剑玉，你会：",
    options: [
      {
        label: "换双舒服的鞋站起来猛练四十分钟，今天卡住的那个连招不练心痒",
        scores: { grind: 2.4, social: -0.7 },
      },
      {
        label: "顺手抓起来随手颠几十个皿上来回，听几声清脆木头响给脑子解压",
        scores: { grind: -0.6, style: 0.5 },
      },
      {
        label: "拿在手里盘两圈感受一下木纹和配重，然后放回原位继续躺平",
        scores: { grind: -1.1, gear: 0.5, social: -0.5 },
      },
      {
        label: "脑子里练了一套 KWC Level 15 招，身体一动不动继续刷手机",
        scores: { grind: -1.5 },
      },
    ],
  },
  {
    id: 13,
    scene: "剑玉审美暴击",
    title: "以下四种剑玉摆在面前让你免费挑一把带走，你眼睛最先锁定哪一把？",
    options: [
      {
        label: "顶级特调涩漆 + 高反差追踪环，一眼就看出极度适合停月面和灯台",
        scores: { gear: 2, style: 0.7 },
      },
      {
        label: "潮流艺术家限量联名款，配色绝美，哪怕挂腰上不玩都值回票价",
        scores: { gear: 1.8, social: 0.4 },
      },
      {
        label: "经典原木无漆（Natty）山毛榉/枫木，朴实无华、耐操抗造，越盘越有灵魂",
        scores: { gear: -2 },
      },
      {
        label: "随便哪把都行，手感顺、线够长、摔地上不心疼就行",
        scores: { gear: -1.5, style: -0.4 },
      },
    ],
  },
  {
    id: 14,
    scene: "成招瞬间表情管理",
    title: "你居然一发入魂止剑了一个梦寐以求的高难度大招！此时你的真实动作是：",
    options: [
      {
        label: "原地起跳、握拳呐喊、恨不得冲过去跟方圆十米的所有人击掌",
        scores: { social: 2, style: -0.5 },
      },
      {
        label: "立刻疯狂检查手机镜头：“快告诉我刚才这段 Clip 录进去了没？！”",
        scores: { social: 1.5, grind: 0.6 },
      },
      {
        label: "面无表情保持持球姿势定格两秒，内心狂喜但表面淡定得像宗师",
        scores: { social: -1.4, style: 0.6 },
      },
      {
        label: "盯着剑尖上的球愣在原地五秒：卧槽刚才我是怎么止剑的？",
        scores: { social: -1.2, grind: -0.6 },
      },
    ],
  },
  {
    id: 15,
    scene: "考级 vs 自由发挥",
    title: "对于 JKA 级位/段位检定（规定动作通关）和 Catch and Flow 式街头 Freestyle，你更吃哪一套？",
    options: [
      {
        label: "一步一个脚印通关 JKA 检定超有成就感！每个基础招都该稳扎稳打",
        scores: { style: 2, grind: 1.0 },
      },
      {
        label: "考级规矩太多了，街头 Freestyle 想怎么连就怎么连才够帅够自由",
        scores: { style: -2, social: 0.4 },
      },
      {
        label: "一边按 KWC Level 招式表刷高难动作，一边自己琢磨奇奇怪怪的连招组合",
        scores: { style: -1.2, grind: 1.2, social: -0.6 },
      },
      {
        label: "都不考也不卷，我只考“今天下班后有没有快乐甩两下”这一级",
        scores: { style: 0.9, grind: -1.8 },
      },
    ],
  },
  {
    id: 16,
    scene: "剑尖磨平了怎么办",
    title: "你的主力剑玉玩久了，顶端剑尖已经磨成了圆滚滚的小平头，你会：",
    options: [
      {
        label: "干脆换一根全新硬枫木剑身，拆箱第一时间先滴 502 胶水固化剑尖",
        scores: { gear: 2 },
      },
      {
        label: "虽然有点影响止剑精准度，但正好拿它练停球，顺手看能不能再收一把新球",
        scores: { gear: 1.1, style: 0.4 },
      },
      {
        label: "剑尖磨圆才是真正的开光！钝头停大鸟和防反弹手感无敌好不好",
        scores: { gear: -2, style: 0.5 },
      },
      {
        label: "平时很少止剑，剑尖磨没磨平老实说我还没太注意过……",
        scores: { gear: -1.3, grind: -0.8 },
      },
    ],
  },
  {
    id: 17,
    scene: "学习新招的姿势",
    title: "当你决定攻克一个全新招式时，你通常是怎么学的？",
    options: [
      {
        label: "把招式拆成起手、滞空、缓冲、止剑四步，每步练一百遍直到肌肉记忆",
        scores: { grind: 2.3, style: 0.5, social: -0.7 },
      },
      {
        label: "先看两遍教学大致懂个原理，然后靠高频硬磕和手感自己摸出门道",
        scores: { grind: 1.8, style: -0.5 },
      },
      {
        label: "扫一眼视频觉得挺酷就跟着比划十来下，成不了就等下次有灵感再说",
        scores: { grind: -1.5 },
      },
      {
        label: "基本不看正经教程，全靠自己瞎晃悠偶尔解锁莫名其妙的野生招式",
        scores: { grind: -1.8, style: -0.8 },
      },
    ],
  },
  {
    id: 18,
    scene: "最让你破防的失误",
    title: "以下哪种失误瞬间最容易让你血压飙升、当场想把木头啃了？",
    options: [
      {
        label: "大鸟/月面明明已经稳稳停住三秒了，最后一下轻轻一提止剑居然歪了",
        scores: { style: 2, grind: 0.9 },
      },
      {
        label: "一套离转小丑全中了，最后收尾一个 Tap 把球直接拍飞到三米外草丛里",
        scores: { style: -2, grind: 0.9 },
      },
      {
        label: "对着镜子/镜头连练一小时好不容易帅了一把，回头发现忘点录制了",
        scores: { style: -1.1, social: 0.9 },
      },
      {
        label: "其实不太会破防，大不了被球砸一下手指关节或脑门，甩甩手笑两声继续玩",
        scores: { style: -0.6, grind: -1.6 },
      },
    ],
  },
  {
    id: 19,
    scene: "社群聊天人设",
    title: "在剑玉微信群、小红书或 B 站评论区里，你最像哪种活跃生物？",
    options: [
      {
        label: "日常发 Clip、晒新球开箱、组局约公园 Jam 的高频显眼包",
        scores: { social: 2 },
      },
      {
        label: "哪有热梗哪有我，爱在评论区跟啃大嘛er 互相调侃“这球我也摔过”",
        scores: { social: 1.3 },
      },
      {
        label: "常年潜水偷学技术和新品情报，只在有人问硬核参数时偶尔冒泡",
        scores: { social: -1.5, gear: 0.4 },
      },
      {
        label: "基本不加群也不发帖，一个人和手里这把木头安静相处就够了",
        scores: { social: -2 },
      },
    ],
  },
  {
    id: 20,
    scene: "家里剑玉库存普查",
    title: "说实话，你现在家里（或购物车里）一共有几把剑玉？",
    options: [
      {
        label: "十把起步！洞洞板挂满，枫木竹木白蜡木、粘漆涩漆原木全套配齐",
        scores: { gear: 2 },
      },
      {
        label: "三到六把，不同涂装和克重换着玩，新出好看的还是会手痒",
        scores: { gear: 1.3 },
      },
      {
        label: "就一两把常用主力，一把玩到彻底散架报废之前坚决不换新",
        scores: { gear: -2 },
      },
      {
        label: "就当初买的那一把基础款，有时候还得找半天才能从包底翻出来",
        scores: { gear: -1.5, grind: -0.7 },
      },
    ],
  },
  {
    id: 21,
    scene: "音乐与氛围感",
    title: "如果给你玩剑玉的日常配一段专属 BGM，你觉得最贴切的是：",
    options: [
      {
        label: "静谧日系 Lo-fi 或竹林风声，只听见木头精准停靠的轻微呼吸感",
        scores: { style: 2, social: -0.5 },
      },
      {
        label: "鼓点炸裂的街头 Hip-Hop / 滑板摇滚，跟着节拍疯狂离转小丑 Tap",
        scores: { style: -2, social: 0.6 },
      },
      {
        label: "深夜降噪耳机里的硬核电子节奏，谁也别打扰我刷 KWC 招表的心流",
        scores: { style: -1.4, social: -0.7, grind: 0.5 },
      },
      {
        label: "公园大爷的广场舞神曲或者喜剧音效，主打一个松弛欢乐",
        scores: { style: 0.8, grind: -1.2 },
      },
    ],
  },
  {
    id: 22,
    scene: "向朋友安利剑玉",
    title: "朋友好奇问你“不就是一块木头拴个球吗，到底有啥好玩的？”，你怎么回？",
    options: [
      {
        label: "不废话，直接当场秀一手丝滑连招止剑，再把球塞他手里现场开课教学",
        scores: { social: 2 },
      },
      {
        label: "如数家珍安利品牌设计、潮流联名和漆面手感玄学，顺手发他几个种草链接",
        scores: { social: 1.2, gear: 0.7 },
      },
      {
        label: "简单回一句“挺解压的，练专心用的”，懒得长篇大论解释",
        scores: { social: -1.5 },
      },
      {
        label: "尴尬笑笑：“我也说不清，反正自己在家一甩就停不下来……”",
        scores: { social: -2 },
      },
    ],
  },
  {
    id: 23,
    scene: "灵魂突发拷问",
    title: "摸着良心讲，你今天点开这个 KMTI 剑玉人格测试的真正动机是？",
    options: [
      {
        label: "我可是正经 Kendamaer！必须测测自己在剑玉圈到底属于哪种狠角色",
        scores: { grind: 1.5, style: 0.3 },
      },
      {
        label: "想测完立刻保存帅气海报发小红书/朋友圈，看看啃大嘛er 们都是啥品种",
        scores: { social: 1.8, grind: -0.4 },
      },
      {
        label: "平时自己偷偷摸鱼玩两下，好奇原来大家都有跟我一样的怪癖吗",
        scores: { social: -1.5, grind: -0.8 },
      },
      {
        label: "实话实说：我才刚入坑/球线刚缠成死结，纯好奇测测自己属于什么品种",
        scores: { grind: -1.6, gear: -0.8 },
      },
    ],
  },
  {
    id: 24,
    scene: "对装备的终极哲学",
    title: "“工欲善其事，必先利其器”这句话放在剑玉圈里，你的态度是：",
    options: [
      {
        label: "绝对真理！好漆面、大皿口、准配重直接让新招成招率翻倍",
        scores: { gear: 2 },
      },
      {
        label: "有一定道理，而且选一把颜值和木纹都戳自己的球，练起来更有动力",
        scores: { gear: 1.3 },
      },
      {
        label: "纯属给自己剁手找借口，练不好是膝盖和手的问题，别怪木头",
        scores: { gear: -2, grind: 1.0, social: -0.5 },
      },
      {
        label: "差不多能接住球就行了，我又不是去打 KWC，顺手便宜最实在",
        scores: { gear: -1.5, grind: -0.5 },
      },
    ],
  },
  {
    id: 25,
    scene: "周末半小时自由时间",
    title: "难得有半小时完全属于自己的空闲，你拿起剑玉后会怎么度过？",
    options: [
      {
        label: "打开招式表定下硬指标：今天不连成三遍目标招绝对不放手",
        scores: { grind: 2.3, social: -0.5 },
      },
      {
        label: "先花五分钟热身皿上来回，再专注抠一个卡了一周的进阶平衡或连招",
        scores: { grind: 1.8, style: 0.4 },
      },
      {
        label: "边听播客/看剧边随手甩，接住了美滋滋，没接住就顺手捡起来继续",
        scores: { grind: -1.6 },
      },
      {
        label: "甩两分钟找找手感，拍两张好看的图，剩下的 25 分钟安心喝咖啡发呆",
        scores: { grind: -2, social: 0.5 },
      },
    ],
  },
  {
    id: 26,
    scene: "突发高危名场面",
    title: "如果让你回忆玩剑玉以来最社死或最刺激的一刻，最接近哪条？",
    options: [
      {
        label: "练直拉止剑或甩飞机太上头，把木球精准砸到自己手指关节或额头上",
        scores: { style: -2, social: 0.4 },
      },
      {
        label: "在外面炫技想耍帅，结果起手第一下剑和球就在众人面前各飞一边",
        scores: { style: -1.4, social: 1.2 },
      },
      {
        label: "屏住呼吸停了一个逆天大鸟鸟渡，激动得手一抖在最后 0.1 秒自己抖掉了",
        scores: { style: 2 },
      },
      {
        label: "在工位偷偷摸鱼接大皿，木头“啪”一声巨响，全办公室齐刷刷回头看我",
        scores: { style: 1.2, social: -0.8 },
      },
    ],
  },
  {
    id: 27,
    scene: "如果剑玉能带去荒岛",
    title: "假设流落荒岛只能带一样剑玉相关技能保命，你觉得你靠啥活下来？",
    options: [
      {
        label: "超人类级重心平衡感，一根树枝顶块石头都能稳稳停住不掉",
        scores: { style: 2, social: -0.6 },
      },
      {
        label: "眼花缭乱的空中手速与反应力，飞过来的椰子都能空中一个 Tap 接住",
        scores: { style: -2, grind: 0.6 },
      },
      {
        label: "靠嘴皮子把荒岛猴子全忽悠成啃大嘛er，顺手组建热带丛林剑玉天团",
        scores: { social: 1.5, style: -0.5 },
      },
      {
        label: "靠极致的佛系心态——反正荒岛也没人卷，晒着太阳慢悠悠盘木头",
        scores: { grind: -1.8, style: 0.8 },
      },
    ],
  },
  {
    id: 28,
    scene: "终极剑玉宣言",
    title: "最后一题！选一句最能代表你真实剑玉精神状态的座右铭：",
    options: [
      {
        label: "“别催，再给我最后亿遍——这把膝盖到位了一定止剑！”",
        scores: { grind: 2.3, social: 0.3 },
      },
      {
        label: "“漆面是科学，配重是艺术，我的洞洞板是我精神的乌托邦。”",
        scores: { gear: 1.9, grind: -0.3 },
      },
      {
        label: "“不卷段位不伤膝盖，盘木解压、开心活着就是世界冠军。”",
        scores: { grind: -1.8, gear: -0.4 },
      },
      {
        label: "“少废话，只要手里的老木头还没断线，我就还能再练两小时。”",
        scores: { grind: 1.9, gear: -1.6, social: -0.8 },
      },
    ],
  },
];
