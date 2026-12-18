import { useEffect, useMemo } from 'react';
import * as THREE from 'three';
import { createTableSatinRoughnessTexture } from '../lib/proceduralTextures';
import { STUDIO_COLORS, TABLE_DIMENSIONS } from '../lib/sceneConstants';

export function CircularTable() {
  const { topGeometry, rimAndBaseGeometry } = useMemo(() => {
    const { radius, thickness, bevel, pedestalRadiusTop, pedestalRadiusBottom, pedestalHeight } =
      TABLE_DIMENSIONS;
    const innerEdge = radius - bevel;
    const bottomY = -thickness;

    // Planar-UV top disc avoids polar UV stretching and radial seam lines at the center
    const top = new THREE.CircleGeometry(innerEdge + 0.002, 96);
    top.rotateX(-Math.PI / 2);

    // Beveled outer rim, underside skirt, and central pedestal column
    const rimPoints: THREE.Vector2[] = [
      new THREE.Vector2(innerEdge, 0),
      new THREE.Vector2(innerEdge + bevel * 0.48, -bevel * 0.12),
      new THREE.Vector2(innerEdge + bevel * 0.86, -bevel * 0.46),
      new THREE.Vector2(radius, -bevel),
      new THREE.Vector2(radius, bottomY + bevel),
      new THREE.Vector2(innerEdge + bevel * 0.86, bottomY + bevel * 0.45),
      new THREE.Vector2(innerEdge + bevel * 0.48, bottomY + bevel * 0.12),
      new THREE.Vector2(innerEdge, bottomY),
      new THREE.Vector2(pedestalRadiusTop + 0.18, bottomY),
      new THREE.Vector2(pedestalRadiusTop, bottomY - 0.14),
      new THREE.Vector2(pedestalRadiusBottom, bottomY - pedestalHeight),
      new THREE.Vector2(0, bottomY - pedestalHeight),
    ];
    const rimAndBase = new THREE.LatheGeometry(rimPoints, 96);
    rimAndBase.computeVertexNormals();

    return { topGeometry: top, rimAndBaseGeometry: rimAndBase };
  }, []);

  const roughnessMap = useMemo(() => createTableSatinRoughnessTexture(), []);

  useEffect(() => {
    return () => {
      topGeometry.dispose();
      rimAndBaseGeometry.dispose();
      roughnessMap.dispose();
    };
  }, [topGeometry, rimAndBaseGeometry, roughnessMap]);

  return (
    <group name="CircularTable">
      <mesh geometry={topGeometry} receiveShadow>
        <meshStandardMaterial
          color={STUDIO_COLORS.objectSurface}
          roughness={0.82}
          roughnessMap={roughnessMap}
          metalness={0.08}
          envMapIntensity={0.42}
        />
      </mesh>
      <mesh geometry={rimAndBaseGeometry} receiveShadow castShadow>
        <meshStandardMaterial
          color={STUDIO_COLORS.objectSurface}
          roughness={0.56}
          metalness={0.18}
          envMapIntensity={0.78}
        />
      </mesh>
    </group>
  );
}
