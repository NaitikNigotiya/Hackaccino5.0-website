import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type * as THREE from 'three';
import { CoffeeMugGroup } from './CoffeeMugGroup';
import { lerp, scrollStore, smoothstep } from '../lib/scrollStore';

/**
 * Suspended plate-free HAIL CSI mug displayed in the FAQ left column.
 * Shifted leftwards to balance the Questions heading and accordion without touching text.
 */
export function FinaleMugGroup() {
  const groupRef = useRef<THREE.Group | null>(null);
  const mugMotionRef = useRef<THREE.Group | null>(null);
  const cursorSmoothed = useRef({ x: 0, y: 0 });
  const size = useThree((state) => state.size);

  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const w = smoothstep(0.02, 0.28, scrollStore.faqWeight);
    const visible = w > 0.01 && scrollStore.devProgressOverride === null;

    if (groupRef.current) {
      groupRef.current.visible = visible;
    }
    if (!visible || !mugMotionRef.current) return;

    const dt = Math.min(delta, 0.05);
    const targetScale = isMobile ? 0.56 : 0.72;
    const scale = lerp(targetScale * 0.78, targetScale, w);

    const idleBob = scrollStore.reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 1.25) * 0.032 * w;

    // Desktop centers cleanly beneath QUESTIONS; nudges upward subtly as FAQ scrolls toward footer
    const scrollLift = isMobile ? 0 : smoothstep(0.56, 0.66, scrollStore.faqProgress) * 0.52;
    const posX = isMobile ? 0 : -1.58;
    const posY = (isMobile ? 0.18 : -0.14 + scrollLift) + idleBob;

    const allowCursor = !isMobile && !scrollStore.isTouchDevice && !scrollStore.reducedMotion;
    const tx = allowCursor ? scrollStore.pointerX * w : 0;
    const ty = allowCursor ? scrollStore.pointerY * w : 0;
    const damp = 1 - Math.exp(-5.0 * dt);
    cursorSmoothed.current.x = lerp(cursorSmoothed.current.x, tx, damp);
    cursorSmoothed.current.y = lerp(cursorSmoothed.current.y, ty, damp);

    mugMotionRef.current.position.set(posX, posY, 0);
    mugMotionRef.current.scale.setScalar(scale);
    mugMotionRef.current.rotation.set(
      0.1 + cursorSmoothed.current.y * 0.1,
      (isMobile ? 0.04 : 0.14) + cursorSmoothed.current.x * 0.24,
      0,
    );
  });

  return (
    <group ref={groupRef} name="FinaleMugGroup" visible={false}>
      <group ref={mugMotionRef}>
        <CoffeeMugGroup
          name="FaqFloatingMug"
          position={[0, 0, 0]}
          rotation={[0, 0, 0]}
          scale={1}
          showSteam
        />
      </group>
    </group>
  );
}
