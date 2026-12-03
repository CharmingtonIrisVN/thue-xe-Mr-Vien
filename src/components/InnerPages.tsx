import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  MapPin,
  MessageCircle,
  PhoneCall,
  Play,
  ShieldAlert,
} from 'lucide-react';
import {
  ARTICLES,
  COMPANY_SETTINGS,
  DESTINATIONS,
  FAQS,
  GALLERY_ITEMS,
  IMAGES,
  POLICIES,
  PRICING_ROWS,
  ROUTES,
  SEO_TAGS,
  SERVICES,
  TOURS,
  VEHICLE_CATEGORIES,
  VEHICLES,
  VIDEO_ITEMS,
} from '../data/siteData';
import type { Lang, PageSlug, VideoItem } from '../types/site';
import { ConsultationForm } from './ConsultationForm';
import { ResilientImage } from './ResilientImage';

interface InnerPagesProps {
  route: PageSlug;
  lang: Lang;
  onNavigate: (slug: PageSlug) => void;
  onOpenConsult: (defaultService?: string) => void;
  onOpenLightbox: (index: number) => void;
  onOpenVideo: (video: VideoItem) => void;
}

export function InnerPages({
  route,
  lang,
  onNavigate,
  onOpenConsult,
  onOpenLightbox,
  onOpenVideo,
}: InnerPagesProps) {
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const Breadcrumb = ({ items }: { items: { label: string; slug?: PageSlug }[] }) => (
    <nav aria-label="Breadcrumb" className="border-b border-slate-200 bg-[#F0F9FF]">
      <div className="max-w-[1440px] mx-auto px-4 lg:px-8 py-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="hover:text-[#0284C7] font-medium cursor-pointer"
        >
          Trang chủ
        </button>
        {items.map((item, idx) => (
          <span key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            {item.slug && idx < items.length - 1 ? (
              <button
                type="button"
                onClick={() => onNavigate(item.slug!)}
                className="hover:text-[#0284C7] font-medium cursor-pointer"
              >
                {item.label}
              </button>
            ) : (
              <span className="font-semibold text-[#062443]">{item.label}</span>
            )}
          </span>
        ))}
      </div>
    </nav>
  );

  const SidebarConsult = ({ defaultService }: { defaultService?: string }) => (
    <aside className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sticky top-28">
        <h3 className="font-display text-lg font-extrabold text-[#062443]">
          Tư Vấn Nhanh &amp; Báo Giá
        </h3>
        <p className="text-xs text-slate-600 mt-1 mb-4">
          Điền thông tin cơ bản bên dưới hoặc gọi Hotline để được hỗ trợ trực tiếp.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-5">
          <a
            href={COMPANY_SETTINGS.hotlineHref}
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold tabular-nums"
          >
            <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{COMPANY_SETTINGS.hotlineDisplay}</span>
          </a>
          <a
            href={COMPANY_SETTINGS.zaloHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-[#0284C7] hover:bg-[#062443] text-white text-xs font-bold"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Chat Zalo</span>
          </a>
        </div>

        <ConsultationForm
          lang={lang}
          defaultService={defaultService}
          onNavigate={onNavigate}
          compact
        />

        <div className="mt-6 pt-5 border-t border-slate-200 space-y-2 text-xs">
          <p className="font-bold text-[#062443]">Liên kết nhanh danh mục</p>
          <div className="flex flex-col gap-1.5 text-[#0284C7]">
            <button type="button" onClick={() => onNavigate('/xe-dien-vung-tau/')} className="text-left hover:underline cursor-pointer">
              → Xe điện tham quan Vũng Tàu
            </button>
            <button type="button" onClick={() => onNavigate('/xe-du-lich/')} className="text-left hover:underline cursor-pointer">
              → Xe du lịch 4 – 7 – 16 – 29 chỗ
            </button>
            <button type="button" onClick={() => onNavigate('/bang-gia/')} className="text-left hover:underline cursor-pointer">
              → Bảng giá dịch vụ tham khảo
            </button>
            <button type="button" onClick={() => onNavigate('/tour/')} className="text-left hover:underline cursor-pointer">
              → Lịch trình tham khảo
            </button>
          </div>
        </div>
      </div>
    </aside>
  );

  // 1. TRANG CHI TIẾT TỪNG DÒNG XE (/xe/:slug) - Layout 75% / 25%
  if (route.startsWith('/xe/')) {
    const slug = route.replace('/xe/', '');
    const vehicle = VEHICLES.find((v) => v.slug === slug);
    if (!vehicle) return render404();

    const activeImg = vehicle.galleryImages[activeGalleryIdx] || vehicle.galleryImages[0];
    const relatedVehicles = VEHICLES.filter((v) => v.id !== vehicle.id).slice(0, 3);

    return (
      <div className="bg-white pb-16">
        <Breadcrumb
          items={[
            {
              label: vehicle.group === 'electric' ? 'Xe điện Vũng Tàu' : 'Xe du lịch',
              slug: vehicle.group === 'electric' ? '/xe-dien-vung-tau/' : '/xe-du-lich/',
            },
            { label: vehicle.nameVi },
          ]}
        />

        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 75% Main Content */}
          <div className="lg:col-span-9 space-y-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#0284C7]">
                {vehicle.typeVi} · {vehicle.colorVi}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#062443]">
                {vehicle.nameVi}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed">{vehicle.descriptionVi}</p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="text-lg font-extrabold text-[#DC2626] tabular-nums mr-2">
                  {vehicle.priceDisplay}
                </span>
                <a
                  href={COMPANY_SETTINGS.hotlineHref}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold"
                >
                  <PhoneCall className="w-4 h-4" aria-hidden="true" />
                  <span>Gọi ngay</span>
                </a>
                <a
                  href={COMPANY_SETTINGS.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#0284C7] hover:bg-[#062443] text-white text-xs font-bold"
                >
                  <span>Liên hệ Zalo</span>
                </a>
                <button
                  type="button"
                  onClick={() => onOpenConsult(vehicle.serviceOption)}
                  className="px-4 py-2.5 rounded-lg border border-[#062443] text-[#062443] hover:bg-[#062443] hover:text-white text-xs font-bold cursor-pointer transition-colors"
                >
                  Gửi yêu cầu tư vấn
                </button>
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-3">
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={activeImg?.src || vehicle.image}
                  alt={vehicle.nameVi}
                  className="w-full h-full"
                  isIllustrative={activeImg?.isIllustrative}
                  expectedRealFile={activeImg?.expectedRealFile}
                  showCaptionBadge
                />
              </div>
              {vehicle.galleryImages.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {vehicle.galleryImages.map((img, i) => (
                    <button
                      key={img.expectedRealFile + i}
                      type="button"
                      onClick={() => setActiveGalleryIdx(i)}
                      className={`w-28 aspect-[4/3] rounded-lg overflow-hidden border-2 cursor-pointer ${
                        activeGalleryIdx === i ? 'border-[#DC2626]' : 'border-slate-200'
                      }`}
                    >
                      <ResilientImage src={img.src} alt={img.captionVi} className="w-full h-full" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specs Table */}
            <div className="rounded-2xl border border-slate-200 bg-[#F0F9FF] p-6">
              <h2 className="font-display text-xl font-bold text-[#062443] mb-4">
                Thông Tin Chi Tiết Phương Tiện
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Loại xe</dt>
                  <dd className="font-semibold text-[#062443] mt-0.5">{vehicle.typeVi}</dd>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Số chỗ (theo thông tin xác nhận)</dt>
                  <dd className="font-semibold text-[#062443] mt-0.5">{vehicle.seatsConfirmed}</dd>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Màu sắc</dt>
                  <dd className="font-semibold text-[#062443] mt-0.5">{vehicle.colorVi}</dd>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Nguồn năng lượng</dt>
                  <dd className="font-semibold text-[#062443] mt-0.5">{vehicle.energyVi}</dd>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Khoang hành lý</dt>
                  <dd className="font-medium text-[#1E293B] mt-0.5">{vehicle.luggageNoteVi}</dd>
                </div>
                <div className="bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Tài xế đi kèm</dt>
                  <dd className="font-medium text-[#1E293B] mt-0.5">{vehicle.driverNoteVi}</dd>
                </div>
                <div className="sm:col-span-2 bg-white rounded-lg p-3.5 border border-slate-200">
                  <dt className="text-xs text-slate-500">Phạm vi phục vụ</dt>
                  <dd className="font-semibold text-[#059669] mt-0.5">{vehicle.scopeVi}</dd>
                </div>
              </dl>
            </div>

            {/* Highlights & Suitable Audience */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display text-lg font-bold text-[#062443] mb-3">
                  Tiện nghi &amp; Đặc điểm nổi bật
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {vehicle.amenitiesVi.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display text-lg font-bold text-[#062443] mb-3">
                  Đối tượng khách hàng phù hợp
                </h3>
                <ul className="space-y-2 text-sm text-slate-700">
                  {vehicle.suitableForVi.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Related Vehicles */}
            <div>
              <h3 className="font-display text-xl font-bold text-[#062443] mb-4">
                Các dòng xe liên quan
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedVehicles.map((rv) => (
                  <button
                    key={rv.id}
                    type="button"
                    onClick={() => onNavigate(`/xe/${rv.slug}`)}
                    className="text-left rounded-xl border border-slate-200 overflow-hidden hover:border-[#0284C7] transition-all cursor-pointer"
                  >
                    <div className="aspect-[4/3]">
                      <ResilientImage src={rv.image} alt={rv.nameVi} className="w-full h-full" />
                    </div>
                    <div className="p-3.5">
                      <p className="text-sm font-bold text-[#062443]">{rv.nameVi}</p>
                      <p className="text-xs text-[#DC2626] font-semibold mt-1">{rv.priceDisplay}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 25% Right Sidebar */}
          <div className="lg:col-span-3">
            <SidebarConsult defaultService={vehicle.serviceOption} />
          </div>
        </div>
      </div>
    );
  }

  // 2. DANH MỤC XE ĐIỆN & XE DU LỊCH (4/7/16/29 chỗ)
  if (
    route === '/xe-dien-vung-tau/' ||
    route === '/xe-dien-vung-tau/xe-dien-co-dien/' ||
    route === '/xe-dien-vung-tau/xe-dien-doan-khach/' ||
    route === '/xe-du-lich/' ||
    route === '/xe-du-lich/4-cho/' ||
    route === '/xe-du-lich/7-cho/' ||
    route === '/xe-du-lich/16-cho/' ||
    route === '/xe-du-lich/29-cho/'
  ) {
    const isElectric = route.startsWith('/xe-dien-vung-tau/');
    let list = VEHICLES.filter((v) => v.group === (isElectric ? 'electric' : 'travel'));
    let pageTitle = isElectric ? 'Xe Điện Tham Quan Vũng Tàu' : 'Dịch Vụ Xe Du Lịch 4 – 29 Chỗ';
    let servicePre = isElectric ? 'Xe điện tham quan Vũng Tàu' : 'Xe du lịch 7 chỗ';

    if (route === '/xe-dien-vung-tau/xe-dien-co-dien/') {
      list = VEHICLES.filter((v) => v.categoryId === 'cat-electric-classic');
      pageTitle = 'Xe Điện Cổ Điển Vũng Tàu (Đỏ & Trắng)';
      servicePre = 'Xe điện cổ điển';
    } else if (route === '/xe-dien-vung-tau/xe-dien-doan-khach/') {
      list = VEHICLES.filter((v) => v.categoryId === 'cat-electric-group');
      pageTitle = 'Xe Điện Phục Vụ Đoàn Khách & Sự Kiện';
      servicePre = 'Xe điện phục vụ đoàn khách';
    } else if (route === '/xe-du-lich/4-cho/') {
      list = VEHICLES.filter((v) => v.slug === 'xe-du-lich-4-cho');
      pageTitle = 'Cho Thuê Xe Du Lịch 4 Chỗ Vũng Tàu';
      servicePre = 'Xe du lịch 4 chỗ';
    } else if (route === '/xe-du-lich/7-cho/') {
      list = VEHICLES.filter((v) => v.slug === 'xe-du-lich-7-cho');
      pageTitle = 'Cho Thuê Xe Du Lịch 7 Chỗ Vũng Tàu';
      servicePre = 'Xe du lịch 7 chỗ';
    } else if (route === '/xe-du-lich/16-cho/') {
      list = VEHICLES.filter((v) => v.slug === 'xe-du-lich-16-cho');
      pageTitle = 'Cho Thuê Xe Du Lịch 16 Chỗ Vũng Tàu';
      servicePre = 'Xe du lịch 16 chỗ';
    } else if (route === '/xe-du-lich/29-cho/') {
      list = VEHICLES.filter((v) => v.slug === 'xe-du-lich-29-cho');
      pageTitle = 'Cho Thuê Xe Du Lịch 29 Chỗ Vũng Tàu';
      servicePre = 'Xe du lịch 29 chỗ';
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: pageTitle }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 space-y-8">
            <div>
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">{pageTitle}</h1>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                {isElectric
                  ? 'Xe điện tham quan phục vụ du khách dạo mát đường biển và các tuyến nội thành Vũng Tàu được phép lưu thông. Không áp dụng cho các tuyến đường dài hoặc liên tỉnh.'
                  : 'Các dòng xe du lịch 4, 7, 16, 29 chỗ kèm tài xế phục vụ gia đình, đoàn khách, đưa đón sân bay Tân Sơn Nhất và đi tỉnh theo lịch trình.'}
              </p>

              {/* Static Category Navigation Tabs (No dynamic multi-filter) */}
              <div className="mt-5 flex flex-wrap gap-2">
                {VEHICLE_CATEGORIES.filter((c) => c.group === (isElectric ? 'electric' : 'travel')).map(
                  (c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onNavigate(c.slug)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                        route === c.slug
                          ? 'bg-[#062443] text-white border-[#062443]'
                          : 'bg-[#F0F9FF] text-[#062443] border-sky-200 hover:border-[#0284C7]'
                      }`}
                    >
                      {c.nameVi}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {list.map((veh) => (
                <article
                  key={veh.id}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3]">
                      <ResilientImage
                        src={veh.image}
                        alt={veh.nameVi}
                        className="w-full h-full"
                        isIllustrative={veh.isIllustrative}
                        expectedRealFile={veh.expectedRealFile}
                        showCaptionBadge
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-slate-500">
                        {veh.typeVi} · {veh.colorVi}
                      </p>
                      <h2 className="font-display text-xl font-bold text-[#062443] mt-1">
                        {veh.nameVi}
                      </h2>
                      <p className="text-sm text-slate-600 mt-2">{veh.descriptionVi}</p>
                      <p className="text-xs font-bold text-[#DC2626] mt-3 tabular-nums">
                        {veh.priceDisplay}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-6 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/xe/${veh.slug}`)}
                      className="flex-1 py-2.5 rounded-lg border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#062443] cursor-pointer"
                    >
                      Xem chi tiết
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenConsult(veh.serviceOption)}
                      className="flex-1 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
                    >
                      Tư vấn thuê xe
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <SidebarConsult defaultService={servicePre} />
          </div>
        </div>
      </div>
    );
  }

  // 3. GIỚI THIỆU DOANH NGHIỆP (/gioi-thieu/)
  if (route === '/gioi-thieu/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Giới thiệu doanh nghiệp' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 space-y-8">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#062443]">
              Giới Thiệu {COMPANY_SETTINGS.brandNameVi}
            </h1>
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
              <ResilientImage
                src={IMAGES.heroCoastal}
                alt="Giới thiệu đội xe điện và xe du lịch Vũng Tàu"
                className="w-full h-full"
                isIllustrative
                expectedRealFile="Hinh-01-va-03-tong-quan-doi-xe.webp"
                showCaptionBadge
              />
            </div>
            <div className="space-y-4 text-base text-[#1E293B] leading-relaxed">
              <p>
                <strong>{COMPANY_SETTINGS.brandNameVi}</strong> ({COMPANY_SETTINGS.brandNameEn})
                là đơn vị chuyên giới thiệu và cung cấp dịch vụ cho thuê xe điện tham quan tại
                TP. Vũng Tàu cùng đội xe du lịch 4, 7, 16, 29 chỗ phục vụ gia đình, đoàn khách,
                hội nghị và hành trình liên tỉnh.
              </p>
              <p>
                Với phương châm <strong>“{COMPANY_SETTINGS.sloganVi}”</strong>, chúng tôi chú trọng
                trải nghiệm tư vấn minh bạch: tiếp nhận trực tiếp nhu cầu của khách hàng, trao đổi
                rõ ràng phạm vi hoạt động của từng loại xe và báo giá trực tiếp trước khi xác nhận.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-[#F0F9FF] border border-sky-200 p-6">
                <h2 className="font-display text-lg font-bold text-[#062443]">
                  Dịch vụ xe điện tham quan
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Phục vụ tham quan ven biển, trung tâm Vũng Tàu, xe điện cổ điển màu đỏ – trắng,
                  đưa đón tại khách sạn, resort và phục vụ đoàn khách theo lịch trình được phép.
                </p>
              </div>
              <div className="rounded-2xl bg-[#F0F9FF] border border-sky-200 p-6">
                <h2 className="font-display text-lg font-bold text-[#062443]">
                  Dịch vụ xe du lịch 4 – 29 chỗ
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Phục vụ đưa đón sân bay Tân Sơn Nhất, tuyến Vũng Tàu – TP.HCM, Hồ Tràm – Long
                  Hải – Bình Châu và hợp đồng du lịch các tỉnh thành.
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-3">
            <SidebarConsult />
          </div>
        </div>
      </div>
    );
  }

  // 4. DỊCH VỤ & CHI TIẾT DỊCH VỤ (/dich-vu/ & /dich-vu/:slug)
  if (route === '/dich-vu/' || route.startsWith('/dich-vu/')) {
    const slug = route === '/dich-vu/' ? '' : route.replace('/dich-vu/', '');
    const detail = slug ? SERVICES.find((s) => s.slug === slug) : null;

    if (slug && !detail) return render404();

    if (detail) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb items={[{ label: 'Dịch vụ', slug: '/dich-vu/' }, { label: detail.nameVi }]} />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-6">
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">
                {detail.nameVi}
              </h1>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage
                  src={detail.image}
                  alt={detail.nameVi}
                  className="w-full h-full"
                  isIllustrative={detail.isIllustrative}
                  showCaptionBadge
                />
              </div>
              <p className="text-base text-[#1E293B] leading-relaxed">{detail.detailVi}</p>
              <div className="rounded-xl bg-[#F0F9FF] border border-sky-200 p-5 space-y-2">
                <p className="text-sm font-bold text-[#062443]">Phạm vi áp dụng:</p>
                <p className="text-sm text-slate-700">{detail.scopeNoteVi}</p>
                <p className="text-sm font-bold text-[#062443] pt-2">Dòng xe phù hợp:</p>
                <p className="text-sm text-slate-700">{detail.suitableVehiclesVi.join(' · ')}</p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <SidebarConsult defaultService={detail.serviceOption} />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Danh mục dịch vụ thuê xe' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Danh Mục Dịch Vụ Thuê Xe Tại Vũng Tàu
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <article
                key={srv.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3]">
                    <ResilientImage src={srv.image} alt={srv.nameVi} className="w-full h-full" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-lg font-bold text-[#062443]">{srv.nameVi}</h2>
                    <p className="text-sm text-slate-600 mt-2">{srv.shortDescVi}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/dich-vu/${srv.slug}`)}
                    className="flex-1 py-2.5 rounded-lg border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#062443] cursor-pointer"
                  >
                    Chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult(srv.serviceOption)}
                    className="flex-1 py-2.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer"
                  >
                    Tư vấn dịch vụ
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. TOUR & LỊCH TRÌNH (/tour/ & /tour/:slug)
  if (route === '/tour/' || route.startsWith('/tour/')) {
    const slug = route === '/tour/' ? '' : route.replace('/tour/', '');
    const tour = slug ? TOURS.find((t) => t.slug === slug) : null;
    if (slug && !tour) return render404();

    if (tour) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb items={[{ label: 'Tour & Lịch trình', slug: '/tour/' }, { label: tour.nameVi }]} />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-8">
              <div>
                <p className="text-xs font-bold text-[#059669]">
                  {tour.durationVi} · {tour.recommendedVehicleVi}
                </p>
                <h1 className="font-display text-3xl font-extrabold text-[#062443] mt-1">
                  {tour.nameVi}
                </h1>
                <p className="text-base text-slate-600 mt-2">{tour.summaryVi}</p>
              </div>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage src={tour.image} alt={tour.nameVi} className="w-full h-full" />
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-sm text-amber-950">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p>{tour.operatingNoticeVi}</p>
              </div>

              <div>
                <h2 className="font-display text-xl font-bold text-[#062443] mb-4">
                  Timeline Chặng Tham Quan Gợi Ý
                </h2>
                <div className="space-y-4">
                  {tour.stops.map((st) => (
                    <div
                      key={st.order}
                      className="rounded-xl border border-slate-200 bg-[#F0F9FF] p-5 flex items-start gap-4"
                    >
                      <span className="w-9 h-9 rounded-lg bg-[#062443] text-white font-bold text-xs flex items-center justify-center shrink-0 tabular-nums">
                        {st.order}
                      </span>
                      <div>
                        <h3 className="font-bold text-[#062443] text-base">{st.placeVi}</h3>
                        <p className="text-sm text-slate-600 mt-1">{st.activityVi}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <SidebarConsult defaultService="Tư vấn Tour và lịch trình" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Tour & Lịch trình tham khảo' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#062443]">
              Tour Xe Điện &amp; Lịch Trình Tham Quan Vũng Tàu
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Danh mục giới thiệu các lịch trình tham khảo. Lộ trình chính thức được xác nhận trực
              tiếp khi tư vấn theo phạm vi lưu thông thực tế.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOURS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10]">
                    <ResilientImage src={item.image} alt={item.nameVi} className="w-full h-full" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-semibold text-[#059669]">{item.durationVi}</p>
                    <h2 className="font-display text-lg font-bold text-[#062443] mt-1">
                      {item.nameVi}
                    </h2>
                    <p className="text-sm text-slate-600 mt-2">{item.summaryVi}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/tour/${item.slug}`)}
                    className="flex-1 py-2.5 rounded-lg border border-slate-200 text-xs font-semibold text-[#062443] cursor-pointer"
                  >
                    Xem chi tiết
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult('Tư vấn Tour và lịch trình')}
                    className="flex-1 py-2.5 rounded-lg bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                  >
                    Tư vấn
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 6. ĐIỂM ĐẾN DU LỊCH (/dia-diem/ & /dia-diem/:slug)
  if (route === '/dia-diem/' || route.startsWith('/dia-diem/')) {
    const slug = route === '/dia-diem/' ? '' : route.replace('/dia-diem/', '');
    const dest = slug ? DESTINATIONS.find((d) => d.slug === slug) : null;
    if (slug && !dest) return render404();

    if (dest) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb items={[{ label: 'Điểm đến', slug: '/dia-diem/' }, { label: dest.nameVi }]} />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-6">
              <p className="text-xs font-bold text-[#0284C7]">{dest.zoneVi}</p>
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">{dest.nameVi}</h1>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage src={dest.image} alt={dest.nameVi} className="w-full h-full" />
              </div>
              <p className="text-base text-[#1E293B] leading-relaxed">{dest.shortDescVi}</p>
              <p className="text-sm text-slate-700 leading-relaxed">{dest.guideVi}</p>
              <div className="rounded-xl bg-[#F0F9FF] border border-sky-200 p-5 space-y-2">
                <p className="text-sm font-bold text-[#062443]">Lưu ý phương tiện di chuyển:</p>
                <p className="text-sm text-[#059669] font-semibold">{dest.electricPermittedNote}</p>
                <p className="text-sm font-bold text-[#062443] pt-2">Hoạt động trải nghiệm:</p>
                <ul className="space-y-1 text-sm text-slate-700">
                  {dest.activitiesVi.map((a) => (
                    <li key={a}>· {a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-3">
              <SidebarConsult defaultService="Tư vấn Tour và lịch trình" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Điểm đến & Khu vực Vũng Tàu' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            12 Điểm Đến &amp; Khu Vực Du Lịch Nổi Bật
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DESTINATIONS.map((d) => (
              <article
                key={d.id}
                onClick={() => onNavigate(`/dia-diem/${d.slug}`)}
                className="cursor-pointer rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <div className="aspect-[4/3]">
                  <ResilientImage src={d.image} alt={d.nameVi} className="w-full h-full" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-[#0284C7]">{d.zoneVi}</p>
                  <h2 className="font-display text-lg font-bold text-[#062443] mt-1">{d.nameVi}</h2>
                  <p className="text-xs text-slate-600 mt-2">{d.shortDescVi}</p>
                  <p className="text-[11px] font-medium text-[#059669] mt-2">
                    {d.electricPermittedNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 7. TUYẾN ĐƯỜNG (/tuyen-duong/ & /tuyen-duong/:slug)
  if (route === '/tuyen-duong/' || route.startsWith('/tuyen-duong/')) {
    const slug = route === '/tuyen-duong/' ? '' : route.replace('/tuyen-duong/', '');
    const rt = slug ? ROUTES.find((r) => r.slug === slug) : null;
    if (slug && !rt) return render404();

    if (rt) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb items={[{ label: 'Tuyến đường', slug: '/tuyen-duong/' }, { label: rt.nameVi }]} />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-6">
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">{rt.nameVi}</h1>
              <p className="text-base text-slate-600 leading-relaxed">{rt.summaryVi}</p>
              <div className="rounded-xl bg-[#F0F9FF] border border-sky-200 p-6 space-y-3 text-sm">
                <p>
                  <strong>Điểm đi:</strong> {rt.fromVi} · <strong>Điểm đến:</strong> {rt.toVi}
                </p>
                <p>
                  <strong>Dòng xe phục vụ:</strong> {rt.vehiclesSupportedVi.join(', ')}
                </p>
                <p>
                  <strong>Giá tham khảo:</strong>{' '}
                  <span className="font-bold text-[#DC2626]">{rt.priceDisplay}</span>
                </p>
                <p className="text-slate-600">{rt.notesVi}</p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <SidebarConsult defaultService="Xe du lịch liên tỉnh" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Tuyến đường du lịch phổ biến' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-[#062443]">
              Tuyến Đường Du Lịch &amp; Đưa Đón Sân Bay
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              Phục vụ bằng xe du lịch 4, 7, 16, 29 chỗ. Không áp dụng xe điện tham quan cho các
              tuyến liên tỉnh.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ROUTES.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h2 className="font-display text-lg font-bold text-[#062443]">{item.nameVi}</h2>
                  <p className="text-xs text-[#0284C7] font-semibold mt-1">
                    {item.vehiclesSupportedVi.join(' · ')}
                  </p>
                  <p className="text-sm text-slate-600 mt-2">{item.summaryVi}</p>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#DC2626]">{item.priceDisplay}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/tuyen-duong/${item.slug}`)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Chi tiết
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenConsult('Xe du lịch liên tỉnh')}
                      className="px-3 py-1.5 rounded-lg bg-[#DC2626] text-white text-xs font-bold cursor-pointer"
                    >
                      Báo giá
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 8. BẢNG GIÁ (/bang-gia/)
  if (route === '/bang-gia/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Bảng giá dịch vụ' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Bảng Giá Dịch Vụ Xe Điện &amp; Xe Du Lịch Vũng Tàu
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Các hạng mục chưa niêm yết giá cố định được hiển thị <strong>LIÊN HỆ BÁO GIÁ</strong>.
            Vui lòng gửi yêu cầu tư vấn hoặc gọi Hotline {COMPANY_SETTINGS.hotlineDisplay} để nhận
            báo giá chính xác theo lịch trình của quý khách.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="bg-[#062443] text-white text-xs font-semibold">
                  <th className="py-3.5 px-4">STT</th>
                  <th className="py-3.5 px-4">Tên dịch vụ</th>
                  <th className="py-3.5 px-4">Dòng xe</th>
                  <th className="py-3.5 px-4">Hình thức</th>
                  <th className="py-3.5 px-4">Thời lượng / Tuyến</th>
                  <th className="py-3.5 px-4">Giá tham khảo</th>
                  <th className="py-3.5 px-4 text-right">Tư vấn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {PRICING_ROWS.map((row) => (
                  <tr key={row.stt} className="hover:bg-[#F0F9FF]">
                    <td className="py-3.5 px-4 tabular-nums">{row.stt}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#062443]">{row.serviceNameVi}</td>
                    <td className="py-3.5 px-4">{row.vehicleLineVi}</td>
                    <td className="py-3.5 px-4">{row.rentalFormVi}</td>
                    <td className="py-3.5 px-4">{row.durationOrRouteVi}</td>
                    <td className="py-3.5 px-4 font-bold text-[#DC2626] tabular-nums">
                      {row.referencePrice}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenConsult(row.serviceOption)}
                        className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer"
                      >
                        Liên hệ báo giá
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // 9. HÌNH ẢNH (/hinh-anh/) & VIDEO (/video/)
  if (route === '/hinh-anh/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Thư viện hình ảnh' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Thư Viện Hình Ảnh Đội Xe &amp; Hành Trình
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="text-left rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md cursor-pointer"
              >
                <div className="aspect-[4/3]">
                  <ResilientImage
                    src={item.src}
                    alt={item.titleVi}
                    className="w-full h-full"
                    isIllustrative={item.isIllustrative}
                    expectedRealFile={item.expectedRealFile}
                    showCaptionBadge
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs font-semibold text-[#0284C7]">{item.groupLabelVi}</p>
                  <p className="text-sm font-bold text-[#062443] mt-1">{item.titleVi}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (route === '/video/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Video giới thiệu' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Video Tham Quan Vũng Tàu &amp; Giới Thiệu Phương Tiện
          </h1>
          <p className="text-sm text-slate-600">
            Khung trình chiếu hỗ trợ YouTube và MP4. Các mục bên dưới đang ở trạng thái chờ cập
            nhật video thực tế của doanh nghiệp.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VIDEO_ITEMS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => onOpenVideo(v)}
                className="text-left rounded-2xl border border-slate-200 overflow-hidden shadow-sm cursor-pointer"
              >
                <div className="relative aspect-video">
                  <ResilientImage src={v.posterSrc} alt={v.titleVi} className="w-full h-full" />
                  <div className="absolute inset-0 bg-[#062443]/50 flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white text-[#DC2626] flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-base font-bold text-[#062443]">{v.titleVi}</p>
                  <p className="text-xs text-slate-600 mt-1">{v.descriptionVi}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 10. TIN TỨC - CẨM NANG (/cam-nang-du-lich/ & /cam-nang-du-lich/:slug)
  if (route === '/cam-nang-du-lich/' || route.startsWith('/cam-nang-du-lich/')) {
    const slug = route === '/cam-nang-du-lich/' ? '' : route.replace('/cam-nang-du-lich/', '');
    const art = slug ? ARTICLES.find((a) => a.slug === slug) : null;
    if (slug && !art) return render404();

    if (art) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb
            items={[{ label: 'Cẩm nang du lịch', slug: '/cam-nang-du-lich/' }, { label: art.titleVi }]}
          />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <article className="lg:col-span-9 space-y-6">
              <p className="text-xs text-slate-500">
                {art.categoryVi} · {art.publishedDate}
              </p>
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">{art.titleVi}</h1>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
                <ResilientImage src={art.image} alt={art.titleVi} className="w-full h-full" />
              </div>
              <div className="space-y-4 text-base text-[#1E293B] leading-relaxed">
                {art.contentVi.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2">
                {art.tagSlugs.map((ts) => {
                  const tagObj = SEO_TAGS.find((t) => t.slug === ts);
                  return tagObj ? (
                    <button
                      key={ts}
                      type="button"
                      onClick={() => onNavigate(`/tags/${ts}`)}
                      className="px-3 py-1.5 rounded-lg bg-[#F0F9FF] text-xs font-medium text-[#0284C7] cursor-pointer"
                    >
                      {tagObj.nameVi}
                    </button>
                  ) : null;
                })}
              </div>
            </article>
            <div className="lg:col-span-3">
              <SidebarConsult />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Tin tức – Cẩm nang du lịch' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Tin Tức &amp; Cẩm Nang Du Lịch Vũng Tàu
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARTICLES.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3]">
                    <ResilientImage src={item.image} alt={item.titleVi} className="w-full h-full" />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-slate-500">
                      {item.categoryVi} · {item.publishedDate}
                    </p>
                    <h2 className="font-display text-base font-bold text-[#062443] mt-1">
                      {item.titleVi}
                    </h2>
                    <p className="text-xs text-slate-600 mt-2">{item.excerptVi}</p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/cam-nang-du-lich/${item.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] cursor-pointer"
                  >
                    <span>Đọc bài viết</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 11. TAGS SEO (/tags/ & /tags/:slug)
  if (route === '/tags/' || route.startsWith('/tags/')) {
    const slug = route === '/tags/' ? '' : route.replace('/tags/', '');
    const tag = slug ? SEO_TAGS.find((t) => t.slug === slug) : null;
    if (slug && !tag) return render404();

    if (tag) {
      return (
        <div className="bg-white pb-16">
          <Breadcrumb items={[{ label: 'Tags SEO', slug: '/tags/' }, { label: tag.nameVi }]} />
          <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-9 space-y-6">
              <p className="text-xs font-bold text-[#0284C7]">Nhóm chủ đề: {tag.groupVi}</p>
              <h1 className="font-display text-3xl font-extrabold text-[#062443]">{tag.nameVi}</h1>
              <p className="text-base text-slate-600">{tag.metaDescription}</p>
              <div className="rounded-2xl bg-[#F0F9FF] border border-sky-200 p-6 space-y-3 text-sm">
                <p>
                  <strong>Từ khóa chính:</strong> {tag.primaryKeyword}
                </p>
                <p>
                  <strong>Từ khóa mở rộng:</strong> {tag.secondaryKeywords.join(' · ')}
                </p>
                <p>
                  <strong>Trang đích SEO ưu tiên:</strong>{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate(tag.targetRoute)}
                    className="text-[#0284C7] font-bold underline cursor-pointer"
                  >
                    Đi tới trang chuyên mục ({tag.targetRoute})
                  </button>
                </p>
              </div>
            </div>
            <div className="lg:col-span-3">
              <SidebarConsult />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Hệ thống Tags SEO' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Hệ Thống Chủ Đề &amp; Tags SEO
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SEO_TAGS.map((t) => (
              <button
                key={t.slug}
                type="button"
                onClick={() => onNavigate(`/tags/${t.slug}`)}
                className="text-left rounded-xl border border-slate-200 hover:border-[#0284C7] p-5 bg-white cursor-pointer"
              >
                <p className="text-xs font-semibold text-[#0284C7]">{t.groupVi}</p>
                <p className="font-bold text-[#062443] text-base mt-1">{t.nameVi}</p>
                <p className="text-xs text-slate-600 mt-1.5">{t.metaDescription}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 12. CÂU HỎI THƯỜNG GẶP (/cau-hoi-thuong-gap/)
  if (route === '/cau-hoi-thuong-gap/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Câu hỏi thường gặp' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-9 space-y-4">
            <h1 className="font-display text-3xl font-extrabold text-[#062443] mb-4">
              Câu Hỏi Thường Gặp (FAQ)
            </h1>
            {FAQS.map((f) => (
              <div key={f.id} className="rounded-xl border border-slate-200 p-5 bg-[#F0F9FF]/40">
                <p className="text-xs font-bold text-[#0284C7]">{f.groupVi}</p>
                <h2 className="font-bold text-base text-[#062443] mt-1">{f.questionVi}</h2>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">{f.answerVi}</p>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3">
            <SidebarConsult />
          </div>
        </div>
      </div>
    );
  }

  // 13. ĐẶT XE & LIÊN HỆ (/dat-xe/ & /lien-he/)
  if (route === '/dat-xe/' || route === '/lien-he/') {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb
          items={[{ label: route === '/dat-xe/' ? 'Gửi yêu cầu đặt xe & tư vấn' : 'Liên hệ' }]}
        />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <h1 className="font-display text-3xl font-extrabold text-[#062443]">
              {route === '/dat-xe/'
                ? 'Gửi Yêu Cầu Đặt Xe & Tư Vấn Lịch Trình'
                : 'Liên Hệ Xe Điện Du Lịch Vũng Tàu'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Quý khách vui lòng điền 5 thông tin cơ bản ở biểu mẫu bên cạnh hoặc liên hệ trực tiếp
              qua Hotline / Zalo để được nhân viên tư vấn lịch trình và báo giá chính xác.
            </p>
            <div className="rounded-2xl bg-[#F0F9FF] border border-sky-200 p-6 space-y-3 text-sm">
              <p>
                <strong>Thương hiệu:</strong> {COMPANY_SETTINGS.brandNameVi}
              </p>
              <p>
                <strong>Hotline:</strong>{' '}
                <a href={COMPANY_SETTINGS.hotlineHref} className="font-bold text-[#DC2626] tabular-nums">
                  {COMPANY_SETTINGS.hotlineDisplay}
                </a>
              </p>
              <p>
                <strong>Zalo:</strong>{' '}
                <a
                  href={COMPANY_SETTINGS.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0284C7] underline"
                >
                  https://zalo.me/0902579445
                </a>
              </p>
              <p>
                <strong>Địa chỉ:</strong> {COMPANY_SETTINGS.address}
              </p>
              <p>
                <strong>Email:</strong> {COMPANY_SETTINGS.email}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 p-5 flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#0284C7] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-slate-600">{COMPANY_SETTINGS.mapNote}</p>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white shadow-sm p-6 sm:p-8">
            <ConsultationForm lang={lang} onNavigate={onNavigate} />
          </div>
        </div>
      </div>
    );
  }

  // 14. CHÍNH SÁCH (/chinh-sach-bao-mat/, /chinh-sach-dich-vu/, /dieu-khoan-su-dung/)
  const policy = POLICIES.find((p) => p.slug === route);
  if (policy) {
    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: policy.titleVi }]} />
        <div className="max-w-4xl mx-auto px-4 lg:px-8 pt-8 space-y-6">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">{policy.titleVi}</h1>
          <p className="text-xs text-slate-500">{policy.updatedLabel}</p>
          <div className="space-y-6 pt-2">
            {policy.sections.map((sec) => (
              <section key={sec.heading} className="rounded-xl border border-slate-200 p-6">
                <h2 className="font-display text-lg font-bold text-[#062443]">{sec.heading}</h2>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 15. SITEMAP HTML (/sitemap/)
  if (route === '/sitemap/') {
    const sitemapGroups: { title: string; links: { label: string; slug: PageSlug }[] }[] = [
      {
        title: 'Trang chính & Giới thiệu',
        links: [
          { label: 'Trang chủ', slug: '/' },
          { label: 'Giới thiệu doanh nghiệp', slug: '/gioi-thieu/' },
          { label: 'Bảng giá dịch vụ', slug: '/bang-gia/' },
          { label: 'Gửi yêu cầu đặt xe & tư vấn', slug: '/dat-xe/' },
          { label: 'Liên hệ', slug: '/lien-he/' },
        ],
      },
      {
        title: 'Xe điện & Xe du lịch',
        links: [
          { label: 'Danh mục xe điện Vũng Tàu', slug: '/xe-dien-vung-tau/' },
          { label: 'Xe điện cổ điển', slug: '/xe-dien-vung-tau/xe-dien-co-dien/' },
          { label: 'Xe điện đoàn khách', slug: '/xe-dien-vung-tau/xe-dien-doan-khach/' },
          { label: 'Danh mục xe du lịch', slug: '/xe-du-lich/' },
          { label: 'Xe du lịch 4 chỗ', slug: '/xe-du-lich/4-cho/' },
          { label: 'Xe du lịch 7 chỗ', slug: '/xe-du-lich/7-cho/' },
          { label: 'Xe du lịch 16 chỗ', slug: '/xe-du-lich/16-cho/' },
          { label: 'Xe du lịch 29 chỗ', slug: '/xe-du-lich/29-cho/' },
        ],
      },
      {
        title: 'Dịch vụ, Tour, Điểm đến & Tuyến đường',
        links: [
          { label: 'Danh mục dịch vụ', slug: '/dich-vu/' },
          { label: 'Tour & lịch trình tham khảo', slug: '/tour/' },
          { label: 'Điểm đến du lịch Vũng Tàu', slug: '/dia-diem/' },
          { label: 'Tuyến đường du lịch & sân bay', slug: '/tuyen-duong/' },
        ],
      },
      {
        title: 'Thư viện, Cẩm nang, SEO & Chính sách',
        links: [
          { label: 'Thư viện hình ảnh', slug: '/hinh-anh/' },
          { label: 'Video giới thiệu', slug: '/video/' },
          { label: 'Tin tức – Cẩm nang du lịch', slug: '/cam-nang-du-lich/' },
          { label: 'Hệ thống Tags SEO', slug: '/tags/' },
          { label: 'Câu hỏi thường gặp', slug: '/cau-hoi-thuong-gap/' },
          { label: 'Chính sách bảo mật', slug: '/chinh-sach-bao-mat/' },
          { label: 'Chính sách dịch vụ', slug: '/chinh-sach-dich-vu/' },
          { label: 'Điều khoản sử dụng', slug: '/dieu-khoan-su-dung/' },
        ],
      },
    ];

    return (
      <div className="bg-white pb-16">
        <Breadcrumb items={[{ label: 'Sitemap HTML' }]} />
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-8 space-y-8">
          <h1 className="font-display text-3xl font-extrabold text-[#062443]">
            Sơ Đồ Website (Sitemap HTML)
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sitemapGroups.map((grp) => (
              <div key={grp.title} className="rounded-2xl border border-slate-200 p-6 bg-[#F0F9FF]/50">
                <h2 className="font-display text-base font-bold text-[#062443] mb-3">
                  {grp.title}
                </h2>
                <ul className="space-y-2 text-sm text-[#0284C7]">
                  {grp.links.map((lk) => (
                    <li key={lk.slug}>
                      <button
                        type="button"
                        onClick={() => onNavigate(lk.slug)}
                        className="hover:underline text-left cursor-pointer"
                      >
                        {lk.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return render404();

  function render404() {
    return (
      <div className="bg-white py-20 px-4 text-center space-y-4">
        <p className="text-5xl font-extrabold text-[#DC2626] tabular-nums">404</p>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443]">
          Không tìm thấy nội dung yêu cầu
        </h1>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được chuyển sang chuyên mục khác.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#062443] hover:bg-[#0284C7] text-white text-sm font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay về Trang chủ</span>
        </button>
      </div>
    );
  }
}
