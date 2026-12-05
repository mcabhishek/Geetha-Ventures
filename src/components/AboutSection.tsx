import { BrandLogo } from './BrandLogo';

const OFFICIAL_DISCIPLINES = [
  '01. Turnkey Projects',
  '02. Luxury Interior',
  '03. Architectural Planning',
  '04. Design & Consultation',
  '05. Estimation & Costing',
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-[#25231F]/10 bg-[#EDE5D7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              About Geetha Ventures
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Spaces Designed Around You
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#25231F]/85">
              Geetha Ventures is an interior design and construction firm based in Hassan, Karnataka. We bring together architectural planning, interior design and project execution to help transform spaces into thoughtfully designed environments.
            </p>

            {/* Representative Card */}
            <div className="mt-8 border border-[#25231F]/15 bg-[#F5F0E6] p-6">
              <div className="flex items-center gap-4">
                <BrandLogo size={52} />
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                    Representative · Geetha Ventures
                  </p>
                  <h3 className="mt-0.5 font-serif-editorial text-2xl text-[#25231F]">
                    Er. Harshith Kumar
                  </h3>
                  <p className="text-xs text-[#8A8379]">
                    B.Tech in Civil Engineering · Hassan, Karnataka, India
                  </p>
                </div>
              </div>
            </div>

            {/* Five Official Service Areas */}
            <div className="mt-8">
              <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8A8379]">
                Core Practice Areas
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {OFFICIAL_DISCIPLINES.map((item) => (
                  <div
                    key={item}
                    className="border-l-2 border-[#A47B49] bg-[#F5F0E6]/65 px-3.5 py-2.5 text-xs font-medium text-[#25231F]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#25231F]/12 bg-[#E5DDD0]">
              <img
                src="/images/studio-about.svg"
                alt="Geetha Ventures architectural material board and planning studio"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[#8A8379]">
              Civil Engineering Precision · Architectural Interior Curation · Hassan, Karnataka
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
