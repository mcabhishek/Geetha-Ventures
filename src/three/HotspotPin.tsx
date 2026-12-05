import { useState } from 'react';
import { Html } from '@react-three/drei';
import type { HotspotInfo } from '../types';

interface HotspotPinProps {
  hotspot: HotspotInfo;
  isSelected: boolean;
  onSelect: (hotspot: HotspotInfo) => void;
}

export function HotspotPin({ hotspot, isSelected, onSelect }: HotspotPinProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Html position={hotspot.position} center distanceFactor={7} zIndexRange={[20, 0]}>
      <div className="relative flex items-center justify-center select-none">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(hotspot);
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label={`Inspect ${hotspot.title}`}
          className={`group relative flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
            isSelected
              ? 'scale-110 border-[#9C7A54] bg-[#181715] text-[#F6F3EC] shadow-lg'
              : 'border-white/70 bg-[#181715]/75 text-[#F6F3EC] backdrop-blur-md hover:scale-110 hover:border-[#9C7A54]'
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-[#C8A47A]" />
          <span className="absolute inset-0 animate-ping rounded-full border border-[#C8A47A]/50 opacity-40" />
        </button>

        {hovered && !isSelected && (
          <div className="pointer-events-none absolute bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap border border-[#181715]/15 bg-[#F6F3EC]/95 px-3 py-1.5 text-left shadow-xl backdrop-blur-md">
            <p className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#9C7A54]">
              {hotspot.material}
            </p>
            <p className="text-xs font-medium text-[#181715]">{hotspot.title}</p>
          </div>
        )}
      </div>
    </Html>
  );
}
