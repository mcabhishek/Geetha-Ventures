import { Link } from 'react-router-dom';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#25231F]/15 bg-[#25231F] py-16 text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <BrandLogo size={42} light />
              <div>
                <p className="font-serif-editorial text-2xl font-normal tracking-wide">
                  GEETHA VENTURES
                </p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#C2A16B]">
                  Spaces That Inspire You
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-[#EDE5D7]/75">
              Interior Design &amp; Construction
              <br />
              Hassan, Karnataka, India.
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C2A16B]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDE5D7]/80">
              <li><a href="#" className="hover:text-white">Home</a></li>
              <li><a href="#about" className="hover:text-white">About Us</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#projects" className="hover:text-white">Projects</a></li>
              <li><a href="#dollhouse" className="hover:text-white">3D Experience</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C2A16B]">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EDE5D7]/80">
              <li><a href="#services" className="hover:text-white">Turnkey Projects</a></li>
              <li><a href="#services" className="hover:text-white">Luxury Interior</a></li>
              <li><a href="#services" className="hover:text-white">Architectural Planning</a></li>
              <li><a href="#services" className="hover:text-white">Design &amp; Consultation</a></li>
              <li><a href="#services" className="hover:text-white">Estimation &amp; Costing</a></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#C2A16B]">
              Contact
            </p>
            <div className="mt-4 space-y-2.5 text-xs text-[#EDE5D7]/80">
              <p>
                <a href="tel:+918217584642" className="hover:text-white">
                  82175 84642
                </a>
              </p>
              <p>
                <a href="mailto:geethaventures11@gmail.com" className="hover:text-white">
                  geethaventures11@gmail.com
                </a>
              </p>
              <p>
                <a
                  href="https://www.instagram.com/geetha_ventures/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white"
                >
                  Instagram: @geetha_ventures
                </a>
              </p>
              <p className="pt-2">
                <Link to="/admin" className="text-[#C2A16B] hover:underline">
                  Studio Admin →
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-[11px] text-[#EDE5D7]/55 sm:flex-row sm:items-center">
          <p>© 2026 Geetha Ventures. All Rights Reserved.</p>
          <p>Er. Harshith Kumar · B.Tech in Civil Engineering · Hassan, Karnataka</p>
        </div>
      </div>
    </footer>
  );
}
