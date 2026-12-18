import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createHailCsiTexture, drawHailCsiCanvas } from '../lib/proceduralTextures';
import { MUG_DIMENSIONS, PHASE1_LAYOUT, STUDIO_COLORS } from '../lib/sceneConstants';
import {
  createSteamUniforms,
  steamFragmentShader,
  steamVertexShader,
} from '../shaders/steamShader';

export interface CoffeeMugGroupProps {
  name?: string;
  position?: readonly [number, number, number];
  rotation?: readonly [number, number, number];
  scale?: number;
  showSteam?: boolean;
}

export function CoffeeMugGroup({
  name = 'CoffeeMugGroup',
  position = PHASE1_LAYOUT.mugPosition,
  rotation = [0, PHASE1_LAYOUT.mugRotationY, 0],
  scale = 1,
  showSteam = true,
}: CoffeeMugGroupProps) {
  const { bodyGeometry, handleGeometry, coffeeGeometry, labelGeometry, steamGeometry } =
    useMemo(() => {
      const { outerRadius, innerRadius, height, handleOuterReach, handleTubeRadius } =
        MUG_DIMENSIONS;

      // Hollow ceramic profile with foot ring, rounded lip, and curved interior base
      const bodyProfile: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(outerRadius - 0.055, 0),
        new THREE.Vector2(outerRadius - 0.025, 0.012),
        new THREE.Vector2(outerRadius - 0.008, 0.055),
        new THREE.Vector2(outerRadius, 0.12),
        new THREE.Vector2(outerRadius, height - 0.04),
        new THREE.Vector2(outerRadius - 0.006, height - 0.012),
        new THREE.Vector2((outerRadius + innerRadius) * 0.5, height),
        new THREE.Vector2(innerRadius + 0.006, height - 0.012),
        new THREE.Vector2(innerRadius, height - 0.04),
        new THREE.Vector2(innerRadius, 0.14),
        new THREE.Vector2(innerRadius - 0.03, 0.085),
        new THREE.Vector2(0, 0.075),
      ];
      // Place lathe seam at back (-Z) so the front wall behind HAIL CSI is completely continuous
      const body = new THREE.LatheGeometry(bodyProfile, 64, Math.PI, Math.PI * 2);
      body.computeVertexNormals();

      // Smooth C-shaped ceramic ear handle integrated into the outer wall
      const handleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(outerRadius - 0.025, 0.72, 0),
        new THREE.Vector3(outerRadius + 0.18, 0.75, 0),
        new THREE.Vector3(handleOuterReach, 0.59, 0),
        new THREE.Vector3(handleOuterReach, 0.36, 0),
        new THREE.Vector3(outerRadius + 0.17, 0.21, 0),
        new THREE.Vector3(outerRadius - 0.025, 0.23, 0),
      ]);
      const handle = new THREE.TubeGeometry(handleCurve, 48, handleTubeRadius, 20, false);

      // Dark coffee disc slightly below rim
      const coffee = new THREE.CircleGeometry(innerRadius + 0.002, 48);

      // Conformal cylindrical arc matching the outer ceramic wall for HAIL CSI CanvasTexture
      const labelProfile: THREE.Vector2[] = [
        new THREE.Vector2(outerRadius + 0.0018, 0.2),
        new THREE.Vector2(outerRadius + 0.0018, 0.76),
      ];
      const arcAngle = 1.95;
      const label = new THREE.LatheGeometry(labelProfile, 48, -arcAngle / 2, arcAngle);

      // Lightweight vertical ribbon planes for GLSL procedural steam
      const steam = new THREE.PlaneGeometry(0.68, 1.55, 16, 32);

      return {
        bodyGeometry: body,
        handleGeometry: handle,
        coffeeGeometry: coffee,
        labelGeometry: label,
        steamGeometry: steam,
      };
    }, []);

  const steamMatARef = useRef<THREE.ShaderMaterial | null>(null);
  const steamMatBRef = useRef<THREE.ShaderMaterial | null>(null);
  const hailCsiTexture = useMemo(() => createHailCsiTexture(), []);
  const steamUniformsA = useMemo(() => createSteamUniforms(0, 0.42, 0.24), []);
  const steamUniformsB = useMemo(() => createSteamUniforms(3.7, 0.36, 0.18), []);

  useEffect(() => {
    let active = true;
    void document.fonts.ready.then(() => {
      if (!active) return;
      const image = hailCsiTexture.image;
      if (image instanceof HTMLCanvasElement) {
        drawHailCsiCanvas(image);
        hailCsiTexture.needsUpdate = true;
      }
    });
    return () => {
      active = false;
      bodyGeometry.dispose();
      handleGeometry.dispose();
      coffeeGeometry.dispose();
      labelGeometry.dispose();
      steamGeometry.dispose();
      hailCsiTexture.dispose();
    };
  }, [bodyGeometry, handleGeometry, coffeeGeometry, labelGeometry, steamGeometry, hailCsiTexture]);

  useFrame((_, delta) => {
    if (!showSteam) return;
    const dt = Math.min(delta, 0.05);
    if (steamMatARef.current) {
      steamMatARef.current.uniforms.uTime.value += dt;
    }
    if (steamMatBRef.current) {
      steamMatBRef.current.uniforms.uTime.value += dt;
    }
  });

  return (
    <group
      name={name}
      position={[position[0], position[1], position[2]]}
      rotation={[rotation[0], rotation[1], rotation[2]]}
      scale={scale}
    >
      <mesh name="CeramicBody" geometry={bodyGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={STUDIO_COLORS.objectSurface}
          metalness={0}
          roughness={0.42}
          envMapIntensity={0.85}
        />
      </mesh>

      <mesh name="Handle" geometry={handleGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color={STUDIO_COLORS.objectSurface}
          metalness={0}
          roughness={0.42}
          envMapIntensity={0.85}
        />
      </mesh>

      <mesh
        name="CoffeeSurface"
        geometry={coffeeGeometry}
        position={[0, MUG_DIMENSIONS.coffeeLevel, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <meshPhysicalMaterial
          color="#060403"
          roughness={0.07}
          metalness={0}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          envMapIntensity={1.25}
        />
      </mesh>

      <mesh name="HailCSIText" geometry={labelGeometry}>
        <meshStandardMaterial
          map={hailCsiTexture}
          color="#FFFFFF"
          emissive="#FFFFFF"
          emissiveMap={hailCsiTexture}
          emissiveIntensity={0.28}
          transparent
          alphaTest={0.02}
          depthWrite={false}
          roughness={0.34}
          metalness={0}
          polygonOffset
          polygonOffsetFactor={-1}
          envMapIntensity={0.65}
        />
      </mesh>

      {showSteam && (
        <group name="Steam" position={[0, MUG_DIMENSIONS.coffeeLevel + 0.78, 0]}>
          <mesh geometry={steamGeometry} rotation={[0, 0.25, 0]} renderOrder={4}>
            <shaderMaterial
              ref={steamMatARef}
              vertexShader={steamVertexShader}
              fragmentShader={steamFragmentShader}
              uniforms={steamUniformsA}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh geometry={steamGeometry} rotation={[0, 1.35, 0]} renderOrder={4}>
            <shaderMaterial
              ref={steamMatBRef}
              vertexShader={steamVertexShader}
              fragmentShader={steamFragmentShader}
              uniforms={steamUniformsB}
              transparent
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}
