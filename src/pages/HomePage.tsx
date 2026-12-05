import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { DEFAULT_DOLLHOUSE_CONFIG, DollhouseSection } from '../components/DollhouseSection';
import { KitchenExperienceSection } from '../components/KitchenExperienceSection';
import { ServicesSection } from '../components/ServicesSection';
import { PortfolioSection } from '../components/PortfolioSection';
import { BeforeAfterSection } from '../components/BeforeAfterSection';
import { DesignInspirationSection } from '../components/DesignInspirationSection';
import { MaterialLibrarySection } from '../components/MaterialLibrarySection';
import { DesignProcessSection } from '../components/DesignProcessSection';
import { ConfiguratorSection } from '../components/ConfiguratorSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { AboutSection } from '../components/AboutSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import type { DollhouseConfig } from '../types';

export function HomePage() {
  const [preselectedService, setPreselectedService] = useState<string | null>(null);
  const [preselectedStyle, setPreselectedStyle] = useState<string | null>(null);
  const [dollhouseConfig, setDollhouseConfig] = useState<DollhouseConfig>(() => {
    try {
      const saved = sessionStorage.getItem('gv_dollhouse_config');
      return saved ? { ...DEFAULT_DOLLHOUSE_CONFIG, ...JSON.parse(saved) } : DEFAULT_DOLLHOUSE_CONFIG;
    } catch {
      return DEFAULT_DOLLHOUSE_CONFIG;
    }
  });

  const handleUpdateDollhouse = (next: DollhouseConfig) => {
    setDollhouseConfig(next);
    try {
      sessionStorage.setItem('gv_dollhouse_config', JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const jumpToConfigurator = (service?: string, style?: string) => {
    if (service) setPreselectedService(service);
    if (style) setPreselectedStyle(style);
    document.querySelector('#configurator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] text-[#25231F]">
      <Navbar />
      <main>
        <HeroSection />
        <DollhouseSection
          config={dollhouseConfig}
          onChangeConfig={handleUpdateDollhouse}
        />
        <KitchenExperienceSection onPlanKitchen={() => jumpToConfigurator('Luxury Interior')} />
        <ServicesSection onEnquireService={(title) => jumpToConfigurator(title)} />
        <PortfolioSection />
        <BeforeAfterSection />
        <DesignInspirationSection
          onSelectStyle={(st) => jumpToConfigurator(undefined, st)}
        />
        <MaterialLibrarySection
          onApplyToDollhouse={(patch) =>
            handleUpdateDollhouse({ ...dollhouseConfig, ...patch })
          }
        />
        <DesignProcessSection />
        <ConfiguratorSection
          preselectedService={preselectedService}
          preselectedStyle={preselectedStyle}
        />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
