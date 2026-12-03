export type Lang = 'vi' | 'en';

export type PageSlug =
  | '/'
  | '/gioi-thieu/'
  | '/xe-dien-vung-tau/'
  | '/xe-dien-vung-tau/xe-dien-co-dien/'
  | '/xe-dien-vung-tau/xe-dien-doan-khach/'
  | '/xe-du-lich/'
  | '/xe-du-lich/4-cho/'
  | '/xe-du-lich/7-cho/'
  | '/xe-du-lich/16-cho/'
  | '/xe-du-lich/29-cho/'
  | '/dich-vu/'
  | '/tour/'
  | '/dia-diem/'
  | '/tuyen-duong/'
  | '/bang-gia/'
  | '/hinh-anh/'
  | '/video/'
  | '/cam-nang-du-lich/'
  | '/tags/'
  | '/cau-hoi-thuong-gap/'
  | '/dat-xe/'
  | '/lien-he/'
  | '/chinh-sach-bao-mat/'
  | '/chinh-sach-dich-vu/'
  | '/dieu-khoan-su-dung/'
  | '/sitemap/'
  | '/admin/'
  | '/404/'
  | `/xe/${string}`
  | `/dich-vu/${string}`
  | `/tour/${string}`
  | `/dia-diem/${string}`
  | `/tuyen-duong/${string}`
  | `/cam-nang-du-lich/${string}`
  | `/tags/${string}`;

export interface CompanySettings {
  brandNameVi: string;
  brandNameEn: string;
  legalEntityNote: string;
  sloganVi: string;
  sloganEn: string;
  subSlogansVi: string[];
  hotlineDisplay: string;
  hotlineHref: string;
  zaloHref: string;
  email: string;
  address: string;
  taxId: string;
  operatingHours: string;
  serviceAreaVi: string;
  serviceAreaEn: string;
  socialLinks: {
    label: string;
    platform: 'facebook' | 'youtube' | 'tiktok' | 'zalo';
    href: string;
    confirmed: boolean;
  }[];
  mapNote: string;
}

export interface BannerSlide {
  id: string;
  titleVi: string;
  titleEn: string;
  subtitleVi: string;
  subtitleEn: string;
  image: string;
  imageAltVi: string;
  imageAltEn: string;
  isIllustrative: boolean;
  expectedRealFile: string;
  primaryServiceGroup: string;
}

export interface VehicleCategory {
  id: string;
  slug: PageSlug;
  group: 'electric' | 'travel';
  nameVi: string;
  nameEn: string;
  shortDescVi: string;
  shortDescEn: string;
  highlightsVi: string[];
  highlightsEn: string[];
  image: string;
  isIllustrative: boolean;
  expectedRealFile: string;
  serviceOption: string;
}

export interface VehicleItem {
  id: string;
  slug: string;
  categoryId: string;
  group: 'electric' | 'travel';
  nameVi: string;
  nameEn: string;
  typeVi: string;
  typeEn: string;
  seatsConfirmed: string;
  colorVi: string;
  colorEn: string;
  energyVi: string;
  amenitiesVi: string[];
  luggageNoteVi: string;
  driverNoteVi: string;
  scopeVi: string;
  descriptionVi: string;
  descriptionEn: string;
  priceDisplay: string;
  image: string;
  galleryImages: { src: string; captionVi: string; isIllustrative: boolean; expectedRealFile: string }[];
  isIllustrative: boolean;
  expectedRealFile: string;
  serviceOption: string;
  suitableForVi: string[];
  relatedTagSlugs: string[];
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: 'electric' | 'travel' | 'transfer';
  nameVi: string;
  nameEn: string;
  shortDescVi: string;
  shortDescEn: string;
  detailVi: string;
  suitableVehiclesVi: string[];
  scopeNoteVi: string;
  serviceOption: string;
  image: string;
  isIllustrative: boolean;
}

export interface TourStop {
  order: string;
  placeVi: string;
  placeEn: string;
  activityVi: string;
}

export interface TourItem {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  durationVi: string;
  durationEn: string;
  recommendedVehicleVi: string;
  summaryVi: string;
  summaryEn: string;
  experienceVi: string;
  operatingNoticeVi: string;
  stops: TourStop[];
  image: string;
  isIllustrative: boolean;
}

export interface DestinationItem {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  zoneVi: string;
  electricPermittedNote: string;
  shortDescVi: string;
  shortDescEn: string;
  activitiesVi: string[];
  guideVi: string;
  image: string;
  isIllustrative: boolean;
}

export interface RouteItem {
  id: string;
  slug: string;
  nameVi: string;
  nameEn: string;
  fromVi: string;
  toVi: string;
  vehiclesSupportedVi: string[];
  electricAllowed: boolean;
  summaryVi: string;
  priceDisplay: string;
  notesVi: string;
}

export interface PricingRow {
  stt: number;
  tab:
    | 'electric'
    | '4-seat'
    | '7-seat'
    | '16-seat'
    | '29-seat'
    | 'airport'
    | 'interprovince'
    | 'contract';
  serviceNameVi: string;
  vehicleLineVi: string;
  rentalFormVi: string;
  durationOrRouteVi: string;
  referencePrice: string;
  noteVi: string;
  serviceOption: string;
}

export interface GalleryItem {
  id: string;
  group:
    | 'electric-red'
    | 'electric-white'
    | 'electric-modern'
    | 'travel-car'
    | 'fleet'
    | 'journey';
  groupLabelVi: string;
  titleVi: string;
  captionVi: string;
  src: string;
  isIllustrative: boolean;
  expectedRealFile: string;
}

export interface VideoItem {
  id: string;
  titleVi: string;
  descriptionVi: string;
  sourceType: 'unconfigured';
  posterSrc: string;
  durationLabel: string;
}

export interface ArticleItem {
  id: string;
  slug: string;
  categoryVi: string;
  titleVi: string;
  titleEn: string;
  excerptVi: string;
  contentVi: string[];
  publishedDate: string;
  image: string;
  isIllustrative: boolean;
  tagSlugs: string[];
}

export interface SeoTagItem {
  slug: string;
  nameVi: string;
  groupVi: 'Xe điện' | 'Xe du lịch' | 'Khu vực' | 'Tuyến đường' | 'Điểm đến' | 'Nhu cầu' | 'Dịch vụ';
  primaryKeyword: string;
  secondaryKeywords: string[];
  targetRoute: PageSlug;
  seoTitle: string;
  metaDescription: string;
  indexStatus: 'index' | 'noindex';
}

export interface FaqItem {
  id: string;
  groupVi: string;
  questionVi: string;
  answerVi: string;
}

export interface PolicyDoc {
  slug: '/chinh-sach-bao-mat/' | '/chinh-sach-dich-vu/' | '/dieu-khoan-su-dung/';
  titleVi: string;
  updatedLabel: string;
  sections: { heading: string; body: string }[];
}

export interface ConsultationRequestPreview {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  serviceGroup: string;
  notes: string;
  submittedAt: string;
  mode: 'demo-preview';
}
