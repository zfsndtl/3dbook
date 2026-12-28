// 新年元旦立体绘本 — 纸艺2D画师与3页地面画布
// NOTE: paperkit-2d printCard canvas `g` is Y-UP (box = {x0, y0, x1, y1, w, h}, px = 1 print pixel).
// NOTE: paperkit-2d `shade(hex, delta)` uses ADDITIVE delta in [-1, 1].
import { rng, mix, shade, rgba } from 'papercraft/lib/paperkit-2d.js';

const INK = '#3b2416';
const PAPER_LIP = '#f8f0dc';

function paintMottledPaper(g, x0, y0, W, H, baseColor, seed = 1, mottle = 0.08, px = 0.015) {
  const r = rng(seed);
  g.fillStyle = baseColor;
  g.fillRect(x0 - 0.1, y0 - 0.1, W + 0.2, H + 0.2);
  for (let i = 0; i < 34; i++) {
    const cx = x0 + r() * W;
    const cy = y0 + r() * H;
    const rad = Math.min(W, H) * (0.09 + r() * 0.24);
    g.fillStyle = rgba(r() > 0.5 ? shade(baseColor, mottle) : shade(baseColor, -mottle), 0.18);
    g.beginPath();
    g.arc(cx, cy, rad, 0, Math.PI * 2);
    g.fill();
  }
  g.strokeStyle = rgba('#5a3d28', 0.08);
  g.lineWidth = 1.2 * px;
  for (let i = 0; i < 40; i++) {
    const fx = x0 + r() * W;
    const fy = y0 + r() * H;
    const fl = (4 + r() * 14) * px;
    const fa = r() * Math.PI * 2;
    g.beginPath();
    g.moveTo(fx, fy);
    g.lineTo(fx + Math.cos(fa) * fl, fy + Math.sin(fa) * fl);
    g.stroke();
  }
}

export function makeScallopRoofPainter({
  color = '#b84232',
  rows = 6,
  cols = 8,
  ridgeColor = '#5e3820',
  seed = 11,
} = {}) {
  return (P) => {
    const { g, box, px } = P;
    const r = rng(seed);
    const { x0, y0, x1, y1, w: W, h: H } = box;

    paintMottledPaper(g, x0, y0, W, H, shade(color, -0.18), seed, 0.07, px);
    const rowH = H / rows;
    const colW = W / cols;

    for (let row = 0; row < rows; row++) {
      const stagger = (row % 2) * (colW * 0.5);
      const bottomY = y0 + row * rowH;
      const topY = bottomY + rowH * 1.15;

      g.fillStyle = rgba('#1c0c05', 0.30);
      g.fillRect(x0 - colW, bottomY - rowH * 0.18, W + colW * 2, rowH * 0.24);

      for (let col = -1; col <= cols + 1; col++) {
        const cx = x0 + col * colW + stagger;
        const rx = colW * 0.52;
        const tileCol = shade(color, (r() - 0.5) * 0.16);

        g.save();
        const arcCY = bottomY + rowH * 0.42;
        g.beginPath();
        g.moveTo(cx - rx, topY);
        g.lineTo(cx + rx, topY);
        g.lineTo(cx + rx, arcCY);
        g.arc(cx, arcCY, rx, 0, Math.PI, true);
        g.closePath();

        const grad = g.createLinearGradient(cx, topY, cx, bottomY);
        grad.addColorStop(0, shade(tileCol, 0.10));
        grad.addColorStop(0.60, tileCol);
        grad.addColorStop(1, shade(tileCol, -0.22));
        g.fillStyle = grad;
        g.fill();

        g.strokeStyle = INK;
        g.lineWidth = Math.max(1.8 * px, 0.024);
        g.stroke();

        g.beginPath();
        g.arc(cx, arcCY + rowH * 0.04, rx * 0.80, -0.18 * Math.PI, -0.82 * Math.PI, true);
        g.strokeStyle = rgba(PAPER_LIP, 0.78);
        g.lineWidth = Math.max(1.8 * px, 0.020);
        g.stroke();

        g.beginPath();
        g.moveTo(cx - rx * 0.26, topY - rowH * 0.10);
        g.lineTo(cx - rx * 0.26, bottomY + rowH * 0.28);
        g.strokeStyle = rgba('#fff5e0', 0.22);
        g.lineWidth = Math.max(1.2 * px, 0.015);
        g.stroke();
        g.restore();
      }
    }

    const beamH = rowH * 0.36;
    g.fillStyle = ridgeColor;
    g.fillRect(x0 - 0.1, y1 - beamH, W + 0.2, beamH + 0.1);
    g.strokeStyle = INK;
    g.lineWidth = Math.max(2 * px, 0.024);
    g.strokeRect(x0 - 0.1, y1 - beamH, W + 0.2, beamH + 0.1);

    g.fillStyle = shade(ridgeColor, -0.15);
    g.fillRect(x0 - 0.1, y0 - 0.05, W + 0.2, rowH * 0.16);
  };
}

export function makeThatchRoofPainter({ color = '#c79546', tiers = 5, seed = 23 } = {}) {
  return (P) => {
    const { g, box, px } = P;
    const r = rng(seed);
    const { x0, y0, x1, y1, w: W, h: H } = box;

    paintMottledPaper(g, x0, y0, W, H, shade(color, -0.18), seed, 0.08, px);
    const tierH = H / tiers;
    for (let t = 0; t < tiers; t++) {
      const bottomY = y0 + t * tierH;
      const topY = bottomY + tierH * 1.16;
      const tierCol = shade(color, (t - 2) * 0.045);

      g.fillStyle = rgba('#2e1a09', 0.26);
      g.beginPath();
      g.moveTo(x0, topY);
      g.lineTo(x1, topY);
      for (let i = 24; i >= 0; i--) {
        const sx = x0 + (W * i) / 24;
        const jag = ((i % 2) * 2 - 1) * tierH * 0.12 + (r() - 0.5) * tierH * 0.08;
        g.lineTo(sx, bottomY - tierH * 0.12 + jag);
      }
      g.closePath();
      g.fill();

      g.beginPath();
      g.moveTo(x0, topY);
      g.lineTo(x1, topY);
      for (let i = 24; i >= 0; i--) {
        const sx = x0 + (W * i) / 24;
        const jag = ((i % 2) * 2 - 1) * tierH * 0.13 + (r() - 0.5) * tierH * 0.07;
        g.lineTo(sx, bottomY + jag);
      }
      g.closePath();
      const grad = g.createLinearGradient(0, topY, 0, bottomY);
      grad.addColorStop(0, shade(tierCol, 0.12));
      grad.addColorStop(1, shade(tierCol, -0.16));
      g.fillStyle = grad;
      g.fill();
      g.strokeStyle = INK;
      g.lineWidth = Math.max(1.6 * px, 0.02);
      g.stroke();

      for (let s = 0; s < 42; s++) {
        const sx = x0 + r() * W;
        const sy = topY - r() * tierH * 0.25;
        g.strokeStyle = r() > 0.45 ? rgba('#5c3916', 0.36) : rgba('#fff2cf', 0.46);
        g.lineWidth = Math.max(1.1 * px, 0.013);
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx + (r() - 0.5) * 0.08, bottomY + 0.02);
        g.stroke();
      }
    }

    const bh = tierH * 0.32;
    g.fillStyle = '#7c5126';
    g.fillRect(x0 - 0.1, y1 - bh, W + 0.2, bh + 0.1);
    g.strokeStyle = INK;
    g.lineWidth = Math.max(2 * px, 0.024);
    g.strokeRect(x0 - 0.1, y1 - bh, W + 0.2, bh + 0.1);
    for (let k = 1; k < 8; k++) {
      const kx = x0 + (W * k) / 8;
      g.beginPath(); g.moveTo(kx, y1 - bh); g.lineTo(kx, y1); g.stroke();
    }
  };
}

export function makeChineseWallPainter({
  plaster = '#efe3c8',
  wood = '#6b4022',
  stone = '#8f9084',
  hasDoor = true,
  windows = 2,
  stories = 1,
  awningColor = null,
  plaqueText = null,
  warmGlow = false,
  seed = 31,
} = {}) {
  return (P) => {
    const { g, box, px } = P;
    const r = rng(seed);
    const { x0, y0, x1, y1, w: W, h: H } = box;

    paintMottledPaper(g, x0, y0, W, H, plaster, seed, 0.05, px);

    const plinthH = H * 0.18;
    g.fillStyle = shade(stone, -0.15);
    g.fillRect(x0, y0, W, plinthH);
    const stoneCols = 7, stoneRows = 2;
    const sw = W / stoneCols, sh = plinthH / stoneRows;
    for (let sr = 0; sr < stoneRows; sr++) {
      const off = (sr % 2) * sw * 0.45;
      for (let sc = -1; sc <= stoneCols; sc++) {
        const bx = x0 + sc * sw + off + 0.02;
        const by = y0 + sr * sh + 0.02;
        g.fillStyle = shade(stone, (r() - 0.5) * 0.16);
        g.beginPath();
        g.roundRect(bx, by, sw - 0.04, sh - 0.04, 0.04);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = Math.max(1.5 * px, 0.018);
        g.stroke();
        g.fillStyle = rgba(PAPER_LIP, 0.32);
        g.fillRect(bx + 0.03, by + sh - 0.08, sw - 0.10, 0.025);
      }
    }

    const postW = Math.max(0.16, W * 0.065);
    const drawBeam = (bx, by, bw, bh) => {
      g.fillStyle = wood;
      g.fillRect(bx, by, bw, bh);
      g.fillStyle = rgba('#f8dec0', 0.16);
      g.fillRect(bx, by + bh - Math.min(0.05, bh * 0.22), bw, Math.min(0.05, bh * 0.22));
      g.strokeStyle = INK;
      g.lineWidth = Math.max(1.6 * px, 0.02);
      g.strokeRect(bx, by, bw, bh);
    };

    drawBeam(x0, y0 + plinthH, postW, H - plinthH);
    drawBeam(x1 - postW, y0 + plinthH, postW, H - plinthH);
    drawBeam(x0, y1 - postW * 0.9, W, postW * 0.9);
    drawBeam(x0, y0 + plinthH - postW * 0.1, W, postW * 0.5);

    const eshad = g.createLinearGradient(0, y1 - postW * 0.9, 0, y1 - H * 0.28);
    eshad.addColorStop(0, rgba('#2b1608', 0.30));
    eshad.addColorStop(1, rgba('#2b1608', 0));
    g.fillStyle = eshad;
    g.fillRect(x0, y1 - H * 0.28, W, H * 0.20);

    if (stories >= 2) {
      drawBeam(x0, y0 + H * 0.54, W, postW * 0.68);
      for (let i = 1; i <= 4; i++) {
        const bx = x0 + (W * i) / 5;
        drawBeam(bx - postW * 0.3, y1 - postW * 1.45, postW * 0.6, postW * 0.55);
      }
    }

    const drawWindow = (wx, wy, ww, wh) => {
      g.fillStyle = rgba('#2a1508', 0.24);
      g.fillRect(wx + 0.04, wy - 0.05, ww, wh);
      const wg = g.createRadialGradient(
        wx + ww * 0.5, wy + wh * 0.45, ww * 0.08,
        wx + ww * 0.5, wy + wh * 0.5, ww * 0.80
      );
      wg.addColorStop(0, warmGlow ? '#fffbe0' : '#fff7cc');
      wg.addColorStop(0.55, warmGlow ? '#ffe078' : '#ffd473');
      wg.addColorStop(1, warmGlow ? '#f0a236' : '#d98a36');
      g.fillStyle = wg;
      g.fillRect(wx, wy, ww, wh);

      g.strokeStyle = wood;
      g.lineWidth = Math.max(1.8 * px, 0.024);
      for (let i = 1; i < 3; i++) {
        const lx = wx + (ww * i) / 3;
        g.beginPath(); g.moveTo(lx, wy); g.lineTo(lx, wy + wh); g.stroke();
      }
      for (let j = 1; j < 3; j++) {
        const ly = wy + (wh * j) / 3;
        g.beginPath(); g.moveTo(wx, ly); g.lineTo(wx + ww, ly); g.stroke();
      }

      g.strokeStyle = wood;
      g.lineWidth = Math.max(3.5 * px, 0.048);
      g.strokeRect(wx, wy, ww, wh);
      g.strokeStyle = INK;
      g.lineWidth = Math.max(1.8 * px, 0.022);
      g.strokeRect(wx - 0.025, wy - 0.025, ww + 0.05, wh + 0.05);
      drawBeam(wx - 0.06, wy - Math.max(0.06, wh * 0.14), ww + 0.12, Math.max(0.07, wh * 0.14));
    };

    if (hasDoor) {
      const dw = W * 0.25;
      const dh = H * (stories >= 2 ? 0.34 : 0.54);
      const dx = x0 + (W - dw) * 0.5;
      const dy = y0 + plinthH;

      g.fillStyle = shade(wood, -0.06);
      g.fillRect(dx, dy, dw, dh);
      g.strokeStyle = INK;
      g.lineWidth = Math.max(1.5 * px, 0.018);
      for (let p = 1; p < 4; p++) {
        g.beginPath(); g.moveTo(dx + (dw * p) / 4, dy); g.lineTo(dx + (dw * p) / 4, dy + dh); g.stroke();
      }
      g.lineWidth = Math.max(2.2 * px, 0.028);
      g.beginPath(); g.moveTo(dx + dw * 0.5, dy); g.lineTo(dx + dw * 0.5, dy + dh); g.stroke();
      g.fillStyle = '#e5b953';
      for (const side of [-1, 1]) {
        g.beginPath();
        g.arc(dx + dw * 0.5 + side * dw * 0.12, dy + dh * 0.46, Math.max(0.04, dw * 0.055), 0, Math.PI * 2);
        g.fill();
        g.stroke();
      }
      g.strokeStyle = INK;
      g.lineWidth = Math.max(2 * px, 0.024);
      g.strokeRect(dx, dy, dw, dh);
      drawBeam(dx - 0.09, dy + dh - 0.02, dw + 0.18, postW * 0.55);

      if (windows >= 2) {
        const ww = W * 0.18;
        const wh = H * (stories >= 2 ? 0.20 : 0.28);
        const wy = stories >= 2 ? y0 + H * 0.27 : y0 + H * 0.42;
        drawWindow(x0 + postW + W * 0.05, wy, ww, wh);
        drawWindow(x1 - postW - W * 0.05 - ww, wy, ww, wh);
      }
    } else if (windows > 0) {
      const ww = W * (windows === 1 ? 0.34 : 0.24);
      const wh = H * (stories >= 2 ? 0.20 : 0.28);
      const wy = stories >= 2 ? y0 + H * 0.27 : y0 + H * 0.42;
      if (windows === 1) {
        drawWindow(x0 + (W - ww) * 0.5, wy, ww, wh);
      } else {
        drawWindow(x0 + W * 0.17, wy, ww, wh);
        drawWindow(x1 - W * 0.17 - ww, wy, ww, wh);
      }
    }

    if (stories >= 2) {
      const ww = W * 0.20;
      const wh = H * 0.20;
      const wy = y0 + H * 0.65;
      drawWindow(x0 + W * 0.18, wy, ww, wh);
      drawWindow(x1 - W * 0.18 - ww, wy, ww, wh);
    }

    if (awningColor) {
      const ayTop = stories >= 2 ? y0 + H * 0.55 : y1 - postW * 0.9;
      const ah = H * 0.11;
      const stripes = 9;
      const sw2 = (W - postW * 1.4) / stripes;
      const ax0 = x0 + postW * 0.7;
      for (let i = 0; i < stripes; i++) {
        g.fillStyle = i % 2 === 0 ? awningColor : '#f7efe0';
        g.beginPath();
        g.rect(ax0 + i * sw2, ayTop - ah * 0.72, sw2, ah * 0.72);
        g.arc(ax0 + (i + 0.5) * sw2, ayTop - ah * 0.72, sw2 * 0.48, 0, Math.PI, true);
        g.fill();
        g.strokeStyle = INK;
        g.lineWidth = Math.max(1.2 * px, 0.015);
        g.stroke();
      }
    }

    // Classical gold-inscribed horizontal plaque (e.g. "邹邑书院" / "明伦堂") — note Y-up flip for text!
    if (plaqueText) {
      const pw = W * 0.36;
      const ph = H * 0.135;
      const px0 = x0 + (W - pw) * 0.5;
      const py0 = stories >= 2 ? y0 + H * 0.545 : y1 - postW * 0.95 - ph;
      g.fillStyle = '#3c2112';
      g.fillRect(px0, py0, pw, ph);
      g.strokeStyle = '#d9b25f';
      g.lineWidth = Math.max(2 * px, 0.028);
      g.strokeRect(px0 + 0.03, py0 + 0.03, pw - 0.06, ph - 0.06);

      g.save();
      g.translate(px0 + pw * 0.5, py0 + ph * 0.5);
      g.scale(1, -1); // printCard canvas is Y-up; invert locally so text renders right-side-up!
      g.fillStyle = '#f8e2a6';
      g.font = `bold ${ph * 0.62}px "Songti SC", "STSong", serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(plaqueText, 0, 0);
      g.restore();
    }
  };
}

export function makeMountainPainter({
  topColor = '#6fa46a',
  bottomColor = '#3f6d4c',
  contourColor = '#2e5038',
  seed = 77,
} = {}) {
  return (P) => {
    const { g, box, px } = P;
    const r = rng(seed);
    const { x0, y0, x1, y1, w: W, h: H } = box;

    const grad = g.createLinearGradient(0, y1, 0, y0);
    grad.addColorStop(0, topColor);
    grad.addColorStop(0.55, mix(topColor, bottomColor, 0.55));
    grad.addColorStop(1, bottomColor);
    g.fillStyle = grad;
    g.fillRect(x0 - 0.1, y0 - 0.1, W + 0.2, H + 0.2);

    for (let i = 0; i < 24; i++) {
      const cx = x0 + r() * W;
      const cy = y0 + r() * H;
      const rad = H * (0.14 + r() * 0.24);
      g.fillStyle = rgba(r() > 0.5 ? shade(topColor, 0.10) : shade(bottomColor, -0.10), 0.18);
      g.beginPath();
      g.arc(cx, cy, rad, 0, Math.PI * 2);
      g.fill();
    }

    for (let c = 1; c <= 4; c++) {
      const cy = y0 + H * (0.76 - c * 0.16);
      g.beginPath();
      g.moveTo(x0, cy);
      for (let i = 0; i <= 24; i++) {
        const sx = x0 + (W * i) / 24;
        const wy = cy + Math.sin(i * 0.55 + c * 1.4 + seed) * H * 0.05;
        g.lineTo(sx, wy);
      }
      g.lineTo(x1, y0);
      g.lineTo(x0, y0);
      g.closePath();
      g.fillStyle = rgba(contourColor, 0.14 + c * 0.05);
      g.fill();
      g.strokeStyle = rgba(PAPER_LIP, 0.25);
      g.lineWidth = Math.max(1.6 * px, 0.02);
      g.stroke();
    }
  };
}

function paintSpreadFrameAndSpine(g, W, H, dark = false) {
  const edgeGrad = g.createRadialGradient(W * 0.5, H * 0.5, W * 0.25, W * 0.5, H * 0.5, W * 0.62);
  edgeGrad.addColorStop(0, 'rgba(255,248,232,0)');
  edgeGrad.addColorStop(1, dark ? 'rgba(12,16,28,0.28)' : 'rgba(84,56,30,0.14)');
  g.fillStyle = edgeGrad;
  g.fillRect(0, 0, W, H);

  const m = 28;
  g.strokeStyle = dark ? rgba('#d9b878', 0.35) : rgba('#6a482c', 0.34);
  g.lineWidth = 3;
  g.strokeRect(m, m, W - m * 2, H - m * 2);
  g.lineWidth = 1.2;
  g.strokeRect(m + 8, m + 8, W - (m + 8) * 2, H - (m + 8) * 2);

  const spineW = W * 0.07;
  const sg = g.createLinearGradient(W * 0.5 - spineW, 0, W * 0.5 + spineW, 0);
  sg.addColorStop(0.00, 'rgba(30,18,8,0)');
  sg.addColorStop(0.36, 'rgba(30,18,8,0.10)');
  sg.addColorStop(0.49, 'rgba(20,10,4,0.32)');
  sg.addColorStop(0.50, 'rgba(12,6,2,0.44)');
  sg.addColorStop(0.51, 'rgba(20,10,4,0.30)');
  sg.addColorStop(0.64, 'rgba(30,18,8,0.09)');
  sg.addColorStop(1.00, 'rgba(30,18,8,0)');
  g.fillStyle = sg;
  g.fillRect(W * 0.5 - spineW, 0, spineW * 2, H);

  g.strokeStyle = rgba('#2a180c', 0.34);
  g.lineWidth = 1.8;
  g.beginPath(); g.moveTo(W * 0.5, 0); g.lineTo(W * 0.5, H); g.stroke();
}

/** SPREAD 1 (Page 1): 暖金节日·元旦团圆 — Warm golden festival with lantern-lit courtyard */
export function createSpread1GroundCanvas(W = 2048, H = 1360) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(701);

  // Warm golden-orange base gradient
  const bg = g.createRadialGradient(W * 0.5, H * 0.45, W * 0.08, W * 0.5, H * 0.5, W * 0.68);
  bg.addColorStop(0, '#f5d8a0');
  bg.addColorStop(0.4, '#e8c078');
  bg.addColorStop(0.75, '#c89852');
  bg.addColorStop(1, '#8b5a32');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Soft paper texture blotches
  for (let i = 0; i < 70; i++) {
    const cx = r() * W, cy = r() * H;
    const rx = 85 + r() * 200, ry = 40 + r() * 120;
    g.fillStyle = rgba(r() > 0.5 ? '#f9e8c8' : '#deb878', 0.20);
    g.beginPath(); g.ellipse(cx, cy, rx, ry, r() * Math.PI, 0, Math.PI * 2); g.fill();
  }

  // Central courtyard gathering area — warm hearth glow
  const cg = g.createRadialGradient(W * 0.5, H * 0.52, 60, W * 0.5, H * 0.54, W * 0.28);
  cg.addColorStop(0, 'rgba(255, 235, 170, 0.55)');
  cg.addColorStop(0.45, 'rgba(255, 210, 130, 0.30)');
  cg.addColorStop(1, 'rgba(200, 130, 60, 0)');
  g.fillStyle = cg;
  g.fillRect(W * 0.15, H * 0.15, W * 0.70, H * 0.75);

  // Cobblestone / courtyard tiles on both sides
  const tileColors = ['#eddec0', '#e5d4ac', '#dbc99e', '#f0e2c4', '#d9c598'];
  const drawTiles = (x0, y0, tw, th, tcols, trows) => {
    for (let rr = 0; rr < trows; rr++) {
      const off = (rr % 2) * tw * 0.28;
      for (let cc = 0; cc < tcols; cc++) {
        const tx = x0 + cc * tw + off + 3;
        const ty = y0 + rr * th + 3;
        g.fillStyle = shade(tileColors[Math.floor(r() * tileColors.length)], (r() - 0.5) * 0.08);
        g.beginPath(); g.roundRect(tx, ty, tw - 6, th - 6, 6); g.fill();
        g.strokeStyle = rgba(INK, 0.40); g.lineWidth = 1.8; g.stroke();
      }
    }
  };
  drawTiles(W * 0.06, H * 0.18, W * 0.09, H * 0.08, 5, 8);
  drawTiles(W * 0.58, H * 0.22, W * 0.08, H * 0.075, 5, 8);

  // Red lantern glow dots scattered
  for (let i = 0; i < 35; i++) {
    const lx = 100 + r() * (W - 200), ly = 80 + r() * (H - 160);
    g.fillStyle = rgba('#e84832', 0.35 + r() * 0.3);
    g.beginPath(); g.ellipse(lx, ly, 14 + r() * 20, 22 + r() * 28, r() * Math.PI, 0, Math.PI * 2); g.fill();
    g.fillStyle = rgba('#ffeb8c', 0.55);
    g.beginPath(); g.arc(lx, ly - 3, 6 + r() * 8, 0, Math.PI * 2); g.fill();
  }

  // Gold sparkle & confetti
  for (let i = 0; i < 100; i++) {
    const sx = 80 + r() * (W - 160), sy = 80 + r() * (H - 160);
    if (Math.abs(sx - W * 0.5) < 70) continue;
    g.fillStyle = r() > 0.45 ? rgba('#ffd878', 0.7) : rgba('#f04a32', 0.55);
    g.beginPath();
    if (r() > 0.5) {
      g.arc(sx, sy, 3 + r() * 4, 0, Math.PI * 2);
    } else {
      g.roundRect(sx - 4, sy - 2, 8 + r() * 6, 4 + r() * 3, 2);
    }
    g.fill();
  }

  paintSpreadFrameAndSpine(g, W, H);
  return c;
}

/** SPREAD 2 (Page 2): 暮色告别·珍藏2026 — Twilight farewell with memory lanterns */
export function createSpread2GroundCanvas(W = 2048, H = 1360) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(702);

  // Deep twilight burgundy-to-warm gradient
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#3b2527');
  bg.addColorStop(0.35, '#4a2e3a');
  bg.addColorStop(0.65, '#5c3e36');
  bg.addColorStop(1, '#3e2422');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Soft distant warm blotches
  for (let i = 0; i < 55; i++) {
    const cx = r() * W, cy = r() * H;
    g.fillStyle = rgba(r() > 0.5 ? '#694a3c' : '#4e3135', 0.25);
    g.beginPath(); g.ellipse(cx, cy, 100 + r() * 200, 55 + r() * 130, r() * Math.PI, 0, Math.PI * 2); g.fill();
  }

  // Central memory glow — warm circle in the middle
  const mg = g.createRadialGradient(W * 0.5, H * 0.48, 40, W * 0.5, H * 0.50, W * 0.33);
  mg.addColorStop(0, 'rgba(255, 195, 120, 0.30)');
  mg.addColorStop(0.5, 'rgba(220, 155, 85, 0.14)');
  mg.addColorStop(1, 'rgba(100, 50, 30, 0)');
  g.fillStyle = mg;
  g.fillRect(W * 0.1, H * 0.08, W * 0.80, H * 0.85);

  // Distant lantern lights — scattered warm dots
  for (let i = 0; i < 45; i++) {
    const lx = 80 + r() * (W - 160), ly = 60 + r() * (H - 120);
    if (Math.abs(lx - W * 0.5) < 55) continue;
    const glow = g.createRadialGradient(lx, ly, 2, lx, ly, 25 + r() * 20);
    glow.addColorStop(0, 'rgba(255, 200, 90, 0.7)');
    glow.addColorStop(0.4, 'rgba(255, 160, 55, 0.25)');
    glow.addColorStop(1, 'rgba(200, 100, 30, 0)');
    g.fillStyle = glow;
    g.beginPath(); g.arc(lx, ly, 28 + r() * 18, 0, Math.PI * 2); g.fill();
  }

  // Memory frame-like subtle rectangles
  for (let i = 0; i < 8; i++) {
    const fx = W * 0.12 + r() * W * 0.76, fy = H * 0.12 + r() * H * 0.68;
    g.strokeStyle = rgba('#d4a75c', 0.18 + r() * 0.15);
    g.lineWidth = 2 + r() * 3;
    g.beginPath(); g.roundRect(fx - 50, fy - 40, 100 + r() * 80, 80 + r() * 60, 10); g.stroke();
  }

  // Tiny star-like sparkles (memories)
  for (let i = 0; i < 60; i++) {
    const sx = 70 + r() * (W - 140), sy = 70 + r() * (H - 140);
    g.fillStyle = rgba('#ffe4b0', 0.25 + r() * 0.4);
    g.beginPath(); g.arc(sx, sy, 1.5 + r() * 3.5, 0, Math.PI * 2); g.fill();
  }

  paintSpreadFrameAndSpine(g, W, H, true);
  return c;
}

/** SPREAD 3 (Page 3): 晨曦迎新·你好2027 — Morning light with fresh sprouts */
export function createSpread3GroundCanvas(W = 2048, H = 1360) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(703);

  // Fresh morning golden-cream gradient
  const bg = g.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#f5e6c8');
  bg.addColorStop(0.3, '#ead5a8');
  bg.addColorStop(0.65, '#d4ba86');
  bg.addColorStop(1, '#b89764');
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);

  // Warm morning light patches
  for (let i = 0; i < 60; i++) {
    const cx = r() * W, cy = r() * H;
    g.fillStyle = rgba(r() > 0.5 ? '#faf0dc' : '#e8d2a0', 0.22);
    g.beginPath(); g.ellipse(cx, cy, 90 + r() * 180, 50 + r() * 110, r() * Math.PI, 0, Math.PI * 2); g.fill();
  }

  // Golden sunburst from top-center
  const sg = g.createRadialGradient(W * 0.5, H * 0.15, 30, W * 0.5, H * 0.35, W * 0.45);
  sg.addColorStop(0, 'rgba(255, 240, 180, 0.55)');
  sg.addColorStop(0.5, 'rgba(255, 220, 140, 0.20)');
  sg.addColorStop(1, 'rgba(220, 170, 100, 0)');
  g.fillStyle = sg;
  g.fillRect(W * 0.05, 0, W * 0.90, H * 0.75);

  // Fresh green sprout patches (left & right lower)
  const drawSproutPatch = (cx, cy, rx, ry) => {
    g.fillStyle = rgba('#8cba65', 0.28);
    g.beginPath(); g.ellipse(cx, cy, rx, ry, 0.05, 0, Math.PI * 2); g.fill();
    g.fillStyle = rgba('#a8d478', 0.22);
    g.beginPath(); g.ellipse(cx - rx * 0.1, cy - ry * 0.1, rx * 0.7, ry * 0.7, -0.1, 0, Math.PI * 2); g.fill();
  };
  drawSproutPatch(W * 0.18, H * 0.72, W * 0.13, H * 0.13);
  drawSproutPatch(W * 0.78, H * 0.68, W * 0.11, H * 0.14);
  drawSproutPatch(W * 0.48, H * 0.76, W * 0.08, H * 0.09);

  // Tiny green sprouts & golden sparkles across the spread
  for (let i = 0; i < 120; i++) {
    const sx = 70 + r() * (W - 140), sy = 70 + r() * (H - 140);
    if (Math.abs(sx - W * 0.5) < 45) continue;
    if (r() > 0.45) {
      // golden sparkle
      g.fillStyle = rgba('#ffe9b0', 0.3 + r() * 0.4);
      g.beginPath(); g.arc(sx, sy, 1.5 + r() * 4, 0, Math.PI * 2); g.fill();
    } else {
      // tiny green sprout dot
      g.fillStyle = rgba('#7db858', 0.35 + r() * 0.3);
      g.beginPath(); g.ellipse(sx, sy, 3 + r() * 5, 2 + r() * 3, r() * Math.PI, 0, Math.PI * 2); g.fill();
    }
  }

  paintSpreadFrameAndSpine(g, W, H);
  return c;
}

export function createDeskWoodCanvas(W = 1024, H = 1024) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(512);

  g.fillStyle = '#5a3c27';
  g.fillRect(0, 0, W, H);

  for (let i = 0; i < 180; i++) {
    const y = (i / 180) * H;
    g.strokeStyle = rgba(i % 2 === 0 ? '#442b1a' : '#734e34', 0.22 + r() * 0.2);
    g.lineWidth = 2 + r() * 5;
    g.beginPath();
    for (let x = 0; x <= W; x += 32) {
      const wy = y + Math.sin(x * 0.006 + i * 0.23) * (6 + r() * 4);
      if (x === 0) g.moveTo(x, wy); else g.lineTo(x, wy);
    }
    g.stroke();
  }

  g.strokeStyle = rgba('#26150b', 0.45);
  g.lineWidth = 3;
  for (let p = 1; p < 5; p++) {
    const py = (H * p) / 5;
    g.beginPath(); g.moveTo(0, py); g.lineTo(W, py); g.stroke();
  }

  const lg = g.createRadialGradient(W * 0.5, H * 0.48, W * 0.1, W * 0.5, H * 0.5, W * 0.72);
  lg.addColorStop(0, 'rgba(255,226,178,0.16)');
  lg.addColorStop(0.6, 'rgba(255,210,150,0.03)');
  lg.addColorStop(1, 'rgba(18,10,5,0.48)');
  g.fillStyle = lg;
  g.fillRect(0, 0, W, H);

  return c;
}
