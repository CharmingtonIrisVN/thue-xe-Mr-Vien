import { useEffect, useState } from 'react';
import { CmsDemoPage } from './components/CmsDemoPage';
import { Footer } from './components/Footer';
import { HeaderNav } from './components/HeaderNav';
import { HeroSlideshow } from './components/HeroSlideshow';
import { HomeSections } from './components/HomeSections';
import { InnerPages } from './components/InnerPages';
import { ConsultationModal, GalleryLightbox, VideoModal } from './components/Modals';
import { GALLERY_ITEMS } from './data/siteData';
import type { Lang, PageSlug, VideoItem } from './types/site';

export default function App() {
  const [lang, setLang] = useState<Lang>('vi');
  const [route, setRoute] = useState<PageSlug>(() => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && hash.startsWith('/')) {
      return hash as PageSlug;
    }
    return '/';
  });
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [consultDefaultService, setConsultDefaultService] = useState<string | undefined>(undefined);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      setRoute((hash && hash.startsWith('/') ? hash : '/') as PageSlug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavigate = (slug: PageSlug) => {
    setRoute(slug);
    if (slug === '/') {
      window.history.replaceState(null, '', '#/');
    } else {
      window.location.hash = slug;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsult = (defaultService?: string) => {
    setConsultDefaultService(defaultService);
    setConsultModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <HeaderNav
        lang={lang}
        onToggleLang={setLang}
        currentRoute={route}
        onNavigate={handleNavigate}
        onOpenConsult={handleOpenConsult}
        scrollProgress={scrollProgress}
      />

      <main className="flex-1">
        {route === '/' ? (
          <div className="animate-section-enter">
            <HeroSlideshow
              lang={lang}
              onNavigate={handleNavigate}
              onOpenConsult={handleOpenConsult}
            />
            <HomeSections
              lang={lang}
              onNavigate={handleNavigate}
              onOpenConsult={handleOpenConsult}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
              onOpenVideo={(vid) => setActiveVideo(vid)}
            />
          </div>
        ) : route === '/admin/' ? (
          <div className="animate-section-enter">
            <CmsDemoPage onNavigate={handleNavigate} />
          </div>
        ) : (
          <div className="animate-section-enter">
            <InnerPages
              route={route}
              lang={lang}
              onNavigate={handleNavigate}
              onOpenConsult={handleOpenConsult}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
              onOpenVideo={(vid) => setActiveVideo(vid)}
            />
          </div>
        )}
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} onOpenConsult={handleOpenConsult} />

      <ConsultationModal
        open={consultModalOpen}
        onClose={() => setConsultModalOpen(false)}
        lang={lang}
        defaultService={consultDefaultService}
        onNavigate={handleNavigate}
      />

      <GalleryLightbox
        items={GALLERY_ITEMS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(next) => setLightboxIndex(next)}
      />

      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  );
}
