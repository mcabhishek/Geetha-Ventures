import { useEffect, useState } from 'react';
import { ArrowRight, Compass, Home, Layers, Calculator, X } from 'lucide-react';
import type { ServiceItem } from '../types';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

function ServiceLineIcon({ slug }: { slug: string }) {
  const cls = 'h-7 w-7 stroke-[1.35] text-[#A47B49]';
  switch (slug) {
    case 'turnkey-projects':
      return <Home className={cls} />;
    case 'luxury-interior':
      return <Layers className={cls} />;
    case 'architectural-planning':
      return <Compass className={cls} />;
    case 'estimation-costing':
      return <Calculator className={cls} />;
    default:
      return (
        <svg viewBox="0 0 24 24" className={cls} fill="none" stroke="currentColor">
          <path d="M3 20h18M5 20V8l7-4 7 4v12M9 20v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setServices(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="services" className="border-t border-[#25231F]/10 bg-[#EDE5D7] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Official Services — We Execute
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Five Disciplines Under One Architectural Roof
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#25231F]/75">
            From civil engineering estimation and architectural floor planning to bespoke luxury interiors and turnkey execution in Hassan and across Karnataka.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => (
            <div
              key={service.id}
              className="group flex flex-col justify-between border border-[#25231F]/12 bg-[#F5F0E6] transition-colors hover:border-[#A47B49]"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#E5DDD0]">
                  <img
                    src={service.image}
                    alt={`${service.title} — Geetha Ventures Hassan`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#A47B49]">
                      {service.tagline}
                    </p>
                    <ServiceLineIcon slug={service.slug} />
                  </div>
                  <h3 className="mt-2 font-serif-editorial text-2xl text-[#25231F]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#25231F]/75">
                    {service.description}
                  </p>
                  {service.highlights.length > 0 && (
                    <ul className="mt-4 space-y-1 border-t border-[#25231F]/10 pt-3 text-[11px] text-[#8A8379]">
                      {service.highlights.map((h) => (
                        <li key={h}>· {h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex w-full items-center justify-between border-t border-[#25231F]/10 pt-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#25231F] transition-colors group-hover:text-[#A47B49] cursor-pointer"
                >
                  <span>Explore Service</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#25231F]/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-2xl border border-[#25231F]/15 bg-[#F5F0E6] shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="h-64 w-full object-cover md:h-full"
              />
              <div className="p-7">
                <div className="flex items-start justify-between">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#A47B49]">
                    {activeService.tagline}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="p-1 text-[#8A8379] hover:text-[#25231F] cursor-pointer"
                  >
                    <X size={18} />
                  </button>
                </div>
                <h3 className="mt-2 font-serif-editorial text-3xl text-[#25231F]">
                  {activeService.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#25231F]/80">
                  {activeService.description}
                </p>
                <div className="mt-5 border-t border-[#25231F]/10 pt-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#8A8379]">
                    Scope Deliverables
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#25231F]">
                    {activeService.highlights.map((h) => (
                      <li key={h}>· {h}</li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const title = activeService.title;
                    setActiveService(null);
                    onEnquireService(title);
                  }}
                  className="mt-6 w-full bg-[#25231F] py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6] hover:bg-[#A47B49] cursor-pointer"
                >
                  Request {activeService.title}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
