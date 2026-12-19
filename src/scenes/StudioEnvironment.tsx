import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { STUDIO_COLORS } from '../lib/sceneConstants';
import { getEffectiveIntroProgress, lerp, scrollStore, smoothstep } from '../lib/scrollStore';

const studioHaloVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const studioHaloFragmentShader = /* glsl */ `
  uniform float uIntensity;
  uniform vec2 uCenter;
  uniform vec2 uRadius;
  varying vec2 vUv;

  void main() {
    vec2 d = (vUv - uCenter) / uRadius;
    float dist2 = dot(d, d);
    float falloff = exp(-dist2 * 2.15) * smoothstep(1.35, 0.12, sqrt(dist2));
    vec3 color = vec3(0.145, 0.145, 0.15);
    gl_FragColor = vec4(color, falloff * uIntensity);
  }
`;

export interface StudioEnvironmentProps {
  keyIntensity?: number;
  fillIntensity?: number;
  rimIntensity?: number;
  envIntensity?: number;
}

export function StudioEnvironment({
  keyIntensity = 2.1,
  fillIntensity = 0.55,
  rimIntensity = 2.6,
  envIntensity = 0.85,
}: StudioEnvironmentProps) {
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const fillLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const rimLeftRef = useRef<THREE.SpotLight | null>(null);
  const rimRightRef = useRef<THREE.SpotLight | null>(null);
  const bgColorRef = useRef<THREE.Color | null>(null);
  const fogRef = useRef<THREE.Fog | null>(null);
  const haloMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const haloMeshRef = useRef<THREE.Mesh | null>(null);
  const entranceRef = useRef(0);
  const reducedMotionRef = useRef(false);
  const size = useThree((state) => state.size);
  const isMobile = size.width < 768;

  const haloUniforms = useMemo(
    () => ({
      uIntensity: { value: 0 },
      uCenter: { value: new THREE.Vector2(0.5, 0.52) },
      uRadius: { value: new THREE.Vector2(0.36, 0.42) },
    }),
    [],
  );

  const colorScratch = useMemo(
    () => ({
      voidColor: new THREE.Color(STUDIO_COLORS.background),
      studioVoid: new THREE.Color('#0F0F10'),
    }),
    [],
  );

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reducedMotionRef.current = reduced;
    if (reduced) {
      entranceRef.current = 1;
    }
  }, []);

  useFrame((_, delta) => {
    if (entranceRef.current < 1) {
      const step = reducedMotionRef.current ? 1 : Math.min(delta, 0.05) * 1.15;
      entranceRef.current = Math.min(1, entranceRef.current + step);
    }

    const p = getEffectiveIntroProgress();
    const isScrubbingIntro = scrollStore.devProgressOverride !== null;
    const aboutEnter = isScrubbingIntro ? 0 : smoothstep(0.0, 1.0, scrollStore.aboutEnterProgress);
    const aboutExit = isScrubbingIntro ? 0 : smoothstep(0.0, 1.0, scrollStore.aboutExitProgress);
    const faqW = isScrubbingIntro ? 0 : smoothstep(0.02, 0.3, scrollStore.faqWeight);
    const faqHaloW = isScrubbingIntro ? 0 : smoothstep(0.02, 0.3, scrollStore.faqSlotVisible);

    const t = 1 - Math.pow(1 - entranceRef.current, 3);
    const arrivalFactor = 0.25 + 0.75 * t;

    // Scene 03–04: gradually dim studio ambient/fill as camera aligns and enters the display
    const dimPhysical = smoothstep(0.3, 0.56, p);
    // Chapter 02–03 & FAQ mug: studio depth rises at mug reveal, stays active across About, and illuminates FAQ mug
    const mugBackdropWeight = Math.min(1, Math.max(1 - aboutExit * 0.92, faqW));
    const digitalReveal = smoothstep(0.58, 0.74, p) * mugBackdropWeight;
    const haloReveal = smoothstep(0.6, 0.78, p) * Math.min(1, Math.max(1 - aboutExit, faqHaloW));

    const keyMult = lerp(
      lerp(1.0, 0.16, dimPhysical),
      lerp(0.68, 0.76, Math.max(aboutEnter, faqW)),
      digitalReveal,
    );
    const fillMult = lerp(
      lerp(1.0, 0.12, dimPhysical),
      lerp(0.84, 0.94, Math.max(aboutEnter, faqW)),
      digitalReveal,
    );
    const hemiMult = lerp(
      lerp(1.0, 0.15, dimPhysical),
      lerp(0.75, 0.88, Math.max(aboutEnter, faqW)),
      digitalReveal,
    );
    const rimMult = lerp(
      lerp(1.0, 0.28, dimPhysical),
      lerp(1.24, 1.38, Math.max(aboutEnter, faqW)),
      digitalReveal,
    );

    if (keyLightRef.current) {
      keyLightRef.current.intensity = keyIntensity * arrivalFactor * keyMult;
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = fillIntensity * arrivalFactor * fillMult;
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = 0.22 * arrivalFactor * hemiMult;
    }
    if (rimLeftRef.current) {
      rimLeftRef.current.intensity = rimIntensity * 22 * arrivalFactor * rimMult;
    }
    if (rimRightRef.current) {
      rimRightRef.current.intensity = rimIntensity * 18 * arrivalFactor * rimMult;
    }

    // Subtle spatial depth shift away from flat #080808 during floating mug, About, and FAQ
    const bgWeight = smoothstep(0.59, 0.74, p) * mugBackdropWeight;
    if (bgColorRef.current) {
      bgColorRef.current.copy(colorScratch.voidColor).lerp(colorScratch.studioVoid, bgWeight);
      if (fogRef.current) {
        fogRef.current.color.copy(bgColorRef.current);
      }
    }

    if (haloMeshRef.current && haloMatRef.current) {
      haloMeshRef.current.visible = haloReveal > 0.01;
      haloMatRef.current.uniforms.uIntensity.value =
        (isMobile ? 0.42 : 0.52) * haloReveal * arrivalFactor;
      const targetCenterX = isMobile ? 0.5 : lerp(lerp(0.5, 0.31, aboutEnter), 0.145, faqHaloW);
      const faqHaloY = Math.max(0.18, Math.min(0.84, 0.5 + scrollStore.faqSlotNdcY * 0.42));
      const targetCenterY = isMobile
        ? lerp(lerp(0.53, 0.68, aboutEnter), faqHaloY, faqHaloW)
        : lerp(lerp(0.53, 0.5, aboutEnter), faqHaloY, faqHaloW);
      haloMatRef.current.uniforms.uCenter.value.set(targetCenterX, targetCenterY);
      const radScale = lerp(0.35, 0.42, Math.max(aboutEnter, faqHaloW));
      haloMatRef.current.uniforms.uRadius.value.set(radScale, radScale * 1.15);
    }
  });

  return (
    <group name="StudioEnvironment">
      <color ref={bgColorRef} attach="background" args={[STUDIO_COLORS.background]} />
      <fog ref={fogRef} attach="fog" args={[STUDIO_COLORS.background, 14, 34]} />

      {/* Subtle volumetric studio backlight separation behind the suspended mug */}
      <mesh
        ref={haloMeshRef}
        name="StudioAtmosphereHalo"
        position={[0, 0.5, -3.6]}
        renderOrder={-1}
        visible={false}
      >
        <planeGeometry args={[14, 9]} />
        <shaderMaterial
          ref={haloMatRef}
          vertexShader={studioHaloVertexShader}
          fragmentShader={studioHaloFragmentShader}
          uniforms={haloUniforms}
          transparent
          depthWrite={false}
        />
      </mesh>

      {/* Broad frontal/three-quarter key light casting crisp table contact shadows */}
      <directionalLight
        ref={keyLightRef}
        name="KeyLight"
        position={[4.8, 6.4, 5.2]}
        intensity={keyIntensity}
        color="#F5F5F5"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-5.5}
        shadow-camera-right={5.5}
        shadow-camera-top={5.5}
        shadow-camera-bottom={-5.5}
        shadow-bias={-0.0003}
        shadow-normalBias={0.015}
      />

      {/* Soft opposite side fill so matte dark forms retain sculptural definition */}
      <group name="FillLight">
        <directionalLight
          ref={fillLightRef}
          position={[-5.5, 3.2, 2.8]}
          intensity={fillIntensity}
          color="#D4D4D4"
        />
        <hemisphereLight ref={hemiLightRef} args={['#B8B8B8', '#080808', 0.22]} />
      </group>

      {/* Stationary silver rim lights carving edges against #080808 */}
      <group name="RimLights">
        <spotLight
          ref={rimLeftRef}
          position={[-4.8, 4.4, -5.2]}
          angle={0.55}
          penumbra={0.85}
          intensity={rimIntensity * 22}
          distance={20}
          decay={2}
          color="#FFFFFF"
        />
        <spotLight
          ref={rimRightRef}
          position={[5.2, 3.6, -4.6]}
          angle={0.5}
          penumbra={0.8}
          intensity={rimIntensity * 18}
          distance={20}
          decay={2}
          color="#E2E2E2"
        />
      </group>

      {/* Procedural studio softbox reflections (stationary outside RotatingTableGroup) */}
      <Environment resolution={256} frames={1} environmentIntensity={envIntensity}>
        <color attach="background" args={['#050505']} />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#F5F5F5"
          position={[0.4, 6.2, -1.2]}
          rotation={[Math.PI / 2, 0, -0.25]}
          scale={[6.5, 1.8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FFFFFF"
          position={[-6, 2.5, -3.5]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[4.5, 2.6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          color="#E8E8E8"
          position={[6, 2.4, -2.2]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[4.4, 2.4, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.85}
          color="#B8B8B8"
          position={[2.5, 1.6, 6.5]}
          rotation={[0, Math.PI + 0.25, 0]}
          scale={[7, 1.8, 1]}
        />
      </Environment>
    </group>
  );
}
