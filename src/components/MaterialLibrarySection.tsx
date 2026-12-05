import { useState } from 'react';
import { Check, Layers, Sparkles, X } from 'lucide-react';
import type { DollhouseConfig, MaterialItem } from '../types';

const MATERIAL_CATEGORIES = [
  'All',
  'Natural wood',
  'Walnut',
  'Oak',
  'Laminates',
  'Acrylic',
  'PU finishes',
  'Marble',
  'Granite',
  'Quartz',
  'Glass',
  'Metal',
  'Fabric',
  'Tiles',
  'Flooring',
];

const MATERIALS: (MaterialItem & { applyPatch?: Partial<DollhouseConfig> })[] = [
  {
    id: 'american-walnut',
    name: 'Smoked American Walnut',
    category: 'Walnut',
    finishType: 'Open-Pore Matte Natural Oil',
    origin: 'Quarter-Sawn Hardwood Veneer',
    applications: ['Kitchen Tall Units', 'TV Walls', 'Wardrobes'],
    durability: 'High · UV-stabilized architectural lacquer',
    maintenance: 'Dry microfiber wipe',
    swatchColor: '#5A3D2C',
    swatchSecondary: '#362115',
    pattern: 'wood',
    description: 'Deep chocolate heartwood with fine straight grain for luxury modular cabinetry.',
    applyPatch: { kitchenFinish: 'walnut', wardrobeFinish: 'walnut' },
  },
  {
    id: 'european-oak',
    name: 'White European Oak',
    category: 'Oak',
    finishType: 'Brushed Raw-Timber Sealant',
    origin: 'Crown-Cut Natural Wood',
    applications: ['Wardrobes', 'Study Desks', 'Wooden Flooring'],
    durability: 'High · Scratch-resistant matte topcoat',
    maintenance: 'Damp cloth wipe',
    swatchColor: '#C2A076',
    swatchSecondary: '#9D7B52',
    pattern: 'wood',
    description: 'Warm honey-beige timber bringing airy architectural calm to bedrooms and kitchens.',
    applyPatch: { kitchenFinish: 'oak', wardrobeFinish: 'oak', flooring: 'wooden' },
  },
  {
    id: 'teak-natural-wood',
    name: 'Seasoned Burma Teak',
    category: 'Natural wood',
    finishType: 'Hand-Rubbed Satin Oil',
    origin: 'Kiln-Dried Solid Timber',
    applications: ['Main Doors', 'Balcony Decking', 'Custom Furniture'],
    durability: 'Very High · Weather & termite resistant',
    maintenance: 'Annual timber oil conditioning',
    swatchColor: '#8B5E3C',
    swatchSecondary: '#5E3B22',
    pattern: 'wood',
    description: 'Rich golden-brown natural hardwood prized for structural joinery and outdoor decks.',
    applyPatch: { wallFinish: 'wood-cladding', flooring: 'wooden' },
  },
  {
    id: 'sand-laminate',
    name: 'Cashmere Sand HPL',
    category: 'Laminates',
    finishType: 'Anti-Fingerprint Super Matte',
    origin: 'High-Pressure Architectural Laminate',
    applications: ['Modular Kitchens', 'Wardrobe Carcasses'],
    durability: 'Very High · Heat & stain resistant',
    maintenance: 'Mild soap solution',
    swatchColor: '#EDE5D7',
    swatchSecondary: '#D5CBB8',
    pattern: 'matte',
    description: 'Zero-glare warm cream laminate engineered for everyday kitchen and wardrobe durability.',
    applyPatch: { wardrobeFinish: 'matte-cream' },
  },
  {
    id: 'ivory-acrylic',
    name: 'Warm Ivory Crystal Acrylic',
    category: 'Acrylic',
    finishType: 'Optical High-Gloss Polymer',
    origin: 'Co-Extruded German Acrylic',
    applications: ['Upper Kitchen Cabinets', 'Compact Living'],
    durability: 'High · Non-yellowing UV-cured',
    maintenance: 'Microfiber wipe',
    swatchColor: '#F5F0E6',
    swatchSecondary: '#DFD7C8',
    pattern: 'matte',
    description: 'Mirror-smooth ivory surface reflecting natural light across compact spaces.',
    applyPatch: { kitchenFinish: 'matte-ivory' },
  },
  {
    id: 'graphite-pu',
    name: 'Architectural Graphite PU',
    category: 'PU finishes',
    finishType: 'Multi-Coat Satin Polyurethane',
    origin: 'Two-Part Sprayed PU System',
    applications: ['Island Kitchens', 'Fluted Wardrobes'],
    durability: 'High · Seamless edge-free sprayed finish',
    maintenance: 'Soft damp cloth',
    swatchColor: '#33312E',
    swatchSecondary: '#22211F',
    pattern: 'matte',
    description: 'Seamless sprayed polyurethane finish eliminating visible edge-banding.',
    applyPatch: { kitchenFinish: 'graphite' },
  },
  {
    id: 'calacatta-marble',
    name: 'Calacatta Oro Marble',
    category: 'Marble',
    finishType: 'Honed Silk Architectural Finish',
    origin: 'Natural Quarried Marble',
    applications: ['Countertops', 'Living Flooring', 'Feature Walls'],
    durability: 'Medium-High · Sealed against moisture',
    maintenance: 'pH-neutral stone cleaner',
    swatchColor: '#F4F0E8',
    swatchSecondary: '#B89B72',
    pattern: 'stone',
    description: 'Luminous ivory marble traversed by warm gold and taupe veining.',
    applyPatch: { countertop: 'calacatta', flooring: 'marble' },
  },
  {
    id: 'black-galaxy-granite',
    name: 'Honed Absolute Granite',
    category: 'Granite',
    finishType: 'Leathered Matte Stone',
    origin: 'South Indian Natural Granite',
    applications: ['Heavy-Use Kitchen Counters', 'Staircases', 'Flooring'],
    durability: 'Extreme · Scratch, heat & acid resistant',
    maintenance: 'Effortless daily wipe',
    swatchColor: '#2A2927',
    swatchSecondary: '#4B4843',
    pattern: 'stone',
    description: 'Dense charcoal natural granite with a tactile leathered matte finish.',
    applyPatch: { countertop: 'black-granite', flooring: 'granite' },
  },
  {
    id: 'taj-quartz',
    name: 'Taj Mahal Architectural Quartz',
    category: 'Quartz',
    finishType: 'Non-Porous Satin Matte',
    origin: 'Engineered Mineral Slab',
    applications: ['Kitchen Islands', 'Backsplashes', 'Vanities'],
    durability: 'Extreme · Zero porosity',
    maintenance: 'Daily wipe-down',
    swatchColor: '#ECE4D6',
    swatchSecondary: '#CEBFA8',
    pattern: 'stone',
    description: 'Warm sand movement with zero porosity for Indian culinary workflows.',
    applyPatch: { countertop: 'taj-quartz' },
  },
  {
    id: 'fluted-bronze-glass',
    name: 'Fluted Bronze Glass',
    category: 'Glass',
    finishType: 'Toughened 6mm Reeded Glass',
    origin: 'Architectural Safety Glazing',
    applications: ['Wardrobe Shutters', 'Crockery Units'],
    durability: 'High · Tempered safety glass',
    maintenance: 'Standard glass cleaner',
    swatchColor: '#7A6B5B',
    swatchSecondary: '#4E4337',
    pattern: 'glass',
    description: 'Vertical fluted ribs softly diffuse interior wardrobe lighting.',
    applyPatch: { wardrobeFinish: 'fluted-glass' },
  },
  {
    id: 'brushed-bronze',
    name: 'Brushed Bronze & Champagne Gold',
    category: 'Metal',
    finishType: 'PVD Satin Brushed Metal',
    origin: 'Architectural Hardware Grade',
    applications: ['Cabinet Handles', 'Pendant Lights', 'Inlays'],
    durability: 'Very High · Tarnish-resistant PVD',
    maintenance: 'Dry soft cloth',
    swatchColor: '#A47B49',
    swatchSecondary: '#C2A16B',
    pattern: 'metallic',
    description: 'Signature Geetha Ventures metallic accent bridging walnut and ivory stone.',
  },
  {
    id: 'belgian-boucle',
    name: 'Oatmeal Belgian Boucle',
    category: 'Fabric',
    finishType: 'Heavyweight Performance Weave',
    origin: '65,000 Martindale Rubs',
    applications: ['Modular Sofas', 'Upholstered Headboards'],
    durability: 'High · Stain-repellent',
    maintenance: 'Gentle vacuuming',
    swatchColor: '#EFE9DD',
    swatchSecondary: '#D6CCB9',
    pattern: 'fabric',
    description: 'Tactile curled yarn upholstery adding warmth to minimalist rooms.',
  },
  {
    id: 'porcelain-tiles',
    name: 'Large-Format Porcelain Slab',
    category: 'Tiles',
    finishType: 'Rectified Matte Stoneware',
    origin: '1200mm × 2400mm Architectural Tile',
    applications: ['Bathrooms', 'Living Floors', 'Wall Cladding'],
    durability: 'Very High · Zero water absorption',
    maintenance: 'Standard neutral cleaner',
    swatchColor: '#E8E3DA',
    swatchSecondary: '#D2CBC0',
    pattern: 'stone',
    description: 'Seamless large-format porcelain tiles with minimal grout lines.',
    applyPatch: { flooring: 'porcelain' },
  },
  {
    id: 'roman-travertine-floor',
    name: 'Vein-Cut Roman Travertine',
    category: 'Flooring',
    finishType: 'Pore-Filled Honed Stone',
    origin: 'Architectural Flooring Stone',
    applications: ['Living & Dining Flooring', 'Plinths'],
    durability: 'High · Honed slip-resistant finish',
    maintenance: 'pH-neutral stone cleaner',
    swatchColor: '#E5DDD0',
    swatchSecondary: '#C4B6A1',
    pattern: 'stone',
    description: 'Warm sand sedimentary stone that anchors the 3BHK dollhouse floor.',
    applyPatch: { flooring: 'travertine', countertop: 'travertine' },
  },
];

function SwatchTexture({ item }: { item: MaterialItem }) {
  if (item.pattern === 'wood') {
    return (
      <div
        className="h-full w-full"
        style={{
          background: `repeating-linear-gradient(92deg, ${item.swatchColor} 0px, ${item.swatchColor} 8px, ${item.swatchSecondary} 9px, ${item.swatchColor} 14px)`,
        }}
      />
    );
  }
  if (item.pattern === 'stone') {
    return (
      <div
        className="h-full w-full"
        style={{
          background: `linear-gradient(125deg, ${item.swatchColor} 15%, ${item.swatchSecondary} 38%, ${item.swatchColor} 58%, ${item.swatchSecondary} 78%, ${item.swatchColor} 95%)`,
        }}
      />
    );
  }
  if (item.pattern === 'glass') {
    return (
      <div
        className="h-full w-full"
        style={{
          background: `repeating-linear-gradient(90deg, ${item.swatchColor} 0px, ${item.swatchSecondary} 6px, ${item.swatchColor} 12px)`,
        }}
      />
    );
  }
  if (item.pattern === 'metallic') {
    return (
      <div
        className="h-full w-full"
        style={{
          background: `linear-gradient(135deg, ${item.swatchSecondary} 0%, ${item.swatchColor} 48%, #DFC394 70%, ${item.swatchSecondary} 100%)`,
        }}
      />
    );
  }
  if (item.pattern === 'fabric') {
    return (
      <div
        className="h-full w-full"
        style={{
          backgroundColor: item.swatchColor,
          backgroundImage: `radial-gradient(${item.swatchSecondary} 1px, transparent 1px)`,
          backgroundSize: '6px 6px',
        }}
      />
    );
  }
  return <div className="h-full w-full" style={{ backgroundColor: item.swatchColor }} />;
}

interface MaterialLibrarySectionProps {
  onApplyToDollhouse?: (patch: Partial<DollhouseConfig>) => void;
}

export function MaterialLibrarySection({ onApplyToDollhouse }: MaterialLibrarySectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedMaterial, setSelectedMaterial] = useState<(typeof MATERIALS)[number] | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? MATERIALS
      : MATERIALS.filter((m) => m.category === activeCategory);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
        ? [...prev, id]
        : prev
    );
  };

  const comparedMaterials = MATERIALS.filter((m) => compareIds.includes(m.id));

  return (
    <section id="materials" className="border-t border-[#25231F]/10 bg-[#EDE5D7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Interactive Material Library
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Curated Finishes, Stones &amp; Architectural Surfaces
            </h2>
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={() => setShowCompare(true)}
              className="inline-flex items-center gap-2 bg-[#25231F] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F0E6] cursor-pointer"
            >
              <Layers size={15} />
              Compare Selected ({compareIds.length}/3)
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {MATERIAL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#25231F] text-[#F5F0E6]'
                  : 'border border-[#25231F]/15 bg-[#F5F0E6]/65 text-[#25231F]/75 hover:border-[#25231F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Material Swatch Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((mat) => {
            const isCompared = compareIds.includes(mat.id);
            return (
              <div
                key={mat.id}
                className="group flex flex-col border border-[#25231F]/12 bg-[#F5F0E6] transition-colors hover:border-[#A47B49]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedMaterial(mat)}
                  className="relative h-40 w-full overflow-hidden text-left cursor-pointer"
                >
                  <SwatchTexture item={mat} />
                  <span className="absolute bottom-3 left-3 bg-[#F5F0E6]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#25231F]">
                    {mat.category}
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif-editorial text-2xl text-[#25231F]">{mat.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-[#A47B49]">
                      {mat.finishType}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#25231F]/10 pt-3">
                    {mat.applyPatch && onApplyToDollhouse ? (
                      <button
                        type="button"
                        onClick={() => {
                          onApplyToDollhouse(mat.applyPatch!);
                          document.querySelector('#dollhouse')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.13em] text-[#A47B49] hover:text-[#25231F] cursor-pointer"
                      >
                        <Sparkles size={11} />
                        Apply to 3D
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setSelectedMaterial(mat)}
                        className="text-[11px] font-medium uppercase tracking-[0.13em] text-[#25231F] hover:text-[#A47B49] cursor-pointer"
                      >
                        Inspect
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleCompare(mat.id)}
                      className={`inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] cursor-pointer ${
                        isCompared ? 'text-[#A47B49]' : 'text-[#8A8379] hover:text-[#25231F]'
                      }`}
                    >
                      {isCompared && <Check size={12} />}
                      {isCompared ? 'In Compare' : '+ Compare'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Material Detail Modal */}
      {selectedMaterial && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#25231F]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl border border-[#25231F]/15 bg-[#F5F0E6] shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="h-64 md:h-auto">
                <SwatchTexture item={selectedMaterial} />
              </div>
              <div className="p-7">
                <div className="flex items-start justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                    {selectedMaterial.category}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedMaterial(null)}
                    className="p-1 text-[#8A8379] hover:text-[#25231F] cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
                <h3 className="mt-1 font-serif-editorial text-3xl text-[#25231F]">
                  {selectedMaterial.name}
                </h3>
                <p className="mt-1 text-xs text-[#8A8379]">{selectedMaterial.finishType}</p>
                <p className="mt-4 text-xs leading-relaxed text-[#25231F]/80">
                  {selectedMaterial.description}
                </p>

                <div className="mt-5 space-y-2 border-t border-[#25231F]/10 pt-4 text-xs">
                  <div>
                    <strong className="text-[#25231F]">Applications: </strong>
                    <span className="text-[#8A8379]">{selectedMaterial.applications.join(', ')}</span>
                  </div>
                  <div>
                    <strong className="text-[#25231F]">Durability: </strong>
                    <span className="text-[#8A8379]">{selectedMaterial.durability}</span>
                  </div>
                </div>

                {selectedMaterial.applyPatch && onApplyToDollhouse && (
                  <button
                    type="button"
                    onClick={() => {
                      onApplyToDollhouse(selectedMaterial.applyPatch!);
                      setSelectedMaterial(null);
                      document.querySelector('#dollhouse')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="mt-5 w-full bg-[#A47B49] py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FFFFFF] cursor-pointer"
                  >
                    Apply to 3D Apartment
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Modal */}
      {showCompare && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#25231F]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-4xl border border-[#25231F]/15 bg-[#F5F0E6] p-7 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#25231F]/10 pb-4">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A47B49]">
                  Side-by-Side Specification
                </p>
                <h3 className="font-serif-editorial text-3xl text-[#25231F]">
                  Material Comparison
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCompare(false)}
                className="p-1 text-[#8A8379] hover:text-[#25231F] cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {comparedMaterials.map((mat) => (
                <div key={mat.id} className="border border-[#25231F]/12 bg-[#EDE5D7]/60 p-4">
                  <div className="h-28 w-full overflow-hidden">
                    <SwatchTexture item={mat} />
                  </div>
                  <h4 className="mt-3 font-serif-editorial text-xl text-[#25231F]">{mat.name}</h4>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#A47B49]">
                    {mat.finishType}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-[#25231F]/80">
                    <p><strong>Category:</strong> {mat.category}</p>
                    <p><strong>Durability:</strong> {mat.durability}</p>
                    <p><strong>Best For:</strong> {mat.applications.join(', ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
