(() => {
  "use strict";
  const style = typeof getComputedStyle === "function" && document?.documentElement
    ? getComputedStyle(document.documentElement)
    : { getPropertyValue: () => "" };
  const parseHex = raw => {
    const clean = (raw || "").trim().replace(/^#/, "");
    if (clean.length === 3) return Array.from(clean, c => parseInt(c + c, 16));
    if (clean.length === 6) return clean.match(/../g).map(v => parseInt(v, 16));
    return null;
  };
  const pigment = (names, fallback) => {
    for (const name of names) {
      const parsed = parseHex(style.getPropertyValue(name));
      if (parsed) return parsed;
    }
    return parseHex(fallback);
  };

  // Drawings stay on the same light paper, regardless of when the reader loads them.
  const paper = pigment(["--folio-paper"], "#F1F7F0");
  const ink = pigment(["--folio-blue"], "#1A429A");
  const yellow = pigment(["--folio-yellow"], "#F6C324");
  const okRgb = pigment(["--folio-ok"], "#15805B");
  const warnRgb = pigment(["--folio-warn"], "#C83E37");

  const blend = (a, b, weight) => a.map((channel, i) => Math.round(channel + (b[i] - channel) * weight));
  const hex = rgb => "#" + rgb.map(channel => channel.toString(16).padStart(2, "0")).join("");

  const primary = blend(ink, paper, 0.14);
  const colors = {
    ink: hex(ink),
    accent: hex(primary),
    muted: hex(blend(ink, paper, 0.45)),
    warn: hex(warnRgb),
    pale: hex(blend(paper, yellow, 0.22)),
    teal: hex(okRgb),
    ok: hex(okRgb),
    yellow: hex(yellow)
  };
  const native = new Set([hex(paper), ...Object.values(colors)]);
  const painted = new Map();

  // Harmonize legacy diagram pigments with the cotton / ultramarine / chrome-yellow
  // palette while preserving semantic green (pass/valid) and soft red (counterexample/fail).
  function tone(color) {
    if (typeof color !== "string" || color === "none" || color === "transparent") return color;
    if (painted.has(color)) return painted.get(color);
    let value = color.toLowerCase(), alpha = 1, rgb;
    if (value === "white") return hex(paper);
    if (value === "black") return "#101E3A";
    if (/^#(?:[a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/.test(value)) {
      let parts = value.slice(1);
      if (parts.length === 3 || parts.length === 4) parts = Array.from(parts, c => c + c).join("");
      if (parts.length === 8) alpha = parseInt(parts.slice(6), 16) / 255;
      value = "#" + parts.slice(0, 6);
      rgb = parts.slice(0, 6).match(/../g).map(part => parseInt(part, 16));
    } else {
      const rgba = value.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\s*\)$/);
      if (!rgba) return color;
      rgb = rgba.slice(1, 4).map(Number);
      alpha = Number(rgba[4] ?? 1);
    }
    if (!native.has(value)) {
      const [r, g, b] = rgb;
      const lightness = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      const isSemanticRed = r > g + 28 && r > b + 28 && lightness < 185;
      const isSemanticGreen = g > r + 14 && g > b + 6;
      const isWarmGold = r > b + 24 && g > b + 14 && !isSemanticRed;

      let swatch = ink;
      if (isSemanticRed) swatch = warnRgb;
      else if (isSemanticGreen) swatch = okRgb;
      else if (isWarmGold) swatch = yellow;

      const density = Math.min(1, (255 - lightness) / (chroma > 15 ? 150 : 215));
      rgb = blend(paper, swatch, density);
    }
    const result = alpha === 1 ? hex(rgb) : "rgba(" + rgb.join(",") + "," + alpha.toFixed(3) + ")";
    painted.set(color, result);
    return result;
  }

  // Keep mathematical semantic color words ("绿" / "红") intact so captions match
  // the restored green (satisfied) and red (counterexample) visual cues.
  function text(value) {
    if (typeof value !== "string") return value;
    const names = {紫: "群青", 蓝: "群青", 橙: "铬黄"};
    return value
      .replace(/紫橙/g, "群青和铬黄")
      .replace(/([紫蓝橙])(?=色|线|点|带|圈|弧|块|区|图|条|轴|边|框|柱|箭头|向量)/g, (_, name) => names[name]);
  }

  window.AtlasPalette = {colors, paper, ink, yellow, ok: okRgb, warn: warnRgb, blend, hex, tone, text};
})();
