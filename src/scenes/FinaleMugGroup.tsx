import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CoffeeMugGroup } from './CoffeeMugGroup';
import { MUG_DIMENSIONS } from '../lib/sceneConstants';
import { lerp, scrollStore, smoothstep } from '../lib/scrollStore';

/**
 * Suspended plate-free HAIL CSI mug locked to the FAQ left-column slot.
 * Scrolls naturally upward with the FAQ section and stops floating before overlapping the footer or header.
 */
export function FinaleMugGroup() {
  const groupRef = useRef<THREE.Group | null>(null);
  const mugMotionRef = useRef<THREE.Group | null>(null);
  const cursorSmoothed = useRef({ x: 0, y: 0 });
  const scratch = useRef({
    proj: new THREE.Vector3(),
    rayPt: new THREE.Vector3(),
  });
  const size = useThree((state) => state.size);

  const isMobile = size.width < 768;

  useFrame((state, delta) => {
    const w = smoothstep(0.02, 0.28, scrollStore.faqSlotVisible);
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
      : Math.sin(state.clock.elapsedTime * 1.25) * 0.028 * w;

    const posX = isMobile ? 0 : -1.58;
    const cam = state.camera;
    const { proj, rayPt } = scratch.current;

    // Project (posX, 0.36, 0) for screen X, then intersect ray at exact DOM slot NDC Y with z = 0
    proj.set(posX, 0.36, 0).project(cam);
    rayPt.set(proj.x, scrollStore.faqSlotNdcY, 0.5).unproject(cam);
    const dz = rayPt.z - cam.position.z;
    const t = Math.abs(dz) > 1e-5 ? -cam.position.z / dz : 0;
    const worldCenterY = cam.position.y + (rayPt.y - cam.position.y) * t;
    const posY = worldCenterY - MUG_DIMENSIONS.height * 0.5 * scale + idleBob;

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
