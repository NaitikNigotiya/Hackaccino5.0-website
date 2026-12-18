import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import {
  createBrushedMetalRoughnessTexture,
  createLaptopScreenTexture,
} from '../lib/proceduralTextures';
import { LAPTOP_DIMENSIONS, PHASE1_LAYOUT, STUDIO_COLORS } from '../lib/sceneConstants';
import { getEffectiveIntroProgress, smoothstep } from '../lib/scrollStore';

interface KeyLayoutItem {
  x: number;
  z: number;
  width: number;
  depth: number;
}

function buildKeyboardLayout(): KeyLayoutItem[] {
  const rows: { units: number[]; depth: number; gap: number }[] = [
    // Function row (14 keys)
    {
      units: [1.15, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.35],
      depth: 0.72,
      gap: 0.14,
    },
    // Number row (14 keys)
    {
      units: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
      depth: 0.94,
      gap: 0.14,
    },
    // QWERTY row (14 keys)
    {
      units: [1.45, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.05],
      depth: 0.94,
      gap: 0.14,
    },
    // ASDF row (13 keys)
    {
      units: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75],
      depth: 0.94,
      gap: 0.14,
    },
    // ZXCV row (12 keys)
    {
      units: [2.2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.3],
      depth: 0.94,
      gap: 0.14,
    },
    // Bottom modifier + Spacebar + arrows row
    {
      units: [1.2, 1.1, 1.1, 1.25, 5.4, 1.25, 1.1, 1.03, 1.03, 1.04],
      depth: 0.98,
      gap: 0.14,
    },
  ];

  const wellWidth = 2.66;
  const wellDepth = 0.98;
  const unitScale = wellWidth / 16.5;
  const rowPitch = wellDepth / 6.1;

  const keys: KeyLayoutItem[] = [];
  const startZ = -wellDepth / 2 + rowPitch * 0.52;

  rows.forEach((row, rowIndex) => {
    const totalUnits = row.units.reduce((acc, u) => acc + u, 0) + (row.units.length - 1) * row.gap;
    const rowScale = wellWidth / totalUnits;
    let cursorX = -wellWidth / 2;
    const z = startZ + rowIndex * rowPitch;

    for (const unit of row.units) {
      const w = unit * rowScale;
      const d = row.depth * (unitScale * 0.92);
      keys.push({
        x: cursorX + w / 2,
        z,
        width: w,
        depth: d,
      });
      cursorX += (unit + row.gap) * rowScale;
    }
  });

  return keys;
}

export interface LaptopGroupProps {
  screenMeshRef?: React.RefObject<THREE.Mesh | null>;
}

export function LaptopGroup({ screenMeshRef }: LaptopGroupProps) {
  const keyboardRef = useRef<THREE.InstancedMesh>(null);
  const immersionMaskMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const keyLayout = useMemo(() => buildKeyboardLayout(), []);

  const {
    baseGeom,
    wellGeom,
    keyGeom,
    trackpadGeom,
    lidGeom,
    bezelGeom,
    screenGeom,
    hingeGeom,
    footGeom,
  } = useMemo(() => {
    const {
      width,
      depth,
      baseThickness,
      cornerRadius,
      lidHeight,
      lidThickness,
      screenWidth,
      screenHeight,
    } = LAPTOP_DIMENSIONS;

    return {
      baseGeom: new RoundedBoxGeometry(width, baseThickness, depth, 4, cornerRadius),
      wellGeom: new RoundedBoxGeometry(2.74, 0.014, 1.04, 2, 0.02),
      keyGeom: new RoundedBoxGeometry(1, 0.022, 1, 2, 0.08),
      trackpadGeom: new RoundedBoxGeometry(1.08, 0.008, 0.68, 2, 0.022),
      lidGeom: new RoundedBoxGeometry(width, lidHeight, lidThickness, 4, 0.032),
      bezelGeom: new RoundedBoxGeometry(width - 0.04, lidHeight - 0.04, 0.008, 2, 0.024),
      screenGeom: new THREE.PlaneGeometry(screenWidth, screenHeight),
      hingeGeom: new THREE.CylinderGeometry(0.036, 0.036, 2.15, 24),
      footGeom: new THREE.CylinderGeometry(0.09, 0.095, LAPTOP_DIMENSIONS.footHeight, 20),
    };
  }, []);

  const brushedRoughness = useMemo(() => createBrushedMetalRoughnessTexture(), []);
  const screenTexture = useMemo(() => createLaptopScreenTexture(), []);

  useFrame(() => {
    const p = getEffectiveIntroProgress();
    if (immersionMaskMatRef.current) {
      // Fade display into un-tonemapped #080808 during Scene 04 immersion so CSS background matches pixel-for-pixel
      immersionMaskMatRef.current.opacity = smoothstep(0.46, 0.57, p);
    }
  });

  useEffect(() => {
    const instanced = keyboardRef.current;
    if (!instanced) return;

    const dummy = new THREE.Object3D();
    keyLayout.forEach((key, index) => {
      dummy.position.set(key.x, 0, key.z);
      dummy.scale.set(key.width, 1, key.depth);
      dummy.updateMatrix();
      instanced.setMatrixAt(index, dummy.matrix);
    });
    instanced.instanceMatrix.needsUpdate = true;
  }, [keyLayout]);

  useEffect(() => {
    return () => {
      baseGeom.dispose();
      wellGeom.dispose();
      keyGeom.dispose();
      trackpadGeom.dispose();
      lidGeom.dispose();
      bezelGeom.dispose();
      screenGeom.dispose();
      hingeGeom.dispose();
      footGeom.dispose();
      brushedRoughness.dispose();
      screenTexture.dispose();
    };
  }, [
    baseGeom,
    wellGeom,
    keyGeom,
    trackpadGeom,
    lidGeom,
    bezelGeom,
    screenGeom,
    hingeGeom,
    footGeom,
    brushedRoughness,
    screenTexture,
  ]);

  const { footHeight, baseThickness, lidHeight, lidThickness, lidTiltAngle, hingeZ } =
    LAPTOP_DIMENSIONS;
  const baseCenterY = footHeight + baseThickness / 2;
  const topDeckY = footHeight + baseThickness;

  return (
    <group
      name="LaptopGroup"
      position={PHASE1_LAYOUT.laptopPosition}
      rotation={[0, PHASE1_LAYOUT.laptopRotationY, 0]}
    >
      {/* Metallic lower chassis + rubber feet + palm rest */}
      <group name="LaptopBase">
        {[
          [-1.32, footHeight / 2, -0.84],
          [1.32, footHeight / 2, -0.84],
          [-1.32, footHeight / 2, 0.84],
          [1.32, footHeight / 2, 0.84],
        ].map((pos, idx) => (
          <mesh key={idx} geometry={footGeom} position={pos as [number, number, number]}>
            <meshStandardMaterial color="#0A0A0A" roughness={0.9} metalness={0.05} />
          </mesh>
        ))}

        <mesh geometry={baseGeom} position={[0, baseCenterY, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#1C1C1C"
            metalness={0.78}
            roughness={0.36}
            roughnessMap={brushedRoughness}
            envMapIntensity={0.95}
          />
        </mesh>

        {/* Recessed keyboard basin */}
        <mesh geometry={wellGeom} position={[0, topDeckY - 0.004, -0.32]} receiveShadow>
          <meshStandardMaterial color="#0D0D0D" roughness={0.65} metalness={0.15} />
        </mesh>

        {/* Rear hinge barrel */}
        <mesh
          geometry={hingeGeom}
          position={[0, topDeckY - 0.015, hingeZ]}
          rotation={[0, 0, Math.PI / 2]}
          castShadow
        >
          <meshStandardMaterial color="#181818" metalness={0.8} roughness={0.28} />
        </mesh>
      </group>

      {/* Instanced mechanical-style low-profile keycaps */}
      <instancedMesh
        ref={keyboardRef}
        name="Keyboard"
        args={[keyGeom, undefined, keyLayout.length]}
        position={[0, topDeckY + 0.009, -0.32]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#131313"
          roughness={0.62}
          metalness={0.08}
          envMapIntensity={0.65}
        />
      </instancedMesh>

      {/* Matte anodized glass trackpad */}
      <mesh
        name="Trackpad"
        geometry={trackpadGeom}
        position={[0, topDeckY + 0.001, 0.58]}
        receiveShadow
      >
        <meshStandardMaterial
          color="#171717"
          roughness={0.24}
          metalness={0.48}
          envMapIntensity={0.95}
        />
      </mesh>

      {/* Hinged screen lid, bezel, and display surface */}
      <group
        name="ScreenLid"
        position={[0, topDeckY - 0.005, hingeZ]}
        rotation={[lidTiltAngle, 0, 0]}
      >
        <mesh geometry={lidGeom} position={[0, lidHeight / 2, 0]} castShadow receiveShadow>
          <meshStandardMaterial
            color="#1C1C1C"
            metalness={0.8}
            roughness={0.34}
            roughnessMap={brushedRoughness}
            envMapIntensity={1.0}
          />
        </mesh>

        <mesh
          name="ScreenBezel"
          geometry={bezelGeom}
          position={[0, lidHeight / 2, lidThickness / 2 + 0.001]}
        >
          <meshStandardMaterial
            color="#0A0A0A"
            roughness={0.2}
            metalness={0.18}
            envMapIntensity={0.75}
          />
        </mesh>

        <mesh
          ref={screenMeshRef}
          name="DisplaySurface"
          userData={{ role: 'screenMesh' }}
          geometry={screenGeom}
          position={[0, lidHeight / 2 + 0.025, lidThickness / 2 + 0.0065]}
        >
          <meshStandardMaterial
            color={STUDIO_COLORS.background}
            map={screenTexture}
            emissive="#FFFFFF"
            emissiveMap={screenTexture}
            emissiveIntensity={1.05}
            roughness={0.18}
            metalness={0.06}
            envMapIntensity={0.45}
          />
        </mesh>

        {/* Un-tonemapped #080808 match plane that blends seamlessly during Scene 04 screen immersion */}
        <mesh
          geometry={screenGeom}
          position={[0, lidHeight / 2 + 0.025, lidThickness / 2 + 0.0074]}
          renderOrder={2}
        >
          <meshBasicMaterial
            ref={immersionMaskMatRef}
            color={STUDIO_COLORS.background}
            toneMapped={false}
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  );
}
