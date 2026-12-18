import * as THREE from 'three';

export const steamVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uCurl;

  varying vec2 vUv;
  varying float vFacing;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Anchor base at coffee surface (uv.y == 0) and let higher plumes sway smoothly
    float heightMask = smoothstep(0.0, 0.85, uv.y);
    float swayX = sin(uv.y * 4.0 - uTime * uSpeed * 1.4) * 0.075 * uCurl;
    float swayZ = cos(uv.y * 3.0 - uTime * uSpeed * 1.1) * 0.055 * uCurl;

    pos.x += swayX * heightMask;
    pos.z += swayZ * heightMask;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vec3 viewNormal = normalize(normalMatrix * normal);
    vec3 viewDir = normalize(-mvPos.xyz);
    // Fade out planes viewed near edge-on so crossed ribbons never create a sharp vertical seam
    vFacing = abs(dot(viewNormal, viewDir));

    gl_Position = projectionMatrix * mvPos;
  }
`;

export const steamFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uOpacity;
  uniform vec3 uColor;

  varying vec2 vUv;
  varying float vFacing;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amp * valueNoise(p);
      p = p * 2.02 + vec2(17.1, 31.7);
      amp *= 0.5;
    }
    return value;
  }

  void main() {
    vec2 uv = vUv;
    float warp = fbm(vec2(uv.x * 2.4, uv.y * 2.1 - uTime * uSpeed * 0.5));
    vec2 driftedUv = vec2(
      uv.x * 2.2 + (warp - 0.5) * 0.85,
      uv.y * 2.6 - uTime * uSpeed + (warp - 0.5) * 0.35
    );

    float density = fbm(driftedUv);

    // Progressive horizontal softness that widens gently as steam rises
    float centerDist = abs(uv.x - 0.5) * 2.0;
    float edgeSoftness = mix(0.62, 0.96, uv.y);
    float horizFade = 1.0 - smoothstep(0.05, edgeSoftness, centerDist);
    horizFade = pow(horizFade, 1.65);

    // Soft emergence just above coffee and complete dissipation before top edge
    float bottomFade = smoothstep(0.0, 0.18, uv.y);
    float topFade = 1.0 - smoothstep(0.24, 0.92, uv.y);

    // Soften internal contrast with height so steam becomes airier as it rises
    float shapeThreshold = mix(0.36, 0.5, uv.y);
    float plume = smoothstep(shapeThreshold, 0.9, density);

    // Smoothly attenuate grazing-angle planes so intersecting ribbons stay seamless
    float angleFade = smoothstep(0.2, 0.72, vFacing);

    float alpha = plume * horizFade * bottomFade * topFade * angleFade * uOpacity;
    if (alpha < 0.002) discard;

    gl_FragColor = vec4(uColor, alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

export function createSteamUniforms(initialTime = 0, speed = 0.42, opacity = 0.22) {
  return {
    uTime: { value: initialTime },
    uSpeed: { value: speed },
    uCurl: { value: 1.0 },
    uOpacity: { value: opacity },
    uColor: { value: new THREE.Color('#E2E2E2') },
  };
}
