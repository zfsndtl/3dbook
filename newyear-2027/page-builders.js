import * as THREE from 'three';
import { makeCard, boxFold, platform } from 'papercraft/lib/paperkit-3d.js';
import { makeChineseWallPainter, makeMountainPainter } from './paints-craft.js';
import { addFloatingGlyphs, addLightboxGlow, updateSceneAnims } from './actor-choreo.js';

function paperCard(points, paper, paint, seed = 1) {
  return makeCard(points, {
    paper, paint, seed, thickness: 0.09, edgeWidth: 0.065,
    rimLight: [-0.55, 0.83], glowColor: '#ffd08a', glow: 1.6,
  });
}

function finishScene(root, anims) {
  return {
    root, actors: [],
    setProgress(p) { for (const a of anims) a.setFold?.(p); },
    updateIdle(t, p, activePara = -1) {
      updateSceneAnims(anims, t, p, activePara);
    },
  };
}

// ─── Page 1: 元旦团圆 ──────────────────────────────────────────────
function buildPage1(paper) {
  const root = new THREE.Group();
  root.name = 'newyear_page_01';
  const anims = [];

  // Ground platform
  const stage = platform({
    w: 15, d: 8.5, h: 0.55, paper,
    paints: { deck: makeChineseWallPainter({ color: '#c49a68', bands: 5 }) },
    seed: 71, thickness: 0.1,
  });
  stage.position.set(0, -0.15, 0); root.add(stage);

  // House — center
  const house = boxFold({
    w: 3.6, d: 2.3, wallH: 2.4, roofH: 0.9, paper, seed: 75,
    paints: {
      front: makeChineseWallPainter({ color: '#d07043', bands: 4 }),
      roof: makeChineseWallPainter({ color: '#b34a2e', bands: 3 }),
      gable: makeChineseWallPainter({ color: '#c4623e', bands: 3 }),
    },
  });
  house.position.set(0, 0.35, -1.5); root.add(house);
  anims.push({ setFold: (p) => house.userData.follow?.(p), update: () => {} });

  // Lanterns — left & right pairs
  const lanternShape = (h) => {
    const w = h * 0.42;
    return [
      [-w * 0.12, -h * 0.06], [-w * 0.5, -h * 0.03], [-w * 0.9, h * 0.12],
      [-w, h * 0.28], [-w * 0.88, h * 0.42], [-w * 0.5, h * 0.5],
      [0, h * 0.54], [w * 0.5, h * 0.5], [w * 0.88, h * 0.42],
      [w, h * 0.28], [w * 0.9, h * 0.12], [w * 0.5, -h * 0.03],
      [w * 0.12, -h * 0.06],
    ];
  };
  const lanternPaint = makeChineseWallPainter({ color: '#cf3028', bands: 2 });
  const lanternPositions = [
    [-5.8, 0.35, -0.6, 1.6], [-4.2, 0.35, -0.3, 1.4],
    [4.2, 0.35, -0.3, 1.4], [5.8, 0.35, -0.6, 1.6],
  ];
  for (const [lx, lz, ls, lh] of lanternPositions) {
    const lan = paperCard(lanternShape(lh), paper, lanternPaint, Math.round(lx * 10 + 100));
    lan.position.set(lx, 0, lz); lan.userData.phase = lx * 0.3;
    root.add(lan);
  }

  // Characters — family members
  const personPaint = (bodyColor) => makeChineseWallPainter({ color: bodyColor, bands: 2 });
  const personShape = (h) => [
    [-0.22 * h, 0], [-0.22 * h, 0.78 * h], [-0.12 * h, 0.92 * h],
    [0, h], [0.12 * h, 0.92 * h], [0.22 * h, 0.78 * h], [0.22 * h, 0],
  ];
  const people = [
    [-2.0, 0.35, 0.4, '#5a7e61'], [0.6, 0.35, 0.35, '#7c4c65'],
    [2.6, 0.35, 0.5, '#53749a'], [-0.8, 0.35, 0.28, '#8d643c'],
  ];
  for (const [px, pz, ps, pc] of people) {
    const per = paperCard(personShape(ps * 3.5), paper, personPaint(pc), Math.round(px * 20 + 200));
    per.position.set(px, 0, pz); per.userData.phase = px * 0.25;
    root.add(per);
  }

  // Table in front
  const tableCard = makeCard([
    [-2.0, 0], [-2.0, 0.55], [-1.8, 0.7], [1.8, 0.7], [2.0, 0.55], [2.0, 0],
  ], {
    paper, seed: 80, thickness: 0.1, edgeWidth: 0.06,
    paint: makeChineseWallPainter({ color: '#7c472a', bands: 3 }),
    rimLight: [-0.5, 0.8], glowColor: '#ffd08a', glow: 1.4,
  });
  tableCard.position.set(0, 0.4, 0.6); root.add(tableCard);

  // Plaque "元旦快乐"
  const plaqueCard = makeCard([
    [-3.2, 0], [-3.0, 0.8], [3.0, 0.8], [3.2, 0],
  ], {
    paper, seed: 85, thickness: 0.1, edgeWidth: 0.07,
    paint: makeChineseWallPainter({ color: '#b22e25', bands: 1 }),
    rimLight: [-0.45, 0.85], glowColor: '#ffd08a', glow: 1.8,
  });
  plaqueCard.position.set(0, 6.2, 1.3); root.add(plaqueCard);

  // Floating glyphs
  addFloatingGlyphs(root, anims, {
    chars: ['团', '圆'], x: 0, y: 2.8, z: 0.3,
    color: '#b63b2a', craftStyle: 'cardstock',
  });

  // Warm glow
  addLightboxGlow(root, anims, { x: 0, y: 2.5, z: -2.0, color: '#ffb856', intensity: 2.4, distance: 14 });

  return finishScene(root, anims);
}

// ─── Page 2: 告别2026 ──────────────────────────────────────────────
function buildPage2(paper) {
  const root = new THREE.Group();
  root.name = 'newyear_page_02';
  const anims = [];

  // Stage
  const stage = platform({
    w: 15, d: 8.5, h: 0.55, paper,
    paints: { deck: makeChineseWallPainter({ color: '#8b6f5c', bands: 5 }) },
    seed: 172, thickness: 0.1,
  });
  stage.position.set(0, -0.15, 0); root.add(stage);

  // Calendar 2026
  const calPaint = makeChineseWallPainter({ color: '#f7e8cf', bands: 1 });
  const calCard = makeCard([
    [-1.8, 0], [-1.6, 3.8], [1.6, 3.8], [1.8, 0],
  ], {
    paper, seed: 180, thickness: 0.1, edgeWidth: 0.07,
    paint: calPaint,
    rimLight: [-0.5, 0.82], glowColor: '#e8c878', glow: 1.5,
  });
  calCard.position.set(-5.5, 0.4, -1.0); root.add(calCard);

  // Memory frames — three frames
  const framePaint = makeChineseWallPainter({ color: '#e8d5b8', bands: 1 });
  const frameShape = (w, h) => [
    [-w * 0.5, 0], [-w * 0.5, h], [w * 0.5, h], [w * 0.5, 0],
  ];
  const frames = [
    [-6.0, -1.0, 2.5, 1.3, 2.2],
    [-2.5, 0.3, 2.3, 1.2, 2.0],
    [4.5, -0.8, 2.5, 1.3, 2.2],
  ];
  for (const [fx, fz, fs, fw, fh] of frames) {
    const fr = paperCard(frameShape(fw * fs, fh * fs), paper, framePaint, Math.round(fx * 10 + 300));
    fr.position.set(fx, 0, fz); fr.userData.phase = fx * 0.2;
    root.add(fr);
  }

  // Memory box in center
  const box = boxFold({
    w: 2.4, d: 1.6, wallH: 1.5, roofH: 0.6, paper, seed: 190,
    paints: {
      front: makeChineseWallPainter({ color: '#c89a6c', bands: 3 }),
      roof: makeChineseWallPainter({ color: '#8b5a3c', bands: 2 }),
      gable: makeChineseWallPainter({ color: '#b07850', bands: 2 }),
    },
  });
  box.position.set(0, 0.35, 0.1); root.add(box);
  anims.push({ setFold: (p) => box.userData.follow?.(p), update: () => {} });

  // Distant lanterns
  const dlShape = (s) => [
    [-0.3 * s, 0], [-0.5 * s, 0.6 * s], [-0.42 * s, 1.0 * s],
    [0, 1.2 * s], [0.42 * s, 1.0 * s], [0.5 * s, 0.6 * s], [0.3 * s, 0],
  ];
  const dlPaint = makeChineseWallPainter({ color: '#e69838', bands: 1 });
  for (let i = 0; i < 8; i++) {
    const dx = -8.5 + i * 2.4, dz = -3.8 - (i % 3) * 0.6;
    const dl = paperCard(dlShape(1.1), paper, dlPaint, 400 + i);
    dl.position.set(dx, 0, dz); dl.userData.phase = i * 0.5;
    root.add(dl);
  }

  // Plaque "告别 2026"
  const plaqueCard = makeCard([
    [-3.2, 0], [-3.0, 0.8], [3.0, 0.8], [3.2, 0],
  ], {
    paper, seed: 195, thickness: 0.1, edgeWidth: 0.07,
    paint: makeChineseWallPainter({ color: '#5c3a30', bands: 1 }),
    rimLight: [-0.45, 0.85], glowColor: '#e8c878', glow: 1.6,
  });
  plaqueCard.position.set(0, 6.2, 1.3); root.add(plaqueCard);

  addFloatingGlyphs(root, anims, {
    chars: ['回', '忆'], x: 0, y: 2.6, z: 0.3,
    color: '#d4a75c', craftStyle: 'cardstock',
  });

  return finishScene(root, anims);
}

// ─── Page 3: 你好2027 ──────────────────────────────────────────────
function buildPage3(paper) {
  const root = new THREE.Group();
  root.name = 'newyear_page_03';
  const anims = [];

  // Stage
  const stage = platform({
    w: 15, d: 8.5, h: 0.55, paper,
    paints: { deck: makeChineseWallPainter({ color: '#d4ba86', bands: 5 }) },
    seed: 271, thickness: 0.1,
  });
  stage.position.set(0, -0.15, 0); root.add(stage);

  // Calendar 2027
  const calPaint = makeChineseWallPainter({ color: '#fef7e8', bands: 1 });
  const calCard = makeCard([
    [-1.8, 0], [-1.6, 3.8], [1.6, 3.8], [1.8, 0],
  ], {
    paper, seed: 280, thickness: 0.1, edgeWidth: 0.07,
    paint: calPaint,
    rimLight: [-0.5, 0.82], glowColor: '#e8d5a0', glow: 1.6,
  });
  calCard.position.set(-5.5, 0.4, -1.0); root.add(calCard);

  // Sprouts × 3
  const sproutPaint = makeMountainPainter({ color: '#5c9a44' });
  const sproutShape = (h) => [
    [-0.15 * h, 0], [-0.12 * h, 0.45 * h], [-0.35 * h, 0.62 * h],
    [-0.2 * h, 0.78 * h], [0, h], [0.2 * h, 0.78 * h],
    [0.35 * h, 0.62 * h], [0.12 * h, 0.45 * h], [0.15 * h, 0],
  ];
  const sprouts = [
    [-3.0, 0.5, 1.6, 2.0], [0.6, 0.7, 1.4, 2.2], [4.2, 0.3, 1.5, 1.9],
  ];
  for (const [sx, sz, ss, sh] of sprouts) {
    const sp = paperCard(sproutShape(sh), paper, sproutPaint, Math.round(sx * 10 + 500));
    sp.position.set(sx, 0, sz); sp.userData.phase = sx * 0.35;
    root.add(sp);
  }

  // Fireworks — star bursts
  const starPaint = makeChineseWallPainter({ color: '#f2b84a', bands: 1 });
  const starShape = (r) => {
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2, rr = i % 2 === 0 ? r : r * 0.4;
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr + r]);
    }
    return pts;
  };
  const fireworkPositions = [
    [-7.0, 6.5, -5.0, 0.9], [-2.8, 7.2, -5.2, 0.65],
    [3.8, 6.8, -4.8, 0.8], [7.2, 6.0, -5.0, 0.6],
  ];
  for (const [wx, wy, wz, ws] of fireworkPositions) {
    const fw = paperCard(starShape(ws * 1.6), paper, starPaint, Math.round(wx * 10 + 600));
    fw.position.set(wx, wy, wz);
    root.add(fw);
  }

  // Red fireworks
  const redStarPaint = makeChineseWallPainter({ color: '#d9483a', bands: 1 });
  const redPositions = [
    [-0.3, 7.8, -5.3, 0.5], [-5.0, 7.4, -5.0, 0.45], [5.5, 7.6, -5.1, 0.45],
  ];
  for (const [rx, ry, rz, rs] of redPositions) {
    const rfw = paperCard(starShape(rs * 1.4), paper, redStarPaint, Math.round(rx * 10 + 700));
    rfw.position.set(rx, ry, rz);
    root.add(rfw);
  }

  // Plaque "元旦快乐"
  const plaqueCard = makeCard([
    [-3.2, 0], [-3.0, 0.8], [3.0, 0.8], [3.2, 0],
  ], {
    paper, seed: 295, thickness: 0.1, edgeWidth: 0.07,
    paint: makeChineseWallPainter({ color: '#b22e25', bands: 1 }),
    rimLight: [-0.45, 0.85], glowColor: '#ffd08a', glow: 1.8,
  });
  plaqueCard.position.set(0, 6.0, 1.3); root.add(plaqueCard);

  addFloatingGlyphs(root, anims, {
    chars: ['希', '望'], x: 0, y: 2.5, z: 0.3,
    color: '#5c9a44', craftStyle: 'cardstock',
  });

  addLightboxGlow(root, anims, { x: 0, y: 3.0, z: -2.5, color: '#ffe9b0', intensity: 2.2, distance: 16 });

  return finishScene(root, anims);
}

// ─── Main export ────────────────────────────────────────────────────
export function buildPageScene(pageNum, { paper }) {
  if (pageNum === 1) return buildPage1(paper);
  if (pageNum === 2) return buildPage2(paper);
  if (pageNum === 3) return buildPage3(paper);
  // fallback
  return buildPage1(paper);
}