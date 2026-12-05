import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const INSPIRATION_STYLES = [
  {
    style: 'Modern',
    subtitle: 'Clean lines, functional zoning & warm timber accents',
    palette: ['#F5F0E6', '#5A3D2C', '#25231F', '#A47B49'],
    image: '/images/project-luxury-apt.svg',
    notes: 'Flat-panel modular cabinetry, concealed hardware, and balanced natural daylight.',
  },
  {
    style: 'Contemporary',
    subtitle: 'Sculptural forms, mixed stone & layered indirect light',
    palette: ['#EDE5D7', '#C2A16B', '#3E3B37', '#D9CEBC'],
    image: '/images/project-modern-villa.jpg',
    notes: 'Double-height timber paneling, honed limestone, and statement bronze lighting.',
  },
  {
    style: 'Minimalist',
    subtitle: 'Quiet architectural restraint & seamless flush storage',
    palette: ['#F5F0E6', '#E5DDD0', '#8A8379', '#25231F'],
    image: '/images/project-compact-apt.svg',
    notes: 'Handleless push-to-open wardrobes, monochrome plaster walls, and clutter-free horizons.',
  },
  {
    style: 'Luxury',
    subtitle: 'Bookmatched marble, fluted walnut & bespoke brass inlays',
    palette: ['#25231F', '#A47B49', '#5A3D2C', '#F4F0E8'],
    image: '/images/project-kitchen.jpg',
    notes: 'Mitered waterfall stone islands, smoked glass vitrines, and tailored soft furnishings.',
  },
  {
    style: 'Scandinavian',
    subtitle: 'Airy European oak, pale linen & soft morning light',
    palette: ['#F7F3EB', '#C2A076', '#D9CEBC', '#8F9689'],
    image: '/images/project-bedroom.jpg',
    notes: 'Light-toned ash and oak joinery paired with tactile boucle and woven wool.',
  },
  {
    style: 'Japandi',
    subtitle: 'Warm wabi-sabi timber craft meets serene simplicity',
    palette: ['#EDE5D7', '#8B6B4D', '#343330', '#C8B9A3'],
    image: '/images/after-room.svg',
    notes: 'Low-profile platform furniture, slatted timber screens, and natural linen textures.',
  },
  {
    style: 'Traditional',
    subtitle: 'Timeless Indian teakwood craft & classical proportions',
    palette: ['#5A3D2C', '#A47B49', '#F5F0E6', '#6F4E37'],
    image: '/images/studio-about.svg',
    notes: 'Rich seasoned teak millwork, warm brass accents, and enduring architectural symmetry.',
  },
];

interface DesignInspirationSectionProps {
  onSelectStyle: (style: string) => void;
}

export function DesignInspirationSection({ onSelectStyle }: DesignInspirationSectionProps) {
  const [active, setActive] = useState(INSPIRATION_STYLES[0]);

  return (
    <section className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Curated Design Inspiration
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Explore Architectural Styles
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {INSPIRATION_STYLES.map((item) => (
              <button
                key={item.style}
                type="button"
                onClick={() => setActive(item)}
                className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.13em] transition-colors cursor-pointer ${
                  active.style === item.style
                    ? 'bg-[#25231F] text-[#F5F0E6]'
                    : 'border border-[#25231F]/15 text-[#25231F]/75 hover:border-[#25231F]'
                }`}
              >
                {item.style}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 border border-[#25231F]/12 bg-[#EDE5D7] lg:grid-cols-12">
          <div className="aspect-[16/10] overflow-hidden bg-[#E5DDD0] lg:col-span-7 lg:aspect-auto">
            <img
              src={active.image}
              alt={`${active.style} interior design direction — Geetha Ventures`}
              className="h-full w-full object-cover transition-all duration-500"
            />
          </div>
          <div className="flex flex-col justify-between p-8 lg:col-span-5">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                Visual Direction
              </p>
              <h3 className="mt-2 font-serif-editorial text-4xl text-[#25231F]">
                {active.style}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#25231F]/80">{active.subtitle}</p>
              <p className="mt-4 text-xs leading-relaxed text-[#8A8379]">{active.notes}</p>

              <div className="mt-6">
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#8A8379]">
                  Signature Material Palette
                </p>
                <div className="mt-2.5 flex gap-2.5">
                  {active.palette.map((hex) => (
                    <span
                      key={hex}
                      className="h-8 w-8 border border-[#25231F]/20"
                      style={{ backgroundColor: hex }}
                      title={hex}
                    />
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectStyle(active.style)}
              className="mt-8 inline-flex items-center justify-center gap-2 bg-[#25231F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] hover:bg-[#A47B49] cursor-pointer"
            >
              Plan a {active.style} Home
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
