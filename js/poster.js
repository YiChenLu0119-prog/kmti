/* HTML5 Canvas — 一键生成 9:16 高清竖版 KMTI 鉴定海报 PNG（支持 简 / 繁 / EN） */

import { getLocalizedBundle } from "../data/i18n.js";

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth, isEnglish = false) {
  if (isEnglish) {
    const words = String(text).split(/\s+/);
    const lines = [];
    let line = "";
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  // Mixed CJK + Latin tokenizer: keeps English words/numbers intact and attaches closing punctuation (避头点)
  const rawTokens = String(text).match(/[A-Za-z0-9._+-]+|\s+|./gu) || [];
  const closingPunct = /^[。，、！？；：”’」』）】》.,!?;:)\]]$/;
  const tokens = [];
  for (const tok of rawTokens) {
    if (tokens.length > 0 && closingPunct.test(tok)) {
      tokens[tokens.length - 1] += tok;
    } else {
      tokens.push(tok);
    }
  }
  const lines = [];
  let line = "";
  for (const tok of tokens) {
    const test = line + tok;
    if (ctx.measureText(test).width > maxWidth && line.length > 0) {
      lines.push(line.trimEnd());
      line = tok.trimStart();
    } else {
      line = test;
    }
  }
  if (line.trim()) lines.push(line.trimEnd());
  return lines;
}

export async function generatePosterDataUrl({
  personality,
  scores,
  matchPct,
  matchedIps = [],
  activeIp = null,
  artMode = "avatar",
  lang = "zh-CN",
}) {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch (_) {}
  }

  const bundle = getLocalizedBundle(lang);
  const { ui, factions, axes } = bundle;
  const isEn = bundle.lang === "en";
  const isTC = bundle.lang === "zh-TW";
  const p = bundle.personalities[personality.key] || personality;
  const faction = factions[p.faction];

  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const serifFont = isEn
    ? '"Outfit", -apple-system, BlinkMacSystemFont, sans-serif'
    : isTC
      ? '"Noto Serif TC", "Noto Serif SC", "PingFang TC", "Songti TC", serif'
      : '"Noto Serif SC", "Songti SC", "STSong", serif';
  const sansFont = isTC
    ? '"Outfit", "PingFang TC", "Noto Sans TC", -apple-system, sans-serif'
    : '"Outfit", "PingFang SC", "Hiragino Sans GB", -apple-system, sans-serif';

  // 1. Warm Washi Paper Background
  ctx.fillStyle = "#F5EFE1";
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural drafting grid
  ctx.strokeStyle = "rgba(29, 26, 22, 0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x <= W; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }
  for (let y = 0; y <= H; y += 48) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Outer Poster Double Frame
  const pad = 44;
  drawRoundedRect(ctx, pad, pad, W - pad * 2, H - pad * 2, 36);
  ctx.fillStyle = "#FCF8EE";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#1D1A16";
  ctx.stroke();

  // Inner accent top ribbon
  drawRoundedRect(ctx, pad + 18, pad + 18, W - (pad + 18) * 2, 118, 22);
  ctx.fillStyle = faction.accent;
  ctx.fill();

  // Top Header Text
  ctx.fillStyle = "#FCF8EE";
  ctx.font = `800 ${isEn ? 28 : 32}px ${sansFont}`;
  ctx.textBaseline = "middle";
  ctx.fillText(ui.posterHeaderLeft, pad + 44, pad + 77);

  ctx.textAlign = "right";
  ctx.font = `700 22px ${sansFont}`;
  ctx.fillStyle = "rgba(252, 248, 238, 0.9)";
  ctx.fillText(ui.posterHeaderRight, W - pad - 44, pad + 77);
  ctx.textAlign = "left";

  // Faction badge & Rarity row
  const metaY = 222;
  const factionLabel = ui.factionBadge(faction.seal, faction.name);
  ctx.font = `700 ${isEn ? 22 : 24}px ${sansFont}`;
  const badgeW = Math.min(460, Math.max(220, Math.ceil(ctx.measureText(factionLabel).width) + 46));
  drawRoundedRect(ctx, 84, metaY - 24, badgeW, 48, 24);
  ctx.fillStyle = faction.accentSoft;
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = faction.accent;
  ctx.stroke();

  ctx.fillStyle = faction.accentDeep;
  ctx.fillText(factionLabel, 107, metaY + 1, badgeW - 44);

  ctx.textAlign = "right";
  ctx.fillStyle = "#5C5347";
  ctx.font = `700 ${isEn ? 22 : 24}px ${sansFont}`;
  ctx.fillText(ui.posterMatchPrefix(p.rarity, matchPct), W - 84, metaY + 1);
  ctx.textAlign = "left";

  // Character Artwork Frame (Die-Cut Collectible Look)
  const artSize = 480;
  const artX = (W - artSize) / 2;
  const artY = 266;

  // Offset shadow behind frame
  drawRoundedRect(ctx, artX + 12, artY + 12, artSize, artSize, 40);
  ctx.fillStyle = faction.accent;
  ctx.fill();

  drawRoundedRect(ctx, artX, artY, artSize, artSize, 40);
  ctx.fillStyle = "#F7F1E3";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#1D1A16";
  ctx.stroke();

  const imgSrc =
    artMode === "scene"
      ? activeIp?.scene || p.scene || p.image
      : activeIp?.avatar || p.avatar || p.image;
  try {
    const img = await loadImage(imgSrc);
    ctx.save();
    drawRoundedRect(ctx, artX + 5, artY + 5, artSize - 10, artSize - 10, 35);
    ctx.clip();
    ctx.drawImage(img, artX + 5, artY + 5, artSize - 10, artSize - 10);
    ctx.restore();
  } catch (_) {}

  // Hanko Red/Faction Stamp on top-right corner of artwork
  const stampX = artX + artSize - 62;
  const stampY = artY + 62;
  ctx.save();
  ctx.translate(stampX, stampY);
  ctx.rotate(-0.14);
  drawRoundedRect(ctx, -40, -40, 80, 80, 16);
  ctx.fillStyle = "#FCF8EE";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#D94426";
  ctx.stroke();
  ctx.fillStyle = "#D94426";
  ctx.font = isEn ? `900 26px ${sansFont}` : `900 42px ${serifFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(faction.seal, 0, isEn ? 1 : 3);
  ctx.restore();
  ctx.textAlign = "left";

  // Featured Meme IP Pill overlapping bottom-center of portrait
  const ipPillLabel = activeIp ? `${activeIp.code} · ${activeIp.name}` : p.code;
  ctx.font = `800 ${isEn ? 26 : 28}px ${sansFont}`;
  const pillW = Math.min(460, Math.max(240, Math.ceil(ctx.measureText(ipPillLabel).width) + 56));
  const pillH = 58;
  const pillX = (W - pillW) / 2;
  const pillY = artY + artSize - 29;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 29);
  ctx.fillStyle = "#1D1A16";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#FCF8EE";
  ctx.stroke();

  ctx.fillStyle = "#FCF8EE";
  ctx.textAlign = "center";
  ctx.fillText(ipPillLabel, W / 2, pillY + pillH / 2 + 2, pillW - 36);

  // Big 4-Letter Code + Archetype Headline (auto-scales gracefully)
  const headline = `${p.code} · ${p.name}`;
  ctx.fillStyle = "#1D1A16";
  let titleSize = isEn ? 52 : 66;
  ctx.font = `900 ${titleSize}px ${serifFont}`;
  while (titleSize > 38 && ctx.measureText(headline).width > W - 180) {
    titleSize -= 4;
    ctx.font = `900 ${titleSize}px ${serifFont}`;
  }
  ctx.fillText(headline, W / 2, 836);

  ctx.fillStyle = faction.accent;
  ctx.font = `700 ${isEn ? 21 : 23}px ${sansFont}`;
  ctx.fillText(p.english, W / 2, 886);

  // 4-Letter Live Decoder Strip (4 pills side-by-side)
  const axisList = ["social", "trick", "grind", "gear"];
  const chipGap = 14;
  const chipTotalW = W - 168;
  const chipW = (chipTotalW - chipGap * 3) / 4;
  const chipY = 914;
  const chipH = 78;
  axisList.forEach((axisId, i) => {
    const axis = axes[axisId];
    const pctRight = Math.max(4, Math.min(96, Math.round(scores[axisId] ?? 50)));
    const pctLeft = 100 - pctRight;
    const leftWins = pctLeft >= pctRight;
    const letter = leftWins ? axis.leftLabel : axis.rightLabel;
    const shortName = leftWins ? axis.leftShort || axis.leftName : axis.rightShort || axis.rightName;
    const domPct = leftWins ? pctLeft : pctRight;
    const cx = 84 + i * (chipW + chipGap);

    drawRoundedRect(ctx, cx + 3, chipY + 3, chipW, chipH, 16);
    ctx.fillStyle = faction.accent;
    ctx.fill();

    drawRoundedRect(ctx, cx, chipY, chipW, chipH, 16);
    ctx.fillStyle = "#F5EFE1";
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "#1D1A16";
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = faction.accentDeep;
    ctx.font = `900 30px ${sansFont}`;
    ctx.fillText(letter, cx + chipW / 2, chipY + 28);

    ctx.fillStyle = "#1D1A16";
    ctx.font = `700 ${isEn ? 17 : 20}px ${sansFont}`;
    ctx.fillText(`${shortName} ${domPct}%`, cx + chipW / 2, chipY + 58, chipW - 14);
  });

  ctx.textAlign = "left";

  // Viral Layer 2 Banner: "在剑玉圈你可能是：..."
  const ipBannerY = 1014;
  const ipBannerW = W - 168;
  const ipNamesStr =
    matchedIps && matchedIps.length > 0
      ? matchedIps
          .slice(0, 2)
          .map((ip) => `${ip.code} ${ip.name}`)
          .join("  ×  ")
      : "";
  let nextBlockY = ipBannerY;
  if (ipNamesStr) {
    const ipBannerH = 92;
    drawRoundedRect(ctx, 84, ipBannerY, ipBannerW, ipBannerH, 22);
    ctx.fillStyle = faction.accentSoft;
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = faction.accent;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.fillStyle = faction.accentDeep;
    ctx.font = `800 ${isEn ? 19 : 21}px ${sansFont}`;
    ctx.fillText(ui.posterMemePrefix, W / 2, ipBannerY + 29);

    ctx.fillStyle = "#1D1A16";
    ctx.font = `900 ${isEn ? 26 : 31}px ${serifFont}`;
    ctx.fillText(ipNamesStr, W / 2, ipBannerY + 66, ipBannerW - 44);
    ctx.textAlign = "left";
    nextBlockY = ipBannerY + ipBannerH + 20;
  }

  // Signature Verdict Quote Box (uses active IP quip if switched, else archetype tagline)
  const quoteY = nextBlockY;
  const quoteW = W - 168;
  const quoteText = activeIp?.quip && matchedIps[0] && activeIp.id !== matchedIps[0].id
    ? activeIp.quip
    : p.tagline;
  ctx.font = isEn ? `700 24px ${sansFont}` : `600 27px ${serifFont}`;
  const quoteLines = wrapText(ctx, ui.quoteWrap(quoteText), quoteW - 64, isEn).slice(0, 2);
  const quoteLineH = isEn ? 35 : 38;
  const quoteH = 38 + quoteLines.length * quoteLineH;

  drawRoundedRect(ctx, 84, quoteY, quoteW, quoteH, 22);
  ctx.fillStyle = "#F5EFE1";
  ctx.fill();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = "rgba(29, 26, 22, 0.16)";
  ctx.stroke();

  // Left vertical bar
  drawRoundedRect(ctx, 100, quoteY + 16, 8, quoteH - 32, 4);
  ctx.fillStyle = faction.accent;
  ctx.fill();

  ctx.fillStyle = "#1D1A16";
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, 128, quoteY + 37 + idx * quoteLineH);
  });

  // 4-Axis Bars Section
  const barsStartY = quoteY + quoteH + 30;
  ctx.fillStyle = "#6B6155";
  ctx.font = `700 21px ${sansFont}`;
  ctx.fillText(ui.posterSpectrumHeading, 84, barsStartY);

  axisList.forEach((axisId, i) => {
    const axis = axes[axisId];
    const pctRight = Math.max(8, Math.min(92, Math.round(scores[axisId] ?? 50)));
    const pctLeft = 100 - pctRight;
    const isLeftDominant = pctLeft >= pctRight;
    const y = barsStartY + 42 + i * 64;

    // Labels
    ctx.font = `700 ${isEn ? 21 : 23}px ${sansFont}`;
    ctx.fillStyle = isLeftDominant ? "#1D1A16" : "#8A8073";
    ctx.textAlign = "left";
    ctx.fillText(`${axis.leftLabel} · ${axis.leftName} ${pctLeft}%`, 84, y);

    ctx.fillStyle = !isLeftDominant ? "#1D1A16" : "#8A8073";
    ctx.textAlign = "right";
    ctx.fillText(`${pctRight}% ${axis.rightName} · ${axis.rightLabel}`, W - 84, y);

    // Track
    const trackX = 84;
    const trackY = y + 18;
    const trackW = W - 168;
    const trackH = 16;
    drawRoundedRect(ctx, trackX, trackY, trackW, trackH, 8);
    ctx.fillStyle = "#E8DFCD";
    ctx.fill();

    // Fill from center
    const markerX = trackX + (trackW * pctRight) / 100;
    const fillStart = Math.min(trackX + trackW / 2, markerX);
    const fillWidth = Math.max(12, Math.abs(markerX - (trackX + trackW / 2)));
    drawRoundedRect(ctx, fillStart, trackY, fillWidth, trackH, 8);
    ctx.fillStyle = faction.accent;
    ctx.fill();

    // Center tick
    ctx.fillStyle = "#FCF8EE";
    ctx.fillRect(trackX + trackW / 2 - 2, trackY, 4, trackH);

    // Wooden bead marker
    ctx.beginPath();
    ctx.arc(markerX, trackY + trackH / 2, 12, 0, Math.PI * 2);
    ctx.fillStyle = "#FCF8EE";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#1D1A16";
    ctx.stroke();
  });

  ctx.textAlign = "left";

  // Bottom Prescription Strip (Signature Moment + Gear) — anchored safely above footer
  const rxY = Math.min(barsStartY + 312, H - 266);
  drawRoundedRect(ctx, 84, rxY, W - 168, 118, 22);
  ctx.fillStyle = faction.accentSoft;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = faction.border;
  ctx.stroke();

  ctx.fillStyle = faction.accentDeep;
  ctx.font = `800 ${isEn ? 20 : 22}px ${sansFont}`;
  const labelW = Math.max(
    ctx.measureText(ui.rxTrickLabel).width,
    ctx.measureText(ui.rxGearLabel).width
  );
  const rxValX = Math.ceil(112 + labelW + 24);
  ctx.fillText(ui.rxTrickLabel, 112, rxY + 38);
  ctx.fillText(ui.rxGearLabel, 112, rxY + 82);

  ctx.fillStyle = "#1D1A16";
  ctx.font = `600 ${isEn ? 22 : 24}px ${sansFont}`;
  const rxMaxW = W - 84 - 28 - rxValX;
  ctx.fillText(p.signatureTrick, rxValX, rxY + 38, rxMaxW);
  ctx.fillText(p.signatureGear, rxValX, rxY + 82, rxMaxW);

  // Footer
  const footerY = H - 96;
  ctx.strokeStyle = "rgba(29, 26, 22, 0.14)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(84, footerY - 34);
  ctx.lineTo(W - 84, footerY - 34);
  ctx.stroke();

  ctx.fillStyle = "#1D1A16";
  ctx.font = `800 ${isEn ? 24 : 26}px ${sansFont}`;
  ctx.fillText(ui.posterFooterLeft, 84, footerY);

  ctx.fillStyle = "#6B6155";
  ctx.font = `600 ${isEn ? 20 : 22}px ${sansFont}`;
  ctx.textAlign = "right";
  ctx.fillText(ui.posterFooterRight, W - 84, footerY);

  return canvas.toDataURL("image/png");
}
