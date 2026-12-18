import * as THREE from 'three';

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

/**
 * Generates a subtle directional brushed-anodized roughness map for the dark metallic laptop chassis.
 */
export function createBrushedMetalRoughnessTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  ctx.fillStyle = '#4a4a4a';
  ctx.fillRect(0, 0, width, height);

  const rand = createSeededRandom(4021);
  for (let y = 0; y < height; y++) {
    const shade = Math.floor(62 + rand() * 32);
    ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
    ctx.fillRect(0, y, width, 1);
  }

  for (let i = 0; i < 1600; i++) {
    const x = rand() * width;
    const y = rand() * height;
    const len = 24 + rand() * 96;
    const shade = Math.floor(54 + rand() * 44);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.35)`;
    ctx.fillRect(x, y, len, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a fine satin micro-grain roughness map for the circular charcoal tabletop.
 */
export function createTableSatinRoughnessTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return new THREE.CanvasTexture(canvas);
  }

  const image = ctx.createImageData(size, size);
  const rand = createSeededRandom(9187);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = Math.floor(104 + rand() * 26);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.MirroredRepeatWrapping;
  texture.wrapT = THREE.MirroredRepeatWrapping;
  texture.repeat.set(6, 6);
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a transparent high-DPI CanvasTexture with crisp white italic "HAIL CSI" lettering
 * mapped onto the curved ceramic mug wall without any rectangular decal background.
 */
export function drawHailCsiCanvas(canvas: HTMLCanvasElement): void {
  const { width, height } = canvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '400 228px "Anton", "Inter", "Helvetica Neue", Arial, sans-serif';

  ctx.save();
  ctx.translate(width / 2, height / 2);
  // Crisp geometric italic slant + slight width expansion for high-impact curved mug legibility
  ctx.transform(1.12, 0, -0.22, 1.04, 0, 0);
  ctx.fillText('HAIL CSI', 0, 0);
  ctx.restore();
}

export function createHailCsiTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  drawHailCsiCanvas(canvas);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a subtle near-black OLED panel glow texture for the laptop display in the opening studio shot.
 */
export function createLaptopScreenTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#080808';
    ctx.fillRect(0, 0, width, height);

    const grad = ctx.createRadialGradient(
      width * 0.5,
      height * 0.45,
      width * 0.04,
      width * 0.5,
      height * 0.5,
      width * 0.65,
    );
    grad.addColorStop(0, '#383838');
    grad.addColorStop(0.45, '#1B1B1B');
    grad.addColorStop(1, '#0B0B0B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}
