/* KMTI 剑玉型人格测试 — 简体中文 / 繁體中文 / English 多语系中心 */

import { AXES, FACTIONS, PERSONALITIES, PERSONALITY_ORDER } from "./personalities.js";
import { MILESTONE_QUIPS, QUESTIONS } from "./questions.js";
import {
  AXES_ZH_TW,
  FACTIONS_ZH_TW,
  MILESTONE_QUIPS_ZH_TW,
  PERSONALITIES_ZH_TW,
  QUESTIONS_ZH_TW,
} from "./locales/zh-TW.js";
import {
  AXES_EN,
  FACTIONS_EN,
  MILESTONE_QUIPS_EN,
  PERSONALITIES_EN,
  QUESTIONS_EN,
} from "./locales/en.js";

export const SUPPORTED_LANGS = ["zh-CN", "zh-TW", "en"];
export const STORAGE_LANG = "kmti_lang_v1";

export const UI_TEXT = {
  "zh-CN": {
    htmlLang: "zh-CN",
    pageTitle: "KMTI · 剑玉型人格测试 | 测测你在剑玉圈是什么品种",
    metaDesc:
      "KMTI 剑玉型人格测试 2.0 — 全新 MBTI 单问题 7 档程度量表，支持 18 题轻量速测与 36 题完整精准版，16 种原创剑玉人格双形态插画、八维雷达解析与一键小红书高清海报生成。",
    brandSub: "剑玉型人格",
    navHomeAria: "返回首页",
    navGallery: "16 型图鉴",
    soundToggleAria: "切换木头敲击音效",
    soundToggleTitle: "切换剑玉木质音效",
    soundOn: "木声开",
    soundOff: "已静音",
    toastSoundOn: "已开启剑玉木质音效",
    toastSoundOff: "已静音",
    heroSealTop: "剑玉",
    heroSealBottom: "16型",
    heroEyebrowNote: "啃大嘛er 精神状态自检",
    heroTitleHTML: '剑玉<span class="title-accent">16型</span>人格测试',
    heroLeadHTML:
      "测测你作为 Kendamaer 到底是什么品种。<strong>别选幻想中招招 First Try 的你</strong>，选你连摔十把、球线打结后的真实嘴脸。",
    fact1Text: "双模式 MBTI 程度量表",
    fact2Text: "双形态 MBTI 原创插画",
    fact3Text: "一键小红书海报",
    disclaimerTag: "免责声明",
    disclaimerText: "零科学依据，纯属啃大嘛er 精神状态自检。",
    modePickerLabel: "选择测试格式（单问题 + 7 档程度量表）",
    modeQuickTitle: "轻量速测",
    modeQuickCount: "18 题",
    modeQuickSub: "约 1 分钟 · 极速摸底",
    modeFullTitle: "完整精准",
    modeFullBadge: "推荐",
    modeFullCount: "36 题",
    modeFullSub: "约 2.5 分钟 · 精准出值",
    btnStartQuiz: "开始 36 题精准测试",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `开始 ${count} 题轻量速测` : `开始 ${count} 题精准测试`,
    btnOpenGallery: "先偷看 16 型图鉴",
    liveCounterHTML: (n) => `已完成 <strong class="live-count-num">${n}</strong> 次测试`,
    footerCounterHTML: (n) => `全站已完成 <strong>${n}</strong> 次测试`,
    heroBannerAlt: "KMTI 剑玉街头玩家主题海报",
    marqueeHint: "点击任意贴纸偷看角色档案",
    factionsHeading: "四大 MBTI 阵营 · 均衡 4×4 拆解",
    factionsDescHTML:
      "通过 <strong>稳/花</strong>（流派）、<strong>卷/佛</strong>（投入）、<strong>演/宅</strong>（社交）、<strong>氪/糙</strong>（装备）四根轴线，精准定位你的 Kendamaer 归属。",
    factionCountSuffix: "4 种人格 →",
    quizBack: "← 上一题",
    quizExit: "退出重来",
    quizSecretHint: "四维已隐藏 · 凭第一直觉点选",
    quizKbdHint: "快捷键 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `轻量 ${count} 题` : `精准 ${count} 题`),
    likertAgree: "非常同意",
    likertNeutral: "中立",
    likertDisagree: "非常不同意",
    likertPrompt: "凭第一直觉点选最符合你的程度",
    likertLabels: [
      "非常同意",
      "比较同意",
      "略微同意",
      "中立 · 看心情",
      "略微不同意",
      "比较不同意",
      "非常不同意",
    ],
    bipolarLabels: (left, center, right) => [
      `非常偏向「${left}」`,
      `比较偏向「${left}」`,
      `略微偏向「${left}」`,
      center,
      `略微偏向「${right}」`,
      `比较偏向「${right}」`,
      `非常偏向「${right}」`,
    ],
    btnUpgradeFull: "🎯 测 36 题完整精准版",
    scenePrefix: (num, scene) => `场景 ${num} · ${scene}`,
    revealTitle: "正在称量你的剑球克重与精神状态…",
    revealSub: "计算漆面阻尼 · 核对膝盖弯曲度 · 盖章中",
    resultRibbonLeft: "KMTI · 剑玉型人格鉴定报告",
    resultRibbonRight: "16 KENDAMA TYPES",
    artModeAvatar: "简洁人物",
    artModeScene: "典藏立绘",
    artModeAvatarShort: "简洁小人",
    artModeSceneShort: "场景立绘",
    artModeAvatarPoster: "简洁小人版",
    artModeScenePoster: "典藏立绘版",
    resultArtSwitchAria: "切换人物图与场景立绘",
    resultSharedPreview: "好友分享档案",
    resultMatchLabel: (pct) => `契合度 ${pct}%`,
    resultKicker: "你的本命剑玉人格是",
    rxTrickLabel: "本命招式",
    rxGearLabel: "本命配置",
    btnExportPoster: "🖼 生成高清小红书海报 (PNG)",
    btnExportPosterLoading: "正在绘制高清海报…",
    btnCopyShare: "📋 复制分享文案",
    btnCopyLink: "🔗 复制结果链接",
    btnRetake: "↻ 再测一遍",
    radarTitle: "八维剑玉能力雷达",
    radarAria: "八维剑玉能力雷达图",
    radarPoles: [
      "稳态平衡",
      "死磕纯度",
      "街头显眼",
      "漆面执念",
      "空中花活",
      "随缘养生",
      "深夜独修",
      "战损战力",
    ],
    spectrumTitle: "四维人格倾向光谱",
    note1Index: "01 · 深度判词",
    note1Title: "症状详述",
    note2Index: "02 · 啃大嘛er 锐评",
    note2Title: "聚会背后怎么说你",
    note3Index: "03 · 防弃坑处方",
    note3Title: "服药指南",
    compatHeading: "剑玉圈羁绊 · 最佳拍档与天敌死对头",
    compatPartnerBadge: "最佳拍档 · 点此查看",
    compatNemesisBadge: "天敌死对头 · 点此查看",
    shareHeading: "一键发圈 / 小红书文案",
    btnCopyShare2: "复制这段文案",
    btnResultGallery: "浏览全部 16 型人格图鉴 →",
    galleryTitle: "剑玉 16 型人格全图鉴",
    galleryLead:
      "严格均衡收录 4 紫 · 4 蓝 · 4 黄 · 4 绿共 16 种原创剑玉人格。支持切换简洁人物与典藏立绘，点击任意卡片查看完整档案。",
    galleryProgressLabel: "我的图鉴解锁进度",
    btnGalleryStart: "去测一发解锁新人格 →",
    filterAll: "全部 (16)",
    filterPlum: "「玄」紫人 · 玄学钻研",
    filterTeal: "「稳」蓝人 · 宗师守序",
    filterAmber: "「花」黄人 · 街头花活",
    filterJade: "「佛」绿人 · 随缘养生",
    galleryArtSwitchAria: "切换图鉴展示模式",
    dexUnlockedStamp: "已测出",
    modalCloseAria: "关闭弹窗",
    modalArtSwitchAria: "切换弹窗图片模式",
    modalOpenFull: "查看完整报告页",
    modalStartTest: "测测我是不是这个 →",
    posterModalTitle: "你的专属 9:16 鉴定海报已生成",
    posterModalSub:
      "支持在「简洁小人版」与「典藏立绘版」间一键切换，手机端可长按保存发小红书 / 朋友圈。",
    posterArtSwitchAria: "切换海报配图版本",
    posterPreviewAlt: "KMTI 鉴定海报预览",
    btnDownloadPoster: "⬇ 保存高清海报 PNG",
    btnPosterCopyText: "📋 顺便复制小红书文案",
    footerHTML:
      "<strong>KMTI · 剑玉型人格测试</strong> ｜ 16 型原创剑玉人格企划（4紫 · 4蓝 · 4黄 · 4绿）｜ 零科学依据，纯属啃大嘛er 娱乐",
    toastCopied: "已复制到剪贴板",
    toastCopyFailed: "复制失败，请长按手动复制",
    toastShareCopied: "已复制小红书 / 朋友圈分享文案！",
    toastLinkCopied: "已复制结果专属链接，快发给啃大嘛er 围观！",
    toastPosterError: "海报生成遇到问题，请重试",
    toastPosterSwitchError: "海报切换失败，请重试",
    // Poster Canvas specific strings
    posterHeaderLeft: "KMTI · 剑玉型人格鉴定报告",
    posterHeaderRight: "16 KENDAMA TYPES",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  匹配度 ${pct}%`,
    posterSpectrumHeading: "四维剑玉人格倾向 · KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI · 剑玉型人格测试",
    posterFooterRight: "测测你在剑玉圈到底是什么品种",
    quoteWrap: (s) => `“${s}”`,
    factionBadge: (seal, name) => `「${seal}」 ${name}`,
    nameCodePair: (name, code) => `${name}（${code}）`,
    resultImgAlt: (name, code, isScene) =>
      `${name}（${code}）${isScene ? "典藏场景立绘" : "MBTI 简洁人物图"}`,
  },

  "zh-TW": {
    htmlLang: "zh-Hant",
    pageTitle: "KMTI · 劍玉型人格測試 | 測測你在劍玉圈是什麼品種",
    metaDesc:
      "KMTI 劍玉型人格測試 2.0 — 全新 MBTI 單問題 7 檔程度量表，支援 18 題輕量速測與 36 題完整精準版，16 種原創劍玉人格雙形態插畫、八維雷達解析與一鍵 IG 限動高清海報生成。",
    brandSub: "劍玉型人格",
    navHomeAria: "返回首頁",
    navGallery: "16 型圖鑑",
    soundToggleAria: "切換木頭敲擊音效",
    soundToggleTitle: "切換劍玉木質音效",
    soundOn: "木聲開",
    soundOff: "已靜音",
    toastSoundOn: "已開啟劍玉木質音效",
    toastSoundOff: "已靜音",
    heroSealTop: "劍玉",
    heroSealBottom: "16型",
    heroEyebrowNote: "啃大嘛er 精神狀態自檢",
    heroTitleHTML: '劍玉<span class="title-accent">16型</span>人格測試',
    heroLeadHTML:
      "測測你作為 Kendamaer 到底是什麼品種。<strong>別選幻想中招招 First Try 的你</strong>，選你連摔十把、球線打結後的真實嘴臉。",
    fact1Text: "雙模式 MBTI 程度量表",
    fact2Text: "雙形態 MBTI 原創插畫",
    fact3Text: "一鍵 IG 限動海報",
    disclaimerTag: "免責聲明",
    disclaimerText: "零科學依據，純屬啃大嘛er 精神狀態自檢。",
    modePickerLabel: "選擇測試格式（單問題 + 7 檔程度量表）",
    modeQuickTitle: "輕量速測",
    modeQuickCount: "18 題",
    modeQuickSub: "約 1 分鐘 · 極速摸底",
    modeFullTitle: "完整精準",
    modeFullBadge: "推薦",
    modeFullCount: "36 題",
    modeFullSub: "約 2.5 分鐘 · 精準出值",
    btnStartQuiz: "開始 36 題精準測試",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `開始 ${count} 題輕量速測` : `開始 ${count} 題精準測試`,
    btnOpenGallery: "先偷看 16 型圖鑑",
    liveCounterHTML: (n) => `已完成 <strong class="live-count-num">${n}</strong> 次測試`,
    footerCounterHTML: (n) => `全站已完成 <strong>${n}</strong> 次測試`,
    heroBannerAlt: "KMTI 劍玉街頭玩家主題海報",
    marqueeHint: "點擊任意貼紙偷看角色檔案",
    factionsHeading: "四大 MBTI 陣營 · 均衡 4×4 拆解",
    factionsDescHTML:
      "透過 <strong>穩/花</strong>（流派）、<strong>捲/佛</strong>（投入）、<strong>演/宅</strong>（社交）、<strong>課/糙</strong>（裝備）四根軸線，精準定位你的 Kendamaer 歸屬。",
    factionCountSuffix: "4 種人格 →",
    quizBack: "← 上一題",
    quizExit: "退出重來",
    quizSecretHint: "四維已隱藏 · 憑第一直覺點選",
    quizKbdHint: "快捷鍵 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `輕量 ${count} 題` : `精準 ${count} 題`),
    likertAgree: "非常同意",
    likertNeutral: "中立",
    likertDisagree: "非常不同意",
    likertPrompt: "憑第一直覺點選最符合你的程度",
    likertLabels: [
      "非常同意",
      "比較同意",
      "略微同意",
      "中立 · 看心情",
      "略微不同意",
      "比較不同意",
      "非常不同意",
    ],
    bipolarLabels: (left, center, right) => [
      `非常偏向「${left}」`,
      `比較偏向「${left}」`,
      `略微偏向「${left}」`,
      center,
      `略微偏向「${right}」`,
      `比較偏向「${right}」`,
      `非常偏向「${right}」`,
    ],
    btnUpgradeFull: "🎯 測 36 題完整精準版",
    scenePrefix: (num, scene) => `場景 ${num} · ${scene}`,
    revealTitle: "正在秤量你的劍球克重與精神狀態…",
    revealSub: "計算漆面阻尼 · 核對膝蓋彎曲度 · 蓋章中",
    resultRibbonLeft: "KMTI · 劍玉型人格鑑定報告",
    resultRibbonRight: "16 KENDAMA TYPES",
    artModeAvatar: "簡潔人物",
    artModeScene: "典藏立繪",
    artModeAvatarShort: "簡潔小人",
    artModeSceneShort: "場景立繪",
    artModeAvatarPoster: "簡潔小人版",
    artModeScenePoster: "典藏立繪版",
    resultArtSwitchAria: "切換人物圖與場景立繪",
    resultSharedPreview: "好友分享檔案",
    resultMatchLabel: (pct) => `契合度 ${pct}%`,
    resultKicker: "你的本命劍玉人格是",
    rxTrickLabel: "本命招式",
    rxGearLabel: "本命配置",
    btnExportPoster: "🖼 生成高清 IG / 限動海報 (PNG)",
    btnExportPosterLoading: "正在繪製高清海報…",
    btnCopyShare: "📋 複製分享文案",
    btnCopyLink: "🔗 複製結果連結",
    btnRetake: "↻ 再測一遍",
    radarTitle: "八維劍玉能力雷達",
    radarAria: "八維劍玉能力雷達圖",
    radarPoles: [
      "穩態平衡",
      "死磕純度",
      "街頭顯眼",
      "漆面執念",
      "空中花活",
      "隨緣養生",
      "深夜獨修",
      "戰損戰力",
    ],
    spectrumTitle: "四維人格傾向光譜",
    note1Index: "01 · 深度判詞",
    note1Title: "症狀詳述",
    note2Index: "02 · 啃大嘛er 銳評",
    note2Title: "聚會背後怎麼說你",
    note3Index: "03 · 防退坑處方",
    note3Title: "服藥指南",
    compatHeading: "劍玉圈羈絆 · 最佳拍檔與天敵死對頭",
    compatPartnerBadge: "最佳拍檔 · 點此查看",
    compatNemesisBadge: "天敵死對頭 · 點此查看",
    shareHeading: "一鍵發 IG / Threads 文案",
    btnCopyShare2: "複製這段文案",
    btnResultGallery: "瀏覽全部 16 型人格圖鑑 →",
    galleryTitle: "劍玉 16 型人格全圖鑑",
    galleryLead:
      "嚴格均衡收錄 4 紫 · 4 藍 · 4 黃 · 4 綠共 16 種原創劍玉人格。支援切換簡潔人物與典藏立繪，點擊任意卡片查看完整檔案。",
    galleryProgressLabel: "我的圖鑑解鎖進度",
    btnGalleryStart: "去測一發解鎖新人格 →",
    filterAll: "全部 (16)",
    filterPlum: "「玄」紫人 · 玄學鑽研",
    filterTeal: "「穩」藍人 · 宗師守序",
    filterAmber: "「花」黃人 · 街頭花活",
    filterJade: "「佛」綠人 · 隨緣養生",
    galleryArtSwitchAria: "切換圖鑑展示模式",
    dexUnlockedStamp: "已測出",
    modalCloseAria: "關閉視窗",
    modalArtSwitchAria: "切換視窗圖片模式",
    modalOpenFull: "查看完整報告頁",
    modalStartTest: "測測我是不是這個 →",
    posterModalTitle: "你的專屬 9:16 鑑定海報已生成",
    posterModalSub:
      "支援在「簡潔小人版」與「典藏立繪版」間一鍵切換，手機端可長按儲存發 IG 限動 / Threads。",
    posterArtSwitchAria: "切換海報配圖版本",
    posterPreviewAlt: "KMTI 鑑定海報預覽",
    btnDownloadPoster: "⬇ 儲存高清海報 PNG",
    btnPosterCopyText: "📋 順便複製分享文案",
    footerHTML:
      "<strong>KMTI · 劍玉型人格測試</strong> ｜ 16 型原創劍玉人格企劃（4紫 · 4藍 · 4黃 · 4綠）｜ 零科學依據，純屬啃大嘛er 娛樂",
    toastCopied: "已複製到剪貼簿",
    toastCopyFailed: "複製失敗，請長按手動複製",
    toastShareCopied: "已複製 IG / Threads 分享文案！",
    toastLinkCopied: "已複製結果專屬連結，快傳給啃大嘛er 圍觀！",
    toastPosterError: "海報生成遇到問題，請重試",
    toastPosterSwitchError: "海報切換失敗，請重試",
    posterHeaderLeft: "KMTI · 劍玉型人格鑑定報告",
    posterHeaderRight: "16 KENDAMA TYPES",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  契合度 ${pct}%`,
    posterSpectrumHeading: "四維劍玉人格傾向 · KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI · 劍玉型人格測試",
    posterFooterRight: "測測你在劍玉圈到底是什麼品種",
    quoteWrap: (s) => `「${s}」`,
    factionBadge: (seal, name) => `「${seal}」 ${name}`,
    nameCodePair: (name, code) => `${name}（${code}）`,
    resultImgAlt: (name, code, isScene) =>
      `${name}（${code}）${isScene ? "典藏場景立繪" : "MBTI 簡潔人物圖"}`,
  },

  en: {
    htmlLang: "en",
    pageTitle: "KMTI · Kendama Personality Test | Which Kendama Archetype Are You?",
    metaDesc:
      "KMTI Kendama Personality Test 2.0 — 7-point MBTI Likert scale with Quick 18-item & Full 36-item modes, 16 original archetypes, 8-pole radar & 9:16 story poster generator.",
    brandSub: "Kendama Type",
    navHomeAria: "Back to home",
    navGallery: "16 Types",
    soundToggleAria: "Toggle wooden click audio",
    soundToggleTitle: "Toggle kendama wood sound",
    soundOn: "Wood SFX",
    soundOff: "Muted",
    toastSoundOn: "Wooden click audio ON",
    toastSoundOff: "Audio muted",
    heroSealTop: "KMTI",
    heroSealBottom: "16×",
    heroEyebrowNote: "Kendama Mental-State Check",
    heroTitleHTML: 'Kendama <span class="title-accent">16-Type</span> Test',
    heroLeadHTML:
      "Find out which breed of Kendamaer you truly are. <strong>Don't pick the First-Try legend in your head</strong> — pick the real you ten drops and one knotted string later.",
    fact1Text: "Dual-Mode Likert Scale",
    fact2Text: "Dual-Mode Original Art",
    fact3Text: "Instant Story Poster",
    disclaimerTag: "Disclaimer",
    disclaimerText: "Zero scientific basis — purely a kendama community vibe check.",
    modePickerLabel: "Choose Test Length (7-Point MBTI Scale)",
    modeQuickTitle: "Quick Check",
    modeQuickCount: "18 Items",
    modeQuickSub: "~1 min · Fast Read",
    modeFullTitle: "Full Precision",
    modeFullBadge: "Best",
    modeFullCount: "36 Items",
    modeFullSub: "~2.5 min · High Accuracy",
    btnStartQuiz: "Start 36-Item Precision Test",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `Start ${count}-Item Quick Test` : `Start ${count}-Item Precision Test`,
    btnOpenGallery: "Peek All 16 Types",
    liveCounterHTML: (n) => `<strong class="live-count-num">${n}</strong> ${n === "1" ? "test" : "tests"} completed`,
    footerCounterHTML: (n) => `<strong>${n}</strong> KMTI ${n === "1" ? "test" : "tests"} completed`,
    heroBannerAlt: "KMTI Kendama Street Players Hero Banner",
    marqueeHint: "Click any sticker to preview profile",
    factionsHeading: "Four MBTI Factions · Balanced 4×4",
    factionsDescHTML:
      "Mapped across four axes — <strong>Balance / Flow</strong> (Style), <strong>Grind / Chill</strong> (Drive), <strong>Jam / Solo</strong> (Social), and <strong>Spec / Beater</strong> (Gear).",
    factionCountSuffix: "4 Types →",
    quizBack: "← Back",
    quizExit: "Restart",
    quizSecretHint: "Axes hidden · Go with your gut",
    quizKbdHint: "Keys 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `Quick ${count}` : `Full ${count}`),
    likertAgree: "Agree",
    likertNeutral: "Neutral",
    likertDisagree: "Disagree",
    likertPrompt: "Tap the circle that matches you best",
    likertLabels: [
      "Strongly Agree",
      "Agree",
      "Slightly Agree",
      "Neutral / Depends",
      "Slightly Disagree",
      "Disagree",
      "Strongly Disagree",
    ],
    bipolarLabels: (left, center, right) => [
      `Strongly ${left}`,
      `Mostly ${left}`,
      `Slightly ${left}`,
      center,
      `Slightly ${right}`,
      `Mostly ${right}`,
      `Strongly ${right}`,
    ],
    btnUpgradeFull: "🎯 Try 36-Item Precision",
    scenePrefix: (num, scene) => `Scene ${num} · ${scene}`,
    revealTitle: "Weighing your ken, tama & sanity…",
    revealSub: "Measuring clear-coat friction · Checking knee bend · Stamping verdict",
    resultRibbonLeft: "KMTI · KENDAMA PERSONALITY REPORT",
    resultRibbonRight: "16 KENDAMA TYPES",
    artModeAvatar: "Clean Character",
    artModeScene: "Full Scene",
    artModeAvatarShort: "Character",
    artModeSceneShort: "Scene Art",
    artModeAvatarPoster: "Character Edition",
    artModeScenePoster: "Scene Edition",
    resultArtSwitchAria: "Toggle character and scene illustration",
    resultSharedPreview: "Shared Profile",
    resultMatchLabel: (pct) => `${pct}% Match`,
    resultKicker: "Your True Kendama Archetype Is",
    rxTrickLabel: "Signature Trick",
    rxGearLabel: "Signature Setup",
    btnExportPoster: "🖼 Export 9:16 Story Poster (PNG)",
    btnExportPosterLoading: "Rendering HD poster…",
    btnCopyShare: "📋 Copy Caption",
    btnCopyLink: "🔗 Copy Result Link",
    btnRetake: "↻ Retake Test",
    radarTitle: "8-Pole Kendama Radar",
    radarAria: "8-pole kendama skill radar chart",
    radarPoles: [
      "Stalls",
      "Grind",
      "Jam Energy",
      "Gear Nerd",
      "Flips & Air",
      "Chill Zen",
      "3AM Solo",
      "Beater Grit",
    ],
    spectrumTitle: "4-Axis Personality Spectrum",
    note1Index: "01 · Deep Diagnosis",
    note1Title: "Symptom Breakdown",
    note2Index: "02 · Community Roast",
    note2Title: "What the Jam Says About You",
    note3Index: "03 · Anti-Tilt Rx",
    note3Title: "Prescription",
    compatHeading: "Kendama Chemistry · Best Duo & Arch-Nemesis",
    compatPartnerBadge: "Best Duo · Tap to View",
    compatNemesisBadge: "Arch-Nemesis · Tap to View",
    shareHeading: "Ready-to-Post Story / Caption",
    btnCopyShare2: "Copy Caption",
    btnResultGallery: "Browse All 16 Archetypes →",
    galleryTitle: "All 16 Kendama Archetypes",
    galleryLead:
      "Balanced 4×4 roster (4 Purple · 4 Blue · 4 Yellow · 4 Green). Toggle between clean characters and full scenes, or click any card for the full dossier.",
    galleryProgressLabel: "Dex Progress",
    btnGalleryStart: "Take Test to Unlock →",
    filterAll: "All (16)",
    filterPlum: "[LAB] Purple · Spec & Paint",
    filterTeal: "[PRO] Blue · Stall & Order",
    filterAmber: "[JAM] Yellow · Street Flow",
    filterJade: "[ZEN] Green · Chill Wood",
    galleryArtSwitchAria: "Toggle gallery artwork mode",
    dexUnlockedStamp: "Unlocked",
    modalCloseAria: "Close modal",
    modalArtSwitchAria: "Toggle modal artwork mode",
    modalOpenFull: "Open Full Report",
    modalStartTest: "Am I This Type? →",
    posterModalTitle: "Your 9:16 KMTI Poster Is Ready",
    posterModalSub:
      "Switch between Character Edition and Scene Edition anytime — save or long-press to post on IG Stories & TikTok.",
    posterArtSwitchAria: "Toggle poster artwork edition",
    posterPreviewAlt: "KMTI Result Poster Preview",
    btnDownloadPoster: "⬇ Save HD Poster PNG",
    btnPosterCopyText: "📋 Copy Caption Too",
    footerHTML:
      "<strong>KMTI · Kendama Personality Test</strong> ｜ 16 Original Archetypes (4 Purple · 4 Blue · 4 Yellow · 4 Green) ｜ Purely for kendama fun",
    toastCopied: "Copied to clipboard",
    toastCopyFailed: "Copy failed — please copy manually",
    toastShareCopied: "Share caption copied!",
    toastLinkCopied: "Result link copied — send it to the jam!",
    toastPosterError: "Poster generation failed, please retry",
    toastPosterSwitchError: "Failed to switch poster edition, please retry",
    posterHeaderLeft: "KMTI · KENDAMA TYPE REPORT",
    posterHeaderRight: "16 KENDAMA TYPES",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  ${pct}% Match`,
    posterSpectrumHeading: "4-AXIS KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI · KENDAMA TYPE TEST",
    posterFooterRight: "Which Kendama Archetype Are You?",
    quoteWrap: (s) => `“${s}”`,
    factionBadge: (seal, name) => `[${seal}] ${name}`,
    nameCodePair: (name, code) => `${name} (${code})`,
    resultImgAlt: (name, code, isScene) =>
      `${name} (${code}) ${isScene ? "full scene illustration" : "character illustration"}`,
  },
};

export function normalizeLang(raw) {
  if (!raw || typeof raw !== "string") return null;
  const s = raw.trim().toLowerCase();
  if (s === "zh-cn" || s === "zh-hans" || s === "cn" || s === "sc") return "zh-CN";
  if (
    s === "zh-tw" ||
    s === "zh-hk" ||
    s === "zh-mo" ||
    s === "zh-hant" ||
    s === "tw" ||
    s === "hk" ||
    s === "tc"
  ) {
    return "zh-TW";
  }
  if (s === "en" || s.startsWith("en-")) return "en";
  if (s.startsWith("zh")) return "zh-CN";
  return null;
}

export function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get("lang"));
    if (fromQuery) return fromQuery;
  } catch (_) {}

  try {
    const saved = normalizeLang(localStorage.getItem(STORAGE_LANG));
    if (saved) return saved;
  } catch (_) {}

  try {
    const nav = normalizeLang(navigator.language || (navigator.languages && navigator.languages[0]));
    if (nav) return nav;
  } catch (_) {}

  return "zh-CN";
}

export function persistLang(lang) {
  try {
    localStorage.setItem(STORAGE_LANG, lang);
  } catch (_) {}
}

const BUNDLE_CACHE = {};

export function getLocalizedBundle(lang) {
  const safeLang = SUPPORTED_LANGS.includes(lang) ? lang : "zh-CN";
  if (BUNDLE_CACHE[safeLang]) return BUNDLE_CACHE[safeLang];

  const ui = UI_TEXT[safeLang];
  if (safeLang === "zh-CN") {
    const bundle = {
      lang: safeLang,
      ui,
      factions: FACTIONS,
      axes: AXES,
      personalities: PERSONALITIES,
      personalityOrder: PERSONALITY_ORDER,
      milestoneQuips: MILESTONE_QUIPS,
      questions: QUESTIONS,
    };
    BUNDLE_CACHE[safeLang] = bundle;
    return bundle;
  }

  const fOverlay = safeLang === "zh-TW" ? FACTIONS_ZH_TW : FACTIONS_EN;
  const aOverlay = safeLang === "zh-TW" ? AXES_ZH_TW : AXES_EN;
  const pOverlay = safeLang === "zh-TW" ? PERSONALITIES_ZH_TW : PERSONALITIES_EN;
  const qOverlay = safeLang === "zh-TW" ? QUESTIONS_ZH_TW : QUESTIONS_EN;
  const quipOverlay = safeLang === "zh-TW" ? MILESTONE_QUIPS_ZH_TW : MILESTONE_QUIPS_EN;

  const factions = {};
  for (const [fid, base] of Object.entries(FACTIONS)) {
    factions[fid] = { ...base, ...(fOverlay[fid] || {}) };
  }

  const axes = {};
  for (const [aid, base] of Object.entries(AXES)) {
    axes[aid] = { ...base, ...(aOverlay[aid] || {}) };
  }

  const personalities = {};
  for (const [key, base] of Object.entries(PERSONALITIES)) {
    const loc = pOverlay[key] || {};
    personalities[key] = {
      ...base,
      name: loc.name ?? base.name,
      english: loc.english ?? base.english,
      rarity: loc.rarity ?? base.rarity,
      tagline: loc.tagline ?? base.tagline,
      summary: loc.summary ?? base.summary,
      detail: loc.detail ?? base.detail,
      social: loc.social ?? base.social,
      advice: loc.advice ?? base.advice,
      share: loc.share ?? base.share,
      tags: loc.tags ?? base.tags,
      signatureTrick: loc.signatureTrick ?? base.signatureTrick,
      signatureGear: loc.signatureGear ?? base.signatureGear,
      bestPartner: {
        ...base.bestPartner,
        reason: loc.bestPartnerReason ?? base.bestPartner.reason,
      },
      nemesis: {
        ...base.nemesis,
        reason: loc.nemesisReason ?? base.nemesis.reason,
      },
    };
  }

  const questions = QUESTIONS.map((baseQ, idx) => {
    const locQ = qOverlay[idx] || {};
    return {
      ...baseQ,
      scene: locQ.scene ?? baseQ.scene,
      title: locQ.title ?? baseQ.title,
      leftPole: locQ.leftPole ?? baseQ.leftPole,
      centerPole: locQ.centerPole ?? baseQ.centerPole,
      rightPole: locQ.rightPole ?? baseQ.rightPole,
    };
  });

  const bundle = {
    lang: safeLang,
    ui,
    factions,
    axes,
    personalities,
    personalityOrder: PERSONALITY_ORDER,
    milestoneQuips: quipOverlay,
    questions,
  };
  BUNDLE_CACHE[safeLang] = bundle;
  return bundle;
}
