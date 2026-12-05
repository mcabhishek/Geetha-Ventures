import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import {
  ArrowLeft,
  Box,
  Compass,
  Eye,
  Layers,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sliders,
  Sofa,
  X,
} from 'lucide-react';
import {
  DOLLHOUSE_ROOMS,
  DollhouseApartment,
  VIRTUAL_TOUR_SEQUENCE,
  type DollhouseCameraMode,
} from '../three/DollhouseApartment';
import { useWebGLSupported } from '../hooks/useWebGL';
import type { DollhouseConfig, DollhouseRoomId } from '../types';

export const DEFAULT_DOLLHOUSE_CONFIG: DollhouseConfig = {
  kitchenFinish: 'walnut',
  countertop: 'travertine',
  wardrobeFinish: 'walnut',
  flooring: 'travertine',
  wallFinish: 'ivory-plaster',
  sofaColor: 'ivory',
};

interface DollhouseSectionProps {
  config: DollhouseConfig;
  onChangeConfig: (next: DollhouseConfig) => void;
}

export function DollhouseSection({ config, onChangeConfig }: DollhouseSectionProps) {
  const webglSupported = useWebGLSupported();
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const [selectedRoom, setSelectedRoom] = useState<DollhouseRoomId | null>(null);
  const [cameraMode, setCameraMode] = useState<DollhouseCameraMode>('isometric');
  const [exploded, setExploded] = useState(false);
  const [showRoof, setShowRoof] = useState(false);
  const [showFrontWalls, setShowFrontWalls] = useState(false);
  const [furnished, setFurnished] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const [showCustomizer, setShowCustomizer] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  // Virtual Tour state
  const [tourIndex, setTourIndex] = useState(0);
  const [tourPaused, setTourPaused] = useState(false);

  useEffect(() => {
    const mobile = window.innerWidth < 768;
    setIsMobile(mobile);
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (mobile) {
          setInView(entry.isIntersecting);
        } else if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '320px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (cameraMode !== 'tour' || tourPaused) return;
    const timer = setInterval(() => {
      setTourIndex((prev) => {
        if (prev + 1 >= VIRTUAL_TOUR_SEQUENCE.length) {
          setCameraMode('isometric');
          return 0;
        }
        return prev + 1;
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [cameraMode, tourPaused]);

  const handleSelectRoom = (id: DollhouseRoomId) => {
    setSelectedRoom(id);
    setCameraMode('room');
  };

  const handleStartTour = () => {
    setSelectedRoom(null);
    setShowRoof(false);
    setFurnished(true);
    setTourIndex(0);
    setTourPaused(false);
    setCameraMode('tour');
  };

  const toggleFullscreen = () => {
    const el = viewportRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const activeRoomMeta = selectedRoom
    ? DOLLHOUSE_ROOMS.find((r) => r.id === selectedRoom) || null
    : null;

  const currentTourStep = cameraMode === 'tour' ? VIRTUAL_TOUR_SEQUENCE[tourIndex] : null;

  return (
    <section
      id="dollhouse"
      ref={sectionRef}
      className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Signature Feature · Interactive 3D Dollhouse
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Explore Every Room in Real-Time 3D
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleStartTour}
              className="inline-flex items-center gap-2 bg-[#25231F] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] transition-colors hover:bg-[#A47B49] cursor-pointer"
            >
              <Play size={14} />
              Take a Virtual Tour
            </button>
            <button
              type="button"
              onClick={() => setExploded((v) => !v)}
              className={`inline-flex items-center gap-2 border px-4 py-3 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                exploded
                  ? 'border-[#A47B49] bg-[#A47B49] text-[#FFFFFF]'
                  : 'border-[#25231F]/25 bg-[#EDE5D7] text-[#25231F] hover:border-[#25231F]'
              }`}
            >
              <Layers size={14} />
              {exploded ? 'Assemble Layers' : 'Exploded View'}
            </button>
          </div>
        </div>

        {/* Room Chips (Horizontally scrollable on mobile) */}
        <div className="mt-8 flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-[#25231F]/12 pt-4 pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {DOLLHOUSE_ROOMS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => handleSelectRoom(r.id)}
              className={`shrink-0 whitespace-nowrap px-3 py-2 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                selectedRoom === r.id
                  ? 'bg-[#25231F] text-[#F5F0E6]'
                  : 'border border-[#25231F]/15 text-[#25231F]/80 hover:border-[#A47B49]'
              }`}
            >
              {r.name}
            </button>
          ))}
        </div>

        {/* Architectural View & Layer Controls */}
        <div className="mt-3 flex flex-nowrap items-center justify-between gap-2 overflow-x-auto border-b border-[#25231F]/12 pb-4 sm:flex-wrap sm:overflow-visible">
          <div className="flex shrink-0 items-center gap-1.5">
            {(
              [
                { mode: 'isometric', label: 'Perspective' },
                { mode: 'top', label: 'Floor-Plan (Top)' },
                { mode: 'front', label: 'Front' },
                { mode: 'side', label: 'Side' },
              ] as const
            ).map((v) => (
              <button
                key={v.mode}
                type="button"
                onClick={() => {
                  setSelectedRoom(null);
                  setCameraMode(v.mode);
                  setResetSignal((n) => n + 1);
                }}
                className={`inline-flex items-center gap-1 border px-3 py-1.5 text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                  cameraMode === v.mode
                    ? 'border-[#25231F] bg-[#25231F] text-[#F5F0E6]'
                    : 'border-[#25231F]/20 text-[#25231F]'
                }`}
              >
                <Box size={11} />
                {v.label}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowRoof((v) => !v)}
              className={`inline-flex items-center gap-1 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                showRoof ? 'border-[#A47B49] bg-[#A47B49] text-white' : 'border-[#25231F]/20'
              }`}
            >
              <Eye size={11} />
              {showRoof ? 'Hide Roof' : 'Show Roof'}
            </button>
            <button
              type="button"
              onClick={() => setShowFrontWalls((v) => !v)}
              className={`inline-flex items-center gap-1 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                showFrontWalls ? 'border-[#A47B49] bg-[#A47B49] text-white' : 'border-[#25231F]/20'
              }`}
            >
              <Eye size={11} />
              {showFrontWalls ? 'Hide Front Walls' : 'Show Front Walls'}
            </button>
            <button
              type="button"
              onClick={() => setFurnished((v) => !v)}
              className={`inline-flex items-center gap-1 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] cursor-pointer ${
                !furnished ? 'border-[#A47B49] bg-[#A47B49] text-white' : 'border-[#25231F]/20'
              }`}
            >
              <Sofa size={11} />
              {furnished ? 'Unfurnished' : 'Furnished'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRoom(null);
                setCameraMode('isometric');
                setExploded(false);
                setShowRoof(false);
                setShowFrontWalls(false);
                setFurnished(true);
                setResetSignal((n) => n + 1);
              }}
              className="inline-flex items-center gap-1 border border-[#25231F]/20 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.12em] hover:border-[#25231F] cursor-pointer"
            >
              <RotateCcw size={11} />
              Reset
            </button>
            <button
              type="button"
              onClick={() => setShowCustomizer((v) => !v)}
              className="inline-flex items-center gap-1 border border-[#A47B49] bg-[#A47B49]/10 px-2.5 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] text-[#25231F] cursor-pointer"
            >
              <Sliders size={11} className="text-[#A47B49]" />
              Materials
            </button>
          </div>
        </div>

        {/* Main 3D Viewport + Side Panel */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            ref={viewportRef}
            className={`relative h-[380px] overflow-hidden border border-[#25231F]/15 bg-[#EDE5D7] sm:h-[520px] lg:h-[640px] ${
              showCustomizer || activeRoomMeta ? 'lg:col-span-8' : 'lg:col-span-12'
            }`}
          >
            {inView && webglSupported ? (
              <Canvas
                shadows={!isMobile}
                dpr={isMobile ? [1, 1.25] : [1, 2]}
                camera={{ position: [10.5, 8.8, 10.8], fov: isMobile ? 50 : 42 }}
                gl={{
                  antialias: !isMobile,
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.04,
                }}
              >
                <Suspense fallback={null}>
                  <DollhouseApartment
                    config={config}
                    selectedRoom={selectedRoom}
                    onSelectRoom={handleSelectRoom}
                    cameraMode={cameraMode}
                    tourKeyframe={currentTourStep}
                    exploded={exploded}
                    showRoof={showRoof}
                    showFrontWalls={showFrontWalls}
                    furnished={furnished}
                    resetSignal={resetSignal}
                    isMobile={isMobile}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#8A8379]">
                {webglSupported ? 'Loading 3BHK 3D Dollhouse...' : 'Interactive 3D Dollhouse requires WebGL'}
              </div>
            )}

            {/* Interaction Hint + Fullscreen */}
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 border border-[#25231F]/15 bg-[#F5F0E6]/90 px-3.5 py-2 text-[10px] uppercase tracking-[0.14em] text-[#25231F] backdrop-blur-md">
              <Compass size={13} className="text-[#A47B49]" />
              Orbit · Pan · Zoom · Click Any Room
            </div>

            <button
              type="button"
              onClick={toggleFullscreen}
              className="absolute right-4 top-4 inline-flex items-center gap-1.5 border border-[#25231F]/15 bg-[#F5F0E6]/90 px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#25231F] backdrop-blur-md hover:bg-[#25231F] hover:text-[#F5F0E6] cursor-pointer"
              aria-label="Toggle Fullscreen"
            >
              <Maximize2 size={12} />
              Fullscreen
            </button>

            {/* Virtual Tour Overlay */}
            {cameraMode === 'tour' && currentTourStep && (
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col justify-between gap-4 border border-[#25231F]/15 bg-[#F5F0E6]/95 p-5 shadow-xl backdrop-blur-md sm:flex-row sm:items-center">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                    Cinematic 3D Walkthrough
                  </p>
                  <h4 className="mt-0.5 font-serif-editorial text-xl text-[#25231F]">
                    {currentTourStep.title}
                  </h4>
                  <p className="text-xs text-[#8A8379]">{currentTourStep.subtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTourPaused((p) => !p)}
                    className="inline-flex items-center gap-1.5 border border-[#25231F]/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] cursor-pointer"
                  >
                    {tourPaused ? <Play size={13} /> : <Pause size={13} />}
                    {tourPaused ? 'Resume' : 'Pause'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTourIndex((i) => (i + 1) % VIRTUAL_TOUR_SEQUENCE.length)}
                    className="inline-flex items-center gap-1.5 border border-[#25231F]/20 px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] cursor-pointer"
                  >
                    <SkipForward size={13} />
                    Skip
                  </button>
                  <button
                    type="button"
                    onClick={() => setCameraMode('isometric')}
                    className="inline-flex items-center gap-1.5 bg-[#25231F] px-3.5 py-2 text-[11px] uppercase tracking-[0.12em] text-[#F5F0E6] cursor-pointer"
                  >
                    <X size={13} />
                    Exit
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Panel: Room Inspector + Real-Time Material Customizer */}
          {(showCustomizer || activeRoomMeta) && (
            <div className="flex flex-col gap-5 border border-[#25231F]/15 bg-[#EDE5D7] p-6 lg:col-span-4">
              {activeRoomMeta && (
                <div className="border-b border-[#25231F]/15 pb-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                      Selected Room
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRoom(null);
                        setCameraMode('isometric');
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#25231F] hover:text-[#A47B49] cursor-pointer"
                    >
                      <ArrowLeft size={12} />
                      Full Dollhouse
                    </button>
                  </div>
                  <h3 className="mt-1.5 font-serif-editorial text-3xl text-[#25231F]">
                    {activeRoomMeta.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#25231F]/80">
                    {activeRoomMeta.concept}
                  </p>
                  <div className="mt-4 space-y-1.5 text-[11px]">
                    <p>
                      <strong className="uppercase tracking-[0.12em] text-[#A47B49]">3D Objects: </strong>
                      <span className="text-[#25231F]/80">{activeRoomMeta.furniture.join(' · ')}</span>
                    </p>
                    <p>
                      <strong className="uppercase tracking-[0.12em] text-[#A47B49]">Materials: </strong>
                      <span className="text-[#25231F]/80">{activeRoomMeta.materials.join(' · ')}</span>
                    </p>
                  </div>
                </div>
              )}

              {/* Real-Time PBR Material Customizer */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                    Material &amp; Furniture Customizer
                  </p>
                  <button
                    type="button"
                    onClick={() => onChangeConfig(DEFAULT_DOLLHOUSE_CONFIG)}
                    className="text-[10px] uppercase tracking-[0.12em] text-[#8A8379] hover:text-[#25231F] cursor-pointer"
                  >
                    Reset All
                  </button>
                </div>

                {/* Kitchen Cabinetry */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Kitchen Cabinetry
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'walnut', label: 'Walnut', hex: '#5A3D2C' },
                      { id: 'oak', label: 'Oak', hex: '#C2A076' },
                      { id: 'matte-ivory', label: 'Ivory', hex: '#F1ECE2' },
                      { id: 'graphite', label: 'Charcoal', hex: '#33312E' },
                      { id: 'sage', label: 'Sage', hex: '#8F9689' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, kitchenFinish: opt.id as DollhouseConfig['kitchenFinish'] })
                        }
                        className={`flex items-center gap-1.5 border px-2 py-1.5 text-[11px] cursor-pointer ${
                          config.kitchenFinish === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        <span className="h-3 w-3 shrink-0 border border-black/20" style={{ backgroundColor: opt.hex }} />
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sofa Upholstery */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Living Room Sofa Upholstery
                  </label>
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                    {[
                      { id: 'ivory', label: 'Ivory', hex: '#F2ECE1' },
                      { id: 'sand', label: 'Sand', hex: '#DED2BF' },
                      { id: 'charcoal', label: 'Charcoal', hex: '#3E3B37' },
                      { id: 'sage', label: 'Sage', hex: '#8D9587' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, sofaColor: opt.id as DollhouseConfig['sofaColor'] })
                        }
                        className={`flex items-center gap-1 border px-2 py-1.5 text-[10px] cursor-pointer ${
                          config.sofaColor === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        <span className="h-2.5 w-2.5 shrink-0 border border-black/20" style={{ backgroundColor: opt.hex }} />
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Countertop */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Countertop Stone
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'travertine', label: 'Travertine' },
                      { id: 'calacatta', label: 'Calacatta Marble' },
                      { id: 'taj-quartz', label: 'Taj Quartz' },
                      { id: 'black-granite', label: 'Black Granite' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, countertop: opt.id as DollhouseConfig['countertop'] })
                        }
                        className={`border px-2.5 py-1.5 text-left text-[11px] cursor-pointer ${
                          config.countertop === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Wardrobes */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Wardrobe Finishes
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'walnut', label: 'Walnut' },
                      { id: 'oak', label: 'Natural Oak' },
                      { id: 'fluted-glass', label: 'Fluted Glass' },
                      { id: 'matte-cream', label: 'Matte Cream' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, wardrobeFinish: opt.id as DollhouseConfig['wardrobeFinish'] })
                        }
                        className={`border px-2.5 py-1.5 text-left text-[11px] cursor-pointer ${
                          config.wardrobeFinish === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Flooring */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Apartment Flooring
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'travertine', label: 'Travertine' },
                      { id: 'marble', label: 'Marble' },
                      { id: 'wooden', label: 'Wood' },
                      { id: 'granite', label: 'Granite' },
                      { id: 'porcelain', label: 'Porcelain' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, flooring: opt.id as DollhouseConfig['flooring'] })
                        }
                        className={`border px-2 py-1.5 text-[11px] cursor-pointer ${
                          config.flooring === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Walls */}
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    Wall Treatments
                  </label>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                    {[
                      { id: 'ivory-plaster', label: 'Ivory Plaster' },
                      { id: 'wood-cladding', label: 'Wood Cladding' },
                      { id: 'natural-stone', label: 'Natural Stone' },
                      { id: 'warm-greige', label: 'Warm Greige' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, wallFinish: opt.id as DollhouseConfig['wallFinish'] })
                        }
                        className={`border px-2.5 py-1.5 text-left text-[11px] cursor-pointer ${
                          config.wallFinish === opt.id
                            ? 'border-[#25231F] bg-[#F5F0E6] font-medium'
                            : 'border-[#25231F]/15'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
