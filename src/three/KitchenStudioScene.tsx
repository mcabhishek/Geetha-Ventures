import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';
import { createTravertineTexture, createWoodTexture } from './materials';
import type { KitchenFinish, KitchenLayout } from '../types';

export const KITCHEN_FINISHES: KitchenFinish[] = [
  {
    id: 'natural-oak',
    name: 'Natural Oak',
    subtitle: 'Quarter-sawn European oak veneer',
    color: '#C2A076',
    roughness: 0.56,
    metalness: 0.04,
    counterColor: '#EDE8DF',
    counterRoughness: 0.25,
    grain: true,
  },
  {
    id: 'walnut',
    name: 'Walnut',
    subtitle: 'American dark walnut satin oil',
    color: '#5A3D2C',
    roughness: 0.5,
    metalness: 0.06,
    counterColor: '#E3DACB',
    counterRoughness: 0.28,
    grain: true,
  },
  {
    id: 'matte-white',
    name: 'Matte White',
    subtitle: 'Anti-fingerprint velvet PU lacquer',
    color: '#F2EFE9',
    roughness: 0.68,
    metalness: 0.02,
    counterColor: '#D9D2C5',
    counterRoughness: 0.26,
  },
  {
    id: 'graphite',
    name: 'Graphite',
    subtitle: 'Deep architectural charcoal matte',
    color: '#343330',
    roughness: 0.6,
    metalness: 0.1,
    counterColor: '#EAE4DA',
    counterRoughness: 0.22,
  },
  {
    id: 'beige',
    name: 'Beige',
    subtitle: 'Warm sand cashmere laminate',
    color: '#D7CCB9',
    roughness: 0.65,
    metalness: 0.03,
    counterColor: '#F3EFE7',
    counterRoughness: 0.24,
  },
  {
    id: 'marble-finish',
    name: 'Marble Finish',
    subtitle: 'Bookmatched travertine & bronze',
    color: '#DFD5C5',
    roughness: 0.34,
    metalness: 0.08,
    counterColor: '#EFE9DF',
    counterRoughness: 0.18,
  },
];

interface KitchenStudioSceneProps {
  layout: KitchenLayout;
  finish: KitchenFinish;
  drawersOpen: boolean;
  isMobile: boolean;
}

export function KitchenStudioScene({
  layout,
  finish,
  drawersOpen,
  isMobile,
}: KitchenStudioSceneProps) {
  const drawer1Ref = useRef<THREE.Mesh>(null);
  const drawer2Ref = useRef<THREE.Mesh>(null);
  const drawer3Ref = useRef<THREE.Mesh>(null);

  const woodTex = useMemo(
    () => (finish.grain ? createWoodTexture(finish.color, '#2C1B10', 2, 2) : null),
    [finish]
  );
  const marbleTex = useMemo(() => createTravertineTexture('#ECE5D9', '#C3B6A2'), []);
  const floorTex = useMemo(() => createWoodTexture('#C7B194', '#9E8262', 5, 5), []);

  useFrame(() => {
    const targetZ = drawersOpen ? 0.32 : 0;
    [drawer1Ref, drawer2Ref, drawer3Ref].forEach((ref, idx) => {
      if (ref.current) {
        ref.current.position.z = THREE.MathUtils.lerp(
          ref.current.position.z,
          -1.66 + targetZ * (1 - idx * 0.12),
          0.09
        );
      }
    });
  });

  const cabinetMat = {
    map: finish.id === 'marble-finish' ? marbleTex : woodTex ?? undefined,
    color: finish.grain || finish.id === 'marble-finish' ? '#FFFFFF' : finish.color,
    roughness: finish.roughness,
    metalness: finish.metalness,
  };

  return (
    <>
      <color attach="background" args={['#EAE3D6']} />
      <StudioLighting isMobile={isMobile} />

      <OrbitControls
        enablePan={false}
        minDistance={2.8}
        maxDistance={7.2}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2 - 0.04}
        target={[0, 1.0, -0.3]}
        enableDamping
        dampingFactor={0.06}
      />

      {/* Room Shell */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[10, 9]} />
        <meshStandardMaterial map={floorTex} roughness={0.62} />
      </mesh>
      <mesh position={[0, 1.65, -2.55]} receiveShadow>
        <boxGeometry args={[8.2, 3.3, 0.12]} />
        <meshStandardMaterial color="#F2EDE4" roughness={0.88} />
      </mesh>
      <mesh position={[-4.05, 1.65, 0.4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <boxGeometry args={[6.2, 3.3, 0.12]} />
        <meshStandardMaterial color="#EBE5D9" roughness={0.88} />
      </mesh>

      {/* Main Back Run: Tall Storage Towers + Base Cabinets + Upper Cabinets */}
      <group>
        {/* Tall Pantry & Integrated Appliance Tower (Left) */}
        <mesh position={[-2.2, 1.35, -2.1]} castShadow receiveShadow>
          <boxGeometry args={[1.4, 2.7, 0.68]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>
        {/* Integrated Double Oven */}
        <mesh position={[-1.88, 1.32, -1.75]} castShadow>
          <boxGeometry args={[0.58, 0.62, 0.03]} />
          <meshStandardMaterial color="#181817" roughness={0.22} metalness={0.65} />
        </mesh>
        {/* Integrated Tall Fridge Seam */}
        <mesh position={[-2.54, 1.35, -1.75]}>
          <boxGeometry args={[0.02, 2.55, 0.02]} />
          <meshStandardMaterial color="#9C7A54" metalness={0.7} roughness={0.35} />
        </mesh>

        {/* Main Base Run */}
        <mesh position={[0.45, 0.43, -2.1]} castShadow receiveShadow>
          <boxGeometry args={[3.7, 0.86, 0.68]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>

        {/* Animated Soft-Close Drawers */}
        <mesh ref={drawer1Ref} position={[-0.75, 0.66, -1.66]} castShadow>
          <boxGeometry args={[0.88, 0.24, 0.36]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>
        <mesh ref={drawer2Ref} position={[0.25, 0.66, -1.66]} castShadow>
          <boxGeometry args={[0.88, 0.24, 0.36]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>
        <mesh ref={drawer3Ref} position={[1.25, 0.66, -1.66]} castShadow>
          <boxGeometry args={[0.88, 0.24, 0.36]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>

        {/* Main Premium Countertop */}
        <mesh position={[0.45, 0.88, -2.1]} castShadow receiveShadow>
          <boxGeometry args={[3.74, 0.05, 0.72]} />
          <meshStandardMaterial
            map={marbleTex}
            color={finish.counterColor}
            roughness={finish.counterRoughness}
          />
        </mesh>

        {/* Integrated Induction Hob */}
        <mesh position={[0.25, 0.91, -2.1]}>
          <boxGeometry args={[0.82, 0.015, 0.52]} />
          <meshStandardMaterial color="#141414" roughness={0.12} metalness={0.5} />
        </mesh>

        {/* Stone Backsplash */}
        <mesh position={[0.45, 1.3, -2.46]} receiveShadow>
          <boxGeometry args={[3.7, 0.8, 0.03]} />
          <meshStandardMaterial map={marbleTex} color={finish.counterColor} roughness={0.28} />
        </mesh>

        {/* Upper Wall Cabinets */}
        <mesh position={[0.45, 2.18, -2.24]} castShadow>
          <boxGeometry args={[3.7, 0.96, 0.4]} />
          <meshStandardMaterial {...cabinetMat} />
        </mesh>
        {/* Under-Cabinet Warm LED Lighting */}
        <mesh position={[0.45, 1.69, -2.2]}>
          <boxGeometry args={[3.6, 0.02, 0.05]} />
          <meshStandardMaterial color="#FFE7BE" emissive="#FFD591" emissiveIntensity={1.85} />
        </mesh>
        {/* Architectural Chimney / Extractor */}
        <mesh position={[0.25, 1.85, -2.12]} castShadow>
          <boxGeometry args={[0.92, 0.08, 0.48]} />
          <meshStandardMaterial color="#252422" metalness={0.6} roughness={0.35} />
        </mesh>
      </group>

      {/* L-SHAPED & U-SHAPED: Left Wing Return */}
      {(layout === 'L-Shaped' || layout === 'U-Shaped') && (
        <group>
          <mesh position={[-2.55, 0.43, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.86, 2.8]} />
            <meshStandardMaterial {...cabinetMat} />
          </mesh>
          <mesh position={[-2.55, 0.88, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[0.72, 0.05, 2.84]} />
            <meshStandardMaterial
              map={marbleTex}
              color={finish.counterColor}
              roughness={finish.counterRoughness}
            />
          </mesh>
        </group>
      )}

      {/* U-SHAPED: Right Wing Return */}
      {layout === 'U-Shaped' && (
        <group>
          <mesh position={[1.95, 0.43, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[0.68, 0.86, 2.8]} />
            <meshStandardMaterial {...cabinetMat} />
          </mesh>
          <mesh position={[1.95, 0.88, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[0.72, 0.05, 2.84]} />
            <meshStandardMaterial
              map={marbleTex}
              color={finish.counterColor}
              roughness={finish.counterRoughness}
            />
          </mesh>
        </group>
      )}

      {/* ISLAND LAYOUT: Center Monolith Island + Stools */}
      {layout === 'Island' && (
        <group position={[0.25, 0, 0.35]}>
          <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 0.86, 1.02]} />
            <meshStandardMaterial {...cabinetMat} />
          </mesh>
          <mesh position={[0, 0.89, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.66, 0.06, 1.08]} />
            <meshStandardMaterial
              map={marbleTex}
              color={finish.counterColor}
              roughness={finish.counterRoughness}
            />
          </mesh>
          {/* Undermount Sink & Bronze Faucet */}
          <mesh position={[-0.6, 0.92, 0]}>
            <boxGeometry args={[0.64, 0.02, 0.44]} />
            <meshStandardMaterial color="#272523" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[-0.6, 1.08, -0.18]} castShadow>
            <cylinderGeometry args={[0.015, 0.015, 0.3, 12]} />
            <meshStandardMaterial color="#9C7A54" metalness={0.85} roughness={0.25} />
          </mesh>
          {/* Island Stools */}
          {[-0.75, 0, 0.75].map((sx, i) => (
            <group key={i} position={[sx, 0, 0.76]}>
              <mesh position={[0, 0.64, 0]} castShadow>
                <cylinderGeometry args={[0.17, 0.17, 0.06, 20]} />
                <meshStandardMaterial color="#4B3E33" roughness={0.72} />
              </mesh>
              <mesh position={[0, 0.32, 0]} castShadow>
                <cylinderGeometry args={[0.022, 0.022, 0.64, 12]} />
                <meshStandardMaterial color="#9C7A54" metalness={0.78} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* PARALLEL LAYOUT: Opposite Galley Counter */}
      {layout === 'Parallel' && (
        <group position={[0.1, 0, 0.85]}>
          <mesh position={[0, 0.43, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.9, 0.86, 0.72]} />
            <meshStandardMaterial {...cabinetMat} />
          </mesh>
          <mesh position={[0, 0.88, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.94, 0.05, 0.76]} />
            <meshStandardMaterial
              map={marbleTex}
              color={finish.counterColor}
              roughness={finish.counterRoughness}
            />
          </mesh>
        </group>
      )}
    </>
  );
}
