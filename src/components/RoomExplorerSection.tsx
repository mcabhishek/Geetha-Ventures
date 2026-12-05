import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { RotateCcw, Sparkles, X } from 'lucide-react';
import {
  EXPLORER_FINISHES,
  ROOM_DEFINITIONS,
  RoomExplorerScene,
  type ExplorerFinish,
  type RoomDefinition,
} from '../three/RoomExplorerScene';
import { useWebGLSupported } from '../hooks/useWebGL';
import type { HotspotInfo } from '../types';

export function RoomExplorerSection() {
  const webglSupported = useWebGLSupported();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomDefinition>(ROOM_DEFINITIONS[0]);
  const [activeFinish, setActiveFinish] = useState<ExplorerFinish>(EXPLORER_FINISHES[0]);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotInfo | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleRoomChange = (room: RoomDefinition) => {
    setActiveRoom(room);
    setSelectedHotspot(null);
  };

  return (
    <section
      id="explorer"
      ref={sectionRef}
      className="border-t border-[#181715]/10 bg-[#F6F3EC] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9C7A54]">
              Interactive 3D Room Explorer
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#181715] sm:text-5xl">
              Step Inside Your Future Home
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A4742]">
            Switch between architectural environments, orbit freely, inspect material hotspots, and preview joinery finishes in real time.
          </p>
        </div>

        {/* Room Switcher Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-[#181715]/12 pb-4">
          {ROOM_DEFINITIONS.map((room) => {
            const active = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => handleRoomChange(room)}
                className={`px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#181715] text-[#F6F3EC]'
                    : 'border border-[#181715]/15 bg-transparent text-[#4A4742] hover:border-[#181715]/40 hover:text-[#181715]'
                }`}
              >
                {room.label}
              </button>
            );
          })}
        </div>

        {/* 3D Viewport + Controls */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="relative h-[460px] overflow-hidden border border-[#181715]/12 bg-[#EAE3D6] sm:h-[540px] lg:col-span-9">
            {inView && webglSupported ? (
              <Canvas
                shadows={!isMobile}
                dpr={isMobile ? [1, 1.25] : [1, 1.65]}
                camera={{ position: activeRoom.cameraPosition, fov: 45 }}
              >
                <Suspense fallback={null}>
                  <RoomExplorerScene
                    room={activeRoom}
                    finish={activeFinish}
                    selectedHotspot={selectedHotspot}
                    onSelectHotspot={setSelectedHotspot}
                    resetSignal={resetSignal}
                    isMobile={isMobile}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#EAE3D6] text-xs uppercase tracking-[0.2em] text-[#4A4742]">
                {webglSupported ? 'Loading 3D Environment...' : 'Interactive 3D Preview Unavailable'}
              </div>
            )}

            {/* Top-left Room Title Overlay */}
            <div className="pointer-events-none absolute left-5 top-5 border border-[#181715]/12 bg-[#F6F3EC]/90 px-4 py-2.5 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#9C7A54]">Active Scene</p>
              <p className="font-serif-editorial text-xl text-[#181715]">{activeRoom.label}</p>
            </div>

            {/* Reset Camera Button */}
            <button
              type="button"
              onClick={() => setResetSignal((n) => n + 1)}
              className="absolute right-5 top-5 inline-flex items-center gap-2 border border-[#181715]/15 bg-[#F6F3EC]/90 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#181715] backdrop-blur-md transition-colors hover:bg-[#181715] hover:text-[#F6F3EC] cursor-pointer"
            >
              <RotateCcw size={13} />
              Reset Camera
            </button>

            {/* Hotspot Detail Card */}
            {selectedHotspot && (
              <div className="absolute bottom-5 left-5 right-5 z-20 max-w-sm border border-[#181715]/15 bg-[#F6F3EC]/95 p-5 shadow-xl backdrop-blur-md">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-[#9C7A54]">
                      {selectedHotspot.material}
                    </p>
                    <h4 className="mt-0.5 font-serif-editorial text-xl text-[#181715]">
                      {selectedHotspot.title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedHotspot(null)}
                    className="p-1 text-[#4A4742] hover:text-[#181715] cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4742]">
                  {selectedHotspot.description}
                </p>
              </div>
            )}
          </div>

          {/* Right Specification & Finish Panel */}
          <div className="flex flex-col justify-between border border-[#181715]/12 bg-[#EFEAE0] p-6 lg:col-span-3">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#9C7A54]">
                Environment Notes
              </p>
              <h3 className="mt-2 font-serif-editorial text-2xl text-[#181715]">
                {activeRoom.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4A4742]">
                {activeRoom.subtitle}
              </p>

              <div className="mt-7 border-t border-[#181715]/10 pt-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4742]">
                  Select Joinery Finish
                </p>
                <div className="mt-3 space-y-2.5">
                  {EXPLORER_FINISHES.map((fin) => {
                    const selected = fin.id === activeFinish.id;
                    return (
                      <button
                        key={fin.id}
                        type="button"
                        onClick={() => setActiveFinish(fin)}
                        className={`flex w-full items-center gap-3 border px-3 py-2.5 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-[#181715] bg-[#F6F3EC]'
                            : 'border-[#181715]/10 bg-transparent hover:border-[#181715]/30'
                        }`}
                      >
                        <span
                          className="h-5 w-5 shrink-0 border border-[#181715]/20"
                          style={{ backgroundColor: fin.hex }}
                        />
                        <span className="text-xs font-medium text-[#181715]">{fin.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#181715]/10 pt-5">
              <div className="flex items-center gap-2 text-[11px] text-[#4A4742]">
                <Sparkles size={14} className="text-[#9C7A54]" />
                <span>Click pins inside the 3D room to inspect components.</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  document.querySelector('#configurator')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="mt-4 w-full bg-[#181715] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EC] transition-colors hover:bg-[#5C4033] cursor-pointer"
              >
                Customize This Space
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
