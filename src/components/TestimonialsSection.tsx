import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import type { Testimonial } from '../types';

export function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);

  useEffect(() => {
    fetch('/api/testimonials')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTestimonials(data);
      })
      .catch(() => {});
  }, []);

  return (
    <section className="border-t border-[#181715]/10 bg-[#F6F3EC] py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9C7A54]">
              Client Perspectives
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#181715] sm:text-5xl">
              Verified Homeowner Stories
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#4A4742]">
            We publish only verified feedback submitted by homeowners and commercial clients upon project handover.
          </p>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <article
                key={t.id}
                className="flex flex-col justify-between border border-[#181715]/12 bg-[#EFEAE0]/60 p-7"
              >
                <div>
                  <Quote size={20} className="text-[#9C7A54]" />
                  <p className="mt-4 font-serif-editorial text-xl leading-relaxed text-[#181715]">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-4 border-t border-[#181715]/10 pt-4">
                  {t.project_image && (
                    <img
                      src={t.project_image}
                      alt={t.category}
                      className="h-12 w-12 object-cover"
                    />
                  )}
                  <div>
                    <p className="text-xs font-medium text-[#181715]">{t.client_name}</p>
                    <p className="text-[11px] text-[#4A4742]">
                      {t.category} · {t.location}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 border border-[#181715]/12 bg-[#EFEAE0]/50 p-10 text-center">
            <Quote size={24} className="mx-auto text-[#9C7A54]" />
            <h3 className="mt-4 font-serif-editorial text-2xl text-[#181715]">
              Client Reviews Published Exclusively After Project Handover
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#4A4742]">
              No synthetic or placeholder testimonials are displayed here. Verified homeowner feedback and handover photographs can be published directly through the Studio Admin dashboard.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
