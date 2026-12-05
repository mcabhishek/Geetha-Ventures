import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage?: string;
  afterImage?: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage = '/images/before-room.svg',
  afterImage = '/images/after-room.svg',
  beforeLabel = 'Empty Bare Shell',
  afterLabel = 'Completed Luxury Interior',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={(e) => {
        draggingRef.current = true;
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        updateFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current) return;
        updateFromClientX(e.clientX);
      }}
      onPointerUp={() => {
        draggingRef.current = false;
      }}
      className="relative aspect-[16/10] w-full select-none overflow-hidden border border-[#25231F]/15 bg-[#E5DDD0] cursor-ew-resize touch-none"
    >
      <img
        src={afterImage}
        alt={afterLabel}
        className="pointer-events-none h-full w-full object-cover"
      />

      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="h-full w-full object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-4 top-4 bg-[#25231F]/85 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] backdrop-blur-sm">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 bg-[#F5F0E6]/92 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#25231F] backdrop-blur-sm">
        {afterLabel}
      </span>

      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#F5F0E6] shadow-lg"
        style={{ left: `${position}%` }}
      >
        <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#25231F]/20 bg-[#F5F0E6] text-[#25231F] shadow-xl">
          <MoveHorizontal size={18} />
        </div>
      </div>
    </div>
  );
}

const TRANSFORMATION_ROOMS = [
  {
    id: 'living',
    label: 'Living Room',
    before: '/images/before-room.svg',
    after: '/images/after-room.svg',
    beforeLabel: 'Bare Concrete Living Shell',
    afterLabel: 'Walnut & Travertine Living Room',
  },
  {
    id: 'kitchen',
    label: 'Kitchen',
    before: '/images/before-room.svg',
    after: '/images/project-kitchen.jpg',
    beforeLabel: 'Unfinished Kitchen Utility Shell',
    afterLabel: 'Modular Island Kitchen',
  },
  {
    id: 'bedroom',
    label: 'Bedroom',
    before: '/images/before-room.svg',
    after: '/images/project-bedroom.jpg',
    beforeLabel: 'Raw Plaster Bedroom Shell',
    afterLabel: 'Fluted Walnut Master Suite',
  },
  {
    id: 'office',
    label: 'Office',
    before: '/images/before-room.svg',
    after: '/images/project-commercial.svg',
    beforeLabel: 'Bare Commercial Shell',
    afterLabel: 'Executive Acoustic Lounge',
  },
];

export function BeforeAfterSection() {
  const [activeTab, setActiveTab] = useState(TRANSFORMATION_ROOMS[0]);

  return (
    <section className="border-t border-[#25231F]/10 bg-[#EDE5D7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Before &amp; After Interior Transformation
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              From Empty Spaces to Extraordinary Places.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRANSFORMATION_ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveTab(room)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  activeTab.id === room.id
                    ? 'bg-[#25231F] text-[#F5F0E6]'
                    : 'border border-[#25231F]/20 bg-[#F5F0E6]/60 text-[#25231F] hover:border-[#25231F]'
                }`}
              >
                {room.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <BeforeAfterSlider
            beforeImage={activeTab.before}
            afterImage={activeTab.after}
            beforeLabel={activeTab.beforeLabel}
            afterLabel={activeTab.afterLabel}
          />
        </div>
      </div>
    </section>
  );
}
