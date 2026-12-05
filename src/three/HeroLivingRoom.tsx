import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { createFabricTexture, createTravertineTexture, createWoodTexture } from './materials';
import { StudioLighting } from './StudioLighting';
import { HotspotPin } from './HotspotPin';
import {
  BronzeFloorLamp,
  FramedArt,
  IndoorPlant,
  PleatedCurtain,
} from './LuxuryProps';
import type { HotspotInfo } from '../types';

export const HERO_HOTSPOTS: HotspotInfo[] = [
  {
    id: 'tv-unit',
    title: 'Fluted Walnut Media Wall',
    material: 'American Walnut & Roman Travertine',
    finish: 'Natural Matte Oil · Open-Pore Grain',
    description: 'Precision-milled vertical walnut flutes paired with a cantilevered travertine plinth and concealed 3000K warm LED grazing.',
    dimensions: '3600mm × 2700mm',
    position: [0.2, 1.35, -2.55],
  },
  {
    id: 'modular-sofa',
    title: 'Atelier Modular Boucle Sofa',
    material: 'Belgian Ivory Boucle & Kiln-Dried Teak',
    finish: 'Stain-Resistant Performance Weave',
    description: 'Deep-seated L-shaped modular configuration with multi-density feather-wrapped cushions and recessed walnut perimeter base.',
    dimensions: '3100mm × 1950mm',
    position: [-0.35, 0.72, 0.75],
  },
  {
    id: 'coffee-table',
    title: 'Monolith Travertine Plinth Table',
    material: 'Honed Vein-Cut Travertine',
    finish: 'Matte Pore-Filled Architectural Honed',
    description: 'Sculpted low-profile stone coffee table with mitered waterfall edges and architectural twin-column pedestals.',
    dimensions: '1300mm × 750mm × 340mm',
    position: [0.1, 0.42, -0.55],
  },
  {
    id: 'pendant-light',
    title: 'Linear Bronze Suspension',
    material: 'Brushed Muted Bronze & Opal Diffuser',
    finish: 'Hand-Brushed Satin Bronze',
    description: 'Glare-free 2700K architectural suspension calibrated to cast warm evening pools across stone and timber surfaces.',
    dimensions: '1400mm Span',
    position: [1.55, 2.35, -0.4],
  },
  {
    id: 'window-wall',
    title: 'Floor-to-Ceiling Glazing',
    material: 'Anodized Charcoal Aluminum & Low-E Glass',
    finish: 'Micro-Textured Powder Coat',
    description: 'Slim-profile architectural glazing maximizing natural daylight while framing serene exterior views.',
    dimensions: '2850mm Full Height',
    position: [-3.35, 1.55, -0.5],
  },
];

interface HeroLivingRoomProps {
  selectedHotspot: HotspotInfo | null;
  onSelectHotspot: (hotspot: HotspotInfo) => void;
  scrollProgress: number;
  isMobile: boolean;
}

export function HeroLivingRoom({
  selectedHotspot,
  onSelectHotspot,
  scrollProgress,
  isMobile,
}: HeroLivingRoomProps) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  const walnutTex = useMemo(() => createWoodTexture('#5A3D2C', '#332015', 2, 2), []);
  const oakFloorTex = useMemo(() => createWoodTexture('#C6AF91', '#9F8362', 5, 5), []);
  const travertineTex = useMemo(() => createTravertineTexture('#E5DDD0', '#C2B49E'), []);
  const boucleTex = useMemo(() => createFabricTexture('#F1ECE2'), []);

  // Subtle scroll-based camera drift when user isn't actively dragging
  useFrame(() => {
    const targetZ = 4.65 - scrollProgress * 0.85;
    const targetY = 1.68 + scrollProgress * 0.25;
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetZ, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetY, 0.04);
  });

  return (
    <>
      <color attach="background" args={['#EAE3D6']} />
      <StudioLighting isMobile={isMobile} />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        enableZoom={true}
        minDistance={2.8}
        maxDistance={6.8}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 2 - 0.04}
        minAzimuthAngle={-Math.PI / 3.5}
        maxAzimuthAngle={Math.PI / 3.5}
        target={[0, 1.05, -0.6]}
        enableDamping
        dampingFactor={0.05}
      />

      <group position={[0, 0, 0]}>
        {/* Oak Herringbone Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[10, 9]} />
          <meshStandardMaterial map={oakFloorTex} roughness={0.62} metalness={0.05} />
        </mesh>

        {/* Back Ivory Lime-Plaster Wall */}
        <mesh position={[0, 1.75, -3.1]} receiveShadow>
          <boxGeometry args={[8.4, 3.5, 0.14]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.88} />
        </mesh>

        {/* Right Architectural Panel Wall */}
        <mesh position={[3.8, 1.75, 0.2]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[7.2, 3.5, 0.14]} />
          <meshStandardMaterial color="#ECE6DA" roughness={0.86} />
        </mesh>

        {/* Ceiling with Recessed Warm Cove */}
        <mesh position={[0, 3.45, 0.2]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[8.4, 7.2]} />
          <meshStandardMaterial color="#F3EFE6" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.38, -1.2]}>
          <boxGeometry args={[6.4, 0.06, 3.6]} />
          <meshStandardMaterial color="#E9E2D4" roughness={0.85} />
        </mesh>
        {/* Warm LED cove strip */}
        <mesh position={[0, 3.35, -2.95]}>
          <boxGeometry args={[6.2, 0.02, 0.04]} />
          <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.6} />
        </mesh>

        {/* Left Floor-to-Ceiling Window Wall */}
        <group position={[-3.6, 0, 0.2]}>
          {/* Exterior daylight sky plane */}
          <mesh position={[-0.25, 1.75, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[6.8, 3.4]} />
            <meshBasicMaterial color="#F4F6F7" />
          </mesh>
          {/* Window glass */}
          <mesh position={[0, 1.72, 0]} rotation={[0, Math.PI / 2, 0]}>
            <planeGeometry args={[6.4, 3.2]} />
            <meshPhysicalMaterial
              color="#FFFFFF"
              transparent
              opacity={0.14}
              roughness={0.05}
              metalness={0.1}
              reflectivity={0.9}
            />
          </mesh>
          {/* Charcoal Aluminum Mullions */}
          {[-3.1, -1.05, 1.05, 3.1].map((zPos, i) => (
            <mesh key={i} position={[0, 1.72, zPos]} castShadow>
              <boxGeometry args={[0.08, 3.35, 0.06]} />
              <meshStandardMaterial color="#1E1D1B" roughness={0.4} metalness={0.6} />
            </mesh>
          ))}
          <mesh position={[0, 3.36, 0]}>
            <boxGeometry args={[0.1, 0.08, 6.4]} />
            <meshStandardMaterial color="#1E1D1B" roughness={0.4} metalness={0.6} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.1, 0.08, 6.4]} />
            <meshStandardMaterial color="#1E1D1B" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* Fluted Walnut Media Wall & TV Unit */}
        <group position={[0.15, 0, -2.96]}>
          {/* Walnut Backing Panel */}
          <mesh position={[0, 1.65, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.2, 3.1, 0.08]} />
            <meshStandardMaterial map={walnutTex} roughness={0.55} />
          </mesh>

          {/* Vertical Fluted Walnut Ribs (left & right wings) */}
          {Array.from({ length: 14 }, (_, i) => {
            const xLeft = -1.98 + i * 0.075;
            const xRight = 1.02 + i * 0.075;
            return (
              <group key={i}>
                <mesh position={[xLeft, 1.65, 0.055]} castShadow>
                  <boxGeometry args={[0.032, 3.06, 0.04]} />
                  <meshStandardMaterial map={walnutTex} roughness={0.5} />
                </mesh>
                <mesh position={[xRight, 1.65, 0.055]} castShadow>
                  <boxGeometry args={[0.032, 3.06, 0.04]} />
                  <meshStandardMaterial map={walnutTex} roughness={0.5} />
                </mesh>
              </group>
            );
          })}

          {/* Warm LED Halo Behind Travertine TV Panel */}
          <mesh position={[0, 1.72, 0.042]}>
            <boxGeometry args={[2.04, 2.44, 0.01]} />
            <meshStandardMaterial color="#FFE7BE" emissive="#FFD28A" emissiveIntensity={1.45} />
          </mesh>

          {/* Center Travertine Marble TV Panel */}
          <mesh position={[0, 1.72, 0.06]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 2.35, 0.05]} />
            <meshStandardMaterial map={travertineTex} roughness={0.38} metalness={0.05} />
          </mesh>

          {/* Ultra-Slim Frameless Architectural TV */}
          <mesh position={[0, 1.58, 0.105]} castShadow>
            <boxGeometry args={[1.62, 0.92, 0.035]} />
            <meshStandardMaterial color="#141413" roughness={0.22} metalness={0.4} />
          </mesh>
          <mesh position={[0, 1.58, 0.125]}>
            <planeGeometry args={[1.56, 0.86]} />
            <meshStandardMaterial color="#1D1E21" roughness={0.12} metalness={0.25} />
          </mesh>

          {/* Floating Walnut Credenza */}
          <mesh position={[0, 0.34, 0.28]} castShadow receiveShadow>
            <boxGeometry args={[4.1, 0.34, 0.48]} />
            <meshStandardMaterial map={walnutTex} roughness={0.48} />
          </mesh>
          {/* Travertine Credenza Top */}
          <mesh position={[0, 0.52, 0.28]} castShadow receiveShadow>
            <boxGeometry args={[4.12, 0.035, 0.5]} />
            <meshStandardMaterial map={travertineTex} roughness={0.32} />
          </mesh>
          {/* Warm Under-Credenza LED Strip */}
          <mesh position={[0, 0.165, 0.22]}>
            <boxGeometry args={[3.9, 0.015, 0.04]} />
            <meshStandardMaterial color="#FFE2B0" emissive="#FFCF86" emissiveIntensity={1.5} />
          </mesh>

          {/* Minimalist Ceramic Decor on Credenza */}
          <mesh position={[-1.45, 0.67, 0.28]} castShadow>
            <cylinderGeometry args={[0.07, 0.095, 0.26, 24]} />
            <meshStandardMaterial color="#D8CFC0" roughness={0.7} />
          </mesh>
          <mesh position={[-1.22, 0.61, 0.32]} castShadow>
            <cylinderGeometry args={[0.05, 0.065, 0.15, 24]} />
            <meshStandardMaterial color="#9C7A54" roughness={0.4} metalness={0.6} />
          </mesh>
        </group>

        {/* Woven Wool Area Rug */}
        <mesh position={[-0.1, 0.008, 0.25]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[4.4, 3.2]} />
          <meshStandardMaterial map={boucleTex} color="#E6DFD2" roughness={0.95} />
        </mesh>

        {/* Modern L-Shaped Modular Boucle Sofa */}
        <group position={[-0.2, 0, 0.88]}>
          {/* Walnut Recessed Plinth Base */}
          <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.15, 0.14, 1.02]} />
            <meshStandardMaterial map={walnutTex} roughness={0.5} />
          </mesh>
          {/* Chaise Walnut Base */}
          <mesh position={[-1.06, 0.1, -0.78]} castShadow receiveShadow>
            <boxGeometry args={[1.03, 0.14, 0.9]} />
            <meshStandardMaterial map={walnutTex} roughness={0.5} />
          </mesh>

          {/* 3 Main Seat Cushions */}
          {[-1.02, 0, 1.02].map((x, idx) => (
            <mesh key={idx} position={[x, 0.28, -0.02]} castShadow receiveShadow>
              <boxGeometry args={[0.98, 0.24, 0.96]} />
              <meshStandardMaterial map={boucleTex} color="#F2ECE1" roughness={0.92} />
            </mesh>
          ))}
          {/* Chaise Seat Extension */}
          <mesh position={[-1.04, 0.28, -0.82]} castShadow receiveShadow>
            <boxGeometry args={[0.98, 0.24, 0.82]} />
            <meshStandardMaterial map={boucleTex} color="#F2ECE1" roughness={0.92} />
          </mesh>

          {/* Backrest Cushions */}
          {[-1.02, 0, 1.02].map((x, idx) => (
            <mesh key={idx} position={[x, 0.56, 0.36]} rotation={[-0.08, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.96, 0.44, 0.24]} />
              <meshStandardMaterial map={boucleTex} color="#EAE2D4" roughness={0.92} />
            </mesh>
          ))}

          {/* Wide Architectural Armrests */}
          <mesh position={[-1.56, 0.42, -0.1]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.5, 1.15]} />
            <meshStandardMaterial map={boucleTex} color="#EAE2D4" roughness={0.92} />
          </mesh>
          <mesh position={[1.56, 0.42, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.2, 0.5, 1.02]} />
            <meshStandardMaterial map={boucleTex} color="#EAE2D4" roughness={0.92} />
          </mesh>

          {/* Accent Throw Pillows */}
          <mesh position={[1.18, 0.48, 0.14]} rotation={[0.2, -0.3, 0.1]} castShadow>
            <boxGeometry args={[0.38, 0.34, 0.14]} />
            <meshStandardMaterial color="#9C7A54" roughness={0.85} />
          </mesh>
          <mesh position={[-1.12, 0.48, 0.14]} rotation={[0.2, 0.25, -0.08]} castShadow>
            <boxGeometry args={[0.36, 0.32, 0.14]} />
            <meshStandardMaterial color="#C8B9A3" roughness={0.85} />
          </mesh>
        </group>

        {/* Monolith Travertine Coffee Table */}
        <group position={[0.15, 0, -0.58]}>
          <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.38, 0.08, 0.78]} />
            <meshStandardMaterial map={travertineTex} roughness={0.34} />
          </mesh>
          <mesh position={[-0.38, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.28, 0.52]} />
            <meshStandardMaterial map={travertineTex} roughness={0.38} />
          </mesh>
          <mesh position={[0.38, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.24, 0.28, 0.52]} />
            <meshStandardMaterial map={travertineTex} roughness={0.38} />
          </mesh>
          {/* Architectural Coffee Table Book & Bowl */}
          <mesh position={[-0.22, 0.37, 0.04]} castShadow>
            <boxGeometry args={[0.32, 0.04, 0.24]} />
            <meshStandardMaterial color="#23211E" roughness={0.6} />
          </mesh>
          <mesh position={[0.26, 0.39, -0.05]} castShadow>
            <cylinderGeometry args={[0.13, 0.08, 0.08, 24]} />
            <meshStandardMaterial color="#9C7A54" roughness={0.35} metalness={0.65} />
          </mesh>
        </group>

        {/* Designer Muted Bronze Linear Pendant Light */}
        <group position={[1.55, 2.38, -0.4]}>
          <mesh position={[-0.4, 0.52, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 1.04, 12]} />
            <meshStandardMaterial color="#9C7A54" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0.4, 0.52, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 1.04, 12]} />
            <meshStandardMaterial color="#9C7A54" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh castShadow>
            <boxGeometry args={[1.35, 0.045, 0.07]} />
            <meshStandardMaterial color="#9C7A54" metalness={0.78} roughness={0.28} />
          </mesh>
          <mesh position={[0, -0.025, 0]}>
            <boxGeometry args={[1.28, 0.015, 0.045]} />
            <meshStandardMaterial color="#FFF3D6" emissive="#FFDFA8" emissiveIntensity={1.8} />
          </mesh>
        </group>

        {/* Sculptural Accent Lounge Chair (Right Side) */}
        <group position={[2.15, 0, -0.65]} rotation={[0, -0.55, 0]}>
          <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.74, 0.14, 0.72]} />
            <meshStandardMaterial map={boucleTex} color="#D9CEBC" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.45, 0.28]} rotation={[-0.18, 0, 0]} castShadow>
            <boxGeometry args={[0.74, 0.42, 0.14]} />
            <meshStandardMaterial map={boucleTex} color="#D9CEBC" roughness={0.9} />
          </mesh>
          {[[-0.3, -0.28], [0.3, -0.28], [-0.3, 0.28], [0.3, 0.28]].map(([lx, lz], i) => (
            <mesh key={i} position={[lx, 0.1, lz]} castShadow>
              <cylinderGeometry args={[0.02, 0.018, 0.2, 12]} />
              <meshStandardMaterial color="#4A3224" roughness={0.5} />
            </mesh>
          ))}
        </group>

        {/* Luxury Architectural Styling: Pleated Sheer Drapery, Foliage, Floor Lamp & Framed Art */}
        <PleatedCurtain position={[-3.38, 0, -2.55]} rotationY={Math.PI / 2} width={0.85} height={3.25} />
        <PleatedCurtain position={[-3.38, 0, 2.75]} rotationY={Math.PI / 2} width={0.85} height={3.25} />
        <IndoorPlant position={[-2.65, 0, -2.45]} scale={1.35} />
        <BronzeFloorLamp position={[2.65, 0, 0.35]} />
        <FramedArt position={[3.72, 1.85, -0.55]} rotationY={-Math.PI / 2} width={1.15} height={1.45} />

        {/* Interactive Hotspots */}
        {HERO_HOTSPOTS.map((hs) => (
          <HotspotPin
            key={hs.id}
            hotspot={hs}
            isSelected={selectedHotspot?.id === hs.id}
            onSelect={onSelectHotspot}
          />
        ))}
      </group>
    </>
  );
}
