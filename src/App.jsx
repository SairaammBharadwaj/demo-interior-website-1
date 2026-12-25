import { useCallback, useEffect, useState } from 'react';
import { LayoutGroup, MotionConfig } from 'framer-motion';
import { shouldSkipIntro, rememberIntro } from './utils/introSession';
import './brand.css';
import './studio.css';
import './refinements.css';
import BrandIntro from './components/common/BrandIntro';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import FeaturedProjects from './components/sections/FeaturedProjects';
import MediaPortfolio from './components/sections/MediaPortfolio';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import ErrorBoundary from './components/common/ErrorBoundary';
import StudioNotes from './components/sections/StudioNotes';
import ProjectGallery from './components/common/ProjectGallery';
import './portfolio.css';
import WorkProcess from './components/sections/WorkProcess';

export default function App() {
  const [gallery, setGallery] = useState(null);
  const openProject = (project, view) => setGallery({ project, view });
  const [introDone, setIntroDone] = useState(shouldSkipIntro);
  const [logoRevealed, setLogoRevealed] = useState(introDone);
  const revealLogo = useCallback(() => setLogoRevealed(true), []);
  const finishIntro = useCallback(() => { setLogoRevealed(true); setIntroDone(true); }, []);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => { if (preference.matches) finishIntro(); };
    preference.addEventListener('change', handleChange);
    return () => preference.removeEventListener('change', handleChange);
  }, [finishIntro]);

  useEffect(() => {
    if (introDone) {
      rememberIntro();
      // Wait for the intro and web fonts so the sections above the target have their final height.
      const section = window.location.hash.slice(1);
      if (section && document.getElementById(section)) {
        let cancelled = false;
        document.fonts.ready.then(() => {
          if (!cancelled && window.location.hash === '#' + section) {
            document.getElementById(section)?.scrollIntoView({ behavior: 'instant' });
          }
        });
        return () => { cancelled = true; };
      }
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Keep scrolling and navigation locked only while the opening is playing.
    document.documentElement.classList.add('intro-playing');
    return () => {
      document.body.style.overflow = previous;
      document.documentElement.classList.remove('intro-playing');
    };
  }, [introDone]);

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id="studio-opening">
        <div className="w-full min-h-screen text-primary overflow-x-hidden relative font-sans">
          {!introDone && (
            <ErrorBoundary onError={finishIntro}>
              <BrandIntro onReveal={revealLogo} onExited={finishIntro} />
            </ErrorBoundary>
          )}
          <ErrorBoundary><Navbar logoRevealed={logoRevealed} introDone={introDone} /></ErrorBoundary>
          <main inert={!introDone}>
            <ErrorBoundary><Hero ready={introDone} onOpen={openProject} /></ErrorBoundary>
            <ErrorBoundary><About /></ErrorBoundary>
            <ErrorBoundary><Services /></ErrorBoundary>
            <ErrorBoundary><FeaturedProjects onOpen={openProject} /></ErrorBoundary>
            <ErrorBoundary><MediaPortfolio onOpen={openProject} /></ErrorBoundary>
            <ErrorBoundary><WhyChooseUs /></ErrorBoundary>
            <ErrorBoundary><StudioNotes onOpen={openProject} /></ErrorBoundary>
            <ErrorBoundary><WorkProcess /></ErrorBoundary>
            <ErrorBoundary><Contact /></ErrorBoundary>
          </main>
          <div inert={!introDone}><ErrorBoundary><Footer /></ErrorBoundary></div>
          {gallery && (
            <ErrorBoundary onError={() => setGallery(null)}>
              <ProjectGallery {...gallery} onClose={() => setGallery(null)} />
            </ErrorBoundary>
          )}
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
