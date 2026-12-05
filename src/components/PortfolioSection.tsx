import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, Maximize2 } from 'lucide-react';
import type { Project } from '../types';

const CATEGORIES = [
  'All',
  'Luxury Villas',
  'Residential Interiors',
  'Modular Kitchens',
  'Living Rooms',
  'Bedrooms',
  'Wardrobes',
  'Commercial Interiors',
  'Architectural Projects',
  'Construction Projects',
];

export function PortfolioSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProjects(data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="border-t border-[#25231F]/10 bg-[#F5F0E6] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#A47B49]">
              Portfolio &amp; Architectural Concepts
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#25231F] sm:text-5xl">
              Our Projects &amp; Design Visualizations
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#8A8379]">
            Sample concept visualizations demonstrating Geetha Ventures’ material standards and spatial planning. Completed client photographs added via Studio Admin are displayed as verified site builds.
          </p>
        </div>

        {/* Category Filters */}
        <div className="mt-10 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.13em] transition-all cursor-pointer ${
                  active
                    ? 'bg-[#25231F] text-[#F5F0E6]'
                    : 'border border-[#25231F]/15 text-[#25231F]/75 hover:border-[#25231F] hover:text-[#25231F]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        {loading ? (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-96 animate-pulse bg-[#EDE5D7]" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 border border-[#25231F]/12 bg-[#EDE5D7]/60 p-10 text-center">
            <p className="font-serif-editorial text-2xl text-[#25231F]">
              No projects published under “{activeCategory}” yet.
            </p>
            <p className="mt-2 text-xs text-[#8A8379]">
              New completed builds and concept studies can be published directly from the Studio Admin dashboard.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col border border-[#25231F]/10 bg-[#EDE5D7]/45 transition-colors hover:border-[#A47B49]"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative aspect-[4/3] overflow-hidden bg-[#E5DDD0]"
                >
                  <img
                    src={project.cover_image}
                    alt={`${project.title} — ${project.category}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-[#F5F0E6]/92 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.15em] text-[#25231F] backdrop-blur-sm">
                    {project.category}
                  </span>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#8A8379]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} className="text-[#A47B49]" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Maximize2 size={12} className="text-[#A47B49]" />
                        {project.area_sqft.toLocaleString()} sq ft
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif-editorial text-2xl font-medium text-[#25231F]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#A47B49]">
                      {project.style}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#25231F]/75">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#25231F]/10 pt-4">
                    <span className="text-[10px] uppercase tracking-[0.15em] text-[#8A8379]">
                      Before &amp; After · Gallery
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[#25231F] transition-colors group-hover:text-[#A47B49]"
                    >
                      View Project
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
