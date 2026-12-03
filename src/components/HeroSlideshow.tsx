import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bus,
  Car,
  ChevronLeft,
  ChevronRight,
  Pause,
  Plane,
  Play,
  Sparkles,
  Users,
} from 'lucide-react';
import { BANNERS, TRANSLATIONS } from '../data/siteData';
import type { Lang, PageSlug } from '../types/site';
import { ResilientImage } from './ResilientImage';

interface HeroSlideshowProps {
  lang: Lang;
  onNavigate: (slug: PageSlug) => void;
  onOpenConsult: (defaultService?: string) => void;
}

export function HeroSlideshow({ lang, onNavigate, onOpenConsult }: HeroSlideshowProps) {
  const t = TRANSLATIONS[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = BANNERS[activeIndex];

  const quickCategories: {
    titleVi: string;
    titleEn: string;
    descVi: string;
    descEn: string;
    slug: PageSlug;
    icon: typeof Car;
    accent: string;
  }[] = [
    {
      titleVi: 'Xe điện tham quan',
      titleEn: 'Electric Sightseeing',
      descVi: 'Xe điện cổ điển đỏ & trắng',
      descEn: 'Red & white classic models',
      slug: '/xe-dien-vung-tau/',
      icon: Sparkles,
      accent: 'text-[#059669] bg-emerald-50',
    },
    {
      titleVi: 'Xe du lịch 4 chỗ',
      titleEn: '4-Seat Travel Car',
      descVi: 'Riêng tư, đón trả tận nơi',
      descEn: 'Private door-to-door rides',
      slug: '/xe-du-lich/4-cho/',
      icon: Car,
      accent: 'text-[#0284C7] bg-sky-50',
    },
    {
      titleVi: 'Xe du lịch 7 chỗ',
      titleEn: '7-Seat Family Car',
      descVi: 'Thoải mái cho gia đình',
      descEn: 'Spacious family comfort',
      slug: '/xe-du-lich/7-cho/',
      icon: Users,
      accent: 'text-[#0284C7] bg-sky-50',
    },
    {
      titleVi: 'Xe du lịch 16 chỗ',
      titleEn: '16-Seat Tourist Van',
      descVi: 'Đoàn vừa & nhóm bạn',
      descEn: 'Mid-size tour groups',
      slug: '/xe-du-lich/16-cho/',
      icon: Bus,
      accent: 'text-[#062443] bg-slate-100',
    },
    {
      titleVi: 'Xe du lịch 29 chỗ',
      titleEn: '29-Seat Coach',
      descVi: 'Hội nghị, sự kiện, công ty',
      descEn: 'Corporate & events',
      slug: '/xe-du-lich/29-cho/',
      icon: Bus,
      accent: 'text-[#062443] bg-slate-100',
    },
    {
      titleVi: 'Đưa đón sân bay',
      titleEn: 'Airport Transfer',
      descVi: 'Vũng Tàu ⇄ Tân Sơn Nhất',
      descEn: 'Vung Tau ⇄ SGN Airport',
      slug: '/tuyen-duong/vung-tau-di-san-bay-tan-son-nhat',
      icon: Plane,
      accent: 'text-[#DC2626] bg-red-50',
    },
  ];

  return (
    <section aria-label="Hero Slideshow & Service Categories" className="relative bg-white">
      {/* SECTION 03: FULL WIDTH HERO BANNER SLIDESHOW */}
      <div className="relative w-full h-[520px] md:h-[600px] xl:h-[660px] overflow-hidden bg-[#062443]">
        <ResilientImage
          src={currentSlide.image}
          alt={lang === 'vi' ? currentSlide.imageAltVi : currentSlide.imageAltEn}
          className="w-full h-full"
          fallbackTitle={lang === 'vi' ? currentSlide.titleVi : currentSlide.titleEn}
        />

        {/* Measured Coastal Scrim for WCAG AA Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#062443]/90 via-[#062443]/60 to-[#062443]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#062443]/75 via-transparent to-transparent" />

        {/* Subtle Wave SVG Divider at bottom edge */}
        <div className="pointer-events-none absolute -bottom-1 left-0 right-0 overflow-hidden leading-none opacity-25">
          <svg
            viewBox="0 0 1440 70"
            className="w-[110%] h-12 animate-wave-slow fill-white"
            preserveAspectRatio="none"
          >
            <path d="M0,32 C240,68 480,0 720,32 C960,64 1200,10 1440,38 L1440,70 L0,70 Z" />
          </svg>
        </div>

        {/* Hero Copy Container */}
        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-4 lg:px-8 flex items-center">
          <div className="max-w-3xl text-white pb-10">
            <p className="text-xs sm:text-sm font-semibold text-[#06B6D4] tracking-wide mb-3">
              {lang === 'vi'
                ? 'Vũng Tàu Coastal Travel · Dịch vụ xe điện & xe du lịch 4–29 chỗ'
                : 'Vung Tau Coastal Travel · Electric Sightseeing & 4–29 Seat Fleet'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
              {lang === 'vi' ? currentSlide.titleVi : currentSlide.titleEn}
            </h1>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-sky-100 leading-relaxed max-w-2xl">
              {lang === 'vi' ? currentSlide.subtitleVi : currentSlide.subtitleEn}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenConsult(currentSlide.primaryServiceGroup)}
                className="px-6 py-3.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-sm font-bold shadow-md transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.ctaBookNow}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/bang-gia/')}
                className="px-5 py-3.5 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.ctaViewPricing}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/lien-he/')}
                className="px-5 py-3.5 rounded-lg text-sky-100 hover:text-white underline underline-offset-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.ctaConsult}
              </button>
            </div>

            <p className="mt-4 text-[11px] text-sky-200/80">
              {lang === 'vi'
                ? `Ảnh minh họa giao diện demo (Vị trí thay thế: ${currentSlide.expectedRealFile})`
                : `Illustrative demo banner (${currentSlide.expectedRealFile})`}
            </p>
          </div>
        </div>

        {/* Slideshow Controls */}
        <div className="absolute bottom-14 right-4 lg:right-8 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)
            }
            aria-label="Previous slide"
            className="w-9 h-9 rounded-lg bg-[#062443]/75 hover:bg-[#062443] text-white border border-white/20 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused(!isPaused)}
            aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
            className="w-9 h-9 rounded-lg bg-[#062443]/75 hover:bg-[#062443] text-white border border-white/20 flex items-center justify-center cursor-pointer"
          >
            {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setActiveIndex((prev) => (prev + 1) % BANNERS.length)}
            aria-label="Next slide"
            className="w-9 h-9 rounded-lg bg-[#062443]/75 hover:bg-[#062443] text-white border border-white/20 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Dots */}
        <div className="absolute bottom-14 left-4 lg:left-8 z-20 flex items-center gap-2">
          {BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-7 bg-[#FBBF24]' : 'w-2 bg-white/50 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* SECTION 04: 6-GROUP SERVICE NAVIGATION STRIP (No search bar, no filters) */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-4 lg:px-8 -mt-8 pb-8">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
          aria-label={t.serviceStripLabel}
        >
          {quickCategories.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.slug}
                type="button"
                onClick={() => onNavigate(item.slug)}
                className="group text-left rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] shadow-md hover:shadow-lg p-4 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-slate-400 group-hover:text-[#0284C7] group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-sm font-bold text-[#062443] group-hover:text-[#0284C7] transition-colors">
                    {lang === 'vi' ? item.titleVi : item.titleEn}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {lang === 'vi' ? item.descVi : item.descEn}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
