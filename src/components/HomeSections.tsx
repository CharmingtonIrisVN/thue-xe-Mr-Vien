import { useState } from 'react';
import {
  ArrowRight,
  Car,
  Check,
  ChevronDown,
  Compass,
  Headset,
  MapPin,
  MessageCircle,
  MessageSquareQuote,
  PhoneCall,
  Play,
  ShieldCheck,
  Sparkles,
  Tag,
  Video,
} from 'lucide-react';
import {
  ARTICLES,
  COMPANY_SETTINGS,
  DESTINATIONS,
  FAQS,
  GALLERY_ITEMS,
  IMAGES,
  PRICING_ROWS,
  ROUTES,
  SEO_TAGS,
  SERVICES,
  TOURS,
  TRANSLATIONS,
  VEHICLE_CATEGORIES,
  VEHICLES,
  VIDEO_ITEMS,
} from '../data/siteData';
import type { Lang, PageSlug, PricingRow, VideoItem } from '../types/site';
import { ConsultationForm } from './ConsultationForm';
import { ResilientImage } from './ResilientImage';

interface HomeSectionsProps {
  lang: Lang;
  onNavigate: (slug: PageSlug) => void;
  onOpenConsult: (defaultService?: string) => void;
  onOpenLightbox: (index: number) => void;
  onOpenVideo: (video: VideoItem) => void;
}

export function HomeSections({
  lang,
  onNavigate,
  onOpenConsult,
  onOpenLightbox,
  onOpenVideo,
}: HomeSectionsProps) {
  const t = TRANSLATIONS[lang];
  const [fleetTab, setFleetTab] = useState<'all' | 'electric' | 'travel'>('all');
  const [pricingTab, setPricingTab] = useState<PricingRow['tab']>('electric');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const visibleVehicles =
    fleetTab === 'all' ? VEHICLES : VEHICLES.filter((v) => v.group === fleetTab);

  const visiblePricing = PRICING_ROWS.filter((r) => r.tab === pricingTab);

  const pricingTabs: { id: PricingRow['tab']; label: string }[] = [
    { id: 'electric', label: 'Xe điện' },
    { id: '4-seat', label: 'Xe 4 chỗ' },
    { id: '7-seat', label: 'Xe 7 chỗ' },
    { id: '16-seat', label: 'Xe 16 chỗ' },
    { id: '29-seat', label: 'Xe 29 chỗ' },
    { id: 'airport', label: 'Đưa đón sân bay' },
    { id: 'interprovince', label: 'Liên tỉnh' },
    { id: 'contract', label: 'Xe hợp đồng' },
  ];

  const whyChooseCards = [
    {
      num: '01',
      title: 'Đa dạng lựa chọn dòng xe',
      desc: 'Kết hợp xe điện cổ điển tham quan nội thành và xe du lịch 4, 7, 16, 29 chỗ phục vụ đường dài.',
      icon: Car,
    },
    {
      num: '02',
      title: 'Linh hoạt theo nhu cầu',
      desc: 'Đáp ứng thuê xe theo giờ, theo chuyến, nửa ngày, cả ngày, đưa đón sân bay và hợp đồng đoàn.',
      icon: Compass,
    },
    {
      num: '03',
      title: 'Trải nghiệm thành phố biển',
      desc: 'Thiết kế không gian mở thân thiện cho gia đình, nhóm bạn dạo mát dọc tuyến đường biển Vũng Tàu.',
      icon: Sparkles,
    },
    {
      num: '04',
      title: 'Liên hệ tư vấn thuận tiện',
      desc: 'Kết nối trực tiếp qua Hotline 0902 579 445, Zalo hoặc Form tư vấn cơ bản 5 trường nhanh gọn.',
      icon: Headset,
    },
    {
      num: '05',
      title: 'Thông tin dịch vụ rõ ràng',
      desc: 'Phân biệt minh bạch phạm vi lưu thông của xe điện tham quan và xe du lịch ô tô liên tỉnh.',
      icon: ShieldCheck,
    },
    {
      num: '06',
      title: 'Hỗ trợ tư vấn lịch trình',
      desc: 'Gợi ý các điểm tham quan Bãi Trước, Bãi Sau, Hải đăng, Hồ Tràm phù hợp thời gian của quý khách.',
      icon: MapPin,
    },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Tham khảo dịch vụ',
      desc: 'Khách hàng xem thông tin xe điện, xe du lịch 4–29 chỗ, bảng giá và lịch trình gợi ý trên website.',
    },
    {
      step: '02',
      title: 'Gửi yêu cầu tư vấn',
      desc: 'Khách hàng điền Form cơ bản 5 trường hoặc liên hệ trực tiếp qua Hotline 0902 579 445 / Zalo.',
    },
    {
      step: '03',
      title: 'Nhận tư vấn và báo giá',
      desc: 'Nhân viên doanh nghiệp trực tiếp trao đổi dòng xe phù hợp, thời gian, lịch trình và báo giá cụ thể.',
    },
    {
      step: '04',
      title: 'Xác nhận và phục vụ',
      desc: 'Hai bên thống nhất thông tin và xác nhận dịch vụ trực tiếp trước khi khởi hành.',
    },
  ];

  return (
    <div>
      {/* SECTION 05: GIỚI THIỆU DOANH NGHIỆP */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[4/3]">
              <ResilientImage
                src={IMAGES.heroCoastal}
                alt="Ảnh minh họa đội xe điện trên đường biển Vũng Tàu"
                className="w-full h-full"
                isIllustrative
                expectedRealFile="Hinh-03-va-08-doi-xe.webp"
                showCaptionBadge
              />
            </div>
            <div className="col-span-5 rounded-2xl overflow-hidden shadow-md border border-slate-200 aspect-[3/4]">
              <ResilientImage
                src={IMAGES.electricRed}
                alt="Ảnh minh họa xe điện cổ điển màu đỏ"
                className="w-full h-full"
                isIllustrative
                expectedRealFile="Hinh-04.webp"
                showCaptionBadge
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-bold text-[#0284C7] tracking-wide">
              {lang === 'vi' ? 'GIỚI THIỆU DỊCH VỤ' : 'ABOUT OUR SERVICE'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#062443] leading-tight">
              {lang === 'vi'
                ? 'Đa dạng dòng xe – Đồng hành trọn vẹn tại Vũng Tàu'
                : 'Electric Sightseeing & Private Travel Fleet in Vung Tau'}
            </h2>
            <p className="text-base text-[#1E293B] leading-relaxed">
              <strong>{COMPANY_SETTINGS.brandNameVi}</strong> cung cấp giải pháp di chuyển du lịch
              linh hoạt tại thành phố biển: từ trải nghiệm xe điện cổ điển dạo mát ven biển đến
              dịch vụ xe du lịch 4, 7, 16, 29 chỗ phục vụ gia đình, đoàn khách, đưa đón sân bay và
              hành trình liên tỉnh.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#1E293B] pt-1">
              {[
                'Xe điện tham quan & xe điện cổ điển',
                'Xe điện phục vụ đoàn khách, sự kiện',
                'Xe du lịch 4, 7, 16, 29 chỗ có tài xế',
                'Đưa đón sân bay Tân Sơn Nhất & liên tỉnh',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-slate-500">
              {lang === 'vi'
                ? 'Định hướng phục vụ minh bạch: tư vấn trực tiếp theo nhu cầu thực tế, không tự động xác nhận đơn trên website.'
                : 'Transparent consultation: direct confirmation with our team tailored to your exact itinerary.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/gioi-thieu/')}
                className="px-5 py-3 rounded-lg bg-[#062443] hover:bg-[#0284C7] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                Tìm hiểu thêm
              </button>
              <button
                type="button"
                onClick={() => onOpenConsult()}
                className="px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.ctaConsult}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: DANH MỤC 6 NHÓM DÒNG XE CHÍNH (3 cột x 2 hàng) */}
      <section className="py-16 lg:py-20 bg-[#F0F9FF] border-y border-sky-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">DANH MỤC PHƯƠNG TIỆN</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                6 Nhóm Xe Điện &amp; Xe Du Lịch Phục Vụ Tại Vũng Tàu
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/xe-du-lich/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer whitespace-nowrap"
            >
              <span>Xem tất cả danh mục</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {VEHICLE_CATEGORIES.map((cat) => (
              <article
                key={cat.id}
                className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={cat.image}
                      alt={lang === 'vi' ? cat.nameVi : cat.nameEn}
                      className="w-full h-full"
                      isIllustrative={cat.isIllustrative}
                      expectedRealFile={cat.expectedRealFile}
                      showCaptionBadge
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-slate-500">
                      {cat.group === 'electric' ? 'Xe điện tham quan' : 'Xe du lịch có tài xế'}
                      <span aria-hidden="true"> · </span>
                      <span>Vũng Tàu</span>
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#062443] mt-1.5">
                      {lang === 'vi' ? cat.nameVi : cat.nameEn}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {lang === 'vi' ? cat.shortDescVi : cat.shortDescEn}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs text-[#1E293B]">
                      {(lang === 'vi' ? cat.highlightsVi : cat.highlightsEn).map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(cat.slug)}
                    className="px-3.5 py-2 rounded-lg border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#062443] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.ctaDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult(cat.serviceOption)}
                    className="px-3.5 py-2 rounded-lg bg-[#0284C7] hover:bg-[#062443] text-white text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.ctaQuote}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult(cat.serviceOption)}
                    className="ml-auto px-3.5 py-2 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.ctaBookNow}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: ĐỘI XE NỔI BẬT (Simple Category Tabs ONLY) */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">GIỚI THIỆU PHƯƠNG TIỆN</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                Đội Xe Nổi Bật
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: 'Tất cả dòng xe' },
                  { id: 'electric', label: 'Xe điện Vũng Tàu' },
                  { id: 'travel', label: 'Xe du lịch 4–29 chỗ' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFleetTab(tab.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    fleetTab === tab.id
                      ? 'bg-white text-[#062443] shadow-sm'
                      : 'text-slate-600 hover:text-[#062443]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visibleVehicles.map((veh) => (
              <article
                key={veh.id}
                className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <ResilientImage
                      src={veh.image}
                      alt={lang === 'vi' ? veh.nameVi : veh.nameEn}
                      className="w-full h-full"
                      isIllustrative={veh.isIllustrative}
                      expectedRealFile={veh.expectedRealFile}
                      showCaptionBadge
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span>{lang === 'vi' ? veh.typeVi : veh.typeEn}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'vi' ? veh.colorVi : veh.colorEn}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#062443] mt-1">
                      {lang === 'vi' ? veh.nameVi : veh.nameEn}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {lang === 'vi' ? veh.descriptionVi : veh.descriptionEn}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#062443]">
                      <span className="text-slate-500">Số chỗ:</span> {veh.seatsConfirmed}
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#DC2626] tabular-nums">
                      {veh.priceDisplay}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/xe/${veh.slug}`)}
                    className="flex-1 py-2 px-3 rounded-lg border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#062443] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {t.ctaDetails}
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult(veh.serviceOption)}
                    className="flex-1 py-2 px-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    Tư vấn thuê xe
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 08: TOUR XE ĐIỆN & LỊCH TRÌNH THAM KHẢO */}
      <section className="py-16 lg:py-20 bg-[#F0F9FF] border-y border-sky-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-[#059669]">LỊCH TRÌNH THAM KHẢO</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                Tour Xe Điện &amp; Lịch Trình Tham Quan Vũng Tàu
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">
                Các lịch trình dưới đây mang tính chất gợi ý tham khảo. Phạm vi hoạt động thực tế
                của xe điện được xác nhận trực tiếp theo tuyến được phép lưu thông.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/tour/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer whitespace-nowrap"
            >
              <span>Xem tất cả lịch trình</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TOURS.slice(0, 3).map((tour) => (
              <article
                key={tour.id}
                className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <ResilientImage
                      src={tour.image}
                      alt={tour.nameVi}
                      className="w-full h-full"
                      isIllustrative={tour.isIllustrative}
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                      <span className="font-semibold text-[#059669]">{tour.durationVi}</span>
                      <span aria-hidden="true">·</span>
                      <span>{tour.recommendedVehicleVi}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#062443] mt-1.5">
                      {lang === 'vi' ? tour.nameVi : tour.nameEn}
                    </h3>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {lang === 'vi' ? tour.summaryVi : tour.summaryEn}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/tour/${tour.slug}`)}
                    className="flex-1 py-2.5 px-3 rounded-lg border border-slate-200 hover:border-[#0284C7] text-xs font-semibold text-[#062443] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    Xem lịch trình
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenConsult('Tư vấn Tour và lịch trình')}
                    className="flex-1 py-2.5 px-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    Tư vấn lịch trình
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 09: ĐIỂM ĐẾN DU LỊCH NỔI BẬT */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">KHÁM PHÁ THÀNH PHỐ BIỂN</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                Điểm Đến Du Lịch Nổi Bật Tại Vũng Tàu &amp; Vùng Lân Cận
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/dia-diem/')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer whitespace-nowrap"
            >
              <span>Xem 12 điểm đến</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DESTINATIONS.slice(0, 8).map((dest) => (
              <article
                key={dest.id}
                onClick={() => onNavigate(`/dia-diem/${dest.slug}`)}
                className="group cursor-pointer rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={dest.image}
                    alt={dest.nameVi}
                    className="w-full h-full"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#062443]/85 via-[#062443]/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <p className="text-[11px] text-[#06B6D4] font-semibold">{dest.zoneVi}</p>
                    <h3 className="font-display text-lg font-bold">{dest.nameVi}</h3>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {dest.shortDescVi}
                  </p>
                  <p className="text-[11px] text-[#059669] font-medium">
                    {dest.electricPermittedNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10 & SECTION 11: DỊCH VỤ XE DU LỊCH & TUYẾN ĐƯỜNG PHỔ BIẾN */}
      <section className="py-16 lg:py-20 bg-[#F0F9FF] border-y border-sky-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Dịch vụ xe du lịch */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">DỊCH VỤ VẬN CHUYỂN</p>
              <h2 className="font-display text-2xl font-extrabold text-[#062443] mt-1">
                Các Nhóm Dịch Vụ Thuê Xe
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SERVICES.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => onNavigate(`/dich-vu/${srv.slug}`)}
                  className="text-left rounded-xl bg-white border border-slate-200 hover:border-[#0284C7] p-4 shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <h3 className="text-sm font-bold text-[#062443]">{srv.nameVi}</h3>
                  <p className="text-xs text-slate-600 mt-1.5 line-clamp-2 leading-relaxed">
                    {srv.shortDescVi}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-3 text-xs font-semibold text-[#0284C7]">
                    <span>Xem chi tiết</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Tuyến đường du lịch phổ biến */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#DC2626]">XE DU LỊCH 4 – 29 CHỖ</p>
                <h2 className="font-display text-2xl font-extrabold text-[#062443] mt-1">
                  Tuyến Đường Du Lịch &amp; Sân Bay Phổ Biến
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/tuyen-duong/')}
                className="text-xs font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer whitespace-nowrap"
              >
                Xem tất cả
              </button>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-100 shadow-sm overflow-hidden">
              {ROUTES.slice(0, 6).map((route) => (
                <div
                  key={route.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-[#F0F9FF]/60 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/tuyen-duong/${route.slug}`)}
                      className="text-sm font-bold text-[#062443] hover:text-[#0284C7] text-left cursor-pointer"
                    >
                      {route.nameVi}
                    </button>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {route.vehiclesSupportedVi.join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-[#DC2626] tabular-nums">
                      {route.priceDisplay}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenConsult('Xe du lịch liên tỉnh')}
                      className="px-3 py-1.5 rounded-lg bg-[#062443] hover:bg-[#0284C7] text-white text-xs font-semibold cursor-pointer transition-colors"
                    >
                      Tư vấn
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500">
              Lưu ý: Các tuyến đường liên tỉnh và sân bay chỉ áp dụng cho xe du lịch 4, 7, 16, 29
              chỗ, không áp dụng cho xe điện tham quan nội thành.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 12: BẢNG GIÁ DỊCH VỤ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">THÔNG TIN BÁO GIÁ</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                Bảng Giá Dịch Vụ Tham Khảo
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/bang-gia/')}
              className="text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
            >
              Xem trang Bảng giá đầy đủ
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 rounded-xl mb-6">
            {pricingTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPricingTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  pricingTab === tab.id
                    ? 'bg-[#062443] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#062443]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="bg-[#062443] text-white text-xs font-semibold">
                  <th className="py-3.5 px-4">STT</th>
                  <th className="py-3.5 px-4">Tên dịch vụ</th>
                  <th className="py-3.5 px-4">Dòng xe</th>
                  <th className="py-3.5 px-4">Hình thức thuê</th>
                  <th className="py-3.5 px-4">Thời lượng / Tuyến đường</th>
                  <th className="py-3.5 px-4">Giá tham khảo</th>
                  <th className="py-3.5 px-4">Ghi chú</th>
                  <th className="py-3.5 px-4 text-right">Liên hệ tư vấn</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {visiblePricing.map((row) => (
                  <tr key={row.stt} className="hover:bg-[#F0F9FF]/70 transition-colors">
                    <td className="py-3.5 px-4 tabular-nums text-slate-500">{row.stt}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#062443]">{row.serviceNameVi}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.vehicleLineVi}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.rentalFormVi}</td>
                    <td className="py-3.5 px-4 text-slate-700">{row.durationOrRouteVi}</td>
                    <td className="py-3.5 px-4 font-bold text-[#DC2626] tabular-nums whitespace-nowrap">
                      {row.referencePrice}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500">{row.noteVi}</td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenConsult(row.serviceOption)}
                        className="px-3 py-1.5 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Báo giá
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SECTION 13 & 14: VÌ SAO LỰA CHỌN & QUY TRÌNH TƯ VẤN 4 BƯỚC */}
      <section className="py-16 lg:py-20 ocean-gradient text-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-16">
          <div>
            <p className="text-xs font-bold text-[#06B6D4]">GIÁ TRỊ PHỤC VỤ</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              Vì Sao Lựa Chọn Dịch Vụ Của Chúng Tôi
            </h2>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {whyChooseCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.num}
                    className="rounded-2xl bg-white/10 border border-white/15 p-6 backdrop-blur-sm"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-[#06B6D4]/20 text-[#06B6D4] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-bold text-[#FBBF24] tabular-nums">
                        {card.num}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">{card.title}</h3>
                    <p className="text-sm text-sky-100/90 mt-2 leading-relaxed">{card.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-8 border-t border-white/15">
            <p className="text-xs font-bold text-[#FBBF24]">QUY TRÌNH TƯ VẤN TRỰC TIẾP</p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">
              4 Bước Liên Hệ Đặt Xe Nhanh Chóng
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {workflowSteps.map((st) => (
                <div
                  key={st.step}
                  className="rounded-2xl bg-[#041a31]/70 border border-white/10 p-6"
                >
                  <p className="text-2xl font-extrabold text-[#DC2626] tabular-nums">
                    Bước {st.step}
                  </p>
                  <h3 className="font-display text-base font-bold text-white mt-2">{st.title}</h3>
                  <p className="text-xs text-sky-100/85 mt-2 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 15, 16, 17: THƯ VIỆN ẢNH, VIDEO & ĐÁNH GIÁ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-16">
          {/* Hình ảnh */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold text-[#0284C7]">THƯ VIỆN HÌNH ẢNH</p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                  Hình Ảnh Đội Xe &amp; Hành Trình Vũng Tàu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/hinh-anh/')}
                className="text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
              >
                Mở toàn bộ thư viện
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  className="group text-left rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden">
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
                    <p className="text-xs text-[#0284C7] font-semibold">{item.groupLabelVi}</p>
                    <p className="text-sm font-bold text-[#062443] mt-1">{item.titleVi}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Slide Video & Đánh giá khách hàng (Honest Empty / Unconfigured States) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#F0F9FF] p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#062443]">
                    Slide Video Giới Thiệu
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('/video/')}
                  className="text-xs font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
                >
                  Trang Video
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {VIDEO_ITEMS.map((vid) => (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => onOpenVideo(vid)}
                    className="group text-left rounded-xl bg-white border border-slate-200 overflow-hidden hover:border-[#0284C7] transition-all cursor-pointer"
                  >
                    <div className="relative aspect-video">
                      <ResilientImage src={vid.posterSrc} alt={vid.titleVi} className="w-full h-full" />
                      <div className="absolute inset-0 bg-[#062443]/45 flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-white/90 text-[#DC2626] flex items-center justify-center shadow">
                          <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-bold text-[#062443] line-clamp-2">{vid.titleVi}</p>
                      <p className="text-[11px] text-slate-500 mt-1">{vid.durationLabel}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquareQuote className="w-5 h-5 text-[#0284C7]" aria-hidden="true" />
                  <h3 className="font-display text-xl font-bold text-[#062443]">
                    Đánh Giá Khách Hàng
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Khu vực hiển thị phản hồi thực tế từ khách hàng đã trải nghiệm dịch vụ xe điện và
                  xe du lịch Vũng Tàu.
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-[#F0F9FF] border border-sky-200 p-5 text-sm text-[#062443]">
                <p className="font-semibold">Trạng thái: Chưa cập nhật đánh giá thực tế trong bản demo</p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Hệ thống chỉ hiển thị phản hồi và hình ảnh khách hàng đã xác thực, được phép
                  công bố; không tạo số sao hoặc đánh giá giả.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18 & 19: CẨM NANG DU LỊCH & TAGS SEO */}
      <section className="py-16 lg:py-20 bg-[#F0F9FF] border-y border-sky-100">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 space-y-14">
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold text-[#0284C7]">TIN TỨC &amp; KINH NGHIỆM</p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#062443] mt-1">
                  Cẩm Nang Du Lịch Vũng Tàu
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/cam-nang-du-lich/')}
                className="text-sm font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
              >
                Xem tất cả bài viết
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {ARTICLES.map((art) => (
                <article
                  key={art.id}
                  className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <ResilientImage src={art.image} alt={art.titleVi} className="w-full h-full" />
                    </div>
                    <div className="p-5">
                      <p className="text-xs text-slate-500">
                        <span>{art.categoryVi}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{art.publishedDate}</span>
                      </p>
                      <h3 className="font-display text-base font-bold text-[#062443] mt-1.5 line-clamp-2">
                        {art.titleVi}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                        {art.excerptVi}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/cam-nang-du-lich/${art.slug}`)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0284C7] hover:text-[#DC2626] cursor-pointer"
                    >
                      <span>Đọc thêm</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* SECTION 19: TAGS SEO */}
          <div className="pt-8 border-t border-sky-200">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold text-[#062443]">
                  Chủ Đề &amp; Từ Khóa Dịch Vụ (Tags SEO)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/tags/')}
                className="text-xs font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
              >
                Quản lý &amp; Xem tất cả Tags
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {SEO_TAGS.map((tag) => (
                <button
                  key={tag.slug}
                  type="button"
                  onClick={() => onNavigate(`/tags/${tag.slug}`)}
                  className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#0284C7] hover:text-[#0284C7] text-xs font-medium text-[#1E293B] transition-colors cursor-pointer"
                >
                  {tag.nameVi}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 20: GỬI YÊU CẦU ĐẶT XE & TƯ VẤN LỊCH TRÌNH (Đúng 5 trường) */}
      <section id="tu-van-dat-xe" className="py-16 lg:py-20 ocean-gradient">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 text-white flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-bold text-[#06B6D4]">LIÊN HỆ TƯ VẤN TRỰC TIẾP</p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                Kết nối nhanh với đội ngũ điều hành tại Vũng Tàu
              </h2>
              <p className="text-sm text-sky-100 leading-relaxed">
                Quý khách có thể gửi thông tin qua biểu mẫu bên cạnh hoặc gọi trực tiếp để trao đổi
                dòng xe, lịch trình và nhận báo giá phù hợp nhất.
              </p>

              <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[16/10]">
                <ResilientImage
                  src={IMAGES.electricWhite}
                  alt="Ảnh minh họa xe điện cổ điển Vũng Tàu"
                  className="w-full h-full"
                  isIllustrative
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={COMPANY_SETTINGS.hotlineHref}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DC2626] hover:bg-[#991B1B] text-white text-sm font-bold shadow transition-colors tabular-nums"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Gọi {COMPANY_SETTINGS.hotlineDisplay}</span>
              </a>
              <a
                href={COMPANY_SETTINGS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#062443] hover:bg-sky-50 text-sm font-bold shadow transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
                <span>Nhắn Zalo tư vấn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 coastal-glass rounded-2xl border border-white/40 shadow-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#062443]">
              {t.formHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-1.5 mb-6">{t.formDesc}</p>
            <ConsultationForm lang={lang} onNavigate={onNavigate} />
          </div>
        </div>
      </section>

      {/* SECTION 21 & 22: CÂU HỎI THƯỜNG GẶP & LIÊN HỆ BẢN ĐỒ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold text-[#0284C7]">GIẢI ĐÁP THÔNG TIN</p>
                <h2 className="font-display text-2xl font-extrabold text-[#062443] mt-1">
                  Câu Hỏi Thường Gặp
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/cau-hoi-thuong-gap/')}
                className="text-xs font-semibold text-[#0284C7] hover:text-[#062443] cursor-pointer"
              >
                Xem toàn bộ FAQ
              </button>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F0F9FF]/50 transition-colors"
                    >
                      <div>
                        <span className="block text-[11px] font-semibold text-[#0284C7]">
                          {faq.groupVi}
                        </span>
                        <span className="font-semibold text-sm text-[#062443]">
                          {faq.questionVi}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answerVi}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#F0F9FF] border border-sky-200 p-6 space-y-5">
            <div>
              <p className="text-xs font-bold text-[#0284C7]">THÔNG TIN LIÊN HỆ</p>
              <h2 className="font-display text-2xl font-extrabold text-[#062443] mt-1">
                {COMPANY_SETTINGS.brandNameVi}
              </h2>
            </div>

            <div className="space-y-3 text-sm text-[#1E293B]">
              <p>
                <strong className="text-[#062443]">Hotline:</strong>{' '}
                <a href={COMPANY_SETTINGS.hotlineHref} className="font-bold text-[#DC2626] tabular-nums">
                  {COMPANY_SETTINGS.hotlineDisplay}
                </a>
              </p>
              <p>
                <strong className="text-[#062443]">Zalo:</strong>{' '}
                <a
                  href={COMPANY_SETTINGS.zaloHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0284C7] underline"
                >
                  zalo.me/0902579445
                </a>
              </p>
              <p>
                <strong className="text-[#062443]">Địa chỉ:</strong> {COMPANY_SETTINGS.address}
              </p>
              <p>
                <strong className="text-[#062443]">Giờ hoạt động:</strong>{' '}
                {COMPANY_SETTINGS.operatingHours}
              </p>
              <p>
                <strong className="text-[#062443]">Email:</strong> {COMPANY_SETTINGS.email}
              </p>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-5 text-center space-y-2">
              <MapPin className="w-7 h-7 text-[#0284C7] mx-auto" aria-hidden="true" />
              <p className="text-sm font-bold text-[#062443]">Vị trí bản đồ Google Maps</p>
              <p className="text-xs text-slate-600 leading-relaxed">{COMPANY_SETTINGS.mapNote}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
