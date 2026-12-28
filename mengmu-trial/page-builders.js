import * as THREE from 'three';
import { makeCard, boxFold, platform } from 'papercraft/lib/paperkit-3d.js';
import { makeChineseWallPainter, makeMountainPainter } from './paints-craft.js';
import { addSpritePop, addFloatingGlyphs, updateSceneAnims } from './actor-choreo.js';

function paperCard(points, paper, paint, seed = 1) {
  return makeCard(points, {
    paper, paint, seed, thickness: 0.09, edgeWidth: 0.065,
    rimLight: [-0.55, 0.83], glowColor: '#ffd08a', glow: 1.6,
  });
}

function finishScene(root, anims, actors, mother, child) {
  return {
    root, actors,
    setProgress(p) { for (const a of anims) a.setFold?.(p); },
    updateIdle(t, p, activePara = -1) {
      updateSceneAnims(anims, t, p, activePara);
      if (mother) mother.rotation.z = Math.sin(t * 0.8) * 0.008;
      if (child) child.rotation.z = Math.sin(t * 1.1 + 0.7) * 0.012;
    },
  };
}

export function buildPageScene(pageNum, { paper }) {
  const root = new THREE.Group();
  root.name = `mengmu_page_${String(pageNum).padStart(2, '0')}`;
  if (pageNum === 2) return buildMarketPage(paper, root);
  const anims = [];
  const actors = [];

  const stage = platform({ w: 15, d: 8.5, h: 0.55, paper,
    paints: { deck: makeChineseWallPainter({ color: '#b58b63', bands: 5 }) }, seed: 7, thickness: 0.1 });
  stage.position.set(0, -0.15, 0); root.add(stage);
  const mountain = paperCard([[-7, 0], [-4.8, 2.8], [-3.2, 1.4], [-0.8, 3.2], [1.4, 1.2], [4.8, 3], [7, 0]], paper, makeMountainPainter({ color: '#6c8067' }), 12);
  mountain.position.set(0, 0.35, -3.0); root.add(mountain);
  const wall = boxFold({ w: 3.2, d: 2.1, wallH: 2.25, roofH: 0.8, paper, seed: 20,
    paints: { front: makeChineseWallPainter({ color: '#c47a4b', bands: 4 }), roof: makeChineseWallPainter({ color: '#6f5140', bands: 3 }), gable: makeChineseWallPainter({ color: '#b96845', bands: 3 }) });
  wall.position.set(4.1, 0.35, -1.2); root.add(wall);
  anims.push({ setFold: (p) => wall.userData.follow?.(p), update: () => {} });
  const tomb = paperCard([[-1.0, 0], [-0.72, 1.2], [0, 1.55], [0.72, 1.2], [1.0, 0]], paper, makeChineseWallPainter({ color: '#8c7763', bands: 3 }), 30);
  tomb.position.set(-3.6, 0.4, -1.0); root.add(tomb);
  const tree = paperCard([[-0.9, 0], [-0.55, 2.4], [-1.4, 3.4], [0, 4.0], [1.4, 3.4], [0.55, 2.4], [0.9, 0]], paper, makeMountainPainter({ color: '#55704f' }), 42);
  tree.position.set(-5.4, 0.4, 0.1); root.add(tree);
  const mother = paperCard([[-0.7, 0], [-0.7, 2.9], [-0.35, 3.45], [0, 3.65], [0.35, 3.45], [0.7, 2.9], [0.7, 0]], paper, makeChineseWallPainter({ color: '#b34f45', bands: 2 }), 55);
  mother.position.set(0.0, 0.45, 0.2); root.add(mother);
  const child = paperCard([[-0.48, 0], [-0.48, 1.9], [-0.25, 2.3], [0, 2.45], [0.25, 2.3], [0.48, 1.9], [0.48, 0]], paper, makeChineseWallPainter({ color: '#3d6d79', bands: 2 }), 61);
  child.position.set(1.75, 0.45, 0.55); root.add(child);
  addFloatingGlyphs(root, anims, { chars: ['祭', '拜'], x: -2.0, y: 2.3, z: 0.2, color: '#9c4d37', craftStyle: 'cardstock' });
  void addSpritePop;
  return finishScene(root, anims, actors, mother, child);
}

function buildMarketPage(paper, root) {
  const anims = [];
  const actors = [];
  const stage = platform({ w: 15, d: 8.5, h: 0.55, paper,
    paints: { deck: makeChineseWallPainter({ color: '#c49a68', bands: 6 }) }, seed: 17, thickness: 0.1 });
  stage.position.set(0, -0.15, 0); root.add(stage);
  const awning = paperCard([[-7, 0], [-5.8, 2.4], [-4.2, 2.0], [-2.8, 2.7], [-1.0, 1.8], [0.8, 2.5], [2.8, 1.7], [4.6, 2.5], [6.8, 0]], paper, makeChineseWallPainter({ color: '#d7a24c', bands: 5 }), 71);
  awning.position.set(0, 0.45, -2.8); root.add(awning);
  const shop = boxFold({ w: 3.3, d: 2.1, wallH: 2.1, roofH: 0.8, paper, seed: 73,
    paints: { front: makeChineseWallPainter({ color: '#d07043', bands: 4 }), roof: makeChineseWallPainter({ color: '#547b74', bands: 3 }), gable: makeChineseWallPainter({ color: '#bb704b', bands: 3 }) });
  shop.position.set(-4.1, 0.35, -1.3); root.add(shop);
  anims.push({ setFold: (p) => shop.userData.follow?.(p), update: () => {} });
  const stall = boxFold({ w: 2.2, d: 1.5, wallH: 1.25, roofH: 0.55, paper, seed: 79,
    paints: { front: makeChineseWallPainter({ color: '#e2b05c', bands: 3 }), roof: makeChineseWallPainter({ color: '#a65c3e', bands: 2 }), gable: makeChineseWallPainter({ color: '#c47b48', bands: 2 }) });
  stall.position.set(4.0, 0.35, -0.9); root.add(stall);
  anims.push({ setFold: (p) => stall.userData.follow?.(p), update: () => {} });
  const mother = paperCard([[-0.7, 0], [-0.7, 2.9], [-0.35, 3.45], [0, 3.65], [0.35, 3.45], [0.7, 2.9], [0.7, 0]], paper, makeChineseWallPainter({ color: '#b34f45', bands: 2 }), 81);
  mother.position.set(-0.4, 0.45, 0.35); root.add(mother);
  const child = paperCard([[-0.48, 0], [-0.48, 1.9], [-0.25, 2.3], [0, 2.45], [0.25, 2.3], [0.48, 1.9], [0.48, 0]], paper, makeChineseWallPainter({ color: '#3d6d79', bands: 2 }), 87);
  child.position.set(1.55, 0.45, 0.45); root.add(child);
  addFloatingGlyphs(root, anims, { chars: ['市', '集'], x: 2.9, y: 2.1, z: 0.2, color: '#a75432', craftStyle: 'cardstock' });
  return finishScene(root, anims, actors, mother, child);
}
