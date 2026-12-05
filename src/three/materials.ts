import * as THREE from 'three';

export interface PBRMapSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap?: THREE.CanvasTexture;
}

const pbrCache = new Map<string, PBRMapSet>();

export function createWoodPBR(
  baseHex: string,
  grainHex: string,
  repeatX = 2,
  repeatY = 2
): PBRMapSet {
  const key = `wood-pbr-${baseHex}-${grainHex}-${repeatX}-${repeatY}`;
  if (pbrCache.has(key)) return pbrCache.get(key)!;

  const size = 512;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  dCtx.fillStyle = baseHex;
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 160; i++) {
    const y = (i / 160) * size;
    const alpha = 0.06 + (i % 5) * 0.028;
    const lw = 1 + (i % 3);

    dCtx.strokeStyle = grainHex;
    dCtx.globalAlpha = alpha;
    dCtx.lineWidth = lw;
    dCtx.beginPath();

    bCtx.strokeStyle = i % 2 === 0 ? '#666666' : '#9A9A9A';
    bCtx.globalAlpha = 0.25;
    bCtx.lineWidth = lw;
    bCtx.beginPath();

    for (let x = 0; x <= size; x += 24) {
      const wave = Math.sin(x * 0.016 + i * 0.35) * 4;
      if (x === 0) {
        dCtx.moveTo(x, y + wave);
        bCtx.moveTo(x, y + wave);
      } else {
        dCtx.lineTo(x, y + wave);
        bCtx.lineTo(x, y + wave);
      }
    }
    dCtx.stroke();
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);

  const set = { map, bumpMap };
  pbrCache.set(key, set);
  return set;
}

export function createStonePBR(
  baseHex = '#E5DDD0',
  veinHex = '#C2B49E',
  repeatX = 2,
  repeatY = 2
): PBRMapSet {
  const key = `stone-pbr-${baseHex}-${veinHex}-${repeatX}-${repeatY}`;
  if (pbrCache.has(key)) return pbrCache.get(key)!;

  const size = 512;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  dCtx.fillStyle = baseHex;
  dCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = '#484848';
  rCtx.fillRect(0, 0, size, size);

  for (let i = 0; i < 48; i++) {
    const y = (i / 48) * size;
    dCtx.strokeStyle = veinHex;
    dCtx.globalAlpha = 0.14 + (i % 4) * 0.055;
    dCtx.lineWidth = 1.2 + (i % 4) * 1.4;
    dCtx.beginPath();

    rCtx.strokeStyle = '#7A7A7A';
    rCtx.globalAlpha = 0.25;
    rCtx.lineWidth = 2;
    rCtx.beginPath();

    for (let x = 0; x <= size; x += 20) {
      const wave = Math.sin(x * 0.02 + i * 0.8) * 6 + Math.cos(x * 0.055) * 2.5;
      if (x === 0) {
        dCtx.moveTo(x, y + wave);
        rCtx.moveTo(x, y + wave);
      } else {
        dCtx.lineTo(x, y + wave);
        rCtx.lineTo(x, y + wave);
      }
    }
    dCtx.stroke();
    rCtx.stroke();
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);

  const set = { map, bumpMap: roughnessMap, roughnessMap };
  pbrCache.set(key, set);
  return set;
}

export function createFabricPBR(baseHex = '#EFE9DD'): PBRMapSet {
  const key = `fabric-pbr-${baseHex}`;
  if (pbrCache.has(key)) return pbrCache.get(key)!;

  const size = 256;
  const diffCanvas = document.createElement('canvas');
  diffCanvas.width = size;
  diffCanvas.height = size;
  const dCtx = diffCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  dCtx.fillStyle = baseHex;
  dCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 4) {
    for (let x = 0; x < size; x += 4) {
      const alt = (x + y) % 8 === 0;
      dCtx.fillStyle = '#000000';
      dCtx.globalAlpha = alt ? 0.04 : 0.015;
      dCtx.fillRect(x, y, 2, 2);

      bCtx.fillStyle = alt ? '#A8A8A8' : '#646464';
      bCtx.globalAlpha = 0.5;
      bCtx.fillRect(x, y, 2, 2);
    }
  }

  const map = new THREE.CanvasTexture(diffCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(6, 6);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(6, 6);

  const set = { map, bumpMap };
  pbrCache.set(key, set);
  return set;
}

// Backwards-compatible helpers used by HeroLivingRoom / RoomExplorer / KitchenStudio
export function createWoodTexture(baseHex: string, grainHex: string, repeatX = 2, repeatY = 2) {
  return createWoodPBR(baseHex, grainHex, repeatX, repeatY).map;
}
export function createTravertineTexture(baseHex = '#E5DDD0', veinHex = '#C7BAA5') {
  return createStonePBR(baseHex, veinHex, 2, 2).map;
}
export function createFabricTexture(baseHex = '#EFE9DD') {
  return createFabricPBR(baseHex).map;
}
