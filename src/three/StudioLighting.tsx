import { Environment, Lightformer, ContactShadows } from '@react-three/drei';

interface StudioLightingProps {
  isMobile?: boolean;
}

export function StudioLighting({ isMobile = false }: StudioLightingProps) {
  return (
    <>
      <ambientLight intensity={0.48} color="#FFF7EC" />
      <directionalLight
        position={[-6, 7, 5]}
        intensity={1.55}
        color="#FFF5E4"
        castShadow={!isMobile}
        shadow-mapSize-width={isMobile ? 512 : 1024}
        shadow-mapSize-height={isMobile ? 512 : 1024}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-bias={-0.0005}
      />
      <pointLight position={[2.5, 3.2, 1.5]} intensity={0.7} distance={10} color="#FFE4BD" />
      <pointLight position={[-2.2, 2.2, -1.8]} intensity={0.45} distance={8} color="#FFEBD1" />

      <Environment resolution={isMobile ? 128 : 256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.2}
            color="#FFF8EE"
            scale={[10, 6, 1]}
            position={[-6, 3, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#F5E6D0"
            scale={[8, 4, 1]}
            position={[5, 4, -2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={0.9}
            color="#FFE1B5"
            scale={4}
            position={[0, 6, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {!isMobile && (
        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.35}
          scale={12}
          blur={2.2}
          far={4}
          color="#2B2118"
        />
      )}
    </>
  );
}
