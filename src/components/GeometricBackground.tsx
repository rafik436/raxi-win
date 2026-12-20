export function GeometricBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base deep obsidian-oxblood gradient matched to the RAXI.WIN logo */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 62% at 50% 34%, rgba(138, 22, 14, 0.56) 0%, rgba(56, 8, 9, 0.72) 44%, rgba(13, 3, 4, 0.98) 84%)',
        }}
      />

      {/* Secondary warm golden crown halo behind hero */}
      <div
        className="animate-ambient absolute left-1/2 top-[28%] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(231, 181, 76, 0.16) 0%, rgba(180, 32, 22, 0.18) 45%, transparent 72%)',
        }}
      />

      {/* Subtle diagonal woven basketweave pattern echoing the RAXI.WIN logo texture */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.18]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="raxi-weave"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <path
              d="M0 0h64v12H0zM0 32h64v12H0z"
              fill="rgba(0,0,0,0.42)"
            />
            <path
              d="M0 0h12v64H0zM32 0h12v64H32z"
              fill="rgba(165, 28, 18, 0.24)"
            />
            <path
              d="M0 12h64M0 44h64M12 0v64M44 0v64"
              stroke="rgba(231, 181, 76, 0.12)"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#raxi-weave)" />
      </svg>

      {/* Subtle golden architectural diamond grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.24]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="gold-hairline" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde9aa" stopOpacity="0" />
            <stop offset="50%" stopColor="#e7b54c" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#b87e1f" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Central nested diamond outlines */}
        <g transform="translate(720 450) rotate(45)">
          <rect
            x="-235"
            y="-235"
            width="470"
            height="470"
            fill="none"
            stroke="url(#gold-hairline)"
            strokeWidth="1"
          />
          <rect
            x="-320"
            y="-320"
            width="640"
            height="640"
            fill="none"
            stroke="url(#gold-hairline)"
            strokeWidth="0.7"
          />
        </g>

        {/* Subtle geometric corner rays */}
        <line
          x1="0"
          y1="210"
          x2="340"
          y2="0"
          stroke="url(#gold-hairline)"
          strokeWidth="0.9"
        />
        <line
          x1="1440"
          y1="210"
          x2="1100"
          y2="0"
          stroke="url(#gold-hairline)"
          strokeWidth="0.9"
        />
        <line
          x1="0"
          y1="690"
          x2="340"
          y2="900"
          stroke="url(#gold-hairline)"
          strokeWidth="0.9"
        />
        <line
          x1="1440"
          y1="690"
          x2="1100"
          y2="900"
          stroke="url(#gold-hairline)"
          strokeWidth="0.9"
        />
      </svg>

      {/* Outer edge vignette keeping center crisp and luminous */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 38%, rgba(8, 1, 2, 0.72) 100%)',
        }}
      />

      {/* Subtle delicate inset border frame visible on larger screens */}
      <div className="absolute inset-4 hidden rounded-2xl border border-[#e7b54c]/12 sm:inset-6 sm:block" />

      {/* Minimal floating diamond accents on desktop flanks */}
      <div className="animate-diamond-drift absolute left-[8%] top-[28%] hidden h-3 w-3 border border-[#e7b54c]/35 lg:block" />
      <div
        className="animate-diamond-drift absolute right-[9%] top-[34%] hidden h-2.5 w-2.5 border border-[#e7b54c]/30 lg:block"
        style={{ animationDelay: '2.5s' }}
      />
      <div
        className="animate-diamond-drift absolute bottom-[24%] left-[12%] hidden h-2 w-2 bg-[#e7b54c]/35 lg:block"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="animate-diamond-drift absolute bottom-[26%] right-[11%] hidden h-3 w-3 border border-[#e7b54c]/25 lg:block"
        style={{ animationDelay: '1.2s' }}
      />
    </div>
  );
}
