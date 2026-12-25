import * as THREE from 'three';
import { makeCard, platform } from 'papercraft/lib/paperkit-3d.js';
import { makeChineseWallPainter, makeMountainPainter } from './paints-craft.js';
import { addFloatingGlyphs, updateSceneAnims } from './actor-choreo.js';

function paperCard(points, paper, paint, seed = 1) {
  return makeCard(points, { paper, paint, seed, thickness: 0.09, edgeWidth: 0.065, rimLight: [-0.55, 0.83], glowColor: '#ffd08a', glow: 1.6 });
}

function finish(root, anims, actors, idle) {
  return {
    root, actors,
    setProgress(p) { for (const a of anims) a.setFold?.(p); },
    updateIdle(t, p, activePara = -1) { updateSceneAnims(anims, t, p, activePara); idle?.(t); },
  };
}

export function buildPageScene(pageNum, { paper }) {
  const root = new THREE.Group();
  root.name = `christmas_page_${String(pageNum).padStart(2, '0')}`;
  if (pageNum === 2) return buildSleighPage(paper, root);
  if (pageNum === 3) return buildTreePage(paper, root);
  const anims = [];
  const actors = [];
  const stage = platform({ w: 15, d: 8.5, h: 0.55, paper, paints: { deck: makeChineseWallPainter({ color: '#9c5a46', bands: 5 }) }, seed: 101, thickness: 0.1 });
  stage.position.set(0, -0.15, 0); root.add(stage);
  const snow = paperCard([[-7, 0], [-5.8, 2.0], [-4.3, 1.1], [-2.6, 2.7], [-0.8, 1.5], [1.4, 2.8], [3.4, 1.2], [5.3, 2.4], [7, 0]], paper, makeMountainPainter({ color: '#e7edf0' }), 108);
  snow.position.set(0, 0.35, -3.1); root.add(snow);
  const card = paperCard([[-3.2, 0], [-3.2, 4.0], [-2.5, 4.65], [0, 5.0], [2.5, 4.65], [3.2, 4.0], [3.2, 0]], paper, makeChineseWallPainter({ color: '#b73732', bands: 4 }), 116);
  card.position.set(0, 0.45, -0.8); root.add(card);
  const ribbon = paperCard([[-2.8, 0], [-2.8, 3.0], [-2.35, 3.75], [-1.9, 3.0], [-1.9, 0]], paper, makeChineseWallPainter({ color: '#e4b653', bands: 2 }), 121);
  ribbon.position.set(0, 0.5, -0.25); root.add(ribbon);
  const star = paperCard([[-0.8, 0], [-0.28, 0.42], [-0.5, 1.05], [0, 0.72], [0.5, 1.05], [0.28, 0.42], [0.8, 0], [0.2, -0.05], [0, -0.65], [-0.2, -0.05]], paper, makeChineseWallPainter({ color: '#f1c75b', bands: 2 }), 132);
  star.position.set(0, 4.35, -0.05); root.add(star);
  const tree = paperCard([[-1.0, 0], [-0.55, 1.0], [-0.82, 1.0], [-0.32, 2.0], [-0.62, 2.0], [0, 3.1], [0.62, 2.0], [0.32, 2.0], [0.82, 1.0], [0.55, 1.0], [1.0, 0]], paper, makeMountainPainter({ color: '#3b7658' }), 141);
  tree.position.set(4.25, 0.5, -0.1); root.add(tree);
  const moon = paperCard([[-0.65, 0], [-0.8, 0.5], [-0.6, 1.05], [-0.1, 1.35], [0.35, 1.1], [0.6, 0.6], [0.45, 0.1], [0, -0.2]], paper, makeChineseWallPainter({ color: '#fff1b0', bands: 2 }), 149);
  moon.position.set(-4.3, 3.2, -0.4); root.add(moon);
  addFloatingGlyphs(root, anims, { chars: ['福', '喜'], x: 2.0, y: 2.2, z: 0.1, color: '#a6282d', craftStyle: 'cardstock' });
  return finish(root, anims, actors, (t) => { star.rotation.z = Math.sin(t * 0.9) * 0.035; tree.rotation.z = Math.sin(t * 0.45 + 1) * 0.008; });
}

function buildTreePage(paper, root) {
  const anims = [];
  const actors = [];
  const stage = platform({ w: 15, d: 8.5, h: 0.55, paper, paints: { deck: makeChineseWallPainter({ color: '#9a674d', bands: 5 }) }, seed: 301, thickness: 0.1 });
  stage.position.set(0, -0.15, 0); root.add(stage);
  const wall = paperCard([[-7, 0], [-7, 4.7], [7, 4.7], [7, 0]], paper, makeChineseWallPainter({ color: '#b94b3f', bands: 4 }), 309);
  wall.position.set(0, 0.4, -3.2); root.add(wall);
  const tree = paperCard([[-2.3, 0], [-1.3, 1.4], [-1.75, 1.4], [-0.72, 2.7], [-1.15, 2.7], [0, 4.45], [1.15, 2.7], [0.72, 2.7], [1.75, 1.4], [1.3, 1.4], [2.3, 0]], paper, makeMountainPainter({ color: '#2f7656' }), 317);
  tree.position.set(0, 0.45, -0.8); root.add(tree);
  const trunk = paperCard([[-0.45, 0], [-0.45, 1.25], [0.45, 1.25], [0.45, 0]], paper, makeChineseWallPainter({ color: '#875436', bands: 2 }), 321);
  trunk.position.set(0, 0.45, -0.1); root.add(trunk);
  const star = paperCard([[-0.75, 0], [-0.25, 0.45], [-0.45, 1.15], [0, 0.78], [0.45, 1.15], [0.25, 0.45], [0.75, 0], [0.2, -0.08], [0, -0.62], [-0.2, -0.08]], paper, makeChineseWallPainter({ color: '#f0c34f', bands: 2 }), 329);
  star.position.set(0, 4.75, -0.05); root.add(star);
  const garland = paperCard([[-1.7, 0], [-1.25, 0.25], [-0.7, 0.05], [0, 0.35], [0.75, 0.05], [1.3, 0.25], [1.7, 0]], paper, makeChineseWallPainter({ color: '#e2a83d', bands: 2 }), 333);
  garland.position.set(0, 2.05, 0.2); root.add(garland);
  const giftLeft = paperCard([[-0.7, 0], [-0.7, 1.05], [0.7, 1.05], [0.7, 0]], paper, makeChineseWallPainter({ color: '#d1463f', bands: 3 }), 341);
  giftLeft.position.set(-2.5, 0.45, 0.1); root.add(giftLeft);
  const giftRight = paperCard([[-0.7, 0], [-0.7, 1.2], [0.7, 1.2], [0.7, 0]], paper, makeChineseWallPainter({ color: '#4b7893', bands: 3 }), 347);
  giftRight.position.set(2.2, 0.45, 0.25); root.add(giftRight);
  addFloatingGlyphs(root, anims, { chars: ['平', '安'], x: -4.2, y: 2.7, z: 0.3, color: '#f1d075', craftStyle: 'cardstock' });
  return finish(root, anims, actors, (t) => { star.rotation.z = Math.sin(t * 0.9) * 0.035; garland.rotation.z = Math.sin(t * 0.7) * 0.012; });
}

function buildSleighPage(paper, root) {
  const anims = [];
  const actors = [];
  const stage = platform({ w: 15, d: 8.5, h: 0.55, paper, paints: { deck: makeChineseWallPainter({ color: '#708aa3', bands: 5 }) }, seed: 201, thickness: 0.1 });
  stage.position.set(0, -0.15, 0); root.add(stage);
  const sky = paperCard([[-7, 0], [-5.4, 2.1], [-4.1, 1.2], [-2.2, 2.8], [0, 1.7], [2.5, 3.0], [4.2, 1.3], [5.8, 2.4], [7, 0]], paper, makeMountainPainter({ color: '#bed4e4' }), 209);
  sky.position.set(0, 0.4, -3.3); root.add(sky);
  const sleigh = paperCard([[-2.2, 0], [-1.9, 0.8], [-0.8, 1.2], [1.4, 1.0], [2.2, 0.35], [1.5, 0], [-1.2, 0]], paper, makeChineseWallPainter({ color: '#b33d35', bands: 4 }), 217);
  sleigh.position.set(0.2, 2.25, -0.2); root.add(sleigh);
  const runner = paperCard([[-2.5, 0], [-1.4, 0.25], [1.7, 0.25], [2.5, 0], [1.6, -0.18], [-1.6, -0.18]], paper, makeChineseWallPainter({ color: '#d8a948', bands: 2 }), 221);
  runner.position.set(0.15, 1.95, -0.05); root.add(runner);
  const santa = paperCard([[-0.62, 0], [-0.62, 2.6], [-0.35, 3.2], [0, 3.45], [0.4, 3.1], [0.65, 2.5], [0.65, 0]], paper, makeChineseWallPainter({ color: '#c43d38', bands: 3 }), 229);
  santa.position.set(-0.35, 2.8, 0.25); root.add(santa);
  const antler = paperCard([[-1.1, 0], [-0.8, 1.0], [-0.3, 0.55], [0, 1.25], [0.3, 0.55], [0.8, 1.0], [1.1, 0]], paper, makeChineseWallPainter({ color: '#8c5b3f', bands: 2 }), 237);
  antler.position.set(3.25, 2.15, 0.1); root.add(antler);
  const bell = paperCard([[-0.35, 0], [-0.45, 0.55], [0, 0.8], [0.45, 0.55], [0.35, 0]], paper, makeChineseWallPainter({ color: '#efc45b', bands: 2 }), 243);
  bell.position.set(2.55, 1.25, 0.2); root.add(bell);
  addFloatingGlyphs(root, anims, { chars: ['叮', '当'], x: -3.4, y: 2.8, z: 0.2, color: '#a05c2d', craftStyle: 'cardstock' });
  return finish(root, anims, actors, (t) => { sleigh.position.y = 2.25 + Math.sin(t * 1.15) * 0.08; santa.rotation.z = Math.sin(t * 0.8) * 0.012; });
}
