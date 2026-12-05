import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin, Maximize2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { BeforeAfterSlider } from '../components/BeforeAfterSection';
import type { Project } from '../types';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch(`/api/projects/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setProject(data))
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F6F3EC] pt-32 text-center text-xs uppercase tracking-[0.2em] text-[#4A4742]">
        Loading Architectural Case Study...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#F6F3EC] pt-32 text-center">
        <h1 className="font-serif-editorial text-4xl text-[#181715]">Project Not Found</h1>
        <Link
          to="/"
          className="mt-6 inline-block border border-[#181715] px-6 py-2.5 text-xs uppercase tracking-[0.15em]"
        >
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F3EC] text-[#181715]">
      <Navbar />

      <main className="pt-28 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-[#4A4742] hover:text-[#181715]"
          >
            <ArrowLeft size={14} />
            Back to Portfolio
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#9C7A54]">
                {project.category}
              </p>
              <h1 className="mt-3 font-serif-editorial text-4xl font-normal tracking-tight text-[#181715] sm:text-6xl">
                {project.title}
              </h1>
            </div>
            <div className="flex flex-wrap gap-6 border-t border-[#181715]/15 pt-4 text-xs lg:col-span-4 lg:border-t-0 lg:pt-0">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#4A4742]">
                  Location
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-medium">
                  <MapPin size={13} className="text-[#9C7A54]" />
                  {project.location}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#4A4742]">
                  Carpet Area
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-medium">
                  <Maximize2 size={13} className="text-[#9C7A54]" />
                  {project.area_sqft.toLocaleString()} sq ft
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-[0.16em] text-[#4A4742]">
                  Style
                </span>
                <span className="mt-1 block font-medium">{project.style}</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="mt-10 overflow-hidden border border-[#181715]/12 bg-[#E5DDD0]">
            <img
              src={project.cover_image}
              alt={project.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Story & Material Palette */}
          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9C7A54]">
                Architectural Narrative
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#181715]">
                {project.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4742]">
                {project.full_story}
              </p>
            </div>

            <div className="border border-[#181715]/12 bg-[#EFEAE0] p-7 lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#9C7A54]">
                Specified Material Palette
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#181715]">
                {project.materials_used.map((m) => (
                  <li key={m} className="border-b border-[#181715]/10 pb-2">
                    {m}
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  navigate('/');
                  setTimeout(() => {
                    document.querySelector('#configurator')?.scrollIntoView({ behavior: 'smooth' });
                  }, 150);
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 bg-[#181715] py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F6F3EC] hover:bg-[#5C4033] cursor-pointer"
              >
                Design a Similar Space
                <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* Before & After Comparison */}
          {project.before_image && project.after_image && (
            <div className="mt-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9C7A54]">
                Site Transformation
              </p>
              <h2 className="mt-2 font-serif-editorial text-3xl text-[#181715]">
                Before & After Comparison
              </h2>
              <div className="mt-6">
                <BeforeAfterSlider
                  beforeImage={project.before_image}
                  afterImage={project.after_image}
                />
              </div>
            </div>
          )}

          {/* Immersive Gallery */}
          {project.gallery_images.length > 0 && (
            <div className="mt-20">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#9C7A54]">
                Project Gallery
              </p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                {project.gallery_images.map((img, i) => (
                  <div key={i} className="overflow-hidden border border-[#181715]/12 bg-[#E5DDD0]">
                    <img
                      src={img}
                      alt={`${project.title} view ${i + 1}`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
