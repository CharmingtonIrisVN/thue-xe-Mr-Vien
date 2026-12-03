import { useState } from 'react';
import {
  ChevronDown,
  Globe,
  Menu,
  MessageCircle,
  PhoneCall,
  X,
} from 'lucide-react';
import { COMPANY_SETTINGS, TRANSLATIONS } from '../data/siteData';
import type { Lang, PageSlug } from '../types/site';

interface HeaderNavProps {
  lang: Lang;
  onToggleLang: (next: Lang) => void;
  currentRoute: PageSlug;
  onNavigate: (slug: PageSlug) => void;
  onOpenConsult: (defaultService?: string) => void;
  scrollProgress: number;
}

export function HeaderNav({
  lang,
  onToggleLang,
  currentRoute,
  onNavigate,
  onOpenConsult,
  scrollProgress,
}: HeaderNavProps) {
  const t = TRANSLATIONS[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMega, setOpenMega] = useState<string | null>(null);

  const navigateAndClose = (slug: PageSlug) => {
    onNavigate(slug);
    setOpenMega(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm">
      {/* Scroll progress indicator */}
      <div className="h-[3px] w-full bg-slate-100">
        <div
          className="h-full bg-gradient-to-r from-[#06B6D4] via-[#0284C7] to-[#DC2626] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* SECTION 01: TOP BAR */}
      <div className="bg-[#062443] text-white text-xs">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={COMPANY_SETTINGS.hotlineHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
              <span className="tabular-nums">Hotline: {COMPANY_SETTINGS.hotlineDisplay}</span>
            </a>
            <span className="hidden sm:inline text-slate-400" aria-hidden="true">
              ·
            </span>
            <a
              href={COMPANY_SETTINGS.zaloHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sky-100 hover:text-[#06B6D4] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#06B6D4]" aria-hidden="true" />
              <span>Zalo tư vấn</span>
            </a>
            <span className="hidden lg:inline text-slate-400" aria-hidden="true">
              ·
            </span>
            <span className="hidden lg:inline text-sky-100/90">
              {lang === 'vi' ? COMPANY_SETTINGS.serviceAreaVi : COMPANY_SETTINGS.serviceAreaEn}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3 text-sky-100/90">
              <button
                type="button"
                onClick={() => navigateAndClose('/admin/')}
                className="hover:text-[#06B6D4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {lang === 'vi' ? 'Quản trị CMS (Demo)' : 'CMS Demo'}
              </button>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <button
                type="button"
                onClick={() => navigateAndClose('/sitemap/')}
                className="hover:text-[#06B6D4] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Sitemap
              </button>
            </div>

            <div
              className="inline-flex items-center gap-1 bg-[#03172d] rounded-md p-0.5 border border-white/15"
              role="group"
              aria-label="Language switcher"
            >
              <Globe className="w-3.5 h-3.5 text-[#06B6D4] ml-1.5 mr-0.5" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onToggleLang('vi')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  lang === 'vi' ? 'bg-[#0284C7] text-white' : 'text-sky-200 hover:text-white'
                }`}
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-[#0284C7] text-white' : 'text-sky-200 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 02: MAIN HEADER + MEGA MENU */}
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 h-[72px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateAndClose('/')}
            className="flex items-center gap-2.5 text-left cursor-pointer shrink-0 whitespace-nowrap"
          >
            <div className="w-9 h-9 rounded-lg ocean-gradient flex items-center justify-center text-white font-extrabold text-sm tracking-tight shadow-sm">
              VT
            </div>
            <span className="font-display font-extrabold text-base lg:text-lg tracking-tight text-[#062443] whitespace-nowrap">
              {lang === 'vi' ? 'XE ĐIỆN DU LỊCH VŨNG TÀU' : 'VUNG TAU COASTAL TRAVEL'}
            </span>
          </button>

          {/* Zone 2: Desktop Single-Line Navigation with Mega Menu */}
          <nav
            className="hidden xl:flex items-center gap-6 text-sm font-semibold text-[#1E293B]"
            aria-label="Primary Navigation"
          >
            <button
              type="button"
              onClick={() => navigateAndClose('/')}
              className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                currentRoute === '/'
                  ? 'border-[#DC2626] text-[#DC2626]'
                  : 'border-transparent hover:text-[#0284C7]'
              }`}
            >
              {t.navHome}
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose('/gioi-thieu/')}
              className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                currentRoute === '/gioi-thieu/'
                  ? 'border-[#DC2626] text-[#DC2626]'
                  : 'border-transparent hover:text-[#0284C7]'
              }`}
            >
              {t.navAbout}
            </button>

            {/* Mega Menu: Xe điện & Xe du lịch */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMega('fleet')}
              onMouseLeave={() => setOpenMega(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMega(openMega === 'fleet' ? null : 'fleet')}
                className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                  currentRoute.startsWith('/xe-')
                    ? 'border-[#DC2626] text-[#DC2626]'
                    : 'border-transparent hover:text-[#0284C7]'
                }`}
              >
                <span>{lang === 'vi' ? 'Đội xe' : 'Fleet'}</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {openMega === 'fleet' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[680px] z-50">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-xl p-6 grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs font-bold text-[#059669] mb-2.5">
                        {lang === 'vi' ? 'Xe điện Vũng Tàu' : 'Vung Tau Electric Cars'}
                      </p>
                      <ul className="space-y-2 text-sm font-medium text-[#1E293B]">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-dien-vung-tau/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Tất cả xe điện Vũng Tàu
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-dien-vung-tau/xe-dien-co-dien/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe điện cổ điển (Đỏ / Trắng)
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-dien-vung-tau/xe-dien-doan-khach/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe điện phục vụ đoàn khách
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe/xe-dien-co-dien-mau-do')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Chi tiết xe điện màu đỏ
                          </button>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#0284C7] mb-2.5">
                        {lang === 'vi' ? 'Xe du lịch 4 – 29 chỗ' : '4 – 29 Seat Travel Cars'}
                      </p>
                      <ul className="space-y-2 text-sm font-medium text-[#1E293B]">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-du-lich/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Danh mục xe du lịch
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-du-lich/4-cho/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe du lịch 4 chỗ
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-du-lich/7-cho/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe du lịch 7 chỗ
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-du-lich/16-cho/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe du lịch 16 chỗ
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/xe-du-lich/29-cho/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Xe du lịch 29 chỗ
                          </button>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-lg bg-[#F0F9FF] p-4 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#062443]">Tư vấn chọn xe phù hợp</p>
                        <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                          Liên hệ trực tiếp để được tư vấn dòng xe điện hoặc xe 4–29 chỗ theo lộ trình thực tế.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMega(null);
                          onOpenConsult('Xe điện tham quan Vũng Tàu');
                        }}
                        className="mt-3 w-full py-2 px-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer transition-colors"
                      >
                        {t.ctaConsult}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('/dich-vu/')}
              className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                currentRoute.startsWith('/dich-vu')
                  ? 'border-[#DC2626] text-[#DC2626]'
                  : 'border-transparent hover:text-[#0284C7]'
              }`}
            >
              {t.navServices}
            </button>

            {/* Mega Menu: Khám phá (Tour, Điểm đến, Tuyến đường, Thư viện, Cẩm nang, FAQ) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMega('explore')}
              onMouseLeave={() => setOpenMega(null)}
            >
              <button
                type="button"
                onClick={() => setOpenMega(openMega === 'explore' ? null : 'explore')}
                className={`inline-flex items-center gap-1 py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                  currentRoute.startsWith('/tour') ||
                  currentRoute.startsWith('/dia-diem') ||
                  currentRoute.startsWith('/tuyen-duong') ||
                  currentRoute.startsWith('/cam-nang')
                    ? 'border-[#DC2626] text-[#DC2626]'
                    : 'border-transparent hover:text-[#0284C7]'
                }`}
              >
                <span>{t.navExplore}</span>
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>

              {openMega === 'explore' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-1 w-[680px] z-50">
                  <div className="rounded-xl border border-slate-200 bg-white shadow-xl p-6 grid grid-cols-3 gap-6">
                    <div>
                      <p className="text-xs font-bold text-[#062443] mb-2.5">
                        Tour &amp; Tuyến đường
                      </p>
                      <ul className="space-y-2 text-sm font-medium text-[#1E293B]">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/tour/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Tour xe điện tham khảo
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/dia-diem/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Điểm đến &amp; Khu vực
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/tuyen-duong/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Tuyến đường du lịch
                          </button>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#062443] mb-2.5">
                        Thư viện &amp; Cẩm nang
                      </p>
                      <ul className="space-y-2 text-sm font-medium text-[#1E293B]">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/hinh-anh/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Thư viện hình ảnh
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/video/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Video giới thiệu
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/cam-nang-du-lich/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Tin tức – Cẩm nang
                          </button>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-[#062443] mb-2.5">
                        Hỗ trợ &amp; SEO
                      </p>
                      <ul className="space-y-2 text-sm font-medium text-[#1E293B]">
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/cau-hoi-thuong-gap/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Câu hỏi thường gặp
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/tags/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Từ khóa dịch vụ (Tags)
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            onClick={() => navigateAndClose('/chinh-sach-dich-vu/')}
                            className="hover:text-[#0284C7] cursor-pointer text-left"
                          >
                            Chính sách dịch vụ
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigateAndClose('/bang-gia/')}
              className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                currentRoute === '/bang-gia/'
                  ? 'border-[#DC2626] text-[#DC2626]'
                  : 'border-transparent hover:text-[#0284C7]'
              }`}
            >
              {t.navPricing}
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose('/lien-he/')}
              className={`py-2 whitespace-nowrap shrink-0 cursor-pointer border-b-2 transition-colors ${
                currentRoute === '/lien-he/'
                  ? 'border-[#DC2626] text-[#DC2626]'
                  : 'border-transparent hover:text-[#0284C7]'
              }`}
            >
              {t.navContact}
            </button>
          </nav>

          {/* Zone 3: Single Primary Action + Responsive Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsult()}
              className="px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-sm font-bold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.ctaBookNow}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg border border-slate-200 text-[#062443] hover:bg-slate-50 cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Collapsible Drawer (Same unified navigation) */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm font-medium">
              <button
                type="button"
                onClick={() => navigateAndClose('/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navHome}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/gioi-thieu/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navAbout}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/xe-dien-vung-tau/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navElectric}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/xe-du-lich/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navTravel}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/dich-vu/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navServices}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/tour/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                Tour &amp; Lịch trình
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/dia-diem/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                Điểm đến
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/tuyen-duong/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                Tuyến đường
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/bang-gia/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navPricing}
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/hinh-anh/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                Hình ảnh &amp; Video
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/cam-nang-du-lich/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                Cẩm nang
              </button>
              <button
                type="button"
                onClick={() => navigateAndClose('/lien-he/')}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#F0F9FF]"
              >
                {t.navContact}
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
