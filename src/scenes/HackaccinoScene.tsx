import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { Bloom, EffectComposer, ToneMapping, Vignette } from '@react-three/postprocessing';
import { ToneMappingMode, type VignetteEffect } from 'postprocessing';
import type * as THREE from 'three';
import { CameraRig } from './CameraRig';
import { CircularTable } from './CircularTable';
import { CoffeeMugGroup } from './CoffeeMugGroup';
import { DigitalRevealGroup } from './DigitalRevealGroup';
import { FinaleMugGroup } from './FinaleMugGroup';
import { LaptopGroup } from './LaptopGroup';
import { StudioEnvironment, type StudioEnvironmentProps } from './StudioEnvironment';
import { getEffectiveIntroProgress, lerp, smoothstep } from '../lib/scrollStore';

export interface HackaccinoSceneProps {
  lighting?: StudioEnvironmentProps;
  disableCameraRig?: boolean;
}

export function HackaccinoScene({ lighting, disableCameraRig = false }: HackaccinoSceneProps) {
  const screenMeshRef = useRef<THREE.Mesh | null>(null);
  const rotatingTableRef = useRef<THREE.Group | null>(null);
  const vignetteRef = useRef<VignetteEffect | null>(null);
  const size = useThree((state) => state.size);
  const isMobile = size.width < 768;

  useFrame(() => {
    if (!vignetteRef.current) return;
    const p = getEffectiveIntroProgress();
    // Subtle tightening during alignment (0.30..0.40), then clear completely to 0 during immersion (0.50..0.60)
    // so viewport edges match #080808 cleanly; restore subtle vignette for floating mug (0.66..0.78).
    const alignBoost = smoothstep(0.3, 0.38, p) * (1 - smoothstep(0.5, 0.58, p));
    const clearForImmersion = smoothstep(0.5, 0.59, p) * (1 - smoothstep(0.65, 0.75, p));
    const baseDarkness = lerp(0.46, 0.62, alignBoost);
    vignetteRef.current.darkness = lerp(baseDarkness, 0.0, clearForImmersion);
  });

  return (
    <group name="HackaccinoScene">
      <StudioEnvironment {...lighting} />
      <CameraRig
        disabled={disableCameraRig}
        rotatingTableRef={rotatingTableRef}
        screenMeshRef={screenMeshRef}
      />

      <group ref={rotatingTableRef} name="RotatingTableGroup">
        <CircularTable />
        <ContactShadows
          position={[0, 0.004, 0]}
          opacity={0.58}
          scale={6.4}
          blur={2.8}
          far={2.4}
          resolution={isMobile ? 256 : 512}
          frames={1}
          color="#000000"
        />
        <LaptopGroup screenMeshRef={screenMeshRef} />
        <CoffeeMugGroup />
      </group>

      <DigitalRevealGroup />
      <FinaleMugGroup />

      <EffectComposer multisampling={isMobile ? 0 : 4}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          luminanceSmoothing={0.28}
          intensity={isMobile ? 0.16 : 0.22}
        />
        <Vignette ref={vignetteRef} eskil={false} offset={0.26} darkness={0.46} />
        <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      </EffectComposer>
    </group>
  );
}
