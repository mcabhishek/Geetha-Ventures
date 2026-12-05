import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Initial Consultation',
    description: 'Understand your vision, lifestyle needs, functional priorities, and project scope.',
    illustration: 'M8 28 L24 12 L40 28 M14 28 V42 H34 V28',
  },
  {
    step: '02',
    title: 'Site Visit & Measurement',
    description: 'Accurate on-site civil measurements, structural checks, and daylight/plumbing assessment.',
    illustration: 'M10 38 L38 10 M14 14 H24 V24',
  },
  {
    step: '03',
    title: 'Architectural Planning',
    description: 'Optimized 2D floor plans, elevations, electrical/plumbing layouts, and circulation flow.',
    illustration: 'M8 10 H40 V38 H8 Z M22 10 V26 M8 24 H22 M30 24 H40',
  },
  {
    step: '04',
    title: 'Design & 3D Visualization',
    description: 'Photorealistic 3D renders and interactive walkthroughs before any site execution begins.',
    illustration: 'M24 8 L40 17 V33 L24 42 L8 33 V17 Z M24 8 V25 M40 17 L24 25 L8 17',
  },
  {
    step: '05',
    title: 'Material Selection',
    description: 'Curate natural woods, laminates, stone countertops, hardware, lighting, and upholstery.',
    illustration: 'M10 14 H30 V34 H10 Z M18 18 H38 V38 H18 Z',
  },
  {
    step: '06',
    title: 'Estimation & Costing',
    description: 'Transparent civil-engineering quantity calculations, itemized BOQ, and budget planning.',
    illustration: 'M12 10 H36 V38 H12 Z M18 18 H30 M18 24 H30 M18 30 H25',
  },
  {
    step: '07',
    title: 'Project Execution',
    description: 'Supervised civil work, precision modular fabrication, and clean on-site installation.',
    illustration: 'M10 34 H38 M14 34 V18 H26 V34 M26 24 H34 V34',
  },
  {
    step: '08',
    title: 'Final Handover',
    description: 'Thorough quality inspection, finishing touch-ups, and white-glove key handover.',
    illustration: 'M10 24 L20 34 L38 14',
  },
];

export function DesignProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={containerRef}
      className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
            Our Working Process
          </p>
          <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
            Eight Disciplined Stages from Vision to Handover.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STAGES.map((item) => (
            <div
              key={item.step}
              className="process-card flex flex-col justify-between border border-[#25231F]/12 bg-[#EDE5D7]/55 p-7 transition-colors hover:border-[#A47B49]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-serif-editorial text-3xl text-[#A47B49]">
                    {item.step}
                  </span>
                  <svg
                    viewBox="0 0 48 48"
                    className="h-10 w-10 stroke-[#25231F]/70"
                    fill="none"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={item.illustration} />
                  </svg>
                </div>
                <h3 className="mt-6 font-serif-editorial text-2xl font-medium text-[#25231F]">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-[#25231F]/75">
                  {item.description}
                </p>
              </div>
              <div className="mt-6 h-[1px] w-10 bg-[#A47B49]/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
