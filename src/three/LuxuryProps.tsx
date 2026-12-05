import { useMemo } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export function IndoorPlant({
  position = [0, 0, 0] as [number, number, number],
  scale = 1,
}: {
  position?: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Ribbed Travertine Planter Pot */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.19, 0.14, 0.4, 20]} />
        <meshStandardMaterial color="#DFD6C7" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.39, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.03, 18]} />
        <meshStandardMaterial color="#4A3B2F" roughness={0.95} />
      </mesh>
      {/* Sculptural Trunk */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.032, 0.55, 8]} />
        <meshStandardMaterial color="#5C4433" roughness={0.85} />
      </mesh>
      {/* Organic Foliage Canopy Clusters */}
      {[
        [0, 1.05, 0, 0.24],
        [-0.14, 0.92, 0.1, 0.17],
        [0.15, 0.95, -0.08, 0.18],
        [0.05, 1.18, 0.08, 0.16],
        [-0.1, 1.12, -0.1, 0.15],
      ].map(([x, y, z, r], idx) => (
        <mesh key={idx} position={[x, y, z]} castShadow>
          <dodecahedronGeometry args={[r, 1]} />
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#556347' : '#657554'}
            roughness={0.82}
          />
        </mesh>
      ))}
    </group>
  );
}

export function PleatedCurtain({
  position = [0, 0, 0] as [number, number, number],
  rotationY = 0,
  width = 0.75,
  height = 2.45,
}: {
  position?: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
}) {
  const folds = 6;
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {Array.from({ length: folds }, (_, i) => {
        const x = -width / 2 + (i + 0.5) * (width / folds);
        return (
          <mesh key={i} position={[x, height / 2, (i % 2) * 0.025]} castShadow>
            <cylinderGeometry args={[width / (folds * 1.7), width / (folds * 1.6), height, 10]} />
            <meshStandardMaterial color="#F4EFE6" roughness={0.92} />
          </mesh>
        );
      })}
    </group>
  );
}

export function BronzeFloorLamp({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number];
}) {
  return (
    <group position={position}>
      {/* Marble Base */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.17, 0.06, 24]} />
        <meshStandardMaterial color="#E5DDD0" roughness={0.35} />
      </mesh>
      {/* Brushed Bronze Stem */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <cylinderGeometry args={[0.014, 0.018, 1.65, 12]} />
        <meshStandardMaterial color="#A47B49" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* Warm Linen Drum Shade */}
      <mesh position={[0, 1.65, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.28, 24]} />
        <meshStandardMaterial
          color="#F7F1E5"
          emissive="#FFE1B0"
          emissiveIntensity={0.65}
          roughness={0.85}
        />
      </mesh>
    </group>
  );
}

export function FramedArt({
  position = [0, 0, 0] as [number, number, number],
  rotationY = 0,
  width = 0.9,
  height = 1.15,
}: {
  position?: [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <RoundedBox args={[width, height, 0.03]} radius={0.008} castShadow>
        <meshStandardMaterial color="#A47B49" metalness={0.65} roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0, 0.017]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshStandardMaterial color="#EFE9DD" roughness={0.9} />
      </mesh>
      {/* Minimalist Architectural Relief Arch */}
      <mesh position={[0, -0.05, 0.02]}>
        <circleGeometry args={[width * 0.24, 32]} />
        <meshStandardMaterial color="#C8B9A3" roughness={0.85} />
      </mesh>
    </group>
  );
}

export function CurvedFaucet({
  position = [0, 0, 0] as [number, number, number],
}: {
  position?: [number, number, number];
}) {
  const tubeGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(0, 0.28, 0.09),
      new THREE.Vector3(0, 0.21, 0.14),
    ]);
    return new THREE.TubeGeometry(curve, 16, 0.011, 8, false);
  }, []);

  return (
    <mesh geometry={tubeGeo} position={position} castShadow>
      <meshStandardMaterial color="#A47B49" metalness={0.85} roughness={0.22} />
    </mesh>
  );
}
