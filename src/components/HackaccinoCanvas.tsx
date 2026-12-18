import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AdaptiveDpr, AdaptiveEvents } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import type { DevDebugState } from './DevDebugTools';
import { PHASE1_LAYOUT, STUDIO_COLORS } from '../lib/sceneConstants';
import { scrollStore } from '../lib/scrollStore';
import { HackaccinoScene } from '../scenes/HackaccinoScene';

const DevDebugOverlay = import.meta.env.DEV
  ? lazy(() => import('./DevDebugTools').then((m) => ({ default: m.DevDebugOverlay })))
  : null;

const DevDebugSceneHelpers = import.meta.env.DEV
  ? lazy(() => import('./DevDebugTools').then((m) => ({ default: m.DevDebugSceneHelpers })))
  : null;

function detectWebGLSupport(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export interface HackaccinoCanvasProps {
  active?: boolean;
  onWebGLStatusChange?: (supported: boolean) => void;
}

export function HackaccinoCanvas({ active = true, onWebGLStatusChange }: HackaccinoCanvasProps) {
  const [debugState, setDebugState] = useState<DevDebugState>({
    lighting: {},
    orbitInspect: false,
  });
  const [webglSupported] = useState<boolean>(() => detectWebGLSupport());

  useEffect(() => {
    scrollStore.webglSupported = webglSupported;
    onWebGLStatusChange?.(webglSupported);
  }, [webglSupported, onWebGLStatusChange]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (e.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      scrollStore.pointerX = Math.max(-1, Math.min(1, nx));
      scrollStore.pointerY = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const handleDebugChange = useCallback((next: DevDebugState) => {
    setDebugState(next);
  }, []);

  if (!webglSupported) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-[radial-gradient(circle_at_68%_58%,#1a1a1a_0%,#080808_62%)]"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden"
      style={{ backgroundColor: STUDIO_COLORS.background }}
    >
      {DevDebugOverlay && (
        <Suspense fallback={null}>
          <DevDebugOverlay />
        </Suspense>
      )}

      <Canvas
        shadows="percentage"
        dpr={[1, 2]}
        frameloop={active ? 'always' : 'demand'}
        camera={{
          position: PHASE1_LAYOUT.openingCameraPosition,
          fov: PHASE1_LAYOUT.openingCameraFov,
          near: 0.05,
          far: 60,
        }}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
        }}
      >
        <AdaptiveDpr pixelated />
        <AdaptiveEvents />
        <Suspense fallback={null}>
          <HackaccinoScene
            lighting={debugState.lighting}
            disableCameraRig={debugState.orbitInspect}
          />
          {DevDebugSceneHelpers && <DevDebugSceneHelpers onChange={handleDebugChange} />}
        </Suspense>
      </Canvas>
    </div>
  );
}
