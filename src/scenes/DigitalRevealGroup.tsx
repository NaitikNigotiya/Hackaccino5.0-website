import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CoffeeMugGroup } from './CoffeeMugGroup';
import { getEffectiveIntroProgress, lerp, scrollStore, smoothstep } from '../lib/scrollStore';

export function DigitalRevealGroup() {
  const groupRef = useRef<THREE.Group | null>(null);
  const mugMotionRef = useRef<THREE.Group | null>(null);
  const cursorSmoothed = useRef({ x: 0, y: 0 });
  const size = useThree((state) => state.size);

  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const p = getEffectiveIntroProgress();
    const isScrubbingIntro = scrollStore.devProgressOverride !== null;
    const aboutEnter = isScrubbingIntro ? 0 : smoothstep(0.0, 1.0, scrollStore.aboutEnterProgress);
    const aboutExit = isScrubbingIntro ? 0 : smoothstep(0.0, 1.0, scrollStore.aboutExitProgress);

    const visible = p >= 0.63 && aboutExit < 0.995;

    if (groupRef.current) {
      groupRef.current.visible = visible;
    }
    if (!visible || !mugMotionRef.current) return;

    const dt = Math.min(delta, 0.05);

    // Chapter 02: rise from below center, scale up, rotate HAIL CSI toward viewer
    const tReveal = smoothstep(0.65, 0.84, p);
    // Chapter 03: keep mug alive on the left stage (desktop) or upper stack (mobile) during About
    const settleWeight = smoothstep(0.79, 0.86, p) * (1 - aboutExit * 0.85);

    const centeredScale = isMobile ? 0.68 : 0.94;
    const aboutScale = isMobile ? 0.64 : 0.94;
    const baseScale =
      lerp(lerp(0.45, centeredScale, tReveal), aboutScale, aboutEnter) * lerp(1.0, 0.68, aboutExit);

    const idleBob = scrollStore.reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 1.35) * 0.042 * settleWeight;

    const posX = isMobile ? 0 : lerp(0, -1.08, aboutEnter) + lerp(0, -0.68, aboutExit);
    const posY =
      (isMobile
        ? lerp(lerp(-1.15, 0.02, tReveal), 0.86, aboutEnter) + lerp(0, 1.35, aboutExit)
        : lerp(lerp(-1.15, 0.02, tReveal), 0.05, aboutEnter) + lerp(0, 0.95, aboutExit)) + idleBob;
    const posZ = isMobile ? lerp(0, -0.65, aboutExit) : lerp(0, -0.85, aboutExit);

    // Gentle cursor-controlled tilt/rotation on desktop while mug is settled or framing About
    const allowCursor = !isMobile && !scrollStore.isTouchDevice && !scrollStore.reducedMotion;
    const targetCursorX = allowCursor ? scrollStore.pointerX * settleWeight : 0;
    const targetCursorY = allowCursor ? scrollStore.pointerY * settleWeight : 0;

    const dampFactor = 1 - Math.exp(-5.5 * dt);
    cursorSmoothed.current.x = lerp(cursorSmoothed.current.x, targetCursorX, dampFactor);
    cursorSmoothed.current.y = lerp(cursorSmoothed.current.y, targetCursorY, dampFactor);

    const revealYaw = lerp(-Math.PI * 0.9, -0.22, tReveal);
    const targetYaw = isMobile ? revealYaw : lerp(revealYaw, 0.24, aboutEnter);

    mugMotionRef.current.position.set(posX, posY, posZ);
    mugMotionRef.current.scale.setScalar(baseScale);
    mugMotionRef.current.rotation.set(
      cursorSmoothed.current.y * 0.14,
      targetYaw + cursorSmoothed.current.x * 0.34,
      0,
    );
  });

  return (
    <group ref={groupRef} name="DigitalRevealGroup" visible={false}>
      <group ref={mugMotionRef}>
        <CoffeeMugGroup
          name="FloatingCoffeeMug"
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          scale={1}
          showSteam
        />
      </group>
    </group>
  );
}
