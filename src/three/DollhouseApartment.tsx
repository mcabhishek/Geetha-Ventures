import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, RoundedBox, Html } from '@react-three/drei';
import * as THREE from 'three';
import { StudioLighting } from './StudioLighting';
import { createFabricPBR, createStonePBR, createWoodPBR } from './materials';
import {
  BronzeFloorLamp,
  CurvedFaucet,
  FramedArt,
  IndoorPlant,
  PleatedCurtain,
} from './LuxuryProps';
import type { DollhouseConfig, DollhouseRoomId } from '../types';

export interface DollhouseRoomMeta {
  id: DollhouseRoomId;
  name: string;
  concept: string;
  furniture: string[];
  materials: string[];
  cameraPos: [number, number, number];
  target: [number, number, number];
  labelPos: [number, number, number];
}

export const DOLLHOUSE_ROOMS: DollhouseRoomMeta[] = [
  {
    id: 'room_living',
    name: 'Living Room',
    concept: 'Open-plan gathering lounge anchored by a fluted walnut media wall and low-profile boucle seating.',
    furniture: ['sofa_main (Modular L-Sofa)', 'Travertine Plinth Coffee Table', 'tv_console (Fluted Walnut)'],
    materials: ['Belgian Boucle', 'American Walnut', 'Roman Travertine', 'Brushed Bronze'],
    cameraPos: [0.3, 3.6, 5.2],
    target: [0.1, 0.85, 1.2],
    labelPos: [0.1, 2.2, 1.2],
  },
  {
    id: 'room_kitchen',
    name: 'Modular Kitchen',
    concept: 'Ergonomic culinary studio with tall appliance towers, waterfall island, and 3000K under-cabinet lighting.',
    furniture: ['kitchen_cabinet_upper', 'kitchen_cabinet_lower', 'kitchen_countertop (Waterfall Island)'],
    materials: ['Moisture-Resistant HDHMR', 'Quartz / Marble Counter', 'Brushed Bronze Handles'],
    cameraPos: [4.2, 3.3, 1.8],
    target: [4.3, 0.95, -2.5],
    labelPos: [4.3, 2.3, -2.6],
  },
  {
    id: 'room_dining',
    name: 'Dining Room',
    concept: 'Formal 6-seater stone dining pavilion illuminated by a linear bronze suspension and backlit crockery credenza.',
    furniture: ['dining_table (6-Seater Travertine)', '6 Upholstered Chairs', 'Fluted-Glass Crockery Unit'],
    materials: ['Vein-Cut Travertine', 'Walnut Frame', 'Satin Bronze Chandelier'],
    cameraPos: [0.2, 3.4, 1.4],
    target: [0.1, 0.95, -2.6],
    labelPos: [0.1, 2.2, -2.6],
  },
  {
    id: 'room_master',
    name: 'Master Bedroom',
    concept: 'Serene private sanctuary with acoustic upholstered headboard, fluted glass wardrobe, and floating nightstands.',
    furniture: ['bed_frame (King Platform)', 'wardrobe_main (Fluted Glass)', 'Floating Nightstands'],
    materials: ['Oatmeal Linen', 'Smoked Walnut', 'Fluted Bronze Glass', 'Warm Ivory Lacquer'],
    cameraPos: [3.2, 3.4, 4.6],
    target: [4.3, 0.9, 0.6],
    labelPos: [4.3, 2.2, 0.6],
  },
  {
    id: 'room_bedroom_02',
    name: 'Bedroom 02',
    concept: 'Thoughtfully proportioned family suite with sliding wardrobe, study desk, and warm European oak.',
    furniture: ['Queen Upholstered Bed', 'Sliding Wardrobe', 'Study Desk'],
    materials: ['Natural European Oak', 'Matte Sand Laminate', 'Woven Upholstery'],
    cameraPos: [-3.4, 3.5, 1.6],
    target: [-4.3, 0.9, -2.2],
    labelPos: [-4.3, 2.2, -2.2],
  },
  {
    id: 'room_bedroom_03',
    name: 'Bedroom 03',
    concept: 'Flexible guest suite & quiet home office featuring custom library shelving and space-saving daybed.',
    furniture: ['Architectural Daybed', 'Backlit Bookcase', 'Executive Work Desk'],
    materials: ['White Oak Veneer', 'Warm Greige Matte', 'Brushed Bronze'],
    cameraPos: [-3.1, 3.4, 5.4],
    target: [-4.3, 0.9, 2.2],
    labelPos: [-4.3, 2.2, 2.2],
  },
  {
    id: 'room_bathroom_01',
    name: 'Bathroom 01 (Master)',
    concept: 'Spa-grade en-suite with floating stone vanity, backlit circular mirror, and frameless glass shower.',
    furniture: ['Floating Stone Vanity', 'Backlit Mirror', 'Glass Shower Partition'],
    materials: ['Calacatta Porcelain', 'Marine Ply', 'Brushed Bronze Fixtures'],
    cameraPos: [2.4, 3.3, 5.9],
    target: [3.4, 0.9, 3.65],
    labelPos: [3.4, 2.1, 3.65],
  },
  {
    id: 'room_bathroom_02',
    name: 'Bathroom 02 (Common)',
    concept: 'Compact guest bath with monolithic quartz basin, concealed cistern, and warm indirect mirror lighting.',
    furniture: ['Compact Quartz Vanity', 'Wall-Hung WC', 'Mirror Cabinet'],
    materials: ['Porcelain Tile', 'Quartz Countertop', 'Satin Bronze'],
    cameraPos: [4.8, 3.3, 5.9],
    target: [5.4, 0.9, 3.65],
    labelPos: [5.4, 2.1, 3.65],
  },
  {
    id: 'room_balcony',
    name: 'Balcony',
    concept: 'Outdoor timber-decked lounge framed by frameless glass balustrades and bronze railings.',
    furniture: ['WPC Timber Decking', 'Outdoor Lounge Chairs', 'Glass Balustrade'],
    materials: ['Weather-Resistant Teak Deck', 'Toughened Glass', 'Anodized Bronze Posts'],
    cameraPos: [0.2, 3.1, 7.6],
    target: [0.1, 0.7, 4.1],
    labelPos: [0.1, 1.8, 4.1],
  },
  {
    id: 'room_passage',
    name: 'Passage & Storage',
    concept: 'Connecting architectural corridor with flush linen storage and recessed ceiling downlights.',
    furniture: ['Flush Linen Cabinet', 'Recessed Corridor Lighting'],
    materials: ['Ivory Lime Plaster', 'Travertine Flooring', 'Concealed Profiles'],
    cameraPos: [-2.2, 3.6, 2.6],
    target: [-2.2, 0.9, 0.2],
    labelPos: [-2.2, 2.1, 0.2],
  },
];

export interface TourKeyframe {
  title: string;
  subtitle: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
}

export const VIRTUAL_TOUR_SEQUENCE: TourKeyframe[] = [
  {
    title: '01 · Complete 3BHK Architectural Overview',
    subtitle: 'Isometric perspective of the 3BHK residence designed by Geetha Ventures.',
    cameraPos: [10.5, 8.8, 10.8],
    target: [0, 0.5, 0],
  },
  {
    title: '02 · Living Room Entrance & Seating',
    subtitle: 'Modular boucle seating, travertine plinth table & generous daylight.',
    cameraPos: [0.6, 3.0, 4.8],
    target: [0.1, 0.85, 1.2],
  },
  {
    title: '03 · Fluted Walnut TV Console & Cove Lighting',
    subtitle: 'Precision-milled vertical timber fins with warm 3000K architectural grazing.',
    cameraPos: [-0.8, 2.2, 3.2],
    target: [0.1, 1.2, -0.4],
  },
  {
    title: '04 · Modular Kitchen Walkthrough',
    subtitle: 'Tall appliance tower, under-cabinet LED channels & soft-close drawers.',
    cameraPos: [3.4, 2.9, 1.2],
    target: [4.4, 1.0, -2.6],
  },
  {
    title: '05 · Dining Area & Crockery Credenza',
    subtitle: 'Monolithic 6-seater stone dining table beneath a linear bronze suspension.',
    cameraPos: [0.2, 2.9, 0.9],
    target: [0.1, 0.95, -2.6],
  },
  {
    title: '06 · Master Bedroom & Fluted Wardrobe',
    subtitle: 'Upholstered linen headboard, floating nightstands & calm proportions.',
    cameraPos: [2.8, 2.8, 4.1],
    target: [4.3, 0.85, 0.6],
  },
  {
    title: '07 · Bathroom 01 & Balcony Terrace',
    subtitle: 'Floating stone vanities, glass shower enclosures & timber-decked balcony.',
    cameraPos: [1.8, 3.2, 6.8],
    target: [2.2, 0.85, 3.8],
  },
  {
    title: '08 · Return to Full Dollhouse',
    subtitle: 'Explore any room freely or customize materials in real time.',
    cameraPos: [10.5, 8.8, 10.8],
    target: [0, 0.5, 0],
  },
];

export type DollhouseCameraMode = 'isometric' | 'top' | 'front' | 'side' | 'room' | 'tour';

interface DollhouseApartmentProps {
  config: DollhouseConfig;
  selectedRoom: DollhouseRoomId | null;
  onSelectRoom: (roomId: DollhouseRoomId) => void;
  cameraMode: DollhouseCameraMode;
  tourKeyframe: TourKeyframe | null;
  exploded: boolean;
  showRoof: boolean;
  showFrontWalls: boolean;
  furnished: boolean;
  resetSignal: number;
  isMobile: boolean;
}

export function DollhouseApartment({
  config,
  selectedRoom,
  onSelectRoom,
  cameraMode,
  tourKeyframe,
  exploded,
  showRoof,
  showFrontWalls,
  furnished,
  resetSignal,
  isMobile,
}: DollhouseApartmentProps) {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);
  const [hoveredRoom, setHoveredRoom] = useState<DollhouseRoomId | null>(null);

  // Exploded layer refs
  const foundationRef = useRef<THREE.Group>(null);
  const wallsGroupRef = useRef<THREE.Group>(null);
  const furnitureGroupRef = useRef<THREE.Group>(null);
  const ceilingLightsRef = useRef<THREE.Group>(null);
  const roofGroupRef = useRef<THREE.Group>(null);

  const floorPBR = useMemo(() => {
    switch (config.flooring) {
      case 'marble':
        return createStonePBR('#F2EEE6', '#BFA886', 5, 4);
      case 'wooden':
        return createWoodPBR('#BD9C73', '#8E6D47', 6, 5);
      case 'granite':
        return createStonePBR('#484643', '#2D2C2A', 5, 4);
      case 'porcelain':
        return createStonePBR('#E8E3DA', '#D2CBC0', 6, 5);
      default:
        return createStonePBR('#E5DDD0', '#C4B6A1', 5, 4);
    }
  }, [config.flooring]);

  const kitchenPBR = useMemo(() => {
    switch (config.kitchenFinish) {
      case 'oak':
        return { ...createWoodPBR('#C2A076', '#97744B', 2, 2), color: '#FFFFFF', roughness: 0.54 };
      case 'matte-ivory':
        return { map: undefined, bumpMap: undefined, color: '#F1ECE2', roughness: 0.7 };
      case 'graphite':
        return { map: undefined, bumpMap: undefined, color: '#33312E', roughness: 0.62 };
      case 'sage':
        return { map: undefined, bumpMap: undefined, color: '#8F9689', roughness: 0.65 };
      default:
        return { ...createWoodPBR('#5A3D2C', '#342014', 2, 2), color: '#FFFFFF', roughness: 0.48 };
    }
  }, [config.kitchenFinish]);

  const counterPBR = useMemo(() => {
    switch (config.countertop) {
      case 'calacatta':
        return { ...createStonePBR('#F4F0E8', '#B89B72', 2, 2), roughness: 0.2 };
      case 'black-granite':
        return { ...createStonePBR('#2A2927', '#4B4843', 2, 2), roughness: 0.22 };
      case 'taj-quartz':
        return { ...createStonePBR('#ECE4D6', '#CEBFA8', 2, 2), roughness: 0.24 };
      default:
        return { ...createStonePBR('#E5DDD0', '#C2B49E', 2, 2), roughness: 0.28 };
    }
  }, [config.countertop]);

  const wardrobePBR = useMemo(() => {
    switch (config.wardrobeFinish) {
      case 'oak':
        return { ...createWoodPBR('#C2A076', '#97744B', 2, 2), color: '#FFFFFF', roughness: 0.55 };
      case 'matte-cream':
        return { map: undefined, bumpMap: undefined, color: '#EDE5D7', roughness: 0.68 };
      case 'fluted-glass':
        return { map: undefined, bumpMap: undefined, color: '#6E6153', roughness: 0.25, glass: true };
      default:
        return { ...createWoodPBR('#5A3D2C', '#342014', 2, 2), color: '#FFFFFF', roughness: 0.5 };
    }
  }, [config.wardrobeFinish]);

  const wallConfig = useMemo(() => {
    switch (config.wallFinish) {
      case 'wood-cladding':
        return { ...createWoodPBR('#8B6B4D', '#5C422B', 3, 2), color: '#FFFFFF', roughness: 0.62 };
      case 'natural-stone':
        return { ...createStonePBR('#DDD4C5', '#BFB29C', 3, 2), color: '#FFFFFF', roughness: 0.72 };
      case 'warm-greige':
        return { map: undefined, bumpMap: undefined, color: '#D8D1C5', roughness: 0.85 };
      default:
        return { map: undefined, bumpMap: undefined, color: '#F2EDE3', roughness: 0.88 };
    }
  }, [config.wallFinish]);

  const sofaHex = useMemo(() => {
    switch (config.sofaColor) {
      case 'sand':
        return '#DED2BF';
      case 'charcoal':
        return '#3E3B37';
      case 'sage':
        return '#8D9587';
      default:
        return '#F2ECE1';
    }
  }, [config.sofaColor]);

  const bouclePBR = useMemo(() => createFabricPBR('#EFE9DD'), []);
  const walnutPBR = useMemo(() => createWoodPBR('#5A3D2C', '#342014', 2, 2), []);
  const oakPBR = useMemo(() => createWoodPBR('#C2A076', '#97744B', 2, 2), []);

  const vaseGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.09, 0),
      new THREE.Vector2(0.11, 0.12),
      new THREE.Vector2(0.06, 0.24),
      new THREE.Vector2(0.07, 0.28),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  const desiredCamPos = useRef(new THREE.Vector3(10.5, 8.8, 10.8));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.5, 0));
  const shouldLerpCam = useRef(true);

  useMemo(() => {
    shouldLerpCam.current = true;
    if (cameraMode === 'tour' && tourKeyframe) {
      desiredCamPos.current.set(...tourKeyframe.cameraPos);
      desiredTarget.current.set(...tourKeyframe.target);
    } else if (cameraMode === 'top') {
      desiredCamPos.current.set(0, 16.5, 0.05);
      desiredTarget.current.set(0, 0, 0);
    } else if (cameraMode === 'front') {
      desiredCamPos.current.set(0, 4.2, 14.5);
      desiredTarget.current.set(0, 1.0, 0);
    } else if (cameraMode === 'side') {
      desiredCamPos.current.set(15.0, 4.2, 0.1);
      desiredTarget.current.set(0, 1.0, 0);
    } else if (cameraMode === 'room' && selectedRoom) {
      const meta = DOLLHOUSE_ROOMS.find((r) => r.id === selectedRoom);
      if (meta) {
        desiredCamPos.current.set(...meta.cameraPos);
        desiredTarget.current.set(...meta.target);
      }
    } else {
      desiredCamPos.current.set(10.5, 8.8, 10.8);
      desiredTarget.current.set(0, 0.5, 0);
    }
  }, [cameraMode, selectedRoom, tourKeyframe, resetSignal]);

  useFrame(() => {
    if (shouldLerpCam.current && controlsRef.current) {
      camera.position.lerp(desiredCamPos.current, 0.075);
      controlsRef.current.target.lerp(desiredTarget.current, 0.075);
      controlsRef.current.update();
      if (camera.position.distanceTo(desiredCamPos.current) < 0.05 && cameraMode !== 'tour') {
        shouldLerpCam.current = false;
      }
    }

    const exp = exploded ? 1 : 0;
    if (foundationRef.current) {
      foundationRef.current.position.y = THREE.MathUtils.lerp(foundationRef.current.position.y, -exp * 0.85, 0.08);
    }
    if (wallsGroupRef.current) {
      wallsGroupRef.current.position.y = THREE.MathUtils.lerp(wallsGroupRef.current.position.y, exp * 0.9, 0.08);
    }
    if (furnitureGroupRef.current) {
      furnitureGroupRef.current.position.y = THREE.MathUtils.lerp(furnitureGroupRef.current.position.y, exp * 1.95, 0.08);
    }
    if (ceilingLightsRef.current) {
      ceilingLightsRef.current.position.y = THREE.MathUtils.lerp(ceilingLightsRef.current.position.y, exp * 2.85, 0.08);
    }
    if (roofGroupRef.current) {
      roofGroupRef.current.position.y = THREE.MathUtils.lerp(roofGroupRef.current.position.y, exp * 3.6, 0.08);
    }
  });

  const roomInteractiveProps = (id: DollhouseRoomId) => ({
    name: id,
    onClick: (e: any) => {
      e.stopPropagation();
      onSelectRoom(id);
    },
    onPointerOver: (e: any) => {
      e.stopPropagation();
      setHoveredRoom(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      setHoveredRoom(null);
      document.body.style.cursor = 'auto';
    },
  });

  return (
    <>
      <color attach="background" args={['#F5F0E6']} />
      <StudioLighting isMobile={isMobile} />

      <OrbitControls
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        minDistance={3.0}
        maxDistance={22}
        maxPolarAngle={Math.PI / 2 - 0.03}
        onStart={() => {
          shouldLerpCam.current = false;
        }}
        enableDamping
        dampingFactor={0.06}
      />

      {/* LAYER 1: Foundation & Base Plinth */}
      <group ref={foundationRef} name="layer_foundation">
        <RoundedBox args={[14.2, 0.32, 10.6]} radius={0.04} smoothness={4} position={[0, -0.18, 0]} receiveShadow>
          <meshStandardMaterial color="#E5DDD0" roughness={0.75} />
        </RoundedBox>
        {exploded && (
          <Html position={[-6.8, 0.1, 4.8]} center distanceFactor={16}>
            <span className="whitespace-nowrap border border-[#A47B49] bg-[#F5F0E6]/95 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#25231F]">
              01 · Foundation Plinth
            </span>
          </Html>
        )}
      </group>

      {/* LAYER 2: Floor Slab */}
      <mesh name="layer_floor_slab" position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[13.0, 9.6]} />
        <meshStandardMaterial
          map={floorPBR.map}
          bumpMap={floorPBR.bumpMap}
          bumpScale={0.015}
          roughnessMap={floorPBR.roughnessMap}
          roughness={config.flooring === 'marble' || config.flooring === 'porcelain' ? 0.24 : 0.52}
          metalness={0.06}
        />
      </mesh>

      {/* LAYER 3: Structural & Partition Walls */}
      <group ref={wallsGroupRef} name="layer_walls">
        <mesh position={[0, 1.35, -4.75]} castShadow receiveShadow>
          <boxGeometry args={[13.0, 2.7, 0.16]} />
          <meshStandardMaterial map={wallConfig.map} bumpMap={wallConfig.bumpMap} bumpScale={0.01} color={wallConfig.color} roughness={wallConfig.roughness} />
        </mesh>
        <mesh position={[-6.42, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 2.7, 9.6]} />
          <meshStandardMaterial map={wallConfig.map} bumpMap={wallConfig.bumpMap} bumpScale={0.01} color={wallConfig.color} roughness={wallConfig.roughness} />
        </mesh>
        <mesh position={[6.42, 1.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.16, 2.7, 9.6]} />
          <meshStandardMaterial map={wallConfig.map} bumpMap={wallConfig.bumpMap} bumpScale={0.01} color={wallConfig.color} roughness={wallConfig.roughness} />
        </mesh>

        {/* Optional Front Glazing / Cutaway Walls */}
        {showFrontWalls && (
          <group name="front_walls_toggleable">
            <mesh position={[-4.3, 1.35, 4.72]} castShadow>
              <boxGeometry args={[4.2, 2.7, 0.14]} />
              <meshStandardMaterial color={wallConfig.color} roughness={0.85} />
            </mesh>
            <mesh position={[4.4, 1.35, 4.72]} castShadow>
              <boxGeometry args={[4.0, 2.7, 0.14]} />
              <meshStandardMaterial color={wallConfig.color} roughness={0.85} />
            </mesh>
          </group>
        )}

        {/* Internal Partitions */}
        <mesh position={[-2.2, 1.25, -2.5]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 2.5, 4.4]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[-2.2, 1.25, 2.4]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 2.5, 3.6]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[-4.3, 1.25, 0.2]} castShadow receiveShadow>
          <boxGeometry args={[4.2, 2.5, 0.12]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[2.4, 1.25, -2.7]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 2.5, 4.0]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[2.4, 1.25, 1.7]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 2.5, 4.2]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[4.4, 1.25, -1.2]} castShadow receiveShadow>
          <boxGeometry args={[4.0, 2.5, 0.12]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        <mesh position={[4.4, 1.25, 2.6]} castShadow receiveShadow>
          <boxGeometry args={[4.0, 2.5, 0.12]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>
        {/* Divider between Bathroom 01 & Bathroom 02 */}
        <mesh position={[4.4, 1.25, 3.65]} castShadow receiveShadow>
          <boxGeometry args={[0.12, 2.5, 2.1]} />
          <meshStandardMaterial color="#EFEAE0" roughness={0.85} />
        </mesh>

        {exploded && (
          <Html position={[-6.6, 2.4, 4.8]} center distanceFactor={16}>
            <span className="whitespace-nowrap border border-[#A47B49] bg-[#F5F0E6]/95 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#25231F]">
              02 · Structural &amp; Partition Walls
            </span>
          </Html>
        )}
      </group>

      {/* LAYER 4: Interior Furniture & Room Groups */}
      <group ref={furnitureGroupRef} name="layer_furniture" visible={furnished}>
        {/* 1. LIVING ROOM */}
        <group {...roomInteractiveProps('room_living')}>
          <RoundedBox args={[3.5, 0.02, 2.6]} radius={0.01} position={[0.1, 0.015, 1.3]} receiveShadow>
            <meshStandardMaterial map={bouclePBR.map} bumpMap={bouclePBR.bumpMap} color="#E6DFD2" roughness={0.95} />
          </RoundedBox>
          {/* TV Console with Fluted Ribs & Warm LED Halo */}
          <group name="tv_console" position={[0.1, 1.25, -0.58]}>
            <RoundedBox args={[3.2, 2.2, 0.08]} radius={0.015} castShadow>
              <meshStandardMaterial map={walnutPBR.map} bumpMap={walnutPBR.bumpMap} bumpScale={0.02} roughness={0.5} />
            </RoundedBox>
            {/* Vertical Fluted Walnut Ribs */}
            {Array.from({ length: 12 }, (_, i) => (
              <group key={i}>
                <mesh position={[-1.5 + i * 0.065, 0, 0.048]} castShadow>
                  <boxGeometry args={[0.028, 2.16, 0.028]} />
                  <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
                </mesh>
                <mesh position={[0.8 + i * 0.065, 0, 0.048]} castShadow>
                  <boxGeometry args={[0.028, 2.16, 0.028]} />
                  <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
                </mesh>
              </group>
            ))}
            {/* Warm LED Backlight Halo */}
            <mesh position={[0, 0.08, 0.032]}>
              <boxGeometry args={[1.46, 1.7, 0.01]} />
              <meshStandardMaterial color="#FFE5B8" emissive="#FFD085" emissiveIntensity={1.35} />
            </mesh>
            <RoundedBox args={[1.4, 1.65, 0.05]} radius={0.01} position={[0, 0.08, 0.045]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={0.32} />
            </RoundedBox>
            <RoundedBox args={[1.18, 0.68, 0.03]} radius={0.008} position={[0, 0.1, 0.085]} castShadow>
              <meshStandardMaterial color="#181715" roughness={0.2} metalness={0.45} />
            </RoundedBox>
            <RoundedBox args={[3.1, 0.28, 0.42]} radius={0.02} position={[0, -0.82, 0.22]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
            </RoundedBox>
            {/* Bronze Credenza Handles */}
            <mesh position={[-0.75, -0.78, 0.435]}>
              <boxGeometry args={[0.35, 0.015, 0.015]} />
              <meshStandardMaterial color="#A47B49" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0.75, -0.78, 0.435]}>
              <boxGeometry args={[0.35, 0.015, 0.015]} />
              <meshStandardMaterial color="#A47B49" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
          {/* Living Room Luxury Styling: Floor Lamp, Indoor Plant, Sheer Drapery */}
          <BronzeFloorLamp position={[1.75, 0, 2.15]} />
          <IndoorPlant position={[-1.65, 0, -0.25]} scale={1.05} />
          <PleatedCurtain position={[-1.7, 0, 3.25]} width={0.7} height={2.4} />
          <PleatedCurtain position={[1.9, 0, 3.25]} width={0.7} height={2.4} />
          {/* Sofa Main */}
          <group name="sofa_main" position={[0.1, 0, 1.95]}>
            <RoundedBox args={[2.7, 0.12, 0.92]} radius={0.03} position={[0, 0.1, 0]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.5} />
            </RoundedBox>
            {[-0.85, 0, 0.85].map((x, idx) => (
              <RoundedBox key={idx} args={[0.82, 0.24, 0.86]} radius={0.06} position={[x, 0.28, 0]} castShadow>
                <meshStandardMaterial map={bouclePBR.map} bumpMap={bouclePBR.bumpMap} color={sofaHex} roughness={0.92} />
              </RoundedBox>
            ))}
            <RoundedBox args={[0.84, 0.24, 0.8]} radius={0.06} position={[-0.85, 0.28, -0.78]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color={sofaHex} roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[2.68, 0.42, 0.2]} radius={0.06} position={[0, 0.52, 0.36]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color={sofaHex} roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[0.32, 0.28, 0.12]} radius={0.04} position={[0.95, 0.46, 0.16]} rotation={[0.2, -0.3, 0]} castShadow>
              <meshStandardMaterial color="#A47B49" roughness={0.85} />
            </RoundedBox>
          </group>
          {/* Coffee Table */}
          <group position={[0.2, 0, 0.72]}>
            <RoundedBox args={[1.15, 0.07, 0.65]} radius={0.02} position={[0, 0.3, 0]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={0.3} />
            </RoundedBox>
            <mesh position={[-0.3, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.14, 0.26, 20]} />
              <meshStandardMaterial map={counterPBR.map} roughness={0.35} />
            </mesh>
            <mesh position={[0.3, 0.14, 0]} castShadow>
              <cylinderGeometry args={[0.12, 0.14, 0.26, 20]} />
              <meshStandardMaterial map={counterPBR.map} roughness={0.35} />
            </mesh>
            <mesh geometry={vaseGeo} position={[0.22, 0.335, 0]} castShadow>
              <meshStandardMaterial color="#C2A16B" metalness={0.65} roughness={0.3} />
            </mesh>
          </group>
        </group>

        {/* 2. DINING ROOM */}
        <group {...roomInteractiveProps('room_dining')}>
          <group name="dining_table" position={[0.1, 0, -2.7]}>
            <RoundedBox args={[2.1, 0.06, 0.98]} radius={0.02} position={[0, 0.76, 0]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={0.28} />
            </RoundedBox>
            {[-0.62, 0.62].map((x, i) => (
              <mesh key={i} position={[x, 0.37, 0]} castShadow>
                <cylinderGeometry args={[0.18, 0.22, 0.72, 24]} />
                <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
              </mesh>
            ))}
            {[-0.68, 0, 0.68].map((x, i) => (
              <group key={i}>
                <RoundedBox args={[0.42, 0.06, 0.42]} radius={0.02} position={[x, 0.45, -0.58]} castShadow>
                  <meshStandardMaterial map={bouclePBR.map} color="#EAE2D4" roughness={0.9} />
                </RoundedBox>
                <RoundedBox args={[0.42, 0.38, 0.06]} radius={0.02} position={[x, 0.65, -0.76]} castShadow>
                  <meshStandardMaterial map={walnutPBR.map} roughness={0.5} />
                </RoundedBox>
                <RoundedBox args={[0.42, 0.06, 0.42]} radius={0.02} position={[x, 0.45, 0.58]} castShadow>
                  <meshStandardMaterial map={bouclePBR.map} color="#EAE2D4" roughness={0.9} />
                </RoundedBox>
                <RoundedBox args={[0.42, 0.38, 0.06]} radius={0.02} position={[x, 0.65, 0.76]} castShadow>
                  <meshStandardMaterial map={walnutPBR.map} roughness={0.5} />
                </RoundedBox>
              </group>
            ))}
            <RoundedBox args={[2.4, 0.78, 0.44]} radius={0.02} position={[0, 0.4, -1.72]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
            </RoundedBox>
            <FramedArt position={[0, 1.45, -1.92]} width={1.05} height={1.15} />
          </group>
        </group>

        {/* 3. MODULAR KITCHEN */}
        <group {...roomInteractiveProps('room_kitchen')}>
          <group position={[4.4, 0, -2.9]}>
            <RoundedBox name="kitchen_cabinet_lower" args={[1.2, 2.4, 0.64]} radius={0.02} position={[-1.25, 1.2, -1.42]} castShadow>
              <meshStandardMaterial map={kitchenPBR.map} bumpMap={kitchenPBR.bumpMap} color={kitchenPBR.color} roughness={kitchenPBR.roughness} />
            </RoundedBox>
            <RoundedBox args={[0.56, 0.52, 0.04]} radius={0.01} position={[-1.25, 1.22, -1.09]} castShadow>
              <meshStandardMaterial color="#1D1C1A" roughness={0.22} metalness={0.65} />
            </RoundedBox>
            <RoundedBox name="kitchen_cabinet_lower" args={[2.45, 0.86, 0.64]} radius={0.02} position={[0.6, 0.43, -1.42]} castShadow>
              <meshStandardMaterial map={kitchenPBR.map} bumpMap={kitchenPBR.bumpMap} color={kitchenPBR.color} roughness={kitchenPBR.roughness} />
            </RoundedBox>
            <RoundedBox name="kitchen_countertop" args={[2.48, 0.05, 0.68]} radius={0.01} position={[0.6, 0.88, -1.42]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={counterPBR.roughness} />
            </RoundedBox>
            <RoundedBox args={[0.72, 0.02, 0.48]} radius={0.005} position={[0.6, 0.91, -1.42]}>
              <meshStandardMaterial color="#141413" roughness={0.14} metalness={0.5} />
            </RoundedBox>
            <RoundedBox name="kitchen_cabinet_upper" args={[2.45, 0.82, 0.38]} radius={0.02} position={[0.6, 2.02, -1.55]} castShadow>
              <meshStandardMaterial map={kitchenPBR.map} bumpMap={kitchenPBR.bumpMap} color={kitchenPBR.color} roughness={kitchenPBR.roughness} />
            </RoundedBox>
            <RoundedBox args={[2.2, 0.86, 0.88]} radius={0.02} position={[0.1, 0.43, 0.45]} castShadow>
              <meshStandardMaterial map={kitchenPBR.map} bumpMap={kitchenPBR.bumpMap} color={kitchenPBR.color} roughness={kitchenPBR.roughness} />
            </RoundedBox>
            <RoundedBox name="kitchen_countertop" args={[2.26, 0.06, 0.94]} radius={0.015} position={[0.1, 0.89, 0.45]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={counterPBR.roughness} />
            </RoundedBox>
            {/* Undermount Sink & Curved Bronze Faucet */}
            <mesh position={[-0.45, 0.925, 0.45]}>
              <boxGeometry args={[0.56, 0.015, 0.4]} />
              <meshStandardMaterial color="#25231F" metalness={0.65} roughness={0.3} />
            </mesh>
            <CurvedFaucet position={[-0.45, 0.92, 0.28]} />
            {/* Brushed Bronze Cabinet Handles */}
            {[-0.2, 0.5, 1.2].map((hx, idx) => (
              <mesh key={idx} position={[hx, 0.72, -1.08]}>
                <boxGeometry args={[0.24, 0.014, 0.015]} />
                <meshStandardMaterial color="#A47B49" metalness={0.85} roughness={0.25} />
              </mesh>
            ))}
            {[-0.45, 0.45].map((sx, i) => (
              <group key={i} position={[sx, 0, 1.1]}>
                <mesh position={[0, 0.62, 0]} castShadow>
                  <cylinderGeometry args={[0.16, 0.16, 0.06, 20]} />
                  <meshStandardMaterial color="#4A3E34" roughness={0.7} />
                </mesh>
                <mesh position={[0, 0.31, 0]} castShadow>
                  <cylinderGeometry args={[0.02, 0.02, 0.62, 12]} />
                  <meshStandardMaterial color="#A47B49" metalness={0.8} roughness={0.3} />
                </mesh>
              </group>
            ))}
          </group>
        </group>

        {/* 4. MASTER BEDROOM */}
        <group {...roomInteractiveProps('room_master')}>
          <group position={[4.4, 0, 0.6]}>
            <RoundedBox name="bed_frame" args={[1.95, 0.28, 2.08]} radius={0.03} position={[-0.35, 0.16, 0]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.52} />
            </RoundedBox>
            <RoundedBox args={[1.82, 0.2, 1.92]} radius={0.05} position={[-0.35, 0.38, 0]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color="#F7F3EB" roughness={0.94} />
            </RoundedBox>
            <RoundedBox args={[2.1, 1.08, 0.1]} radius={0.04} position={[-0.35, 0.72, -1.04]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color="#EAE2D4" roughness={0.9} />
            </RoundedBox>
            {/* Layered Euro & Sleeping Pillows */}
            {[-0.78, 0.08].map((px, i) => (
              <RoundedBox key={i} args={[0.62, 0.28, 0.14]} radius={0.04} position={[px, 0.56, -0.82]} rotation={[0.2, 0, 0]} castShadow>
                <meshStandardMaterial color="#F7F3EB" roughness={0.9} />
              </RoundedBox>
            ))}
            {/* Warm Vertical LED Wall-Wash Strips */}
            <mesh position={[-1.45, 1.1, -1.05]}>
              <boxGeometry args={[0.025, 1.8, 0.02]} />
              <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.4} />
            </mesh>
            <mesh position={[0.75, 1.1, -1.05]}>
              <boxGeometry args={[0.025, 1.8, 0.02]} />
              <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.4} />
            </mesh>
            <IndoorPlant position={[-1.7, 0, 1.25]} scale={0.9} />
            <RoundedBox args={[1.84, 0.04, 0.72]} radius={0.02} position={[-0.35, 0.49, 0.55]} castShadow>
              <meshStandardMaterial color="#C2A16B" roughness={0.85} />
            </RoundedBox>
            {[-1.55, 0.85].map((nx, i) => (
              <RoundedBox key={i} args={[0.42, 0.2, 0.36]} radius={0.02} position={[nx, 0.38, -0.88]} castShadow>
                <meshStandardMaterial map={walnutPBR.map} roughness={0.5} />
              </RoundedBox>
            ))}
            <RoundedBox name="wardrobe_main" args={[0.58, 2.35, 2.4]} radius={0.02} position={[1.6, 1.18, 0]} castShadow>
              <meshStandardMaterial
                map={wardrobePBR.map}
                bumpMap={wardrobePBR.bumpMap}
                color={wardrobePBR.color}
                roughness={wardrobePBR.roughness}
                transparent={Boolean((wardrobePBR as any).glass)}
                opacity={(wardrobePBR as any).glass ? 0.55 : 1}
              />
            </RoundedBox>
          </group>
        </group>

        {/* 5. BEDROOM 02 */}
        <group {...roomInteractiveProps('room_bedroom_02')}>
          <group position={[-4.3, 0, -2.2]}>
            <RoundedBox args={[1.65, 0.26, 1.95]} radius={0.03} position={[-0.4, 0.15, -0.3]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.55} />
            </RoundedBox>
            <RoundedBox args={[1.55, 0.18, 1.82]} radius={0.05} position={[-0.4, 0.35, -0.3]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color="#F5F0E6" roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[1.75, 0.95, 0.08]} radius={0.03} position={[-0.4, 0.65, -1.28]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.55} />
            </RoundedBox>
            <RoundedBox args={[0.56, 2.3, 2.1]} radius={0.02} position={[-1.72, 1.15, 0.2]} castShadow>
              <meshStandardMaterial map={wardrobePBR.map} color={wardrobePBR.color} roughness={wardrobePBR.roughness} />
            </RoundedBox>
            <RoundedBox args={[1.25, 0.05, 0.55]} radius={0.015} position={[1.1, 0.74, -1.9]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.52} />
            </RoundedBox>
          </group>
        </group>

        {/* 6. BEDROOM 03 */}
        <group {...roomInteractiveProps('room_bedroom_03')}>
          <group position={[-4.3, 0, 2.3]}>
            <RoundedBox args={[1.15, 0.24, 1.95]} radius={0.03} position={[-1.25, 0.14, 0.4]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.55} />
            </RoundedBox>
            <RoundedBox args={[1.08, 0.16, 1.85]} radius={0.04} position={[-1.25, 0.32, 0.4]} castShadow>
              <meshStandardMaterial map={bouclePBR.map} color="#EDE5D7" roughness={0.92} />
            </RoundedBox>
            <RoundedBox args={[1.5, 0.06, 0.65]} radius={0.015} position={[0.75, 0.74, -1.4]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.5} />
            </RoundedBox>
            <RoundedBox args={[1.8, 2.2, 0.34]} radius={0.02} position={[0.75, 1.1, -1.85]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.55} />
            </RoundedBox>
          </group>
        </group>

        {/* 7. BATHROOM 01 (MASTER) */}
        <group {...roomInteractiveProps('room_bathroom_01')}>
          <group position={[3.4, 0, 3.65]}>
            <RoundedBox args={[1.15, 0.42, 0.5]} radius={0.02} position={[-0.2, 0.6, -0.7]} castShadow>
              <meshStandardMaterial map={walnutPBR.map} roughness={0.48} />
            </RoundedBox>
            <RoundedBox args={[1.18, 0.05, 0.52]} radius={0.01} position={[-0.2, 0.83, -0.7]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={0.22} />
            </RoundedBox>
            <mesh position={[-0.2, 0.88, -0.7]} castShadow>
              <cylinderGeometry args={[0.18, 0.14, 0.1, 24]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.15} />
            </mesh>
            <CurvedFaucet position={[-0.2, 0.86, -0.86]} />
            {/* Backlit Halo Mirror */}
            <mesh position={[-0.2, 1.48, -0.95]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.34, 0.34, 0.015, 32]} />
              <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.1} />
            </mesh>
            <mesh position={[-0.2, 1.48, -0.935]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.31, 0.31, 0.02, 32]} />
              <meshStandardMaterial color="#E8EEF2" metalness={0.88} roughness={0.08} />
            </mesh>
            <mesh position={[0.55, 1.1, -0.1]}>
              <boxGeometry args={[0.03, 2.1, 1.35]} />
              <meshPhysicalMaterial color="#FFFFFF" transparent opacity={0.28} roughness={0.08} reflectivity={0.9} />
            </mesh>
          </group>
        </group>

        {/* 8. BATHROOM 02 (COMMON) */}
        <group {...roomInteractiveProps('room_bathroom_02')}>
          <group position={[5.4, 0, 3.65]}>
            <RoundedBox args={[0.95, 0.4, 0.46]} radius={0.02} position={[0, 0.6, -0.7]} castShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.52} />
            </RoundedBox>
            <RoundedBox args={[0.98, 0.05, 0.48]} radius={0.01} position={[0, 0.82, -0.7]} castShadow>
              <meshStandardMaterial map={counterPBR.map} roughness={0.22} />
            </RoundedBox>
            <RoundedBox args={[0.42, 0.42, 0.55]} radius={0.06} position={[0.15, 0.25, 0.35]} castShadow>
              <meshStandardMaterial color="#FFFFFF" roughness={0.18} />
            </RoundedBox>
          </group>
        </group>

        {/* 9. BALCONY */}
        <group {...roomInteractiveProps('room_balcony')}>
          <group position={[0.1, 0, 4.1]}>
            <RoundedBox args={[4.4, 0.04, 1.2]} radius={0.01} position={[0, 0.02, 0]} receiveShadow>
              <meshStandardMaterial map={oakPBR.map} roughness={0.68} />
            </RoundedBox>
            <mesh position={[0, 0.58, 0.62]}>
              <boxGeometry args={[4.4, 1.05, 0.03]} />
              <meshPhysicalMaterial color="#FFFFFF" transparent opacity={0.24} roughness={0.06} />
            </mesh>
            <mesh position={[0, 1.12, 0.62]}>
              <boxGeometry args={[4.44, 0.04, 0.06]} />
              <meshStandardMaterial color="#A47B49" metalness={0.8} roughness={0.28} />
            </mesh>
            {[-1.1, 1.1].map((bx, i) => (
              <RoundedBox key={i} args={[0.68, 0.48, 0.66]} radius={0.06} position={[bx, 0.28, -0.05]} castShadow>
                <meshStandardMaterial map={bouclePBR.map} color="#DED6C8" roughness={0.88} />
              </RoundedBox>
            ))}
            <IndoorPlant position={[-1.95, 0.04, 0.1]} scale={0.85} />
            <IndoorPlant position={[1.95, 0.04, 0.1]} scale={0.85} />
          </group>
        </group>

        {/* 10. PASSAGE & STORAGE */}
        <group {...roomInteractiveProps('room_passage')}>
          <RoundedBox args={[0.45, 2.2, 1.3]} radius={0.02} position={[-1.92, 1.1, -0.1]} castShadow>
            <meshStandardMaterial map={oakPBR.map} roughness={0.55} />
          </RoundedBox>
        </group>

        {exploded && (
          <Html position={[-6.4, 1.6, -4.4]} center distanceFactor={16}>
            <span className="whitespace-nowrap border border-[#A47B49] bg-[#F5F0E6]/95 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#25231F]">
              03 · Modular Joinery &amp; Furniture
            </span>
          </Html>
        )}
      </group>

      {/* LAYER 5: Lighting & Ceiling Fixtures */}
      <group ref={ceilingLightsRef} name="layer_lighting" visible={furnished}>
        <RoundedBox args={[1.35, 0.04, 0.07]} radius={0.01} position={[0.1, 2.28, -2.7]} castShadow>
          <meshStandardMaterial color="#A47B49" metalness={0.8} roughness={0.28} />
        </RoundedBox>
        <mesh position={[0.1, 2.25, -2.7]}>
          <boxGeometry args={[1.25, 0.015, 0.045]} />
          <meshStandardMaterial color="#FFE7BE" emissive="#FFD591" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[5.0, 1.6, -4.4]}>
          <boxGeometry args={[2.35, 0.02, 0.04]} />
          <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.7} />
        </mesh>
        {exploded && (
          <Html position={[0.1, 2.55, -2.7]} center distanceFactor={16}>
            <span className="whitespace-nowrap border border-[#A47B49] bg-[#F5F0E6]/95 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#25231F]">
              04 · Lighting &amp; Ceiling Systems
            </span>
          </Html>
        )}
      </group>

      {/* LAYER 6: Removable Architectural Roof Slab */}
      <group ref={roofGroupRef} name="layer_roof" visible={showRoof}>
        <RoundedBox args={[13.2, 0.18, 9.8]} radius={0.02} position={[0, 2.78, 0]} castShadow receiveShadow>
          <meshStandardMaterial color="#F2EDE4" roughness={0.85} />
        </RoundedBox>
        <RoundedBox args={[13.3, 0.12, 9.9]} radius={0.01} position={[0, 2.9, 0]}>
          <meshStandardMaterial color="#A47B49" metalness={0.45} roughness={0.45} />
        </RoundedBox>
        {exploded && (
          <Html position={[6.2, 3.0, 4.6]} center distanceFactor={16}>
            <span className="whitespace-nowrap border border-[#A47B49] bg-[#F5F0E6]/95 px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#25231F]">
              05 · Roof Slab &amp; Parapet
            </span>
          </Html>
        )}
      </group>

      {/* Room Floating Labels */}
      {cameraMode !== 'room' &&
        cameraMode !== 'tour' &&
        DOLLHOUSE_ROOMS.map((room) => (
          <Html key={room.id} position={room.labelPos} center distanceFactor={15} zIndexRange={[10, 0]}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectRoom(room.id);
              }}
              className={`whitespace-nowrap border px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.13em] transition-all cursor-pointer shadow-sm ${
                selectedRoom === room.id || hoveredRoom === room.id
                  ? 'border-[#A47B49] bg-[#25231F] text-[#F5F0E6] scale-105'
                  : 'border-[#25231F]/15 bg-[#F5F0E6]/90 text-[#25231F] hover:bg-[#25231F] hover:text-[#F5F0E6]'
              }`}
            >
              {room.name}
            </button>
          </Html>
        ))}
    </>
  );
}
