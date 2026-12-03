import { useState } from 'react';
import { CarFront } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  isIllustrative?: boolean;
  expectedRealFile?: string;
  showCaptionBadge?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  isIllustrative = false,
  expectedRealFile,
  showCaptionBadge = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#062443] via-[#034078] to-[#0284C7] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-10 h-10 text-[#06B6D4] mb-2" aria-hidden="true" />
        <span className="text-sm font-semibold">{fallbackTitle || alt}</span>
        {expectedRealFile && (
          <span className="mt-1 text-xs text-sky-200">Tệp ảnh dự kiến: {expectedRealFile}</span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F0F9FF] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {showCaptionBadge && isIllustrative && (
        <div className="pointer-events-none absolute bottom-2 left-2 right-2 flex items-center justify-between bg-[#062443]/80 backdrop-blur-sm px-2.5 py-1 rounded text-[11px] text-white">
          <span className="truncate">Ảnh minh họa – cập nhật ảnh đội xe thực tế</span>
          {expectedRealFile && (
            <span className="hidden sm:inline text-sky-200 ml-2 shrink-0">{expectedRealFile}</span>
          )}
        </div>
      )}
    </div>
  );
}
