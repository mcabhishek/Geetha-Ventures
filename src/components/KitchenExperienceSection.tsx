import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ArrowRight, PanelBottomOpen } from 'lucide-react';
import { KITCHEN_FINISHES, KitchenStudioScene } from '../three/KitchenStudioScene';
import { useWebGLSupported } from '../hooks/useWebGL';
import type { KitchenFinish, KitchenLayout } from '../types';

const LAYOUTS: KitchenLayout[] = ['L-Shaped', 'U-Shaped', 'Island', 'Parallel'];

interface KitchenExperienceSectionProps {
  onPlanKitchen: () => void;
}

export function KitchenExperienceSection({ onPlanKitchen }: KitchenExperienceSectionProps) {
  const webglSupported = useWebGLSupported();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [layout, setLayout] = useState<KitchenLayout>('Island');
  const [finish, setFinish] = useState<KitchenFinish>(KITCHEN_FINISHES[1]); // Walnut default
  const [drawersOpen, setDrawersOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="kitchen"
      ref={sectionRef}
      className="border-t border-[#181715]/10 bg-[#EFEAE0] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Controls */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9C7A54]">
              Modular Kitchen Experience
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#181715] sm:text-5xl">
              Culinary Architecture, Engineered to Millimetres.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4742]">
              Explore L-shaped, U-shaped, Island, and Parallel configurations with tall appliance towers, soft-close drawers, under-cabinet LED channels, and real-time stone & timber finishes.
            </p>

            {/* Layout Selector */}
            <div className="mt-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4742]">
                1. Kitchen Layout
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2">
                {LAYOUTS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLayout(item)}
                    className={`border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      layout === item
                        ? 'border-[#181715] bg-[#181715] text-[#F6F3EC]'
                        : 'border-[#181715]/15 bg-[#F6F3EC]/60 text-[#181715] hover:border-[#181715]'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Real-Time Finish Selector */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A4742]">
                  2. Cabinetry & Countertop Finish
                </p>
                <span className="text-xs font-medium text-[#9C7A54]">{finish.name}</span>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {KITCHEN_FINISHES.map((fin) => {
                  const active = fin.id === finish.id;
                  return (
                    <button
                      key={fin.id}
                      type="button"
                      onClick={() => setFinish(fin)}
                      className={`flex flex-col items-start border p-2.5 text-left transition-all cursor-pointer ${
                        active
                          ? 'border-[#181715] bg-[#F6F3EC]'
                          : 'border-[#181715]/12 bg-[#F6F3EC]/50 hover:border-[#181715]/40'
                      }`}
                    >
                      <span
                        className="h-5 w-full border border-[#181715]/15"
                        style={{ backgroundColor: fin.color }}
                      />
                      <span className="mt-2 text-[11px] font-medium text-[#181715]">
                        {fin.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Drawer Test + CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setDrawersOpen((v) => !v)}
                className="inline-flex items-center gap-2 border border-[#181715]/25 bg-[#F6F3EC] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#181715] transition-colors hover:border-[#181715] cursor-pointer"
              >
                <PanelBottomOpen size={15} className="text-[#9C7A54]" />
                {drawersOpen ? 'Close Soft-Close Drawers' : 'Test Soft-Close Drawers'}
              </button>

              <button
                type="button"
                onClick={onPlanKitchen}
                className="inline-flex items-center gap-2.5 bg-[#181715] px-7 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EC] transition-colors hover:bg-[#5C4033] cursor-pointer"
              >
                Plan My Kitchen
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* Right 3D Kitchen Viewport */}
          <div className="relative h-[360px] overflow-hidden border border-[#181715]/12 bg-[#EAE3D6] sm:h-[480px] lg:col-span-7 lg:h-[540px]">
            {inView && webglSupported ? (
              <Canvas
                shadows={!isMobile}
                dpr={isMobile ? [1, 1.25] : [1, 1.65]}
                camera={{ position: [3.2, 2.05, 4.35], fov: isMobile ? 52 : 44 }}
                gl={{ antialias: !isMobile }}
              >
                <Suspense fallback={null}>
                  <KitchenStudioScene
                    layout={layout}
                    finish={finish}
                    drawersOpen={drawersOpen}
                    isMobile={isMobile}
                  />
                </Suspense>
              </Canvas>
            ) : (
              <img
                src="/images/project-kitchen.jpg"
                alt="Luxury modular kitchen by Geetha Ventures"
                className="h-full w-full object-cover"
              />
            )}

            <div className="pointer-events-none absolute bottom-4 left-4 border border-[#181715]/12 bg-[#F6F3EC]/90 px-4 py-2 backdrop-blur-md">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#9C7A54]">
                {layout} Configuration
              </p>
              <p className="text-xs font-medium text-[#181715]">
                {finish.name} · {finish.subtitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
