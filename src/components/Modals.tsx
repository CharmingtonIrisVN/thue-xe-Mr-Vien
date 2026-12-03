import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, PhoneCall, VideoOff, X } from 'lucide-react';
import { COMPANY_SETTINGS, TRANSLATIONS } from '../data/siteData';
import type { GalleryItem, Lang, PageSlug, VideoItem } from '../types/site';
import { ConsultationForm } from './ConsultationForm';
import { ResilientImage } from './ResilientImage';

interface ConsultationModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  defaultService?: string;
  onNavigate: (slug: PageSlug) => void;
}

export function ConsultationModal({
  open,
  onClose,
  lang,
  defaultService,
  onNavigate,
}: ConsultationModalProps) {
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#062443]/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={t.formHeading}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ocean-gradient px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-bold">{t.formHeading}</h3>
            <p className="text-xs sm:text-sm text-sky-100 mt-1">{t.formDesc}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F0F9FF] border border-sky-200 px-4 py-3 text-sm">
            <span className="font-medium text-[#062443]">
              {lang === 'vi' ? 'Cần tư vấn nhanh qua điện thoại?' : 'Need immediate assistance?'}
            </span>
            <div className="flex items-center gap-3">
              <a
                href={COMPANY_SETTINGS.hotlineHref}
                className="inline-flex items-center gap-1.5 font-bold text-[#DC2626] hover:text-[#991B1B] tabular-nums"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>{COMPANY_SETTINGS.hotlineDisplay}</span>
              </a>
              <span className="text-slate-300">|</span>
              <a
                href={COMPANY_SETTINGS.zaloHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0284C7] hover:text-[#062443]"
              >
                Zalo
              </a>
            </div>
          </div>

          <ConsultationForm
            lang={lang}
            defaultService={defaultService}
            onNavigate={(slug) => {
              onClose();
              onNavigate(slug);
            }}
          />
        </div>
      </div>
    </div>
  );
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (next: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#062443] rounded-2xl overflow-hidden shadow-2xl border border-white/15"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng ảnh"
          className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/50 hover:bg-black/75 text-white cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative aspect-video bg-black">
          <ResilientImage src={item.src} alt={item.titleVi} className="w-full h-full" />
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            aria-label="Ảnh trước"
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            aria-label="Ảnh tiếp theo"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/85 text-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-base">{item.titleVi}</p>
            <p className="text-xs text-sky-200 mt-1">{item.captionVi}</p>
          </div>
          <span className="text-xs text-sky-300 tabular-nums">
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}

interface VideoModalProps {
  video: VideoItem | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [video, onClose]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#062443] text-white border border-white/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <h4 className="font-bold text-base">{video.titleVi}</h4>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng Video"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-8 text-center space-y-3 bg-[#03172d]">
          <div className="w-14 h-14 mx-auto rounded-full bg-white/10 flex items-center justify-center text-[#06B6D4]">
            <VideoOff className="w-7 h-7" aria-hidden="true" />
          </div>
          <p className="font-semibold text-base">Video thực tế chưa được cập nhật</p>
          <p className="text-sm text-sky-200 max-w-md mx-auto leading-relaxed">
            {video.descriptionVi}
          </p>
        </div>
      </div>
    </div>
  );
}
