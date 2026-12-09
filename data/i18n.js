/* KMTI 3.0 剑玉型人格测试 — 简体中文 / 繁體中文 / English 多语系中心 */

import { AXES, FACTIONS, MEME_IPS, PERSONALITIES, PERSONALITY_ORDER } from "./personalities.js";
import { MILESTONE_QUIPS, QUESTIONS } from "./questions.js";
import {
  AXES_ZH_TW,
  FACTIONS_ZH_TW,
  MEME_IPS_ZH_TW,
  MILESTONE_QUIPS_ZH_TW,
  PERSONALITIES_ZH_TW,
  QUESTIONS_ZH_TW,
} from "./locales/zh-TW.js";
import {
  AXES_EN,
  FACTIONS_EN,
  MEME_IPS_EN,
  MILESTONE_QUIPS_EN,
  PERSONALITIES_EN,
  QUESTIONS_EN,
} from "./locales/en.js";

export const SUPPORTED_LANGS = ["zh-CN", "zh-TW", "en"];
export const STORAGE_LANG = "kmti_lang_v1";

export const UI_TEXT = {
  "zh-CN": {
    htmlLang: "zh-CN",
    pageTitle: "KMTI 3.0 · 剑玉型人格测试 | 8字母真·剑玉圈 MBTI",
    metaDesc:
      "KMTI 3.0 剑玉型人格测试 — 8字母正交四维体系（E/I · T/F · G/C · P/B），支持 18 题轻量速测与 36 题完整精准量表，16 种正面剑玉人格 +「你可能是」有梗剑玉 IP 匹配与一键 9:16 鉴定海报。",
    brandSub: "剑玉型人格 3.0",
    navHomeAria: "返回首页",
    navGallery: "16 型图鉴",
    soundToggleAria: "切换木头敲击音效",
    soundToggleTitle: "切换剑玉木质音效",
    soundOn: "木声开",
    soundOff: "已静音",
    toastSoundOn: "已开启剑玉木质音效",
    toastSoundOff: "已静音",
    heroSealTop: "剑玉",
    heroSealBottom: "8字母",
    heroEyebrowNote: "8 字母真·剑玉圈 MBTI",
    heroTitleHTML: '剑玉<span class="title-accent">16型</span>人格测试',
    heroLeadHTML:
      "通过 <strong>E/I（团练/独修）· T/F（技术/风格）· G/C（进击/松弛）· P/B（好剑/不挑）</strong> 四维精准定型，再匹配最戳你的有梗剑玉 IP！",
    fact1Text: "动态 44 题库 · 7 档量表",
    fact2Num: "8字母",
    fact2Text: "16 型定型 + 23 高梗 IP",
    fact3Text: "一键 9:16 鉴定海报",
    disclaimerTag: "3.0 动态版",
    disclaimerText: "智能动态追问临界维度：精准四字母定型 + 23 个高梗剑玉 IP 动态匹配。",
    modePickerLabel: "选择测试格式（动态自适应 7 档量表）",
    modeQuickTitle: "轻量动态测",
    modeQuickCount: "18 题",
    modeQuickSub: "约 1 分钟 · 动态聚焦边界",
    modeFullTitle: "完整精准测",
    modeFullBadge: "推荐",
    modeFullCount: "36 题",
    modeFullSub: "约 2.5 分钟 · 44 题库精抽",
    btnStartQuiz: "开始 36 题精准测试",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `开始 ${count} 题轻量速测` : `开始 ${count} 题精准测试`,
    btnOpenGallery: "先偷看 16 型图鉴",
    liveCounterHTML: (n) => `全站已完成 <strong class="live-count-num">${n}</strong> 次测试`,
    liveCounterZeroHTML: () => `全站已完成 <strong class="live-count-num">0</strong> 次测试 · 抢占第 1 份档案`,
    footerCounterHTML: (n) => `全站已完成 <strong>${n}</strong> 次测试`,
    heroBannerAlt: "KMTI 剑玉街头玩家主题海报",
    marqueeHint: "点击任意贴纸偷看四字母人格档案",
    factionsHeading: "四大 MBTI 阵营 · 8 字母 4×4 拆解",
    factionsDescHTML:
      "用 <strong>E/I</strong>（团练/独修）、<strong>T/F</strong>（技术难度/感觉风格）、<strong>G/C</strong>（练习狂魔/佛系松弛）、<strong>P/B</strong>（挑好剑/不挑剑）拼出你的专属 4 字母代号。",
    factionCountSuffix: "4 种人格 →",
    quizBack: "← 上一题",
    quizExit: "退出重来",
    quizSecretHint: "四维已隐藏 · 凭第一直觉点选",
    quizKbdHint: "快捷键 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `动态轻量 ${count} 题` : `动态精准 ${count} 题`),
    quizAdaptiveBadge: "动态追问中",
    quizCalibrationBadge: "终极校准",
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
    revealTitle: "正在解码你的 8 字母剑玉坐标…",
    revealSub: "计算四维精确占比 · 匹配高梗剑玉 IP · 盖章中",
    resultRibbonLeft: "KMTI 3.0 · 剑玉型人格鉴定报告",
    resultRibbonRight: "E/I · T/F · G/C · P/B",
    artModeAvatar: "简洁人物",
    artModeScene: "典藏立绘",
    artModeAvatarShort: "简洁小人",
    artModeSceneShort: "场景立绘",
    artModeAvatarPoster: "简洁小人版",
    artModeScenePoster: "典藏立绘版",
    resultArtSwitchAria: "切换人物图与场景立绘",
    resultSharedPreview: "好友分享档案",
    resultMatchLabel: (pct) => `清晰度 ${pct}%`,
    resultKicker: "你的 4 字母剑玉人格是",
    rxTrickLabel: "代表时刻",
    rxGearLabel: "本命配置",
    btnExportPoster: "🖼 生成高清小红书海报 (PNG)",
    btnExportPosterLoading: "正在绘制高清海报…",
    btnCopyShare: "📋 复制分享文案",
    btnCopyLink: "🔗 复制结果链接",
    btnRetake: "↻ 再测一遍",
    // NEW 3.0: "你可能是…" Meme IP & Borderline Shadow Type
    memeIpEyebrow: "KENDAMA MEME IP MATCH",
    memeIpHeading: "在剑玉圈，你可能是…",
    memeIpSub: "根据你的四维精确百分比，动态为你匹配 2 个最有梗的剑玉圈 IP 化身 · 点选可切换海报主角",
    memeIpPrimaryBadge: "最像你",
    memeIpSecondaryBadge: "也很像",
    memeIpActiveTag: "海报主角 ✓",
    memeIpTapHint: "点击换作主角",
    memeIpMatchPct: (pct) => `相似度 ${pct}%`,
    shareWithIps: (baseShare, ipNames) =>
      baseShare.replace(/#KMTI/, `在剑玉圈我可能是：${ipNames}！#KMTI`),
    shadowBadge: "隐藏副人格",
    shadowText: (axisName, code, name) =>
      `你在「${axisName}」上几乎五五开，状态切换时也很有 ${code} · ${name} 的影子 →`,
    radarTitle: "八维剑玉能力雷达",
    radarAria: "八维剑玉能力雷达图",
    radarPoles: [
      "团练能量",
      "技术难度",
      "练习狂魔",
      "好剑品鉴",
      "安静独修",
      "风格感觉",
      "松弛解压",
      "不挑实战",
    ],
    spectrumTitle: "四维人格倾向光谱",
    note1Index: "01 · 深度画像",
    note1Title: "真实剑玉状态",
    note2Index: "02 · 剑玉圈眼中的你",
    note2Title: "大家怎么评价你",
    note3Index: "03 · 专属进化建议",
    note3Title: "进阶小贴士",
    compatHeading: "剑玉圈羁绊 · 最佳拍档与天敌死对头",
    compatPartnerBadge: "最佳拍档 · 点此查看",
    compatNemesisBadge: "天敌死对头 · 点此查看",
    shareHeading: "一键发圈 / 小红书文案",
    btnCopyShare2: "复制这段文案",
    btnResultGallery: "浏览全部 16 型人格图鉴 →",
    galleryTitle: "剑玉 16 型人格 & 23 IP 图鉴",
    galleryLead:
      "按 TG 破境紫 · FG 美学蓝 · TC 大招黄 · FC 心流绿均衡收录 16 型四字母人格，并完整收录 23 个高梗剑玉圈 IP（支持简洁小人/场景立绘切换）。",
    galleryTabTypes: "16 型四字母人格",
    galleryTabIps: "23 个高梗剑玉 IP",
    galleryIpTag: "高梗 IP",
    galleryProgressLabel: "我的图鉴解锁进度",
    btnGalleryStart: "去测一发解锁新人格 →",
    filterAll: "全部 (16)",
    filterPlum: "「破」TG 紫 · 技术×进击",
    filterTeal: "「韵」FG 蓝 · 风格×进击",
    filterAmber: "「炸」TC 黄 · 技术×松弛",
    filterJade: "「悦」FC 绿 · 风格×松弛",
    galleryArtSwitchAria: "切换图鉴展示模式",
    dexUnlockedStamp: "已测出",
    modalCloseAria: "关闭弹窗",
    modalArtSwitchAria: "切换弹窗图片模式",
    modalOpenFull: "查看完整报告页",
    modalStartTest: "测测我是不是这个 →",
    posterModalTitle: "你的专属 9:16 鉴定海报已生成",
    posterModalSub:
      "含 4 字母解码、四维光谱与「你可能是」有梗 IP，支持切换简洁小人/典藏立绘，长按保存发小红书或朋友圈。",
    posterArtSwitchAria: "切换海报配图版本",
    posterPreviewAlt: "KMTI 鉴定海报预览",
    btnDownloadPoster: "⬇ 保存高清海报 PNG",
    btnPosterCopyText: "📋 顺便复制小红书文案",
    footerHTML:
      "<strong>KMTI 3.0 · 剑玉型人格测试</strong> ｜ 8字母四维体系（E/I · T/F · G/C · P/B）｜ 零科学依据，纯属啃大嘛er 娱乐",
    toastCopied: "已复制到剪贴板",
    toastCopyFailed: "复制失败，请长按手动复制",
    toastShareCopied: "已复制小红书 / 朋友圈分享文案！",
    toastLinkCopied: "已复制结果专属链接，快发给啃大嘛er 围观！",
    toastPosterError: "海报生成遇到问题，请重试",
    toastPosterSwitchError: "海报切换失败，请重试",
    posterHeaderLeft: "KMTI 3.0 · 剑玉型人格鉴定报告",
    posterHeaderRight: "E/I · T/F · G/C · P/B",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  清晰度 ${pct}%`,
    posterMemePrefix: "在剑玉圈你可能是",
    posterSpectrumHeading: "四维剑玉人格倾向 · KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI 3.0 · 剑玉型人格测试",
    posterFooterRight: "测测你的 4 字母剑玉人格与专属 IP",
    quoteWrap: (s) => `“${s}”`,
    factionBadge: (seal, name) => `「${seal}」 ${name}`,
    nameCodePair: (name, code) => `${code} · ${name}`,
    resultImgAlt: (name, code, isScene) =>
      `${code} ${name}${isScene ? "典藏场景立绘" : "MBTI 简洁人物图"}`,
  },

  "zh-TW": {
    htmlLang: "zh-Hant",
    pageTitle: "KMTI 3.0 · 劍玉型人格測試 | 8字母真·劍玉圈 MBTI",
    metaDesc:
      "KMTI 3.0 劍玉型人格測試 — 8字母正交四維體系（E/I · T/F · G/C · P/B），支援 18 題輕量速測與 36 題完整精準量表，16 種正面劍玉人格 +「你可能是」有梗劍玉 IP 匹配與一鍵 9:16 海報。",
    brandSub: "劍玉型人格 3.0",
    navHomeAria: "返回首頁",
    navGallery: "16 型圖鑑",
    soundToggleAria: "切換木頭敲擊音效",
    soundToggleTitle: "切換劍玉木質音效",
    soundOn: "木聲開",
    soundOff: "已靜音",
    toastSoundOn: "已開啟劍玉木質音效",
    toastSoundOff: "已靜音",
    heroSealTop: "劍玉",
    heroSealBottom: "8字母",
    heroEyebrowNote: "8 字母真·劍玉圈 MBTI",
    heroTitleHTML: '劍玉<span class="title-accent">16型</span>人格測試',
    heroLeadHTML:
      "透過 <strong>E/I（團練/獨修）· T/F（技術/風格）· G/C（進擊/鬆弛）· P/B（好劍/不挑）</strong> 四維精準定型，再匹配最戳你的有梗劍玉 IP！",
    fact1Text: "動態 44 題庫 · 7 檔量表",
    fact2Num: "8字母",
    fact2Text: "16 型定型 + 23 高梗 IP",
    fact3Text: "一鍵 9:16 IG 限動海報",
    disclaimerTag: "3.0 動態版",
    disclaimerText: "智慧動態追問臨界維度：精準四字母定型 + 23 個高梗劍玉 IP 動態匹配。",
    modePickerLabel: "選擇測試格式（動態自適應 7 檔量表）",
    modeQuickTitle: "輕量動態測",
    modeQuickCount: "18 題",
    modeQuickSub: "約 1 分鐘 · 動態聚焦邊界",
    modeFullTitle: "完整精準測",
    modeFullBadge: "推薦",
    modeFullCount: "36 題",
    modeFullSub: "約 2.5 分鐘 · 44 題庫精抽",
    btnStartQuiz: "開始 36 題精準測試",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `開始 ${count} 題輕量速測` : `開始 ${count} 題精準測試`,
    btnOpenGallery: "先偷看 16 型圖鑑",
    liveCounterHTML: (n) => `全站已完成 <strong class="live-count-num">${n}</strong> 次測試`,
    liveCounterZeroHTML: () => `全站已完成 <strong class="live-count-num">0</strong> 次測試 · 搶佔第 1 份檔案`,
    footerCounterHTML: (n) => `全站已完成 <strong>${n}</strong> 次測試`,
    heroBannerAlt: "KMTI 劍玉街頭玩家主題海報",
    marqueeHint: "點擊任意貼紙偷看四字母人格檔案",
    factionsHeading: "四大 MBTI 陣營 · 8 字母 4×4 拆解",
    factionsDescHTML:
      "用 <strong>E/I</strong>（團練/獨修）、<strong>T/F</strong>（技術難度/感覺風格）、<strong>G/C</strong>（練習狂魔/佛系鬆弛）、<strong>P/B</strong>（挑好劍/不挑劍）拼出你的專屬 4 字母代號。",
    factionCountSuffix: "4 種人格 →",
    quizBack: "← 上一題",
    quizExit: "退出重來",
    quizSecretHint: "四維已隱藏 · 憑第一直覺點選",
    quizKbdHint: "快捷鍵 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `動態輕量 ${count} 題` : `動態精準 ${count} 題`),
    quizAdaptiveBadge: "動態追問中",
    quizCalibrationBadge: "終極校準",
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
    revealTitle: "正在解碼你的 8 字母劍玉座標…",
    revealSub: "計算四維精確佔比 · 匹配高梗劍玉 IP · 蓋章中",
    resultRibbonLeft: "KMTI 3.0 · 劍玉型人格鑑定報告",
    resultRibbonRight: "E/I · T/F · G/C · P/B",
    artModeAvatar: "簡潔人物",
    artModeScene: "典藏立繪",
    artModeAvatarShort: "簡潔小人",
    artModeSceneShort: "場景立繪",
    artModeAvatarPoster: "簡潔小人版",
    artModeScenePoster: "典藏立繪版",
    resultArtSwitchAria: "切換人物圖與場景立繪",
    resultSharedPreview: "好友分享檔案",
    resultMatchLabel: (pct) => `清晰度 ${pct}%`,
    resultKicker: "你的 4 字母劍玉人格是",
    rxTrickLabel: "代表時刻",
    rxGearLabel: "本命配置",
    btnExportPoster: "🖼 生成高清 IG / 限動海報 (PNG)",
    btnExportPosterLoading: "正在繪製高清海報…",
    btnCopyShare: "📋 複製分享文案",
    btnCopyLink: "🔗 複製結果連結",
    btnRetake: "↻ 再測一遍",
    memeIpEyebrow: "KENDAMA MEME IP MATCH",
    memeIpHeading: "在劍玉圈，你可能是…",
    memeIpSub: "根據你的四維精確百分比，動態為你匹配 2 個最有梗的劍玉圈 IP 化身 · 點選可切換海報主角",
    memeIpPrimaryBadge: "最像你",
    memeIpSecondaryBadge: "也很像",
    memeIpActiveTag: "海報主角 ✓",
    memeIpTapHint: "點擊換作主角",
    memeIpMatchPct: (pct) => `相似度 ${pct}%`,
    shareWithIps: (baseShare, ipNames) =>
      baseShare.replace(/#KMTI/, `在劍玉圈我可能是：${ipNames}！#KMTI`),
    shadowBadge: "隱藏副人格",
    shadowText: (axisName, code, name) =>
      `你在「${axisName}」上幾乎五五開，狀態切換時也很有 ${code} · ${name} 的影子 →`,
    radarTitle: "八維劍玉能力雷達",
    radarAria: "八維劍玉能力雷達圖",
    radarPoles: [
      "團練能量",
      "技術難度",
      "練習狂魔",
      "好劍品鑑",
      "安靜獨修",
      "風格感覺",
      "鬆弛舒壓",
      "不挑實戰",
    ],
    spectrumTitle: "四維人格傾向光譜",
    note1Index: "01 · 深度畫像",
    note1Title: "真實劍玉狀態",
    note2Index: "02 · 劍玉圈眼中的你",
    note2Title: "大家怎麼評價你",
    note3Index: "03 · 專屬進化建議",
    note3Title: "進階小貼士",
    compatHeading: "劍玉圈羈絆 · 最佳拍檔與天敵死對頭",
    compatPartnerBadge: "最佳拍檔 · 點此查看",
    compatNemesisBadge: "天敵死對頭 · 點此查看",
    shareHeading: "一鍵發 IG / Threads 文案",
    btnCopyShare2: "複製這段文案",
    btnResultGallery: "瀏覽全部 16 型人格圖鑑 →",
    galleryTitle: "劍玉 16 型人格 & 23 IP 圖鑑",
    galleryLead:
      "按 TG 破境紫 · FG 美學藍 · TC 大招黃 · FC 心流綠均衡收錄 16 型四字母人格，並完整收錄 23 個高梗劍玉圈 IP（支援簡潔小人/場景立繪切換）。",
    galleryTabTypes: "16 型四字母人格",
    galleryTabIps: "23 個高梗劍玉 IP",
    galleryIpTag: "高梗 IP",
    galleryProgressLabel: "我的圖鑑解鎖進度",
    btnGalleryStart: "去測一發解鎖新人格 →",
    filterAll: "全部 (16)",
    filterPlum: "「破」TG 紫 · 技術×進擊",
    filterTeal: "「韻」FG 藍 · 風格×進擊",
    filterAmber: "「炸」TC 黃 · 技術×鬆弛",
    filterJade: "「悅」FC 綠 · 風格×鬆弛",
    galleryArtSwitchAria: "切換圖鑑展示模式",
    dexUnlockedStamp: "已測出",
    modalCloseAria: "關閉視窗",
    modalArtSwitchAria: "切換視窗圖片模式",
    modalOpenFull: "查看完整報告頁",
    modalStartTest: "測測我是不是這個 →",
    posterModalTitle: "你的專屬 9:16 鑑定海報已生成",
    posterModalSub:
      "含 4 字母解碼、四維光譜與「你可能是」有梗 IP，支援切換簡潔小人/典藏立繪，長按儲存發 IG 限動或 Threads。",
    posterArtSwitchAria: "切換海報配圖版本",
    posterPreviewAlt: "KMTI 鑑定海報預覽",
    btnDownloadPoster: "⬇ 儲存高清海報 PNG",
    btnPosterCopyText: "📋 順便複製分享文案",
    footerHTML:
      "<strong>KMTI 3.0 · 劍玉型人格測試</strong> ｜ 8字母四維體系（E/I · T/F · G/C · P/B）｜ 零科學依據，純屬啃大嘛er 娛樂",
    toastCopied: "已複製到剪貼簿",
    toastCopyFailed: "複製失敗，請長按手動複製",
    toastShareCopied: "已複製 IG / Threads 分享文案！",
    toastLinkCopied: "已複製結果專屬連結，快傳給啃大嘛er 圍觀！",
    toastPosterError: "海報生成遇到問題，請重試",
    toastPosterSwitchError: "海報切換失敗，請重試",
    posterHeaderLeft: "KMTI 3.0 · 劍玉型人格鑑定報告",
    posterHeaderRight: "E/I · T/F · G/C · P/B",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  清晰度 ${pct}%`,
    posterMemePrefix: "在劍玉圈你可能是",
    posterSpectrumHeading: "四維劍玉人格傾向 · KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI 3.0 · 劍玉型人格測試",
    posterFooterRight: "測測你的 4 字母劍玉人格與專屬 IP",
    quoteWrap: (s) => `「${s}」`,
    factionBadge: (seal, name) => `「${seal}」 ${name}`,
    nameCodePair: (name, code) => `${code} · ${name}`,
    resultImgAlt: (name, code, isScene) =>
      `${code} ${name}${isScene ? "典藏場景立繪" : "MBTI 簡潔人物圖"}`,
  },

  en: {
    htmlLang: "en",
    pageTitle: "KMTI 3.0 · Kendama MBTI Test | 8-Letter Archetypes & Meme IPs",
    metaDesc:
      "KMTI 3.0 Kendama Personality Test — 8-letter MBTI system (E/I · T/F · G/C · P/B), Quick 18 & Full 36 Likert scale, 16 archetypes + personalized kendama meme IP matches & 9:16 story poster.",
    brandSub: "Kendama MBTI 3.0",
    navHomeAria: "Back to home",
    navGallery: "16 Types",
    soundToggleAria: "Toggle wooden click audio",
    soundToggleTitle: "Toggle kendama wood sound",
    soundOn: "Wood SFX",
    soundOff: "Muted",
    toastSoundOn: "Wooden click audio ON",
    toastSoundOff: "Audio muted",
    heroSealTop: "KMTI",
    heroSealBottom: "3.0",
    heroEyebrowNote: "8-Letter True Kendama MBTI",
    heroTitleHTML: 'Kendama <span class="title-accent">16-Type</span> Test',
    heroLeadHTML:
      "Decoded across <strong>E/I (Jam/Solo) · T/F (Tech/Flow) · G/C (Grind/Chill) · P/B (Pro-Spec/Any-Ken)</strong> — plus dynamic kendama meme IP matches!",
    fact1Text: "Adaptive 44-Item Bank",
    fact2Num: "8-Letter",
    fact2Text: "16 Types + 23 Meme IPs",
    fact3Text: "Instant 9:16 Story Poster",
    disclaimerTag: "3.0 Adaptive",
    disclaimerText: "Dynamically drills your closest axes — 4-letter type + 23 iconic kendama meme IPs.",
    modePickerLabel: "Choose Adaptive Test Length (7-Point Scale)",
    modeQuickTitle: "Adaptive Quick",
    modeQuickCount: "18 Items",
    modeQuickSub: "~1 min · Dynamic Focus",
    modeFullTitle: "Full Precision",
    modeFullBadge: "Best",
    modeFullCount: "36 Items",
    modeFullSub: "~2.5 min · 44-Item Pool",
    btnStartQuiz: "Start 36-Item Precision Test",
    btnStartQuizMode: (mode, count) =>
      mode === "quick" ? `Start ${count}-Item Quick Test` : `Start ${count}-Item Precision Test`,
    btnOpenGallery: "Peek All 16 Types",
    liveCounterHTML: (n) => `<strong class="live-count-num">${n}</strong> tests completed`,
    liveCounterZeroHTML: () => `<strong class="live-count-num">0</strong> tests completed — be the first!`,
    footerCounterHTML: (n) => `<strong>${n}</strong> tests completed worldwide`,
    heroBannerAlt: "KMTI Kendama Street Players Hero Banner",
    marqueeHint: "Click any sticker to preview 4-letter profile",
    factionsHeading: "Four MBTI Factions · 8-Letter 4×4 Matrix",
    factionsDescHTML:
      "Mapped cleanly across <strong>E/I</strong> (Jam/Solo), <strong>T/F</strong> (Tech/Flow), <strong>G/C</strong> (Grind/Chill), and <strong>P/B</strong> (Pro-Spec/Any-Ken).",
    factionCountSuffix: "4 Types →",
    quizBack: "← Back",
    quizExit: "Restart",
    quizSecretHint: "Axes hidden · Go with your gut",
    quizKbdHint: "Keys 1-7",
    quizModeBadge: (mode, count) => (mode === "quick" ? `Adaptive ${count}` : `Full ${count}`),
    quizAdaptiveBadge: "Adaptive Focus",
    quizCalibrationBadge: "Final Calibration",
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
    revealTitle: "Decoding your 8-letter kendama type…",
    revealSub: "Computing 4-axis percentages · Matching kendama IPs · Stamping verdict",
    resultRibbonLeft: "KMTI 3.0 · KENDAMA PERSONALITY REPORT",
    resultRibbonRight: "E/I · T/F · G/C · P/B",
    artModeAvatar: "Clean Character",
    artModeScene: "Full Scene",
    artModeAvatarShort: "Character",
    artModeSceneShort: "Scene Art",
    artModeAvatarPoster: "Character Edition",
    artModeScenePoster: "Scene Edition",
    resultArtSwitchAria: "Toggle character and scene illustration",
    resultSharedPreview: "Shared Profile",
    resultMatchLabel: (pct) => `${pct}% Clarity`,
    resultKicker: "Your 4-Letter Kendama Type Is",
    rxTrickLabel: "Signature Moment",
    rxGearLabel: "Signature Setup",
    btnExportPoster: "🖼 Export 9:16 Story Poster (PNG)",
    btnExportPosterLoading: "Rendering HD poster…",
    btnCopyShare: "📋 Copy Caption",
    btnCopyLink: "🔗 Copy Result Link",
    btnRetake: "↻ Retake Test",
    memeIpEyebrow: "KENDAMA MEME IP MATCH",
    memeIpHeading: "In the Kendama Scene, You Might Be…",
    memeIpSub: "Matched from your exact 4-axis scores to 2 iconic kendama IPs · Tap to switch poster star",
    memeIpPrimaryBadge: "Closest Match",
    memeIpSecondaryBadge: "Also Very You",
    memeIpActiveTag: "Poster Star ✓",
    memeIpTapHint: "Tap to feature",
    memeIpMatchPct: (pct) => `${pct}% Match`,
    shareWithIps: (baseShare, ipNames) =>
      baseShare.replace(/#KMTI/, `My Kendama IPs: ${ipNames}! #KMTI`),
    shadowBadge: "Borderline Twin",
    shadowText: (axisName, code, name) =>
      `You're nearly 50/50 on ${axisName} — when your mood shifts, you also channel ${code} · ${name} →`,
    radarTitle: "8-Pole Kendama Radar",
    radarAria: "8-pole kendama skill radar chart",
    radarPoles: [
      "Jam Energy",
      "Hard Tech",
      "Hard Grind",
      "Pro-Spec",
      "Solo Flow",
      "Pure Flow",
      "Chill Vibe",
      "Any-Ken",
    ],
    spectrumTitle: "4-Axis Personality Spectrum",
    note1Index: "01 · Deep Profile",
    note1Title: "How You Really Play",
    note2Index: "02 · Community Vibe",
    note2Title: "How the Scene Sees You",
    note3Index: "03 · Level-Up Note",
    note3Title: "Next-Level Tip",
    compatHeading: "Kendama Chemistry · Best Duo & Arch-Nemesis",
    compatPartnerBadge: "Best Duo · Tap to View",
    compatNemesisBadge: "Arch-Nemesis · Tap to View",
    shareHeading: "Ready-to-Post Story / Caption",
    btnCopyShare2: "Copy Caption",
    btnResultGallery: "Browse All 16 Archetypes →",
    galleryTitle: "16 Types & 23 Meme IPs",
    galleryLead:
      "Browse all 16 four-letter archetypes across 4 factions plus all 23 iconic kendama meme IPs. Toggle clean characters or full scenes anytime.",
    galleryTabTypes: "16 Four-Letter Types",
    galleryTabIps: "23 Kendama Meme IPs",
    galleryIpTag: "Meme IP",
    galleryProgressLabel: "Dex Progress",
    btnGalleryStart: "Take Test to Unlock →",
    filterAll: "All (16)",
    filterPlum: "[TG] Purple · Tech × Grind",
    filterTeal: "[FG] Blue · Flow × Grind",
    filterAmber: "[TC] Yellow · Tech × Chill",
    filterJade: "[FC] Green · Flow × Chill",
    galleryArtSwitchAria: "Toggle gallery artwork mode",
    dexUnlockedStamp: "Unlocked",
    modalCloseAria: "Close modal",
    modalArtSwitchAria: "Toggle modal artwork mode",
    modalOpenFull: "Open Full Report",
    modalStartTest: "Am I This Type? →",
    posterModalTitle: "Your 9:16 KMTI 3.0 Poster Is Ready",
    posterModalSub:
      "Includes your 4-letter code, 4-axis spectrum & 'You Might Be' meme IPs — save or long-press for IG Stories & TikTok.",
    posterArtSwitchAria: "Toggle poster artwork edition",
    posterPreviewAlt: "KMTI Result Poster Preview",
    btnDownloadPoster: "⬇ Save HD Poster PNG",
    btnPosterCopyText: "📋 Copy Caption Too",
    footerHTML:
      "<strong>KMTI 3.0 · Kendama MBTI Test</strong> ｜ 8-Letter System (E/I · T/F · G/C · P/B) ｜ Purely for kendama fun",
    toastCopied: "Copied to clipboard",
    toastCopyFailed: "Copy failed — please copy manually",
    toastShareCopied: "Share caption copied!",
    toastLinkCopied: "Result link copied — send it to the jam!",
    toastPosterError: "Poster generation failed, please retry",
    toastPosterSwitchError: "Failed to switch poster edition, please retry",
    posterHeaderLeft: "KMTI 3.0 · KENDAMA TYPE REPORT",
    posterHeaderRight: "E/I · T/F · G/C · P/B",
    posterMatchPrefix: (rarity, pct) => `${rarity}  ·  ${pct}% Clarity`,
    posterMemePrefix: "You Might Also Be",
    posterSpectrumHeading: "4-AXIS KENDAMA SPECTRUM",
    posterFooterLeft: "KMTI 3.0 · KENDAMA MBTI TEST",
    posterFooterRight: "Find Your 4-Letter Code & Kendama IPs",
    quoteWrap: (s) => `“${s}”`,
    factionBadge: (seal, name) => `[${seal}] ${name}`,
    nameCodePair: (name, code) => `${code} · ${name}`,
    resultImgAlt: (name, code, isScene) =>
      `${code} ${name} ${isScene ? "full scene illustration" : "character illustration"}`,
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
  return null;
}

export function detectInitialLang() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = normalizeLang(params.get("lang"));
    if (fromUrl) return fromUrl;
  } catch (_) {}

  try {
    const fromStorage = normalizeLang(localStorage.getItem(STORAGE_LANG));
    if (fromStorage) return fromStorage;
  } catch (_) {}

  try {
    const nav = normalizeLang(navigator.language || "");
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
      memeIps: MEME_IPS,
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
  const mOverlay = safeLang === "zh-TW" ? MEME_IPS_ZH_TW : MEME_IPS_EN;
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

  const memeIps = MEME_IPS.map((ip) => {
    const loc = mOverlay[ip.id] || {};
    return {
      ...ip,
      name: loc.name ?? ip.name,
      quip: loc.quip ?? ip.quip,
    };
  });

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
    memeIps,
    personalityOrder: PERSONALITY_ORDER,
    milestoneQuips: quipOverlay || MILESTONE_QUIPS,
    questions,
  };
  BUNDLE_CACHE[safeLang] = bundle;
  return bundle;
}
