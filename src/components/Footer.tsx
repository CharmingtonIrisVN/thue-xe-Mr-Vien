import { ArrowUp, Mail, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { COMPANY_SETTINGS } from '../data/siteData';
import type { Lang, PageSlug } from '../types/site';

interface FooterProps {
  lang: Lang;
  onNavigate: (slug: PageSlug) => void;
  onOpenConsult: (defaultService?: string) => void;
}

export function Footer({ lang, onNavigate, onOpenConsult }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#062443] text-white border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Cột 1: Thông tin doanh nghiệp */}
        <div className="lg:col-span-1 space-y-3">
          <p className="font-display font-extrabold text-base tracking-tight text-white">
            {lang === 'vi' ? COMPANY_SETTINGS.brandNameVi : COMPANY_SETTINGS.brandNameEn}
          </p>
          <p className="text-xs text-sky-200/90 leading-relaxed">
            {lang === 'vi' ? COMPANY_SETTINGS.sloganVi : COMPANY_SETTINGS.sloganEn}
          </p>
          <div className="space-y-2 pt-2 text-xs text-sky-100/90">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{COMPANY_SETTINGS.address}</span>
            </p>
            <p className="flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
              <a href={COMPANY_SETTINGS.hotlineHref} className="font-bold text-white hover:text-[#FBBF24] tabular-nums">
                {COMPANY_SETTINGS.hotlineDisplay}
              </a>
            </p>
            <p className="flex items-start gap-2">
              <Mail className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{COMPANY_SETTINGS.email}</span>
            </p>
          </div>
          <p className="text-[11px] text-sky-300/75 pt-1">{COMPANY_SETTINGS.legalEntityNote}</p>
        </div>

        {/* Cột 2: Dịch vụ xe điện */}
        <div>
          <h3 className="text-sm font-bold text-[#FBBF24] mb-3.5">Dịch vụ xe điện</h3>
          <ul className="space-y-2 text-xs text-sky-100/90">
            <li>
              <button type="button" onClick={() => onNavigate('/xe-dien-vung-tau/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Xe điện tham quan Vũng Tàu
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/xe-dien-vung-tau/xe-dien-co-dien/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Xe điện cổ điển (Đỏ &amp; Trắng)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/xe-dien-vung-tau/xe-dien-doan-khach/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Xe điện phục vụ đoàn khách
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/tour/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Tour xe điện tham khảo
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/bang-gia/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Bảng giá xe điện
              </button>
            </li>
          </ul>
        </div>

        {/* Cột 3: Dịch vụ xe du lịch */}
        <div>
          <h3 className="text-sm font-bold text-[#FBBF24] mb-3.5">Dịch vụ xe du lịch</h3>
          <ul className="space-y-2 text-xs text-sky-100/90">
            <li>
              <button type="button" onClick={() => onNavigate('/xe-du-lich/4-cho/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Thuê xe du lịch 4 chỗ
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/xe-du-lich/7-cho/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Thuê xe du lịch 7 chỗ
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/xe-du-lich/16-cho/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Thuê xe du lịch 16 chỗ
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/xe-du-lich/29-cho/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Thuê xe du lịch 29 chỗ
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/dich-vu/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Xe đưa đón sân bay &amp; hợp đồng
              </button>
            </li>
          </ul>
        </div>

        {/* Cột 4: Khu vực và tuyến đường */}
        <div>
          <h3 className="text-sm font-bold text-[#FBBF24] mb-3.5">Khu vực &amp; Tuyến đường</h3>
          <ul className="space-y-2 text-xs text-sky-100/90">
            <li>
              <button type="button" onClick={() => onNavigate('/dia-diem/bai-truoc')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Bãi Trước – Bãi Sau Vũng Tàu
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/dia-diem/ho-tram')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Hồ Tràm – Long Hải – Hồ Cốc
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/tuyen-duong/vung-tau-di-tp-ho-chi-minh')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Vũng Tàu ⇄ TP. Hồ Chí Minh
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/tuyen-duong/vung-tau-di-san-bay-tan-son-nhat')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Vũng Tàu ⇄ Sân bay Tân Sơn Nhất
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/tuyen-duong/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Các tuyến du lịch liên tỉnh
              </button>
            </li>
          </ul>
        </div>

        {/* Cột 5: Liên hệ và chính sách */}
        <div>
          <h3 className="text-sm font-bold text-[#FBBF24] mb-3.5">Liên hệ &amp; Chính sách</h3>
          <ul className="space-y-2 text-xs text-sky-100/90">
            <li>
              <button type="button" onClick={() => onNavigate('/cau-hoi-thuong-gap/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Câu hỏi thường gặp (FAQ)
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/chinh-sach-bao-mat/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Chính sách bảo mật
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/chinh-sach-dich-vu/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Chính sách dịch vụ &amp; đặt xe
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/dieu-khoan-su-dung/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Điều khoản sử dụng
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/sitemap/')} className="hover:text-[#06B6D4] cursor-pointer text-left">
                Sitemap HTML &amp; Tags SEO
              </button>
            </li>
          </ul>

          <button
            type="button"
            onClick={() => onOpenConsult()}
            className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Gửi yêu cầu tư vấn
          </button>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#041a31]">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-xs text-sky-200/80">
          <p>
            © {year} {COMPANY_SETTINGS.brandNameVi}. {lang === 'vi' ? 'Bản demo giới thiệu dịch vụ.' : 'Service showcase demo.'}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href={COMPANY_SETTINGS.hotlineHref} className="hover:text-white">
              Hotline: {COMPANY_SETTINGS.hotlineDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a href={COMPANY_SETTINGS.zaloHref} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              Zalo Official
            </a>
            <span aria-hidden="true">·</span>
            <span>Sẵn sàng HTTPS / SSL khi triển khai</span>
          </div>
        </div>
      </div>

      {/* Floating Direct Contact & Back To Top Controls */}
      <div className="fixed bottom-5 right-4 z-30 flex flex-col items-end gap-2.5">
        <a
          href={COMPANY_SETTINGS.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Liên hệ Zalo"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#062443] text-white text-xs font-bold shadow-lg transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">Zalo</span>
        </a>
        <a
          href={COMPANY_SETTINGS.hotlineHref}
          aria-label="Gọi Hotline"
          className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold shadow-lg transition-transform hover:-translate-y-0.5 tabular-nums"
        >
          <PhoneCall className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">{COMPANY_SETTINGS.hotlineDisplay}</span>
        </a>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Về đầu trang"
          className="w-10 h-10 rounded-full bg-white text-[#062443] border border-slate-200 hover:border-[#0284C7] shadow-md flex items-center justify-center cursor-pointer transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </footer>
  );
}
