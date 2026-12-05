import { useEffect, useMemo, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { StudioLighting } from './StudioLighting';
import { HotspotPin } from './HotspotPin';
import { createFabricTexture, createTravertineTexture, createWoodTexture } from './materials';
import type { HotspotInfo } from '../types';

export type RoomId =
  | 'living'
  | 'kitchen'
  | 'bedroom'
  | 'wardrobe'
  | 'dining'
  | 'office';

export interface RoomDefinition {
  id: RoomId;
  label: string;
  subtitle: string;
  cameraPosition: [number, number, number];
  target: [number, number, number];
  hotspots: HotspotInfo[];
}

export const ROOM_DEFINITIONS: RoomDefinition[] = [
  {
    id: 'living',
    label: 'Luxury Living Room',
    subtitle: 'Fluted timber media wall, boucle modular seating & travertine hearth',
    cameraPosition: [3.2, 1.75, 4.2],
    target: [0, 0.95, -0.5],
    hotspots: [
      {
        id: 'exp-living-wall',
        title: 'Fluted Architectural Wall',
        material: 'Selected Timber Finish & Stone',
        finish: 'Matte Architectural Sealant',
        description: 'Concealed acoustic backing with precision-spaced vertical timber fins and warm LED grazing.',
        position: [0, 1.5, -2.35],
      },
      {
        id: 'exp-living-sofa',
        title: 'Modular Lounge Island',
        material: 'Belgian Boucle & Solid Timber Plinth',
        finish: 'Tactile Woven Upholstery',
        description: 'Reconfigurable seating modules anchored on a cantilevered timber frame.',
        position: [-0.2, 0.6, 0.6],
      },
    ],
  },
  {
    id: 'kitchen',
    label: 'Modular Kitchen',
    subtitle: 'Waterfall stone island, tall appliance tower & soft-close cabinetry',
    cameraPosition: [3.4, 1.9, 4.0],
    target: [0, 1.0, -0.4],
    hotspots: [
      {
        id: 'exp-kitchen-island',
        title: 'Monolith Waterfall Island',
        material: 'Honed Vein-Cut Travertine / Quartz',
        finish: 'Food-Safe Matte Seal',
        description: 'Seamless mitered stone island with integrated seating overhang and concealed power.',
        position: [0.2, 0.95, 0.5],
      },
      {
        id: 'exp-kitchen-tall',
        title: 'Tall Appliance & Pantry Tower',
        material: 'Selected Cabinet Finish',
        finish: 'Moisture-Resistant HDHMR Core',
        description: 'Floor-to-ceiling modular storage housing built-in ovens and pull-out larder units.',
        position: [-1.4, 1.5, -2.1],
      },
    ],
  },
  {
    id: 'bedroom',
    label: 'Master Bedroom',
    subtitle: 'Upholstered linen headboard wall, floating nightstands & warm pendants',
    cameraPosition: [3.1, 1.7, 4.1],
    target: [0, 0.9, -0.4],
    hotspots: [
      {
        id: 'exp-bed-headboard',
        title: 'Full-Height Acoustic Headboard',
        material: 'Oatmeal Linen & Fluted Timber',
        finish: 'Soft-Touch Acoustic Backing',
        description: 'Integrated bedside switches, concealed reading lights, and floating timber nightstands.',
        position: [0, 1.35, -2.2],
      },
      {
        id: 'exp-bed-frame',
        title: 'Hydraulic Storage Platform Bed',
        material: 'Kiln-Dried Frame & Upholstered Rails',
        finish: 'Soft-Close Lift Mechanism',
        description: 'Low-profile architectural bed frame with generous concealed under-bed storage.',
        position: [0, 0.5, 0.1],
      },
    ],
  },
  {
    id: 'wardrobe',
    label: 'Modern Wardrobe',
    subtitle: 'Fluted bronze-glass doors, sensor LED interiors & center island dresser',
    cameraPosition: [2.8, 1.75, 4.0],
    target: [0, 1.15, -0.5],
    hotspots: [
      {
        id: 'exp-wardrobe-glass',
        title: 'Fluted Bronze-Glass Shutter',
        material: 'Anodized Bronze Aluminum & Ribbed Glass',
        finish: 'Soft-Close Concealed Hinges',
        description: 'Full-height 2700mm wardrobe doors with warm internal 3000K sensor-activated strip lighting.',
        position: [-0.8, 1.5, -2.1],
      },
      {
        id: 'exp-wardrobe-island',
        title: 'Velvet-Lined Watch & Accessory Island',
        material: 'Selected Timber & Clear Glass Top',
        finish: 'Suede-Lined Compartmentalized Drawers',
        description: 'Center dressing island with partitioned jewelry trays and soft-close runners.',
        position: [0.2, 0.9, 0.3],
      },
    ],
  },
  {
    id: 'dining',
    label: 'Dining Area',
    subtitle: 'Monolithic stone dining table, sculptural pendant & fluted sideboard',
    cameraPosition: [3.3, 1.85, 4.0],
    target: [0, 0.95, -0.3],
    hotspots: [
      {
        id: 'exp-dining-table',
        title: 'Architectural 8-Seater Dining Table',
        material: 'Travertine Slab & Sculpted Timber Legs',
        finish: 'Honed Matte Protection',
        description: 'Chamfered stone tabletop resting on twin architectural timber pedestals.',
        position: [0, 0.85, 0.1],
      },
      {
        id: 'exp-dining-credenza',
        title: 'Crockery & Bar Credenza',
        material: 'Selected Timber & Fluted Glass',
        finish: 'Push-to-Open Hardware',
        description: 'Wall-mounted buffet unit with warm backlit display niche for glassware.',
        position: [0, 1.1, -2.2],
      },
    ],
  },
  {
    id: 'office',
    label: 'Home Office',
    subtitle: 'Executive floating desk, acoustic timber shelving & ergonomic focus',
    cameraPosition: [3.0, 1.75, 3.9],
    target: [0, 1.0, -0.4],
    hotspots: [
      {
        id: 'exp-office-desk',
        title: 'Executive Architectural Desk',
        material: 'Selected Timber & Brushed Bronze',
        finish: 'Integrated Cable Management Tray',
        description: 'Generous 2100mm work surface with concealed power grommets and return storage.',
        position: [0.1, 0.82, 0.25],
      },
      {
        id: 'exp-office-library',
        title: 'Backlit Architectural Bookcase',
        material: 'Modular Timber Shelving & Warm LED',
        finish: 'CNC-Milled Vertical Dividers',
        description: 'Floor-to-ceiling library wall combining closed file cabinetry with open display bays.',
        position: [0, 1.6, -2.2],
      },
    ],
  },
];

export interface ExplorerFinish {
  id: string;
  name: string;
  hex: string;
  grainHex: string;
  roughness: number;
  isWood: boolean;
}

export const EXPLORER_FINISHES: ExplorerFinish[] = [
  { id: 'walnut', name: 'American Walnut', hex: '#5A3D2C', grainHex: '#332015', roughness: 0.52, isWood: true },
  { id: 'oak', name: 'Natural Oak', hex: '#C2A076', grainHex: '#99774F', roughness: 0.58, isWood: true },
  { id: 'ivory', name: 'Matte Ivory', hex: '#EAE3D5', grainHex: '#D8CFC0', roughness: 0.72, isWood: false },
  { id: 'graphite', name: 'Matte Graphite', hex: '#343330', grainHex: '#252422', roughness: 0.65, isWood: false },
];

interface RoomExplorerSceneProps {
  room: RoomDefinition;
  finish: ExplorerFinish;
  selectedHotspot: HotspotInfo | null;
  onSelectHotspot: (hs: HotspotInfo) => void;
  resetSignal: number;
  isMobile: boolean;
}

export function RoomExplorerScene({
  room,
  finish,
  selectedHotspot,
  onSelectHotspot,
  resetSignal,
  isMobile,
}: RoomExplorerSceneProps) {
  const controlsRef = useRef<any>(null);

  const primaryTex = useMemo(
    () => (finish.isWood ? createWoodTexture(finish.hex, finish.grainHex, 2, 2) : null),
    [finish]
  );
  const floorTex = useMemo(() => createWoodTexture('#C8B296', '#A18565', 4, 4), []);
  const travertineTex = useMemo(() => createTravertineTexture('#E5DDD0', '#C4B6A1'), []);
  const fabricTex = useMemo(() => createFabricTexture('#EFE9DD'), []);

  useEffect(() => {
    if (controlsRef.current) {
      const ctrl = controlsRef.current;
      ctrl.object.position.set(...room.cameraPosition);
      ctrl.target.set(...room.target);
      ctrl.update();
    }
  }, [room, resetSignal]);

  const primaryMatProps = {
    map: primaryTex ?? undefined,
    color: primaryTex ? '#FFFFFF' : finish.hex,
    roughness: finish.roughness,
    metalness: 0.06,
  };

  return (
    <>
      <color attach="background" args={['#EAE3D6']} />
      <StudioLighting isMobile={isMobile} />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={2.4}
        maxDistance={6.5}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2 - 0.05}
        enableDamping
        dampingFactor={0.06}
      />

      {/* Shared Architectural Room Shell */}
      <group>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[8.5, 8]} />
          <meshStandardMaterial map={floorTex} roughness={0.62} />
        </mesh>
        <mesh position={[0, 1.6, -2.55]} receiveShadow>
          <boxGeometry args={[7.2, 3.2, 0.12]} />
          <meshStandardMaterial color="#F1ECE2" roughness={0.88} />
        </mesh>
        <mesh position={[-3.55, 1.6, 0.4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[6.2, 3.2, 0.12]} />
          <meshStandardMaterial color="#EAE4D8" roughness={0.88} />
        </mesh>
        {/* Warm Recessed Ceiling Strip */}
        <mesh position={[0, 3.1, -2.35]}>
          <boxGeometry args={[6.2, 0.025, 0.05]} />
          <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={1.4} />
        </mesh>
      </group>

      {/* Room-Specific Architectural Interior */}
      {room.id === 'living' && (
        <group>
          <mesh position={[0, 1.5, -2.42]} castShadow receiveShadow>
            <boxGeometry args={[3.8, 2.7, 0.08]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0, 1.55, -2.35]} castShadow>
            <boxGeometry args={[1.65, 1.9, 0.05]} />
            <meshStandardMaterial map={travertineTex} roughness={0.35} />
          </mesh>
          <mesh position={[0, 1.48, -2.3]} castShadow>
            <boxGeometry args={[1.38, 0.78, 0.03]} />
            <meshStandardMaterial color="#151514" roughness={0.2} metalness={0.4} />
          </mesh>
          <mesh position={[0, 0.3, -2.18]} castShadow receiveShadow>
            <boxGeometry args={[3.7, 0.34, 0.45]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          {/* Sofa */}
          <mesh position={[0, 0.25, 0.75]} castShadow receiveShadow>
            <boxGeometry args={[2.7, 0.32, 0.95]} />
            <meshStandardMaterial map={fabricTex} color="#F2ECE1" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.56, 1.12]} castShadow>
            <boxGeometry args={[2.7, 0.44, 0.22]} />
            <meshStandardMaterial map={fabricTex} color="#E6DFD2" roughness={0.9} />
          </mesh>
          {/* Coffee Table */}
          <mesh position={[0, 0.28, -0.45]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 0.07, 0.7]} />
            <meshStandardMaterial map={travertineTex} roughness={0.32} />
          </mesh>
          <mesh position={[0, 0.13, -0.45]} castShadow>
            <boxGeometry args={[0.7, 0.26, 0.42]} />
            <meshStandardMaterial map={travertineTex} roughness={0.38} />
          </mesh>
        </group>
      )}

      {room.id === 'kitchen' && (
        <group>
          {/* Tall Appliance & Pantry Towers */}
          <mesh position={[-1.45, 1.35, -2.15]} castShadow receiveShadow>
            <boxGeometry args={[1.55, 2.7, 0.68]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          {/* Built-in Oven */}
          <mesh position={[-1.45, 1.25, -1.8]} castShadow>
            <boxGeometry args={[0.62, 0.58, 0.04]} />
            <meshStandardMaterial color="#1B1B1A" roughness={0.25} metalness={0.6} />
          </mesh>
          {/* Base Cabinets */}
          <mesh position={[0.75, 0.44, -2.15]} castShadow receiveShadow>
            <boxGeometry args={[2.75, 0.88, 0.65]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          {/* Countertop */}
          <mesh position={[0.75, 0.9, -2.15]} castShadow receiveShadow>
            <boxGeometry args={[2.78, 0.05, 0.68]} />
            <meshStandardMaterial map={travertineTex} roughness={0.28} />
          </mesh>
          {/* Upper Cabinets + Under-Cabinet Light */}
          <mesh position={[0.75, 2.15, -2.25]} castShadow>
            <boxGeometry args={[2.75, 0.9, 0.4]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0.75, 1.69, -2.2]}>
            <boxGeometry args={[2.65, 0.02, 0.05]} />
            <meshStandardMaterial color="#FFE5B8" emissive="#FFD591" emissiveIntensity={1.6} />
          </mesh>
          {/* Island */}
          <mesh position={[0.25, 0.45, 0.45]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 0.86, 0.96]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0.25, 0.9, 0.45]} castShadow receiveShadow>
            <boxGeometry args={[2.46, 0.06, 1.02]} />
            <meshStandardMaterial map={travertineTex} roughness={0.25} />
          </mesh>
          {/* Bronze Bar Stools */}
          {[-0.5, 0.25, 1.0].map((x, i) => (
            <group key={i} position={[x, 0, 1.15]}>
              <mesh position={[0, 0.64, 0]} castShadow>
                <cylinderGeometry args={[0.18, 0.18, 0.06, 20]} />
                <meshStandardMaterial color="#4A3D33" roughness={0.7} />
              </mesh>
              <mesh position={[0, 0.32, 0]} castShadow>
                <cylinderGeometry args={[0.025, 0.025, 0.64, 12]} />
                <meshStandardMaterial color="#9C7A54" metalness={0.75} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {room.id === 'bedroom' && (
        <group>
          {/* Fluted Timber & Linen Headboard Wall */}
          <mesh position={[0, 1.45, -2.42]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 2.7, 0.08]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0, 1.15, -2.35]} castShadow>
            <boxGeometry args={[2.4, 1.25, 0.08]} />
            <meshStandardMaterial map={fabricTex} color="#EAE2D4" roughness={0.92} />
          </mesh>
          {/* King Platform Bed */}
          <mesh position={[0, 0.22, -0.95]} castShadow receiveShadow>
            <boxGeometry args={[2.15, 0.32, 2.25]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0, 0.46, -0.92]} castShadow receiveShadow>
            <boxGeometry args={[1.95, 0.24, 2.08]} />
            <meshStandardMaterial map={fabricTex} color="#F7F3EB" roughness={0.94} />
          </mesh>
          {/* Throw Blanket */}
          <mesh position={[0, 0.59, -0.35]} castShadow>
            <boxGeometry args={[1.98, 0.04, 0.85]} />
            <meshStandardMaterial color="#C8B9A3" roughness={0.9} />
          </mesh>
          {/* Floating Nightstands & Warm Pendants */}
          {[-1.55, 1.55].map((x, idx) => (
            <group key={idx} position={[x, 0, -2.1]}>
              <mesh position={[0, 0.42, 0]} castShadow>
                <boxGeometry args={[0.58, 0.22, 0.42]} />
                <meshStandardMaterial {...primaryMatProps} />
              </mesh>
              <mesh position={[0, 1.85, 0.05]}>
                <cylinderGeometry args={[0.006, 0.006, 1.4, 8]} />
                <meshStandardMaterial color="#9C7A54" metalness={0.8} roughness={0.3} />
              </mesh>
              <mesh position={[0, 1.12, 0.05]} castShadow>
                <cylinderGeometry args={[0.07, 0.09, 0.16, 20]} />
                <meshStandardMaterial color="#9C7A54" metalness={0.75} roughness={0.3} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {room.id === 'wardrobe' && (
        <group>
          {/* Full-Height Wardrobe System */}
          <mesh position={[0, 1.4, -2.15]} castShadow receiveShadow>
            <boxGeometry args={[4.4, 2.8, 0.65]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          {/* Bronze Frame Fluted Glass Doors */}
          {[-1.45, -0.48, 0.48, 1.45].map((x, idx) => (
            <group key={idx} position={[x, 1.4, -1.81]}>
              <mesh castShadow>
                <boxGeometry args={[0.92, 2.72, 0.025]} />
                <meshPhysicalMaterial
                  color="#75685B"
                  transparent
                  opacity={0.42}
                  roughness={0.22}
                  metalness={0.15}
                />
              </mesh>
              {/* Warm internal LED glow */}
              <mesh position={[0, 0, -0.05]}>
                <boxGeometry args={[0.8, 2.5, 0.01]} />
                <meshStandardMaterial color="#FFE7BD" emissive="#FFD591" emissiveIntensity={0.35} />
              </mesh>
            </group>
          ))}
          {/* Center Dressing Island */}
          <mesh position={[0, 0.45, 0.35]} castShadow receiveShadow>
            <boxGeometry args={[1.8, 0.88, 0.88]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0, 0.91, 0.35]} castShadow>
            <boxGeometry args={[1.82, 0.04, 0.9]} />
            <meshPhysicalMaterial color="#FFFFFF" transparent opacity={0.35} roughness={0.08} />
          </mesh>
        </group>
      )}

      {room.id === 'dining' && (
        <group>
          {/* Back Credenza */}
          <mesh position={[0, 0.46, -2.18]} castShadow receiveShadow>
            <boxGeometry args={[3.2, 0.72, 0.5]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0, 0.84, -2.18]} castShadow>
            <boxGeometry args={[3.24, 0.04, 0.52]} />
            <meshStandardMaterial map={travertineTex} roughness={0.3} />
          </mesh>
          {/* Architectural Dining Table */}
          <mesh position={[0, 0.76, 0.15]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.06, 1.05]} />
            <meshStandardMaterial map={travertineTex} roughness={0.28} />
          </mesh>
          {[-0.75, 0.75].map((x, idx) => (
            <mesh key={idx} position={[x, 0.37, 0.15]} castShadow>
              <cylinderGeometry args={[0.2, 0.24, 0.74, 24]} />
              <meshStandardMaterial {...primaryMatProps} />
            </mesh>
          ))}
          {/* Dining Chairs */}
          {[-0.8, 0, 0.8].map((x, idx) => (
            <group key={`n-${idx}`}>
              <mesh position={[x, 0.46, -0.58]} castShadow>
                <boxGeometry args={[0.48, 0.07, 0.48]} />
                <meshStandardMaterial map={fabricTex} color="#EAE2D4" roughness={0.9} />
              </mesh>
              <mesh position={[x, 0.68, -0.78]} castShadow>
                <boxGeometry args={[0.48, 0.42, 0.07]} />
                <meshStandardMaterial {...primaryMatProps} />
              </mesh>
              <mesh position={[x, 0.46, 0.88]} castShadow>
                <boxGeometry args={[0.48, 0.07, 0.48]} />
                <meshStandardMaterial map={fabricTex} color="#EAE2D4" roughness={0.9} />
              </mesh>
              <mesh position={[x, 0.68, 1.08]} castShadow>
                <boxGeometry args={[0.48, 0.42, 0.07]} />
                <meshStandardMaterial {...primaryMatProps} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {room.id === 'office' && (
        <group>
          {/* Floor-to-Ceiling Library & File Wall */}
          <mesh position={[0, 1.45, -2.25]} castShadow receiveShadow>
            <boxGeometry args={[4.0, 2.8, 0.42]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          {/* Open Backlit Display Bays */}
          {[-1.1, 0, 1.1].map((x, idx) => (
            <mesh key={idx} position={[x, 1.65, -2.02]}>
              <boxGeometry args={[0.92, 1.35, 0.04]} />
              <meshStandardMaterial color="#EFE8DA" emissive="#FFE5B8" emissiveIntensity={0.22} />
            </mesh>
          ))}
          {/* Executive Desk */}
          <mesh position={[0, 0.76, 0.25]} castShadow receiveShadow>
            <boxGeometry args={[2.1, 0.06, 0.9]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[-0.85, 0.37, 0.25]} castShadow>
            <boxGeometry args={[0.35, 0.74, 0.8]} />
            <meshStandardMaterial {...primaryMatProps} />
          </mesh>
          <mesh position={[0.92, 0.37, 0.25]} castShadow>
            <boxGeometry args={[0.06, 0.74, 0.8]} />
            <meshStandardMaterial color="#9C7A54" metalness={0.75} roughness={0.3} />
          </mesh>
          {/* Executive Chair */}
          <mesh position={[0, 0.48, 0.95]} castShadow>
            <boxGeometry args={[0.58, 0.1, 0.56]} />
            <meshStandardMaterial color="#3A3530" roughness={0.65} />
          </mesh>
          <mesh position={[0, 0.86, 1.18]} castShadow>
            <boxGeometry args={[0.54, 0.68, 0.1]} />
            <meshStandardMaterial color="#3A3530" roughness={0.65} />
          </mesh>
        </group>
      )}

      {/* Room Hotspots */}
      {room.hotspots.map((hs) => (
        <HotspotPin
          key={hs.id}
          hotspot={hs}
          isSelected={selectedHotspot?.id === hs.id}
          onSelect={onSelectHotspot}
        />
      ))}
    </>
  );
}
