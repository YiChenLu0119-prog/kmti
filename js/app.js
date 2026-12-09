/* KMTI 剑玉型人格测试 — 主交互引擎（支持 简体中文 / 繁體中文 / English） */

import {
  LEGACY_SLUG_MAP,
  MEME_IPS,
  PERSONALITIES,
  PERSONALITY_ORDER,
} from "../data/personalities.js";
import {
  LIKERT_VALUES,
  QUESTIONS,
  QUIZ_MODES,
  buildInitialSeedIds,
  pickNextAdaptiveQuestionId,
} from "../data/questions.js";
import {
  SUPPORTED_LANGS,
  detectInitialLang,
  getLocalizedBundle,
  persistLang,
} from "../data/i18n.js";
import { soundFX } from "./sound.js";
import { generatePosterDataUrl } from "./poster.js";

const STORAGE_UNLOCKED = "kmti_unlocked_v3";
const AXIS_IDS = ["social", "trick", "grind", "gear"];
const AXIS_LEFT_LETTER = { social: "E", trick: "T", grind: "G", gear: "P" };
const AXIS_RIGHT_LETTER = { social: "I", trick: "F", grind: "C", gear: "B" };
const LIKERT_SIZES = [3, 2, 1, 0, 1, 2, 3];
const LIKERT_SIDES = [
  "side-agree",
  "side-agree",
  "side-agree",
  "side-neutral",
  "side-disagree",
  "side-disagree",
  "side-disagree",
];

const UMAMI_COUNTER_CONFIG = {
  apiBase: "https://cloud.umami.is/analytics/us/api",
  shareSlug: "eimxx3vxkihgOEJ9",
  launchTimestamp: Date.UTC(2026, 11, 1), // 2026-12-01 UTC
};

function trackEvent(eventName, payload = {}) {
  try {
    if (typeof window !== "undefined" && window.umami && typeof window.umami.track === "function") {
      window.umami.track(eventName, payload);
    }
  } catch (_) {}
}

const state = {
  lang: detectInitialLang(),
  view: "home", // home | quiz | revealing | result | gallery
  quizMode: "full", // quick (18) | full (36)
  currentIndex: 0,
  quizQuestionIds: [], // dynamically adapted sequence of question IDs for current run
  answersById: {}, // { [questionId]: likertValue (+3..-3) }
  activeResult: null, // { key, scores, matchPct, quizMode, questionCount, isSharedPreview, matchedIps, activeIpId, shadowInfo }
  openCharModalKey: null,
  openIpModalId: null,
  galleryTab: "ips", // ips (22 illustrated characters) | types (16 pure four-letter codes)
  galleryFilter: "all",
  resultArtMode: "avatar", // avatar | scene
  galleryArtMode: "avatar", // avatar | scene
  posterArtMode: "avatar", // avatar | scene
  unlocked: loadUnlocked(),
  testerCount: null,
  advancing: false,
};

function B() {
  return getLocalizedBundle(state.lang);
}

function shuffleIndices(length) {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ==================== DOM REFERENCES ==================== */
const els = {
  metaDescription: document.getElementById("meta-description"),
  views: {
    home: document.getElementById("view-home"),
    quiz: document.getElementById("view-quiz"),
    revealing: document.getElementById("view-revealing"),
    result: document.getElementById("view-result"),
    gallery: document.getElementById("view-gallery"),
  },
  navHome: document.getElementById("nav-home"),
  langSwitch: document.getElementById("lang-switch"),
  navGallery: document.getElementById("nav-gallery"),
  navUnlockCount: document.getElementById("nav-unlock-count"),
  toggleSound: document.getElementById("toggle-sound"),
  soundIcon: document.getElementById("sound-icon"),
  soundLabel: document.getElementById("sound-label"),

  // Home
  quizModePicker: document.getElementById("quiz-mode-picker"),
  btnStartQuiz: document.getElementById("btn-start-quiz"),
  btnStartQuizLabel: document.getElementById("btn-start-quiz-label"),
  btnOpenGallery: document.getElementById("btn-open-gallery"),
  heroLiveCounter: document.getElementById("hero-live-counter"),
  heroLiveCounterText: document.getElementById("hero-live-counter-text"),
  heroBannerImg: document.getElementById("hero-banner-img"),
  heroFloatingTags: document.getElementById("hero-floating-tags"),
  heroMarquee: document.getElementById("hero-marquee"),
  homeFactionGrid: document.getElementById("home-faction-grid"),

  // Quiz
  btnQuizBack: document.getElementById("btn-quiz-back"),
  btnQuizExit: document.getElementById("btn-quiz-exit"),
  quizStepNum: document.getElementById("quiz-step-num"),
  quizStepTotal: document.getElementById("quiz-step-total"),
  quizModeTag: document.getElementById("quiz-mode-tag"),
  quizAdaptivePill: document.getElementById("quiz-adaptive-pill"),
  quizProgressFill: document.getElementById("quiz-progress-fill"),
  quizProgressTama: document.getElementById("quiz-progress-tama"),
  quizQuip: document.getElementById("quiz-quip"),
  questionCard: document.getElementById("question-card"),
  questionScene: document.getElementById("question-scene"),
  questionTitle: document.getElementById("question-title"),
  questionOptions: document.getElementById("question-options"),

  // Result
  resultShell: document.getElementById("result-shell"),
  resultHeroCard: document.getElementById("result-hero-card"),
  resultRibbonBadge: document.getElementById("result-ribbon-badge"),
  resultDiecutFrame: document.getElementById("result-diecut-frame"),
  resultImage: document.getElementById("result-image"),
  resultArtSwitch: document.getElementById("result-art-switch"),
  resultHanko: document.getElementById("result-hanko"),
  resultCode: document.getElementById("result-code"),
  resultFactionPill: document.getElementById("result-faction-pill"),
  resultRarity: document.getElementById("result-rarity"),
  resultMatch: document.getElementById("result-match"),
  resultBigCode: document.getElementById("result-big-code"),
  resultName: document.getElementById("result-name"),
  resultEnglish: document.getElementById("result-english"),
  resultLetterBar: document.getElementById("result-letter-bar"),
  resultShadowBanner: document.getElementById("result-shadow-banner"),
  resultMemeIpSection: document.getElementById("result-meme-ip-section"),
  resultMemeIpGrid: document.getElementById("result-meme-ip-grid"),
  resultTags: document.getElementById("result-tags"),
  resultTagline: document.getElementById("result-tagline"),
  resultSummary: document.getElementById("result-summary"),
  resultTrick: document.getElementById("result-trick"),
  resultGear: document.getElementById("result-gear"),
  resultRadarWrap: document.getElementById("result-radar-wrap"),
  resultAxisBars: document.getElementById("result-axis-bars"),
  resultDetail: document.getElementById("result-detail"),
  resultSocial: document.getElementById("result-social"),
  resultAdvice: document.getElementById("result-advice"),
  resultCompatGrid: document.getElementById("result-compat-grid"),
  resultShareText: document.getElementById("result-share-text"),

  btnExportPoster: document.getElementById("btn-export-poster"),
  btnCopyShare: document.getElementById("btn-copy-share"),
  btnCopyShare2: document.getElementById("btn-copy-share-2"),
  btnCopyLink: document.getElementById("btn-copy-link"),
  btnUpgradeFull: document.getElementById("btn-upgrade-full"),
  btnRetake: document.getElementById("btn-retake"),
  btnResultGallery: document.getElementById("btn-result-gallery"),

  // Gallery
  galleryUnlockText: document.getElementById("gallery-unlock-text"),
  btnGalleryStart: document.getElementById("btn-gallery-start"),
  galleryModeTabs: document.getElementById("gallery-mode-tabs"),
  galleryFilters: document.getElementById("gallery-filters"),
  galleryArtSwitch: document.getElementById("gallery-art-switch"),
  galleryGrid: document.getElementById("gallery-grid"),

  // Modals & Toast
  charModal: document.getElementById("char-modal"),
  modalCharClose: document.getElementById("modal-char-close"),
  modalCharBody: document.getElementById("modal-char-body"),
  posterModal: document.getElementById("poster-modal"),
  modalPosterClose: document.getElementById("modal-poster-close"),
  posterArtSwitch: document.getElementById("poster-art-switch"),
  posterPreviewImg: document.getElementById("poster-preview-img"),
  btnDownloadPoster: document.getElementById("btn-download-poster"),
  btnPosterCopyText: document.getElementById("btn-poster-copy-text"),
  footerLiveCounter: document.getElementById("footer-live-counter"),
  footerLiveCounterText: document.getElementById("footer-live-counter-text"),
  toast: document.getElementById("toast"),
};

/* ==================== STORAGE & URL HELPERS ==================== */
function loadUnlocked() {
  try {
    const raw = localStorage.getItem(STORAGE_UNLOCKED);
    const arr = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((k) => Object.prototype.hasOwnProperty.call(PERSONALITIES, k)));
  } catch (_) {
    return new Set();
  }
}

function saveUnlock(key) {
  if (!Object.prototype.hasOwnProperty.call(PERSONALITIES, key)) return;
  state.unlocked.add(key);
  try {
    localStorage.setItem(STORAGE_UNLOCKED, JSON.stringify([...state.unlocked]));
  } catch (_) {}
  updateUnlockCounters();
}

function updateUnlockCounters() {
  const count = state.unlocked.size;
  const total = PERSONALITY_ORDER.length;
  els.navUnlockCount.textContent = `${count}/${total}`;
  els.galleryUnlockText.textContent = `${count} / ${total}`;
}

/* ==================== LIVE GLOBAL KENDAMAER COUNTER ==================== */
function formatTesterCount(n) {
  try {
    const locale = state.lang === "en" ? "en-US" : state.lang;
    return new Intl.NumberFormat(locale).format(n);
  } catch (_) {
    return String(n);
  }
}

function renderLiveTesterCounters() {
  const { ui } = B();
  const count = state.testerCount;
  const valid = typeof count === "number" && Number.isFinite(count) && count >= 0;

  if (els.heroLiveCounter && els.heroLiveCounterText) {
    if (valid) {
      const formatted = formatTesterCount(count);
      els.heroLiveCounterText.innerHTML = ui.liveCounterHTML(formatted);
      els.heroLiveCounter.classList.remove("hidden");
    } else {
      els.heroLiveCounter.classList.add("hidden");
    }
  }

  if (els.footerLiveCounter && els.footerLiveCounterText) {
    if (valid) {
      const formatted = formatTesterCount(count);
      els.footerLiveCounterText.innerHTML = ui.footerCounterHTML(formatted);
      els.footerLiveCounter.classList.remove("hidden");
    } else {
      els.footerLiveCounter.classList.add("hidden");
    }
  }
}

async function fetchGlobalTesterCount() {
  const { apiBase, shareSlug, launchTimestamp } = UMAMI_COUNTER_CONFIG;
  if (!shareSlug) return null;

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), 8000) : null;
  try {
    const shareRes = await fetch(`${apiBase}/share/${encodeURIComponent(shareSlug)}`, {
      headers: { Accept: "application/json" },
      signal: controller?.signal,
    });
    if (!shareRes.ok) return null;
    const shareData = await shareRes.json();
    const { websiteId, token } = shareData || {};
    if (!websiteId || !token) return null;

    const endAt = Date.now();
    const metricsUrl =
      `${apiBase}/websites/${encodeURIComponent(websiteId)}/metrics` +
      `?type=event&startAt=${launchTimestamp}&endAt=${endAt}`;
    const metricsRes = await fetch(metricsUrl, {
      headers: {
        Accept: "application/json",
        "x-umami-share-token": token,
        "x-umami-share-context": "1",
      },
      signal: controller?.signal,
    });
    if (!metricsRes.ok) return null;
    const rows = await metricsRes.json();
    if (!Array.isArray(rows)) return null;
    const hit = rows.find((item) => item?.x === "quiz_complete");
    const remoteCount = hit ? hit.y : 0;
    if (!Number.isSafeInteger(remoteCount) || remoteCount < 0) return null;

    state.testerCount = remoteCount;
    renderLiveTesterCounters();
    return remoteCount;
  } catch (_) {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function buildUrl(hashStr = window.location.hash) {
  const params = new URLSearchParams(window.location.search);
  if (state.lang === "zh-CN") {
    params.delete("lang");
  } else {
    params.set("lang", state.lang);
  }
  const qs = params.toString();
  const base = `${window.location.pathname}${qs ? `?${qs}` : ""}`;
  return `${base}${hashStr || ""}`;
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2400);
}

async function copyText(text, successMsg) {
  const { ui } = B();
  const okMsg = successMsg || ui.toastCopied;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(okMsg);
  } catch (_) {
    showToast(ui.toastCopyFailed);
  }
}

function computeAxisMaxAbs(activeQuestions) {
  const maxAbs = { social: 0, trick: 0, grind: 0, gear: 0 };
  for (const q of activeQuestions) {
    maxAbs[q.axis] += 3 * (q.weight || 1);
  }
  return maxAbs;
}

function getQuizTargetCount() {
  return (QUIZ_MODES[state.quizMode] || QUIZ_MODES.full).count;
}

function getCurrentQuestion(localizedList = B().questions) {
  const qid = state.quizQuestionIds[state.currentIndex];
  if (qid == null) return null;
  return localizedList.find((q) => q.id === qid) || null;
}

function matchMemeIps(scores, ipPool = MEME_IPS, ipAffinity = {}) {
  const ranked = ipPool.map((ip) => {
    const s = scores.social ?? 50;
    const t = scores.trick ?? 50;
    const g = scores.grind ?? 50;
    const p = scores.gear ?? 50;
    const dSocial = s - ip.vec.social;
    const dTrick = t - ip.vec.trick;
    const dGrind = g - ip.vec.grind;
    const dGear = p - ip.vec.gear;
    const rawDist = Math.sqrt(
      dSocial * dSocial + dTrick * dTrick + dGrind * dGrind + dGear * dGear
    );
    // Reward quadrant-side agreement on #1 so borderline players still anchor to their 4-letter hero IP
    let signPenalty = 0;
    const pairs = [
      [s, ip.vec.social],
      [t, ip.vec.trick],
      [g, ip.vec.grind],
      [p, ip.vec.gear],
    ];
    for (const [uVal, ipVal] of pairs) {
      if ((uVal < 50 && ipVal >= 50) || (uVal >= 50 && ipVal < 50)) {
        signPenalty += 18 + Math.abs(uVal - 50) * 0.4;
      }
    }
    // Direct habit boost from specific high-flavor quiz answers (ipHints)
    const affinityBoost = Math.min(34, (ipAffinity[ip.id] || 0) * 6.5);
    const primaryScore = rawDist + signPenalty + (ip.secondaryBias || 0) - affinityBoost * 0.72;
    const secondaryScore = rawDist + (ip.secondaryBias || 0) * 0.5 - affinityBoost * 1.15;
    const effDist = Math.max(4, rawDist - affinityBoost * 0.55);
    const simPct = Math.max(76, Math.min(98, Math.round(99 - effDist * 0.3)));
    return { ip, rawDist, primaryScore, secondaryScore, simPct };
  });

  // Pick #1 by quadrant-anchored + habit-enhanced score, then pick #2 distinct (strongly spotlighting confessed habits!)
  const sortedPrimary = [...ranked].sort((a, b) => a.primaryScore - b.primaryScore);
  const first = sortedPrimary[0];
  const sortedSecond = [...ranked]
    .filter((item) => item.ip.id !== first.ip.id && item.ip.avatar !== first.ip.avatar)
    .sort((a, b) => a.secondaryScore - b.secondaryScore);
  const second = sortedSecond[0] || sortedPrimary[1];

  const firstPct = Math.max(85, first.simPct);
  return [first, second].filter(Boolean).map((entry, idx) => ({
    id: entry.ip.id,
    simPct: idx === 0 ? firstPct : Math.min(entry.simPct, firstPct - 3),
  }));
}

function computeShadowInfo(key, scores) {
  let weakestAxis = null;
  let minMargin = Infinity;
  for (const axis of AXIS_IDS) {
    const margin = Math.abs((scores[axis] ?? 50) - 50);
    if (margin < minMargin) {
      minMargin = margin;
      weakestAxis = axis;
    }
  }
  if (!weakestAxis || minMargin > 12) return null;
  const axisIdx = AXIS_IDS.indexOf(weakestAxis);
  const flippedChar =
    key[axisIdx] === AXIS_LEFT_LETTER[weakestAxis]
      ? AXIS_RIGHT_LETTER[weakestAxis]
      : AXIS_LEFT_LETTER[weakestAxis];
  const shadowKey = key.slice(0, axisIdx) + flippedChar + key.slice(axisIdx + 1);
  if (!PERSONALITIES[shadowKey]) return null;
  return { axis: weakestAxis, key: shadowKey, margin: minMargin };
}

function getActiveQuestions(localizedList = B().questions) {
  return getQuestionsForMode(state.quizMode, localizedList);
}

function syncModePickerUI() {
  const { ui } = B();
  const modeInfo = QUIZ_MODES[state.quizMode] || QUIZ_MODES.full;
  els.quizModePicker?.querySelectorAll("[data-quiz-mode]").forEach((btn) => {
    const active = btn.dataset.quizMode === state.quizMode;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-checked", active ? "true" : "false");
  });
  if (els.btnStartQuizLabel) {
    els.btnStartQuizLabel.textContent = ui.btnStartQuizMode(state.quizMode, modeInfo.count);
  }
}

/* ==================== I18N LIVE SWITCHING ==================== */
function applyStaticTranslations() {
  const { ui } = B();
  document.documentElement.lang = ui.htmlLang;
  document.title = ui.pageTitle;
  if (els.metaDescription) {
    els.metaDescription.setAttribute("content", ui.metaDesc);
  }

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (typeof ui[key] === "string") {
      node.textContent = ui[key];
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach((node) => {
    const key = node.dataset.i18nHtml;
    if (typeof ui[key] === "string") {
      node.innerHTML = ui[key];
    }
  });

  // Aria labels & attributes
  els.navHome.setAttribute("aria-label", ui.navHomeAria);
  els.toggleSound.setAttribute("aria-label", ui.soundToggleAria);
  els.toggleSound.setAttribute("title", ui.soundToggleTitle);
  els.heroBannerImg?.setAttribute("alt", ui.heroBannerAlt);
  els.resultArtSwitch?.setAttribute("aria-label", ui.resultArtSwitchAria);
  els.galleryArtSwitch?.setAttribute("aria-label", ui.galleryArtSwitchAria);
  els.posterArtSwitch?.setAttribute("aria-label", ui.posterArtSwitchAria);
  els.posterPreviewImg?.setAttribute("alt", ui.posterPreviewAlt);
  els.modalCharClose?.setAttribute("aria-label", ui.modalCloseAria);
  els.modalPosterClose?.setAttribute("aria-label", ui.modalCloseAria);

  // Sync language pill buttons & mode picker CTA
  els.langSwitch?.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  syncModePickerUI();
}

function setLanguage(nextLang, { syncUrl = true, playSound = false } = {}) {
  if (!SUPPORTED_LANGS.includes(nextLang)) return;
  const prevLang = state.lang;
  const changed = nextLang !== prevLang;
  state.lang = nextLang;
  persistLang(nextLang);
  if (playSound && changed) {
    soundFX.playWoodClick(540);
    trackEvent("lang_switch", { from: prevLang, to: nextLang });
  }

  applyStaticTranslations();
  syncSoundUI();
  renderLiveTesterCounters();
  renderHome();
  renderGallery();

  if (state.view === "quiz") {
    renderQuestion({ animate: false });
  } else if (state.view === "result" && state.activeResult) {
    showResult(state.activeResult, { updateHash: false, scrollTop: false });
  }

  if (state.openCharModalKey && !els.charModal.classList.contains("hidden")) {
    openCharModal(state.openCharModalKey, { silent: true });
  } else if (state.openIpModalId && !els.charModal.classList.contains("hidden")) {
    openIpModal(state.openIpModalId, { silent: true });
  }

  if (!els.posterModal.classList.contains("hidden") && state.activeResult) {
    renderPosterIntoModal(state.posterArtMode).catch(() => {});
  }

  if (syncUrl) {
    history.replaceState(null, "", buildUrl(window.location.hash));
  }
}

/* ==================== NAVIGATION ==================== */
function switchView(nextView, { updateHash = true, scrollTop = true } = {}) {
  state.view = nextView;
  Object.entries(els.views).forEach(([name, node]) => {
    node.classList.toggle("hidden", name !== nextView);
  });
  els.navGallery.classList.toggle("active", nextView === "gallery");
  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (updateHash) {
    if (nextView === "home") {
      history.replaceState(null, "", buildUrl(""));
    } else if (nextView === "gallery") {
      history.replaceState(null, "", buildUrl("#gallery"));
    }
  }
}

/* ==================== HOME RENDER ==================== */
function renderHome() {
  const { ui, factions, personalities, memeIps } = B();

  // Floating 4-faction sample tags under hero banner
  if (els.heroFloatingTags) {
    const sampleKeys = [
      { key: "ITGP", cls: "tag-plum" },
      { key: "EFGP", cls: "tag-teal" },
      { key: "ETCP", cls: "tag-amber" },
      { key: "EFCP", cls: "tag-jade" },
    ];
    els.heroFloatingTags.innerHTML = sampleKeys
      .map(({ key, cls }) => {
        const p = personalities[key];
        return `<span class="float-tag ${cls}">${p.code} · ${p.name}</span>`;
      })
      .join("");
  }

  // Interactive Sticker Marquee (all 22 illustrated kendama characters x2 for seamless loop)
  const loopIps = [...memeIps, ...memeIps];
  els.heroMarquee.innerHTML = loopIps
    .map((ip) => {
      const f = factions[ip.faction];
      return `
        <button class="sticker-chip" type="button" data-preview-ip="${ip.id}">
          <img src="${ip.avatar}" alt="${ip.name}" />
          <span class="sticker-chip-meta">
            <span class="sticker-chip-code" style="color:${f.accentDeep}">${ip.code}</span>
            <span class="sticker-chip-name">${ip.name}</span>
          </span>
        </button>
      `;
    })
    .join("");

  // 4 MBTI Factions Overview — Pure 4-Letter Typographic Matrix (Zero Character Images)
  const factionIds = ["plum", "teal", "amber", "jade"];
  els.homeFactionGrid.innerHTML = factionIds
    .map((fid) => {
      const f = factions[fid];
      const codeTiles = f.codes
        .map((k) => {
          const p = personalities[k];
          return `
            <div class="faction-code-tile" style="background:${f.accentSoft};border-color:${f.border}">
              <strong style="color:${f.accentDeep}">${p.code}</strong>
              <span>${p.name}</span>
            </div>
          `;
        })
        .join("");
      return `
        <article class="faction-card" data-jump-faction="${fid}">
          <div class="faction-card-top">
            <span class="faction-seal-mini" style="background:${f.accent}">${f.seal}</span>
            <span class="faction-count">${ui.factionCountSuffix}</span>
          </div>
          <h3>${f.name}</h3>
          <p>${f.tagline}</p>
          <div class="faction-code-matrix">${codeTiles}</div>
        </article>
      `;
    })
    .join("");
}

/* ==================== QUIZ ENGINE (DYNAMIC ADAPTIVE 7-POINT MBTI SCALE) ==================== */
function startQuiz(overrideMode) {
  if (overrideMode === "quick" || overrideMode === "full") {
    state.quizMode = overrideMode;
    syncModePickerUI();
  }
  const totalCount = getQuizTargetCount();
  soundFX.playWoodClick(560);
  trackEvent("quiz_start", {
    lang: state.lang,
    mode: state.quizMode,
    questionCount: totalCount,
  });
  state.currentIndex = 0;
  state.quizQuestionIds = buildInitialSeedIds(state.quizMode, QUESTIONS);
  state.answersById = {};
  state.advancing = false;
  switchView("quiz", { updateHash: false });
  renderQuestion();
}

function getLikertChoiceLabels(q, ui) {
  if (q.bipolar) {
    return ui.bipolarLabels(q.leftPole, q.centerPole, q.rightPole);
  }
  return ui.likertLabels;
}

function updateLikertFeedback(choiceIdx, q, ui) {
  const pill = document.getElementById("likert-feedback-pill");
  if (!pill) return;
  pill.classList.remove("is-agree", "is-neutral", "is-disagree");
  if (choiceIdx == null || choiceIdx < 0 || choiceIdx >= LIKERT_VALUES.length) {
    pill.textContent = ui.likertPrompt;
    return;
  }
  const labels = getLikertChoiceLabels(q, ui);
  pill.textContent = labels[choiceIdx];
  const val = LIKERT_VALUES[choiceIdx];
  if (val > 0) pill.classList.add("is-agree");
  else if (val < 0) pill.classList.add("is-disagree");
  else pill.classList.add("is-neutral");
}

function renderQuestion({ animate = true } = {}) {
  const { ui, questions: allLocalized, milestoneQuips } = B();
  const idx = state.currentIndex;
  const total = getQuizTargetCount();
  const cfg = QUIZ_MODES[state.quizMode] || QUIZ_MODES.full;
  const seedLen = cfg.seedPerAxis * 4;

  // Dynamically append the next adaptive or calibration question if we've reached the frontier
  if (idx >= state.quizQuestionIds.length && state.quizQuestionIds.length < total) {
    const nextId = pickNextAdaptiveQuestionId(
      state.quizMode,
      state.quizQuestionIds,
      state.answersById,
      QUESTIONS
    );
    if (nextId != null) {
      state.quizQuestionIds.push(nextId);
    }
  }

  const q = getCurrentQuestion(allLocalized);
  if (!q) return;
  const ratio = (idx + 1) / total;
  const pct = Math.max(4, Math.round(ratio * 100));

  els.quizStepNum.textContent = String(idx + 1).padStart(2, "0");
  if (els.quizStepTotal) {
    els.quizStepTotal.textContent = `/ ${total}`;
  }
  if (els.quizModeTag) {
    els.quizModeTag.textContent = ui.quizModeBadge(state.quizMode, total);
  }
  if (els.quizAdaptivePill) {
    if (q.bipolar) {
      els.quizAdaptivePill.textContent = ui.quizCalibrationBadge;
      els.quizAdaptivePill.classList.remove("hidden");
    } else if (idx >= seedLen) {
      els.quizAdaptivePill.textContent = ui.quizAdaptiveBadge;
      els.quizAdaptivePill.classList.remove("hidden");
    } else {
      els.quizAdaptivePill.classList.add("hidden");
    }
  }
  els.quizProgressFill.style.width = `${pct}%`;
  els.quizProgressTama.style.left = `${pct}%`;
  els.btnQuizBack.disabled = idx === 0;

  const quip =
    milestoneQuips.find((m) => ratio <= m.maxRatio) || milestoneQuips[milestoneQuips.length - 1];
  els.quizQuip.textContent = quip.text;

  if (animate) {
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    if (window.scrollY > 12) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    els.questionCard.style.animation = "none";
    void els.questionCard.offsetWidth;
    els.questionCard.style.animation = "";
  }

  els.questionScene.textContent = ui.scenePrefix(String(idx + 1).padStart(2, "0"), q.scene);
  els.questionTitle.textContent = q.title;

  const prevVal = state.answersById[q.id];
  const prevIdx = prevVal != null ? LIKERT_VALUES.indexOf(prevVal) : -1;
  const choiceLabels = getLikertChoiceLabels(q, ui);
  const leftLabel = q.bipolar ? q.leftPole : ui.likertAgree;
  const centerLabel = q.bipolar ? q.centerPole : ui.likertNeutral;
  const rightLabel = q.bipolar ? q.rightPole : ui.likertDisagree;

  const circlesHTML = LIKERT_VALUES.map((val, i) => {
    const selected = prevIdx === i;
    return `
      <button
        class="likert-btn ${LIKERT_SIDES[i]} size-${LIKERT_SIZES[i]} ${selected ? "selected" : ""}"
        type="button"
        data-likert-idx="${i}"
        aria-label="${choiceLabels[i]}"
        aria-pressed="${selected ? "true" : "false"}"
        title="${choiceLabels[i]}"
      >
        <svg class="likert-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      </button>
    `;
  }).join("");

  els.questionOptions.innerHTML = `
    <div class="likert-scale" role="radiogroup" aria-label="${q.title}">
      ${circlesHTML}
    </div>
    <div class="likert-poles">
      <span class="likert-pole-left">${leftLabel}</span>
      <span class="likert-pole-center">${centerLabel}</span>
      <span class="likert-pole-right">${rightLabel}</span>
    </div>
    <div class="likert-feedback">
      <span class="likert-feedback-pill" id="likert-feedback-pill"></span>
    </div>
  `;
  updateLikertFeedback(prevIdx >= 0 ? prevIdx : null, q, ui);
}

function selectOption(choiceIdx) {
  if (state.advancing) return;
  if (choiceIdx < 0 || choiceIdx >= LIKERT_VALUES.length) return;
  const { ui, questions: allLocalized } = B();
  const q = getCurrentQuestion(allLocalized);
  if (!q) return;

  const val = LIKERT_VALUES[choiceIdx];
  const prevVal = state.answersById[q.id];
  state.answersById[q.id] = val;

  // If user went back and changed a seed/early answer, trim unvisited adaptive tail so future questions re-adapt cleanly!
  const cfg = QUIZ_MODES[state.quizMode] || QUIZ_MODES.full;
  const seedLen = cfg.seedPerAxis * 4;
  if (prevVal !== val && state.quizQuestionIds.length > Math.max(seedLen, state.currentIndex + 1)) {
    const keepLen = Math.max(seedLen, state.currentIndex + 1);
    const removed = state.quizQuestionIds.slice(keepLen);
    const anyAnsweredLater = removed.some((id) => state.answersById[id] != null);
    if (!anyAnsweredLater) {
      state.quizQuestionIds = state.quizQuestionIds.slice(0, keepLen);
    }
  }

  soundFX.playWoodClick(640 - choiceIdx * 36);

  const btns = els.questionOptions.querySelectorAll(".likert-btn");
  btns.forEach((b, i) => {
    const isSelected = i === choiceIdx;
    b.classList.toggle("selected", isSelected);
    b.setAttribute("aria-pressed", isSelected ? "true" : "false");
  });
  updateLikertFeedback(choiceIdx, q, ui);

  const total = getQuizTargetCount();
  state.advancing = true;
  setTimeout(() => {
    state.advancing = false;
    if (state.currentIndex < total - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }, 190);
}

function goPrevQuestion() {
  if (state.currentIndex <= 0 || state.advancing) return;
  soundFX.playBack();
  state.currentIndex -= 1;
  renderQuestion();
}

function evaluateAnswers() {
  const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
  const activeQuestions = state.quizQuestionIds.map((id) => byId.get(id)).filter(Boolean);
  const axisMax = computeAxisMaxAbs(activeQuestions);
  const raw = { social: 0, trick: 0, grind: 0, gear: 0 };
  const primaryAnchor = { social: 0, trick: 0, grind: 0, gear: 0 };
  const ipAffinity = {};

  activeQuestions.forEach((q) => {
    const val = state.answersById[q.id];
    if (val == null) return;
    const contrib = val * q.polarity * (q.weight || 1);
    raw[q.axis] += contrib;
    if (q.bipolar || q.core) {
      primaryAnchor[q.axis] += contrib;
    }
    if (!q.bipolar && val >= 2 && q.ipHints?.pos) {
      const boost = val === 3 ? 2.0 : 1.1;
      q.ipHints.pos.forEach((ipId, idx) => {
        const factor = idx === 0 ? 1.0 : 0.6;
        ipAffinity[ipId] = (ipAffinity[ipId] || 0) + boost * factor;
      });
    }
  });

  // Compute 0..100 right-side percentage (<50 = E/T/G/P left pole, >50 = I/F/C/B right pole)
  const scores = {};
  const winners = {};
  AXIS_IDS.forEach((axis) => {
    const val = raw[axis];
    const ratio = val / (axisMax[axis] || 1);
    let leftWins;
    if (Math.abs(val) > 1e-6) {
      leftWins = val > 0;
    } else if (Math.abs(primaryAnchor[axis]) > 1e-6) {
      leftWins = primaryAnchor[axis] > 0;
    } else {
      leftWins = true;
    }
    winners[axis] = leftWins;

    let pctRight = Math.round(50 - ratio * 50);
    if (leftWins && pctRight >= 50) pctRight = 49;
    if (!leftWins && pctRight <= 50) pctRight = 51;
    scores[axis] = Math.max(4, Math.min(96, pctRight));
  });

  const key =
    (winners.social ? "E" : "I") +
    (winners.trick ? "T" : "F") +
    (winners.grind ? "G" : "C") +
    (winners.gear ? "P" : "B");

  const avgCert =
    AXIS_IDS.reduce((acc, axis) => acc + Math.abs(raw[axis]) / (axisMax[axis] || 1), 0) /
    AXIS_IDS.length;
  const matchPct = Math.min(98, Math.max(72, Math.round(73 + avgCert * 25)));
  const matchedIps = matchMemeIps(scores, MEME_IPS, ipAffinity);
  const shadowInfo = computeShadowInfo(key, scores);

  return {
    key,
    scores,
    matchPct,
    quizMode: state.quizMode,
    questionCount: activeQuestions.length,
    matchedIps,
    activeIpId: matchedIps[0]?.id || null,
    shadowInfo,
  };
}

function finishQuiz() {
  const { ui } = B();
  const result = evaluateAnswers();
  saveUnlock(result.key);
  const p = PERSONALITIES[result.key];
  if (p) {
    trackEvent("quiz_complete", {
      code: p.code,
      key: p.key,
      faction: p.faction,
      topIp: result.matchedIps?.[0]?.id || "",
      matchPct: result.matchPct,
      mode: result.quizMode,
      questionCount: result.questionCount,
      lang: state.lang,
    });
  }
  if (UMAMI_COUNTER_CONFIG.shareSlug) {
    setTimeout(fetchGlobalTesterCount, 6000);
  }

  switchView("revealing", { updateHash: false });
  const titleEl = document.getElementById("reveal-status-title");
  const subEl = document.getElementById("reveal-status-sub");

  titleEl.textContent = ui.revealTitle;
  subEl.textContent = ui.revealSub;

  setTimeout(() => {
    soundFX.playSpikeReveal(false);
    showResult(result, { updateHash: true });
  }, 1050);
}

/* ==================== RESULT RENDER ==================== */
function applyFactionTheme(faction) {
  const root = document.documentElement;
  root.style.setProperty("--res-accent", faction.accent);
  root.style.setProperty("--res-accent-deep", faction.accentDeep);
  root.style.setProperty("--res-accent-soft", faction.accentSoft);
  root.style.setProperty("--res-border", faction.border);
}

function renderRadarSVG(scores, faction) {
  const { ui } = B();
  const isEn = state.lang === "en";
  const width = isEn ? 444 : 416;
  const height = 344;
  const cx = width / 2;
  const cy = height / 2;
  const maxR = isEn ? 102 : 108;

  const pctE = 100 - scores.social;
  const pctI = scores.social;
  const pctT = 100 - scores.trick;
  const pctF = scores.trick;
  const pctG = 100 - scores.grind;
  const pctC = scores.grind;
  const pctP = 100 - scores.gear;
  const pctB = scores.gear;

  const vals = [pctE, pctT, pctG, pctP, pctI, pctF, pctC, pctB];
  const poles = ui.radarPoles.map((label, i) => ({ label, val: vals[i] }));

  const angleOf = (i) => -Math.PI / 2 + (i * Math.PI * 2) / poles.length;
  const pointAt = (i, r) => [cx + Math.cos(angleOf(i)) * r, cy + Math.sin(angleOf(i)) * r];

  const rings = [0.25, 0.5, 0.75, 1]
    .map((ratio) => {
      const pts = poles
        .map((_, i) => pointAt(i, maxR * ratio).map((n) => n.toFixed(1)).join(","))
        .join(" ");
      return `<polygon points="${pts}" fill="none" stroke="rgba(29,26,22,0.12)" stroke-width="1.3" />`;
    })
    .join("");

  const spokes = poles
    .map((_, i) => {
      const [x, y] = pointAt(i, maxR);
      return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="rgba(29,26,22,0.12)" stroke-width="1.2" />`;
    })
    .join("");

  const dataPts = poles.map((p, i) => {
    const r = maxR * (0.18 + (p.val / 100) * 0.82);
    return pointAt(i, r);
  });

  const dataPoly = dataPts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const dots = dataPts
    .map(
      ([x, y]) =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" fill="#FCF8EE" stroke="${faction.accent}" stroke-width="2.6" />`
    )
    .join("");

  const labelFontSize = isEn ? "11.5" : "12.5";
  const labels = poles
    .map((p, i) => {
      const [x, y] = pointAt(i, maxR + 22);
      const anchor = Math.abs(x - cx) < 12 ? "middle" : x > cx ? "start" : "end";
      const dy = y > cy + 20 ? 7 : y < cy - 20 ? -3 : 4;
      return `
        <text x="${x.toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${anchor}" font-size="${labelFontSize}" font-weight="800" fill="#1D1A16">
          ${p.label}
        </text>
      `;
    })
    .join("");

  return `
    <svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${ui.radarAria}">
      ${rings}
      ${spokes}
      <polygon points="${dataPoly}" fill="${faction.accent}" fill-opacity="0.24" stroke="${faction.accent}" stroke-width="2.8" stroke-linejoin="round" />
      ${dots}
      ${labels}
    </svg>
  `;
}

function renderAxisBars(scores) {
  const { axes } = B();
  return AXIS_IDS.map((axisId) => {
    const axis = axes[axisId];
    const pctRight = Math.max(8, Math.min(92, Math.round(scores[axisId] ?? 50)));
    const pctLeft = 100 - pctRight;
    const leftWins = pctLeft >= pctRight;
    const fillLeft = Math.min(50, pctRight);
    const fillWidth = Math.max(3, Math.abs(pctRight - 50));
    const desc = leftWins ? axis.leftDesc : axis.rightDesc;

    return `
      <div class="axis-row">
        <div class="axis-row-top">
          <span class="axis-pole ${leftWins ? "dominant" : ""}">
            ${axis.leftLabel} · ${axis.leftName} ${pctLeft}%
          </span>
          <span class="axis-pole ${!leftWins ? "dominant" : ""}">
            ${pctRight}% ${axis.rightName} · ${axis.rightLabel}
          </span>
        </div>
        <div class="axis-track">
          <span class="axis-center-mark"></span>
          <span class="axis-fill" style="left:${fillLeft}%;width:${fillWidth}%"></span>
          <span class="axis-bead" style="left:${pctRight}%"></span>
        </div>
        <p class="axis-desc">${desc}</p>
      </div>
    `;
  }).join("");
}

function syncArtSwitch(container, activeMode) {
  if (!container) return;
  container.querySelectorAll("[data-art-mode]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.artMode === activeMode);
  });
}

function getResolvedMatchedIps(resultObj) {
  const { memeIps } = B();
  const rawList =
    Array.isArray(resultObj?.matchedIps) && resultObj.matchedIps.length > 0
      ? resultObj.matchedIps
      : matchMemeIps(resultObj?.scores || {}, MEME_IPS);
  return rawList
    .map((m) => {
      const ip = memeIps.find((item) => item.id === m.id);
      return ip ? { ...ip, simPct: m.simPct } : null;
    })
    .filter(Boolean);
}

function getActiveMemeIp(resultObj) {
  const list = getResolvedMatchedIps(resultObj);
  if (!list.length) return null;
  if (resultObj?.activeIpId) {
    const hit = list.find((ip) => ip.id === resultObj.activeIpId);
    if (hit) return hit;
  }
  return list[0];
}

function buildDynamicShareText(p, resultObj) {
  const { ui } = B();
  const ips = getResolvedMatchedIps(resultObj);
  if (!ips.length || typeof ui.shareWithIps !== "function") return p.share;
  const ipNames = ips.map((ip) => ip.name).join(" × ");
  return ui.shareWithIps(p.share, ipNames);
}

function renderLetterDecoderBar(scores) {
  const { axes } = B();
  return AXIS_IDS.map((axisId) => {
    const axis = axes[axisId];
    const pctRight = Math.max(4, Math.min(96, Math.round(scores[axisId] ?? 50)));
    const pctLeft = 100 - pctRight;
    const leftWins = pctLeft >= pctRight;
    const letter = leftWins ? axis.leftLabel : axis.rightLabel;
    const shortName = leftWins ? axis.leftShort || axis.leftName : axis.rightShort || axis.rightName;
    const domPct = leftWins ? pctLeft : pctRight;
    return `
      <div class="letter-chip">
        <span class="letter-chip-glyph">${letter}</span>
        <span class="letter-chip-meta">${shortName} <span class="letter-chip-pct">${domPct}%</span></span>
      </div>
    `;
  }).join("");
}

function renderMemeIpCards() {
  if (!state.activeResult || !els.resultMemeIpGrid) return;
  const { ui, factions } = B();
  const matched = getResolvedMatchedIps(state.activeResult);
  const activeIp = getActiveMemeIp(state.activeResult);
  if (!matched.length) {
    els.resultMemeIpSection?.classList.add("hidden");
    return;
  }
  els.resultMemeIpSection?.classList.remove("hidden");
  els.resultMemeIpGrid.innerHTML = matched
    .map((ip, idx) => {
      const f = factions[ip.faction];
      const isActive = activeIp && activeIp.id === ip.id;
      const rankLabel = idx === 0 ? ui.memeIpPrimaryBadge : ui.memeIpSecondaryBadge;
      const starLabel = isActive ? ui.memeIpActiveTag : ui.memeIpTapHint;
      return `
        <button
          class="meme-ip-card ${isActive ? "active" : ""}"
          type="button"
          data-meme-ip-id="${ip.id}"
          aria-pressed="${isActive ? "true" : "false"}"
        >
          <div class="meme-ip-avatar-wrap">
            <img src="${ip.avatar}" alt="${ip.name}" />
          </div>
          <div class="meme-ip-info">
            <div class="meme-ip-badges">
              <span class="meme-ip-rank ${idx === 1 ? "rank-2" : ""}">${rankLabel}</span>
              <span class="meme-ip-pct">${ui.memeIpMatchPct(ip.simPct)}</span>
            </div>
            <div class="meme-ip-title-row">
              <span class="meme-ip-code" style="background:${f.accent}">${ip.code}</span>
              <h3 class="meme-ip-name">${ip.name}</h3>
            </div>
            <p class="meme-ip-quip">${ip.quip}</p>
            <div class="meme-ip-foot">
              <span class="meme-ip-star-pill">${starLabel}</span>
            </div>
          </div>
        </button>
      `;
    })
    .join("");
}

function updateResultArtwork() {
  if (!state.activeResult) return;
  const { ui, personalities } = B();
  const p = personalities[state.activeResult.key];
  if (!p) return;
  const activeIp = getActiveMemeIp(state.activeResult);
  const isScene = state.resultArtMode === "scene";
  const src = isScene
    ? activeIp?.scene || MEME_IPS[0].scene
    : activeIp?.avatar || MEME_IPS[0].avatar;
  els.resultImage.src = src;
  els.resultImage.alt = ui.resultImgAlt(activeIp?.name || p.name, activeIp?.code || p.code, isScene);
  els.resultCode.textContent = activeIp ? ui.resultIpPortraitCaption(activeIp.code, activeIp.name) : p.code;
  els.resultDiecutFrame.classList.toggle("is-scene", isScene);
  syncArtSwitch(els.resultArtSwitch, state.resultArtMode);
}

function showResult(resultObj, { updateHash = true, scrollTop = true } = {}) {
  const { ui, factions, axes, personalities } = B();
  const p = personalities[resultObj.key];
  if (!p) return;
  const faction = factions[p.faction];
  const matchedIps =
    Array.isArray(resultObj.matchedIps) && resultObj.matchedIps.length > 0
      ? resultObj.matchedIps
      : matchMemeIps(resultObj.scores, MEME_IPS);
  const activeIpId = resultObj.activeIpId || matchedIps[0]?.id || null;
  const shadowInfo =
    resultObj.shadowInfo !== undefined
      ? resultObj.shadowInfo
      : resultObj.isSharedPreview
        ? null
        : computeShadowInfo(p.key, resultObj.scores);

  state.activeResult = { ...resultObj, matchedIps, activeIpId, shadowInfo };
  applyFactionTheme(faction);

  els.resultRibbonBadge.textContent = ui.resultRibbonRight;
  updateResultArtwork();
  els.resultHanko.textContent = faction.seal;
  if (els.resultBigCode) {
    els.resultBigCode.textContent = p.code;
  }
  els.resultFactionPill.textContent = ui.factionBadge(faction.seal, faction.name);
  els.resultRarity.textContent = p.rarity;
  els.resultMatch.textContent = resultObj.isSharedPreview
    ? ui.resultSharedPreview
    : ui.resultMatchLabel(resultObj.matchPct);
  if (els.btnUpgradeFull) {
    els.btnUpgradeFull.classList.toggle(
      "hidden",
      Boolean(resultObj.isSharedPreview || resultObj.quizMode !== "quick")
    );
  }
  renderLiveTesterCounters();

  els.resultName.textContent = p.name;
  els.resultEnglish.textContent = p.english;
  if (els.resultLetterBar) {
    els.resultLetterBar.innerHTML = renderLetterDecoderBar(resultObj.scores);
  }
  if (els.resultShadowBanner) {
    if (shadowInfo && personalities[shadowInfo.key]) {
      const sp = personalities[shadowInfo.key];
      const axisName = axes[shadowInfo.axis]?.name || shadowInfo.axis;
      els.resultShadowBanner.dataset.shadowKey = sp.key;
      els.resultShadowBanner.innerHTML = `
        <span class="shadow-badge">${ui.shadowBadge}</span>
        <span>${ui.shadowText(axisName, sp.code, sp.name)}</span>
      `;
      els.resultShadowBanner.classList.remove("hidden");
    } else {
      els.resultShadowBanner.classList.add("hidden");
      delete els.resultShadowBanner.dataset.shadowKey;
    }
  }

  els.resultTags.innerHTML = p.tags.map((t) => `<span># ${t}</span>`).join("");
  els.resultTagline.textContent = ui.quoteWrap(p.tagline);
  els.resultSummary.textContent = p.summary;
  els.resultTrick.textContent = p.signatureTrick;
  els.resultGear.textContent = p.signatureGear;

  renderMemeIpCards();

  els.resultRadarWrap.innerHTML = renderRadarSVG(resultObj.scores, faction);
  els.resultAxisBars.innerHTML = renderAxisBars(resultObj.scores);

  els.resultDetail.textContent = p.detail;
  els.resultSocial.textContent = p.social;
  els.resultAdvice.textContent = p.advice;
  els.resultShareText.textContent = buildDynamicShareText(p, state.activeResult);

  const partner = personalities[p.bestPartner.key];
  const partnerF = factions[partner.faction];
  const nemesis = personalities[p.nemesis.key];
  const nemesisF = factions[nemesis.faction];
  els.resultCompatGrid.innerHTML = `
    <button class="compat-card" type="button" data-preview-key="${partner.key}">
      <div class="compat-code-badge" style="background:${partnerF.accentSoft};color:${partnerF.accentDeep}">
        <strong>${partner.code}</strong>
        <span style="background:${partnerF.accent}">${partnerF.seal}</span>
      </div>
      <div class="compat-info">
        <span class="compat-badge partner">${ui.compatPartnerBadge}</span>
        <h4>${ui.nameCodePair(partner.name, partner.code)}</h4>
        <p>${p.bestPartner.reason}</p>
      </div>
    </button>
    <button class="compat-card" type="button" data-preview-key="${nemesis.key}">
      <div class="compat-code-badge" style="background:${nemesisF.accentSoft};color:${nemesisF.accentDeep}">
        <strong>${nemesis.code}</strong>
        <span style="background:${nemesisF.accent}">${nemesisF.seal}</span>
      </div>
      <div class="compat-info">
        <span class="compat-badge nemesis">${ui.compatNemesisBadge}</span>
        <h4>${ui.nameCodePair(nemesis.name, nemesis.code)}</h4>
        <p>${p.nemesis.reason}</p>
      </div>
    </button>
  `;

  if (updateHash) {
    history.replaceState(null, "", buildUrl(`#r=${p.slug}`));
  }
  switchView("result", { updateHash: false, scrollTop });
}

/* ==================== GALLERY: 22 CHARACTERS & 16 FOUR-LETTER TYPES ==================== */
function getFourLetterPoles(code, axes) {
  return AXIS_IDS.map((axisId, i) => {
    const ch = code[i];
    const ax = axes[axisId];
    const isLeft = ch === ax.leftLabel;
    const shortName = isLeft ? ax.leftShort || ax.leftName : ax.rightShort || ax.rightName;
    return `${ch} ${shortName}`;
  });
}

function syncGalleryTabsUI() {
  const { ui, memeIps, personalityOrder } = B();
  els.galleryModeTabs?.querySelectorAll("[data-gallery-tab]").forEach((btn) => {
    const active = btn.dataset.galleryTab === state.galleryTab;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });
  const allChip = els.galleryFilters?.querySelector('[data-faction="all"]');
  if (allChip) {
    const count = state.galleryTab === "ips" ? memeIps.length : personalityOrder.length;
    allChip.textContent = ui.filterAll.replace(/\(\d+\)/, `(${count})`);
  }
  // Art mode switch applies only to the 22 illustrated characters tab (16 types are pure typographic)
  els.galleryArtSwitch?.classList.toggle("hidden", state.galleryTab !== "ips");
}

function renderGallery() {
  const { ui, factions, axes, personalities, memeIps, personalityOrder } = B();
  const filter = state.galleryFilter;
  const isScene = state.galleryArtMode === "scene";
  syncGalleryTabsUI();
  syncArtSwitch(els.galleryArtSwitch, state.galleryArtMode);

  if (state.galleryTab === "ips") {
    const list = memeIps.filter((ip) => filter === "all" || ip.faction === filter);
    els.galleryGrid.innerHTML = list
      .map((ip) => {
        const f = factions[ip.faction];
        const artSrc = isScene ? ip.scene : ip.avatar;
        return `
          <button class="dex-card" type="button" data-ip-key="${ip.id}">
            <div class="dex-img-wrap ${isScene ? "is-scene" : ""}">
              <img src="${artSrc}" alt="${ip.name}" loading="lazy" />
            </div>
            <div class="dex-code-row">
              <span class="dex-code" style="background:${f.accent}">${ip.code}</span>
              <span class="dex-faction-tag" style="color:${f.accentDeep}">${ui.galleryIpTag}</span>
            </div>
            <h3 class="dex-name">${ip.name}</h3>
            <p class="dex-english">${ip.english}</p>
            <p class="dex-tagline">${ip.quip}</p>
          </button>
        `;
      })
      .join("");
    return;
  }

  // Pure Typographic 16 Four-Letter Types (Zero Images — Paired with 1–2 Signature Characters)
  const keys = personalityOrder.filter((k) => {
    if (filter === "all") return true;
    return personalities[k].faction === filter;
  });

  els.galleryGrid.innerHTML = keys
    .map((key) => {
      const p = personalities[key];
      const f = factions[p.faction];
      const isUnlocked = state.unlocked.has(key);
      const poleLabels = getFourLetterPoles(p.code, axes);
      const matched = matchMemeIps(p.defaultScores, MEME_IPS)
        .map((m) => memeIps.find((item) => item.id === m.id))
        .filter(Boolean);

      return `
        <button class="dex-card dex-type-card" type="button" data-dex-key="${key}">
          <div class="dex-type-banner" style="background:${f.accentSoft}">
            <span class="dex-type-code-lg" style="color:${f.accentDeep}">${p.code}</span>
            <span class="dex-faction-tag" style="color:${f.accentDeep}">${ui.factionBadge(f.seal, f.shortName)}</span>
            ${isUnlocked ? `<span class="dex-unlocked-stamp">${ui.dexUnlockedStamp}</span>` : ""}
          </div>
          <div class="dex-type-poles">
            ${poleLabels.map((lbl) => `<span class="dex-type-pole-pill">${lbl}</span>`).join("")}
          </div>
          <div>
            <h3 class="dex-name">${p.name}</h3>
            <p class="dex-english">${p.english}</p>
          </div>
          <p class="dex-tagline">${p.tagline}</p>
          <div class="dex-type-ips">
            <span>${ui.galleryTypeMatchedLabel}：</span>
            ${matched.map((ip) => `<span class="dex-type-ip-chip">${ip.name}</span>`).join("")}
          </div>
        </button>
      `;
    })
    .join("");
}

function openIpModal(ipId, { silent = false } = {}) {
  const { ui, factions, memeIps } = B();
  const ip = memeIps.find((item) => item.id === ipId);
  if (!ip) return;
  if (!silent) soundFX.playWoodClick(520);
  state.openCharModalKey = null;
  state.openIpModalId = ipId;

  const f = factions[ip.faction];
  const initIsScene = state.galleryArtMode === "scene";
  els.modalCharBody.innerHTML = `
    <div class="modal-char-grid">
      <div class="modal-art-col">
        <img class="modal-char-art ${initIsScene ? "is-scene" : ""}" id="modal-char-img" src="${initIsScene ? ip.scene : ip.avatar}" alt="${ip.name}" />
        <div class="art-mode-switch modal-art-switch" id="modal-art-switch" role="group" aria-label="${ui.modalArtSwitchAria}">
          <button class="art-mode-btn ${!initIsScene ? "active" : ""}" data-art-mode="avatar" type="button">${ui.artModeAvatarShort}</button>
          <button class="art-mode-btn ${initIsScene ? "active" : ""}" data-art-mode="scene" type="button">${ui.artModeScene}</button>
        </div>
        <div style="display:flex;justify-content:center;gap:8px;margin-top:10px;flex-wrap:wrap;">
          <span class="dex-code" style="background:${f.accent}">${ip.code}</span>
          <span class="metric-pill" style="background:${f.accentSoft};border-color:${f.border};color:${f.accentDeep}">
            ${ui.factionBadge(f.seal, f.name)}
          </span>
        </div>
      </div>
      <div class="modal-char-info">
        <p class="eyebrow">${ui.memeIpEyebrow}</p>
        <h2 id="modal-char-name">${ip.name}</h2>
        <p class="modal-char-sub" style="color:${f.accent}">${ip.english}</p>
        <p class="modal-char-quote" style="border-left:4px solid ${f.accent}">${ui.quoteWrap(ip.quip)}</p>
        <div class="modal-char-actions">
          <button class="btn btn-primary btn-sm" id="modal-start-test" type="button">
            ${ui.modalStartTest}
          </button>
        </div>
      </div>
    </div>
  `;

  els.charModal.classList.remove("hidden");

  const modalSwitch = document.getElementById("modal-art-switch");
  const modalImg = document.getElementById("modal-char-img");
  modalSwitch?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-art-mode]");
    if (!btn || !modalImg) return;
    const mode = btn.dataset.artMode;
    const isScene = mode === "scene";
    soundFX.playWoodClick(isScene ? 560 : 480);
    modalImg.src = isScene ? ip.scene : ip.avatar;
    modalImg.classList.toggle("is-scene", isScene);
    syncArtSwitch(modalSwitch, mode);
  });

  document.getElementById("modal-start-test")?.addEventListener("click", () => {
    closeCharModal();
    startQuiz();
  });
}

/* ==================== 4-LETTER ARCHETYPE DOSSIER MODAL (PURE TYPOGRAPHIC + 1–2 PAIRED CHARACTERS) ==================== */
function openCharModal(key, { silent = false } = {}) {
  const { ui, factions, axes, personalities, memeIps } = B();
  const p = personalities[key];
  if (!p) return;
  if (!silent) soundFX.playWoodClick(510);
  state.openIpModalId = null;
  state.openCharModalKey = key;

  const f = factions[p.faction];
  const poleLabels = getFourLetterPoles(p.code, axes);
  const matched = matchMemeIps(p.defaultScores, MEME_IPS)
    .map((m) => memeIps.find((item) => item.id === m.id))
    .filter(Boolean);

  els.modalCharBody.innerHTML = `
    <div class="modal-type-dossier">
      <div class="modal-type-banner" style="background:${f.accentSoft}">
        <div class="modal-type-code-group">
          <span class="modal-type-bigcode" style="color:${f.accentDeep}">${p.code}</span>
          <div>
            <h2 id="modal-char-name" style="margin:0;font-family:var(--font-serif);font-size:1.55rem;line-height:1.15;">${p.name}</h2>
            <p style="margin:2px 0 0;font-size:0.78rem;font-weight:800;letter-spacing:0.12em;color:${f.accent};text-transform:uppercase;">${p.english}</p>
          </div>
        </div>
        <span class="metric-pill" style="background:${f.accent};border-color:${f.accent};color:#fcf8ee">
          ${ui.factionBadge(f.seal, f.name)}
        </span>
      </div>

      <div class="dex-type-poles">
        ${poleLabels.map((lbl) => `<span class="dex-type-pole-pill">${lbl}</span>`).join("")}
        <span class="dex-type-pole-pill" style="color:var(--ink-muted)">${p.rarity}</span>
      </div>

      <p class="modal-char-quote" style="border-left:4px solid ${f.accent};margin:0">${ui.quoteWrap(p.tagline)}</p>
      <p class="modal-char-desc" style="margin:0">${p.detail}</p>

      <div class="modal-type-ip-section">
        <span class="modal-type-ip-label">${ui.memeIpHeading}</span>
        <div class="modal-type-ip-row">
          ${matched
            .map(
              (ip) => `
                <button class="modal-type-ip-mini" type="button" data-modal-jump-ip="${ip.id}">
                  <img src="${ip.avatar}" alt="${ip.name}" />
                  <div>
                    <strong>${ip.code} · ${ip.name}</strong>
                    <span>${ip.quip}</span>
                  </div>
                </button>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="prescription-box" style="background:${f.accentSoft};border-color:${f.border}">
        <div class="rx-row">
          <span class="rx-label" style="background:${f.accent}">${ui.rxTrickLabel}</span>
          <span class="rx-value">${p.signatureTrick}</span>
        </div>
        <div class="rx-row">
          <span class="rx-label" style="background:${f.accent}">${ui.rxGearLabel}</span>
          <span class="rx-value">${p.signatureGear}</span>
        </div>
      </div>

      <div class="modal-char-actions">
        <button class="btn btn-primary btn-sm" id="modal-open-full" type="button">
          ${ui.modalOpenFull}
        </button>
        <button class="btn btn-secondary btn-sm" id="modal-start-test" type="button">
          ${ui.modalStartTest}
        </button>
      </div>
    </div>
  `;

  els.charModal.classList.remove("hidden");

  els.modalCharBody.querySelectorAll("[data-modal-jump-ip]").forEach((btn) => {
    btn.addEventListener("click", () => openIpModal(btn.dataset.modalJumpIp));
  });

  document.getElementById("modal-open-full")?.addEventListener("click", () => {
    closeCharModal();
    showResult(
      {
        key: p.key,
        scores: { ...p.defaultScores },
        matchPct: 95,
        isSharedPreview: true,
      },
      { updateHash: true }
    );
  });
  document.getElementById("modal-start-test")?.addEventListener("click", () => {
    closeCharModal();
    startQuiz();
  });
}

function closeCharModal() {
  state.openCharModalKey = null;
  state.openIpModalId = null;
  els.charModal.classList.add("hidden");
}

/* ==================== POSTER EXPORT ==================== */
async function renderPosterIntoModal(artMode) {
  if (!state.activeResult) return;
  const { ui, personalities } = B();
  const p = personalities[state.activeResult.key];
  const matchedIps = getResolvedMatchedIps(state.activeResult);
  const activeIp = getActiveMemeIp(state.activeResult);
  state.posterArtMode = artMode;
  syncArtSwitch(els.posterArtSwitch, artMode);
  const dataUrl = await generatePosterDataUrl({
    personality: p,
    scores: state.activeResult.scores,
    matchPct: state.activeResult.matchPct,
    matchedIps,
    activeIp,
    artMode,
    lang: state.lang,
  });
  els.posterPreviewImg.src = dataUrl;
  els.btnDownloadPoster.href = dataUrl;
  const suffix = artMode === "scene" ? ui.artModeScenePoster : ui.artModeAvatarPoster;
  const safeName = p.name.replace(/[\\/:*?"<>|]/g, "").replace(/\s+/g, "-");
  els.btnDownloadPoster.download = `KMTI-${p.slug}-${safeName}-${suffix}.png`;
}

async function handleExportPoster() {
  if (!state.activeResult) return;
  const { ui } = B();
  const btn = els.btnExportPoster;
  btn.disabled = true;
  btn.innerHTML = `<span>${ui.btnExportPosterLoading}</span>`;

  try {
    soundFX.playWoodClick(620);
    await renderPosterIntoModal(state.resultArtMode);
    els.posterModal.classList.remove("hidden");
    const p = PERSONALITIES[state.activeResult.key];
    if (p) {
      trackEvent("poster_export", { code: p.code, artMode: state.resultArtMode, lang: state.lang });
    }
  } catch (err) {
    console.error(err);
    showToast(ui.toastPosterError);
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<span data-i18n="btnExportPoster">${B().ui.btnExportPoster}</span>`;
  }
}

function closePosterModal() {
  els.posterModal.classList.add("hidden");
}

/* ==================== SOUND UI ==================== */
const SOUND_SVG_ON = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M11 5L6 9H3v6h3l5 4V5z" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
`;
const SOUND_SVG_OFF = `
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M11 5L6 9H3v6h3l5 4V5z" />
    <line x1="22" y1="9" x2="16" y2="15" />
    <line x1="16" y1="9" x2="22" y2="15" />
  </svg>
`;

function syncSoundUI() {
  const { ui } = B();
  const on = soundFX.enabled;
  els.soundIcon.innerHTML = on ? SOUND_SVG_ON : SOUND_SVG_OFF;
  els.soundLabel.textContent = on ? ui.soundOn : ui.soundOff;
  els.toggleSound.classList.toggle("muted", !on);
}

/* ==================== HASH ROUTING ==================== */
function handleInitialHash() {
  const hash = window.location.hash;
  if (hash === "#gallery") {
    renderGallery();
    switchView("gallery", { updateHash: false });
    return;
  }
  const match = hash.match(/^#r=([A-Za-z0-9_!-]+)$/);
  if (match) {
    const rawSlug = match[1].toUpperCase().replace(/[^A-Z0-9]/g, "");
    const mappedSlug = LEGACY_SLUG_MAP[rawSlug] || rawSlug;
    const found = Object.values(PERSONALITIES).find(
      (p) => p.slug.toUpperCase() === mappedSlug || p.key.toUpperCase() === mappedSlug
    );
    if (found) {
      showResult(
        {
          key: found.key,
          scores: { ...found.defaultScores },
          matchPct: 95,
          isSharedPreview: true,
        },
        { updateHash: false }
      );
      return;
    }
  }
  switchView("home", { updateHash: false });
}

/* ==================== EVENT BINDINGS ==================== */
function bindEvents() {
  els.navHome.addEventListener("click", () => {
    soundFX.playWoodClick(440);
    switchView("home");
  });

  els.langSwitch?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-lang]");
    if (!btn) return;
    setLanguage(btn.dataset.lang, { syncUrl: true, playSound: true });
  });

  els.navGallery.addEventListener("click", () => {
    soundFX.playWoodClick(500);
    trackEvent("gallery_open", { source: "topbar", lang: state.lang });
    renderGallery();
    switchView("gallery");
  });

  els.toggleSound.addEventListener("click", () => {
    soundFX.toggle();
    syncSoundUI();
    const { ui } = B();
    showToast(soundFX.enabled ? ui.toastSoundOn : ui.toastSoundOff);
  });

  els.quizModePicker?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-quiz-mode]");
    if (!card) return;
    const mode = card.dataset.quizMode;
    if (mode === state.quizMode) return;
    soundFX.playWoodClick(mode === "full" ? 560 : 480);
    state.quizMode = mode;
    syncModePickerUI();
  });

  els.btnStartQuiz.addEventListener("click", () => startQuiz());
  els.btnGalleryStart.addEventListener("click", () => startQuiz());
  els.btnRetake.addEventListener("click", () => startQuiz());
  els.btnUpgradeFull?.addEventListener("click", () => startQuiz("full"));

  els.btnOpenGallery.addEventListener("click", () => {
    soundFX.playWoodClick(500);
    renderGallery();
    switchView("gallery");
  });

  els.btnResultGallery.addEventListener("click", () => {
    soundFX.playWoodClick(500);
    renderGallery();
    switchView("gallery");
  });

  // Home Marquee & Faction clicks
  els.heroMarquee.addEventListener("click", (e) => {
    const ipBtn = e.target.closest("[data-preview-ip]");
    if (ipBtn) {
      openIpModal(ipBtn.dataset.previewIp);
      return;
    }
    const btn = e.target.closest("[data-preview-key]");
    if (btn) openCharModal(btn.dataset.previewKey);
  });

  els.homeFactionGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-jump-faction]");
    if (!card) return;
    soundFX.playWoodClick(500);
    state.galleryTab = "types";
    state.galleryFilter = card.dataset.jumpFaction;
    updateFilterChips();
    renderGallery();
    switchView("gallery");
  });

  // Quiz controls (7-point Likert scale click & desktop hover preview)
  els.questionOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-likert-idx]");
    if (btn) selectOption(Number(btn.dataset.likertIdx));
  });
  els.questionOptions.addEventListener("mouseover", (e) => {
    const btn = e.target.closest("[data-likert-idx]");
    if (!btn || state.advancing) return;
    const { ui, questions: allLocalized } = B();
    const q = getCurrentQuestion(allLocalized);
    if (q) updateLikertFeedback(Number(btn.dataset.likertIdx), q, ui);
  });
  els.questionOptions.addEventListener("mouseout", (e) => {
    if (!e.target.closest("[data-likert-idx]") || state.advancing) return;
    const { ui, questions: allLocalized } = B();
    const q = getCurrentQuestion(allLocalized);
    if (!q) return;
    const prevVal = state.answersById[q.id];
    const prevIdx = prevVal != null ? LIKERT_VALUES.indexOf(prevVal) : null;
    updateLikertFeedback(prevIdx != null && prevIdx >= 0 ? prevIdx : null, q, ui);
  });

  els.btnQuizBack.addEventListener("click", goPrevQuestion);
  els.btnQuizExit.addEventListener("click", () => {
    soundFX.playBack();
    switchView("home");
  });

  // Result actions
  els.resultArtSwitch.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-art-mode]");
    if (!btn) return;
    const mode = btn.dataset.artMode;
    if (mode === state.resultArtMode) return;
    soundFX.playWoodClick(mode === "scene" ? 560 : 480);
    state.resultArtMode = mode;
    updateResultArtwork();
  });

  els.btnExportPoster.addEventListener("click", handleExportPoster);

  els.posterArtSwitch.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-art-mode]");
    if (!btn) return;
    const mode = btn.dataset.artMode;
    if (mode === state.posterArtMode) return;
    soundFX.playWoodClick(mode === "scene" ? 560 : 480);
    try {
      await renderPosterIntoModal(mode);
    } catch (_) {
      showToast(B().ui.toastPosterSwitchError);
    }
  });

  const copyCurrentShare = () => {
    if (!state.activeResult) return;
    const { ui, personalities } = B();
    const p = personalities[state.activeResult.key];
    soundFX.playWoodClick(580);
    trackEvent("share_copy", { code: p.code, lang: state.lang });
    copyText(buildDynamicShareText(p, state.activeResult), ui.toastShareCopied);
  };

  els.btnCopyShare.addEventListener("click", copyCurrentShare);
  els.btnCopyShare2.addEventListener("click", copyCurrentShare);
  els.btnPosterCopyText.addEventListener("click", copyCurrentShare);

  els.resultShadowBanner?.addEventListener("click", () => {
    const key = els.resultShadowBanner.dataset.shadowKey;
    if (key) openCharModal(key);
  });

  els.resultMemeIpGrid?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-meme-ip-id]");
    if (!card || !state.activeResult) return;
    const nextId = card.dataset.memeIpId;
    if (nextId === state.activeResult.activeIpId) return;
    soundFX.playWoodClick(540);
    state.activeResult.activeIpId = nextId;
    updateResultArtwork();
    renderMemeIpCards();
  });

  els.btnCopyLink.addEventListener("click", () => {
    if (!state.activeResult) return;
    const { ui, personalities } = B();
    const p = personalities[state.activeResult.key];
    const url = `${window.location.origin}${buildUrl(`#r=${p.slug}`)}`;
    soundFX.playWoodClick(580);
    trackEvent("link_copy", { code: p.code, lang: state.lang });
    copyText(url, ui.toastLinkCopied);
  });

  els.resultCompatGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-preview-key]");
    if (card) openCharModal(card.dataset.previewKey);
  });

  // Gallery tab, filter, art mode & card clicks
  els.galleryModeTabs?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-gallery-tab]");
    if (!tab) return;
    const nextTab = tab.dataset.galleryTab;
    if (nextTab === state.galleryTab) return;
    soundFX.playWoodClick(nextTab === "ips" ? 560 : 490);
    state.galleryTab = nextTab;
    renderGallery();
  });

  els.galleryFilters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-faction]");
    if (!chip) return;
    soundFX.playWoodClick(490);
    state.galleryFilter = chip.dataset.faction;
    updateFilterChips();
    renderGallery();
  });

  els.galleryArtSwitch.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-art-mode]");
    if (!btn) return;
    const mode = btn.dataset.artMode;
    if (mode === state.galleryArtMode) return;
    soundFX.playWoodClick(mode === "scene" ? 560 : 480);
    state.galleryArtMode = mode;
    renderGallery();
  });

  els.galleryGrid.addEventListener("click", (e) => {
    const dexCard = e.target.closest("[data-dex-key]");
    if (dexCard) {
      openCharModal(dexCard.dataset.dexKey);
      return;
    }
    const ipCard = e.target.closest("[data-ip-key]");
    if (ipCard) openIpModal(ipCard.dataset.ipKey);
  });

  // Modals close
  els.modalCharClose.addEventListener("click", closeCharModal);
  els.charModal.addEventListener("click", (e) => {
    if (e.target === els.charModal) closeCharModal();
  });

  els.modalPosterClose.addEventListener("click", closePosterModal);
  els.posterModal.addEventListener("click", (e) => {
    if (e.target === els.posterModal) closePosterModal();
  });

  // Keyboard shortcuts
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeCharModal();
      closePosterModal();
      return;
    }
    const modalOpen =
      !els.charModal.classList.contains("hidden") || !els.posterModal.classList.contains("hidden");
    if (modalOpen || state.view !== "quiz") return;
    if (["1", "2", "3", "4", "5", "6", "7"].includes(e.key)) {
      selectOption(Number(e.key) - 1);
    } else if (e.key === "ArrowLeft" || e.key === "Backspace") {
      e.preventDefault();
      goPrevQuestion();
    }
  });

  window.addEventListener("hashchange", handleInitialHash);
}

function updateFilterChips() {
  els.galleryFilters.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.faction === state.galleryFilter);
  });
}

/* ==================== INIT ==================== */
function init() {
  applyStaticTranslations();
  syncSoundUI();
  updateUnlockCounters();
  fetchGlobalTesterCount();
  renderHome();
  renderGallery();
  bindEvents();
  handleInitialHash();
}

init();
