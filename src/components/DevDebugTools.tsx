import { useEffect, useState } from 'react';
import { OrbitControls } from '@react-three/drei';
import { Leva, useControls } from 'leva';
import { Perf } from 'r3f-perf';
import { scrollStore } from '../lib/scrollStore';
import type { StudioEnvironmentProps } from '../scenes/StudioEnvironment';

export interface DevDebugState {
  lighting: StudioEnvironmentProps;
  orbitInspect: boolean;
}

interface DevDebugToolsProps {
  onChange: (state: DevDebugState) => void;
}

function isDebugEnabledByUrl(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).has('debug');
}

export function DevDebugOverlay() {
  const [visible, setVisible] = useState(isDebugEnabledByUrl);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.shiftKey && e.key.toLowerCase() === 'd') {
        setVisible((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return <Leva collapsed hidden={!visible} />;
}

export function DevDebugSceneHelpers({ onChange }: DevDebugToolsProps) {
  const {
    keyIntensity,
    fillIntensity,
    rimIntensity,
    envIntensity,
    orbitInspect,
    showPerf,
    overrideTimeline,
    timelineProgress,
  } = useControls('Studio Debug', {
    keyIntensity: { value: 2.1, min: 0, max: 6, step: 0.1 },
    fillIntensity: { value: 0.55, min: 0, max: 3, step: 0.05 },
    rimIntensity: { value: 2.6, min: 0, max: 6, step: 0.1 },
    envIntensity: { value: 0.85, min: 0, max: 3, step: 0.05 },
    orbitInspect: { value: false, label: 'Free Orbit (Inspect)' },
    showPerf: { value: false, label: 'R3F Perf' },
    overrideTimeline: { value: false, label: 'Scrub Intro Override' },
    timelineProgress: { value: 0, min: 0, max: 1, step: 0.01, label: 'Intro Progress' },
  });

  useEffect(() => {
    scrollStore.devProgressOverride = overrideTimeline ? timelineProgress : null;
  }, [overrideTimeline, timelineProgress]);

  useEffect(() => {
    onChange({
      lighting: { keyIntensity, fillIntensity, rimIntensity, envIntensity },
      orbitInspect,
    });
  }, [keyIntensity, fillIntensity, rimIntensity, envIntensity, orbitInspect, onChange]);

  return (
    <>
      {orbitInspect && <OrbitControls makeDefault enableDamping target={[0, 0.72, 0]} />}
      {showPerf && <Perf position="bottom-left" />}
    </>
  );
}
