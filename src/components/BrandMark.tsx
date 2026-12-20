import { useState } from 'react';

interface BrandMarkProps {
  compact?: boolean;
}

const LOGO_SRC = '/assets/aistudio/photo_6143322952083117741_x_e455d239.jpg';

export function BrandMark({ compact = false }: BrandMarkProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <a
      href="#top"
      aria-label="RAXI WIN Home"
      className="group inline-flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e7b54c]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0304]"
    >
      {/* Logo icon tightly cropped to eliminate white rounded corners of the source JPG */}
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e7b54c]/55 bg-[#4a0a08] shadow-[0_6px_18px_-6px_rgba(201,40,29,0.55)] transition-transform duration-200 group-hover:scale-[1.03] ${
          compact ? 'h-9 w-9' : 'h-10 w-10 sm:h-11 sm:w-11'
        }`}
      >
        {!imageError ? (
          <img
            src={LOGO_SRC}
            alt="RAXI WIN logo"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full scale-[1.12] object-cover"
          />
        ) : (
          <span className="font-display text-base font-bold text-[#f3c969]">
            R
          </span>
        )}
      </span>

      <span
        className={`font-display font-semibold tracking-[0.14em] ${
          compact ? 'text-base' : 'text-lg sm:text-[1.22rem]'
        }`}
      >
        <span className="gold-text">RAXI</span>
        <span className="ml-1.5 text-[#fcf7ee]">WIN</span>
      </span>
    </a>
  );
}
