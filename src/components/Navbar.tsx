import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: '3D Experience', href: '#dollhouse', highlight: true },
  { label: 'Materials', href: '#materials' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleAnchor = (href: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
      return;
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#25231F]/10 bg-[#F5F0E6]/90 backdrop-blur-md py-3'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link to="/" className="flex items-center gap-3 group">
          <BrandLogo size={38} />
          <div>
            <span className="block font-serif-editorial text-xl font-medium tracking-wide text-[#25231F]">
              GEETHA VENTURES
            </span>
            <span className="hidden text-[9px] uppercase tracking-[0.24em] text-[#A47B49] sm:block">
              Interior Design &amp; Construction
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() =>
                item.href === '#top'
                  ? window.scrollTo({ top: 0, behavior: 'smooth' })
                  : handleAnchor(item.href)
              }
              className={`text-[11px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                item.highlight
                  ? 'border-b border-[#A47B49] pb-0.5 text-[#A47B49] hover:text-[#25231F]'
                  : 'text-[#25231F]/80 hover:text-[#A47B49]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/admin"
            className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#8A8379] hover:text-[#25231F]"
          >
            Admin
          </Link>
          <button
            type="button"
            onClick={() => handleAnchor('#configurator')}
            className="border border-[#25231F] bg-[#25231F] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#F5F0E6] transition-all hover:bg-[#A47B49] hover:border-[#A47B49] cursor-pointer"
          >
            Book a Consultation
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="p-2 text-[#25231F] lg:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#25231F]/10 bg-[#F5F0E6] px-6 py-6 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleAnchor(item.href)}
                className="text-left text-xs font-medium uppercase tracking-[0.16em] text-[#25231F]"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="text-xs font-medium uppercase tracking-[0.16em] text-[#8A8379]"
            >
              Admin Dashboard
            </Link>
            <button
              type="button"
              onClick={() => handleAnchor('#configurator')}
              className="mt-2 bg-[#25231F] px-5 py-3 text-center text-xs font-medium uppercase tracking-[0.16em] text-[#F5F0E6]"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
