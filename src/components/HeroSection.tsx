import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass, X } from 'lucide-react';
import { HeroLivingRoom } from '../three/HeroLivingRoom';
import { useWebGLSupported } from '../hooks/useWebGL';
import type { HotspotInfo } from '../types';

export function HeroSection() {
  const webglSupported = useWebGLSupported();
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotInfo | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);

    const onScroll = () => {
      const progress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', checkMobile);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[92svh] min-h-[600px] w-full overflow-hidden bg-[#EDE5D7] sm:h-screen sm:min-h-[700px]">
      {/* Full-Screen 3D Architectural Environment */}
      <div className="absolute inset-0 z-0">
        {webglSupported ? (
          <Canvas
            shadows={!isMobile}
            dpr={isMobile ? [1, 1.25] : [1, 2]}
            camera={{ position: [1.35, 1.68, 4.65], fov: isMobile ? 56 : 44 }}
            gl={{
              antialias: !isMobile,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
          >
            <Suspense fallback={null}>
              <HeroLivingRoom
                selectedHotspot={selectedHotspot}
                onSelectHotspot={setSelectedHotspot}
                scrollProgress={scrollProgress}
                isMobile={isMobile}
              />
            </Suspense>
          </Canvas>
        ) : (
          <img
            src="/images/project-modern-villa.jpg"
            alt="Luxury architectural interior visualization by Geetha Ventures"
            className="h-full w-full object-cover"
          />
        )}
      </div>

      {/* Editorial Gradient Scrim (pointer-events-none so 3D remains interactive) */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#F5F0E6]/92 via-[#F5F0E6]/50 to-transparent sm:via-[#F5F0E6]/35" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-[#F5F0E6]/85 to-transparent" />

      {/* Editorial Hero Typography */}
      <div className="pointer-events-none relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-20 lg:justify-center lg:px-10 lg:pb-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto max-w-xl"
        >
          <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#A47B49]">
            GEETHA VENTURES · HASSAN, KARNATAKA
          </p>
          <h1 className="font-serif-editorial text-5xl font-normal leading-[1.03] tracking-tight text-[#25231F] sm:text-6xl lg:text-7xl">
            We Turn Your Vision Into Reality
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#25231F]/80 sm:text-base">
            Thoughtfully designed spaces. Precision-driven execution. From architectural planning to luxurious interiors and complete turnkey projects, we bring your vision to life.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo('#dollhouse')}
              className="inline-flex items-center gap-2.5 bg-[#25231F] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-all hover:bg-[#A47B49] cursor-pointer"
            >
              EXPLORE 3D EXPERIENCE
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('#configurator')}
              className="inline-flex items-center gap-2 border border-[#25231F]/35 bg-[#F5F0E6]/85 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#25231F] backdrop-blur-sm transition-all hover:border-[#25231F] cursor-pointer"
            >
              Book a Consultation
            </button>
          </div>
        </motion.div>
      </div>

      {/* 3D Interaction Hint */}
      <div className="pointer-events-none absolute bottom-7 right-6 z-20 hidden items-center gap-2 border border-[#25231F]/15 bg-[#F5F0E6]/85 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#25231F]/80 backdrop-blur-md md:flex lg:right-10">
        <Compass size={14} className="text-[#A47B49]" />
        Drag to rotate · Scroll to zoom · Click pins to inspect
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo('#dollhouse')}
        className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#25231F]/70 transition-colors hover:text-[#25231F] cursor-pointer"
      >
        <span>Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </button>

      {/* Selected Hotspot Information Panel */}
      <AnimatePresence>
        {selectedHotspot && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-4 left-4 right-4 z-30 border border-[#25231F]/15 bg-[#F5F0E6]/95 p-5 shadow-2xl backdrop-blur-md sm:bottom-auto sm:left-auto sm:right-6 sm:top-24 sm:w-80 sm:p-6 lg:right-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                  Material Specification
                </p>
                <h3 className="mt-1 font-serif-editorial text-2xl font-medium text-[#25231F]">
                  {selectedHotspot.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHotspot(null)}
                className="p-1 text-[#8A8379] hover:text-[#25231F] cursor-pointer"
                aria-label="Close material panel"
              >
                <X size={16} />
              </button>
            </div>
            <div className="mt-4 space-y-2 border-t border-[#25231F]/10 pt-4 text-xs">
              <div>
                <span className="uppercase tracking-[0.14em] text-[#8A8379]">Material: </span>
                <span className="font-medium text-[#25231F]">{selectedHotspot.material}</span>
              </div>
              <div>
                <span className="uppercase tracking-[0.14em] text-[#8A8379]">Finish: </span>
                <span className="font-medium text-[#25231F]">{selectedHotspot.finish}</span>
              </div>
              {selectedHotspot.dimensions && (
                <div>
                  <span className="uppercase tracking-[0.14em] text-[#8A8379]">Scale: </span>
                  <span className="font-medium text-[#25231F]">{selectedHotspot.dimensions}</span>
                </div>
              )}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#25231F]/75">
              {selectedHotspot.description}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedHotspot(null);
                scrollTo('#configurator');
              }}
              className="mt-5 w-full bg-[#25231F] py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#A47B49] cursor-pointer"
            >
              Specify For My Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
