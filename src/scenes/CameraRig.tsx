import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  CINEMATIC_POSES,
  LAPTOP_DIMENSIONS,
  PHASE1_LAYOUT,
  computeScreenCoverDistance,
} from '../lib/sceneConstants';
import { getEffectiveIntroProgress, lerp, scrollStore, smoothstep } from '../lib/scrollStore';

export interface CameraRigProps {
  disabled?: boolean;
  rotatingTableRef: React.RefObject<THREE.Group | null>;
  screenMeshRef: React.RefObject<THREE.Mesh | null>;
}

type Vec3Tuple = readonly [number, number, number];

interface ResponsiveFraming {
  openingPos: Vec3Tuple;
  openingTarget: Vec3Tuple;
  openingFov: number;
  midPos: Vec3Tuple;
  midTarget: Vec3Tuple;
  alignDist: number;
  digitalPos: Vec3Tuple;
  digitalTarget: Vec3Tuple;
  digitalFov: number;
  aboutPos: Vec3Tuple;
  aboutTarget: Vec3Tuple;
  faqPos: Vec3Tuple;
  faqTarget: Vec3Tuple;
}

function getResponsiveFraming(aspect: number): ResponsiveFraming {
  if (aspect < 0.75) {
    return {
      openingPos: PHASE1_LAYOUT.mobileCameraPosition,
      openingTarget: PHASE1_LAYOUT.mobileCameraTarget,
      openingFov: PHASE1_LAYOUT.mobileCameraFov,
      midPos: [3.2, 2.55, 6.2],
      midTarget: [0.0, 0.95, 0.05],
      alignDist: CINEMATIC_POSES.alignmentDistanceMobile,
      digitalPos: CINEMATIC_POSES.digitalCameraPositionMobile,
      digitalTarget: CINEMATIC_POSES.digitalCameraTargetMobile,
      digitalFov: CINEMATIC_POSES.digitalCameraFovMobile,
      aboutPos: CINEMATIC_POSES.aboutCameraPositionMobile,
      aboutTarget: CINEMATIC_POSES.aboutCameraTargetMobile,
      faqPos: CINEMATIC_POSES.faqCameraPositionMobile,
      faqTarget: CINEMATIC_POSES.faqCameraTargetMobile,
    };
  }
  if (aspect < 1.15) {
    return {
      openingPos: PHASE1_LAYOUT.tabletCameraPosition,
      openingTarget: PHASE1_LAYOUT.tabletCameraTarget,
      openingFov: PHASE1_LAYOUT.tabletCameraFov,
      midPos: [2.95, 2.25, 5.25],
      midTarget: [0.0, 0.9, 0.0],
      alignDist: CINEMATIC_POSES.alignmentDistanceTablet,
      digitalPos: CINEMATIC_POSES.digitalCameraPositionDesktop,
      digitalTarget: CINEMATIC_POSES.digitalCameraTargetDesktop,
      digitalFov: 38,
      aboutPos: CINEMATIC_POSES.aboutCameraPositionDesktop,
      aboutTarget: CINEMATIC_POSES.aboutCameraTargetDesktop,
      faqPos: CINEMATIC_POSES.faqCameraPositionDesktop,
      faqTarget: CINEMATIC_POSES.faqCameraTargetDesktop,
    };
  }
  return {
    openingPos: PHASE1_LAYOUT.openingCameraPosition,
    openingTarget: PHASE1_LAYOUT.openingCameraTarget,
    openingFov: PHASE1_LAYOUT.openingCameraFov,
    midPos: [2.8, 2.02, 4.6],
    midTarget: [0.0, 0.88, 0.0],
    alignDist: CINEMATIC_POSES.alignmentDistanceDesktop,
    digitalPos: CINEMATIC_POSES.digitalCameraPositionDesktop,
    digitalTarget: CINEMATIC_POSES.digitalCameraTargetDesktop,
    digitalFov: CINEMATIC_POSES.digitalCameraFovDesktop,
    aboutPos: CINEMATIC_POSES.aboutCameraPositionDesktop,
    aboutTarget: CINEMATIC_POSES.aboutCameraTargetDesktop,
    faqPos: CINEMATIC_POSES.faqCameraPositionDesktop,
    faqTarget: CINEMATIC_POSES.faqCameraTargetDesktop,
  };
}

export function CameraRig({ disabled = false, rotatingTableRef, screenMeshRef }: CameraRigProps) {
  const size = useThree((state) => state.size);
  const aspect = size.width / Math.max(size.height, 1);
  const framing = useMemo(() => getResponsiveFraming(aspect), [aspect]);

  // Pre-allocated scratch vectors/quaternions for zero-allocation useFrame math
  const scratch = useRef({
    posA: new THREE.Vector3(),
    posB: new THREE.Vector3(),
    posC: new THREE.Vector3(),
    posD: new THREE.Vector3(),
    targetA: new THREE.Vector3(),
    targetB: new THREE.Vector3(),
    targetC: new THREE.Vector3(),
    upDefault: new THREE.Vector3(0, 1, 0),
    upScreen: new THREE.Vector3(0, 1, 0),
    upFinal: new THREE.Vector3(0, 1, 0),
    screenCenter: new THREE.Vector3(),
    screenNormal: new THREE.Vector3(0, 0, 1),
    screenQuat: new THREE.Quaternion(),
    screenScale: new THREE.Vector3(1, 1, 1),
    finalPos: new THREE.Vector3(),
    finalTarget: new THREE.Vector3(),
  });

  useFrame((state) => {
    const p = getEffectiveIntroProgress();

    // 1. Update RotatingTableGroup deterministically from progress (Scene 02: 10% -> 30%)
    const tableGroup = rotatingTableRef.current;
    if (tableGroup) {
      const tRot = smoothstep(0.1, 0.3, p);
      tableGroup.rotation.y = lerp(0, CINEMATIC_POSES.alignedTableRotationY, tRot);
      tableGroup.visible = p < 0.64;
      if (p >= 0.28 && p < 0.65) {
        tableGroup.updateMatrixWorld(true);
      }
    }

    if (disabled) return;

    const cam = state.camera;
    const s = scratch.current;

    // Digital void, About & FAQ spatial camera (p >= 0.64)
    if (p >= 0.64) {
      const isScrubbingIntro = scrollStore.devProgressOverride !== null;
      const aboutEnter = isScrubbingIntro
        ? 0
        : smoothstep(0.0, 1.0, scrollStore.aboutEnterProgress);
      const aboutExit = isScrubbingIntro ? 0 : smoothstep(0.0, 1.0, scrollStore.aboutExitProgress);
      const faqW = isScrubbingIntro ? 0 : smoothstep(0.0, 0.35, scrollStore.faqWeight);

      s.posA.set(...framing.digitalPos);
      s.posB.set(...framing.aboutPos);
      s.targetA.set(...framing.digitalTarget);
      s.targetB.set(...framing.aboutTarget);

      s.finalPos.copy(s.posA).lerp(s.posB, aboutEnter);
      s.finalPos.z += aboutExit * 0.45;
      s.finalTarget.copy(s.targetA).lerp(s.targetB, aboutEnter);

      if (faqW > 0) {
        s.posC.set(...framing.faqPos);
        s.targetC.set(...framing.faqTarget);
        s.finalPos.lerp(s.posC, faqW);
        s.finalTarget.lerp(s.targetC, faqW);
      }

      cam.position.copy(s.finalPos);
      cam.up.copy(s.upDefault);
      if (
        cam instanceof THREE.PerspectiveCamera &&
        Math.abs(cam.fov - framing.digitalFov) > 0.001
      ) {
        cam.fov = framing.digitalFov;
        cam.updateProjectionMatrix();
      }
      cam.lookAt(s.finalTarget);
      return;
    }

    // Physical studio camera (Scenes 01–04: p < 0.64)
    s.posA.set(...framing.openingPos);
    s.targetA.set(...framing.openingTarget);
    s.posB.set(...framing.midPos);
    s.targetB.set(...framing.midTarget);

    // Derive perpendicular aligned pose & dynamic cover distance directly from screenMesh world matrix
    const screenMesh = screenMeshRef.current;
    let targetFov = framing.openingFov;

    if (screenMesh) {
      screenMesh.getWorldPosition(s.screenCenter);
      screenMesh.getWorldQuaternion(s.screenQuat);
      screenMesh.getWorldScale(s.screenScale);

      s.screenNormal.set(0, 0, 1).applyQuaternion(s.screenQuat).normalize();
      s.upScreen.set(0, 1, 0).applyQuaternion(s.screenQuat).normalize();

      const worldScreenW = LAPTOP_DIMENSIONS.screenWidth * s.screenScale.x;
      const worldScreenH = LAPTOP_DIMENSIONS.screenHeight * s.screenScale.y;
      const coverDist = computeScreenCoverDistance(
        worldScreenW,
        worldScreenH,
        framing.openingFov,
        aspect,
        0.86,
      );

      s.posC.copy(s.screenCenter).addScaledVector(s.screenNormal, framing.alignDist);
      s.posD.copy(s.screenCenter).addScaledVector(s.screenNormal, coverDist);
      s.targetC.copy(s.screenCenter);
    } else {
      s.posC.copy(s.posB);
      s.posD.copy(s.posB);
      s.targetC.copy(s.targetB);
      s.upScreen.copy(s.upDefault);
    }

    // Blend poses across Scenes 01 -> 02 -> 03 (with hold 0.37..0.40) -> 04
    const t02 = smoothstep(0.1, 0.3, p);
    const t03 = smoothstep(0.3, 0.37, p);
    const t04 = smoothstep(0.4, 0.59, p);

    // Stage 01->02
    s.finalPos.copy(s.posA).lerp(s.posB, t02);
    s.finalTarget.copy(s.targetA).lerp(s.targetB, t02);
    s.upFinal.copy(s.upDefault);

    // Stage 02->03 (perpendicular alignment + brief hold 0.37..0.40)
    if (t03 > 0) {
      s.finalPos.lerp(s.posC, t03);
      s.finalTarget.lerp(s.targetC, t03);
      s.upFinal.lerp(s.upScreen, t03).normalize();
    }

    // Stage 03->04 (screen immersion dolly)
    if (t04 > 0) {
      s.finalPos.lerp(s.posD, t04);
      s.finalTarget.copy(s.targetC);
      s.upFinal.copy(s.upScreen);
      targetFov = lerp(framing.openingFov, framing.openingFov, t04);
    }

    cam.position.copy(s.finalPos);
    cam.up.copy(s.upFinal);
    if (cam instanceof THREE.PerspectiveCamera && Math.abs(cam.fov - targetFov) > 0.001) {
      cam.fov = targetFov;
      cam.updateProjectionMatrix();
    }
    cam.lookAt(s.finalTarget);
  });

  return <group name="CameraRig" />;
}
