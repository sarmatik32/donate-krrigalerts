import React from 'react';
import { Cloud } from 'lucide-react';

interface CloudBackgroundProps {
  isAnimationPaused?: boolean;
  isWinterTheme?: boolean;
}

export const CloudBackground: React.FC<CloudBackgroundProps> = ({
  isAnimationPaused = false,
  isWinterTheme = false,
}) => {
  const stars = Array.from({ length: 42 }, (_, index) => ({
    left: `${(index * 53 + 7) % 100}%`,
    top: `${(index * 31 + 9) % 75}%`,
    size: `${2 + (index % 3)}px`,
    delay: `${-((index * 1.3) % 5)}s`,
    duration: `${2.5 + (index % 4)}s`,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {isWinterTheme ? (
        <>
          <div className="absolute inset-0 winter-night-sky" />
          <div className="absolute inset-0 winter-aurora" />
          <div className="absolute top-[9%] right-[12%] w-16 h-16 sm:w-20 sm:h-20 rounded-full winter-moon" />
          <div className="absolute inset-0" aria-hidden="true">
            {stars.map((star, index) => (
              <span
                key={index}
                className={`sky-star sky-star-${index % 3}`}
                style={{
                  left: star.left,
                  top: star.top,
                  width: star.size,
                  height: star.size,
                  animationDelay: star.delay,
                  animationDuration: star.duration,
                  animationPlayState: isAnimationPaused ? 'paused' : 'running',
                }}
              />
            ))}
          </div>
          <div className="absolute bottom-0 inset-x-0 h-28 sm:h-36 winter-snowy-horizon" />
          {!isAnimationPaused && (
            <div className="santa-flight" aria-hidden="true">
              <svg viewBox="0 0 280 90" role="presentation">
                <g className="sleigh-team">
                  <path
                    d="M28 34h145m-138 0 9 10h129"
                    fill="none"
                    stroke="#f8d98b"
                    strokeLinecap="round"
                    strokeWidth="2"
                  />
                  {[0, 1, 2].map((deer) => (
                    <g key={deer} transform={`translate(${32 + deer * 42} 0)`}>
                      <path d="M4 37 10 31l12 1 7 6-7 2-10-1z" fill="#d9e8f4" />
                      <path d="m13 39-2 9m11-9 3 8m-14-15 2-6 4-2m-5 3-5-4m6 3 1-6m1 6 4-3m-1 7 5-1" fill="none" stroke="#d9e8f4" strokeLinecap="round" strokeWidth="2" />
                      <circle cx="27" cy="37" r="1.5" fill="#fb7185" />
                    </g>
                  ))}
                  <path d="M171 32h32l-5 15h-22l-5-15Zm0 15-6 4h35m-23-18 5-12 9 8" fill="#dc2626" stroke="#fecaca" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  <circle cx="193" cy="20" r="5" fill="#f3c9a5" />
                  <path d="m188 18 2-7 8 3 2 6z" fill="#ef4444" />
                  <path d="m188 28-7-8m8 8 9-5" fill="none" stroke="#dc2626" strokeLinecap="round" strokeWidth="5" />
                </g>
              </svg>
            </div>
          )}
        </>
      ) : (
        <>
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#38bdf8] via-[#7dd3fc] to-[#bae6fd]"
            style={{
              backgroundImage: 'linear-gradient(180deg, #0284c7 0%, #38bdf8 35%, #7dd3fc 70%, #bae6fd 100%)'
            }}
          />
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-radial from-white/40 via-sky-100/20 to-transparent blur-3xl rounded-full opacity-80 animate-shimmer" />
          <div className={`${isAnimationPaused ? '' : 'animate-cloud-slow'} absolute inset-0`}>
            <Cloud className="absolute top-[8%] left-[-10%] w-[380px] h-[180px] text-white/45 blur-[1px]" />
            <Cloud className="absolute top-[38%] left-[45%] w-[450px] h-[220px] text-white/40 blur-[1px]" />
            <Cloud className="absolute top-[68%] left-[15%] w-[320px] h-[160px] text-white/35 blur-[2px]" />
          </div>
          <div className={`${isAnimationPaused ? '' : 'animate-cloud-medium'} absolute inset-0`}>
            <Cloud className="absolute top-[22%] left-[-20%] w-[520px] h-[250px] text-white/60 drop-shadow-sm" />
            <Cloud className="absolute top-[52%] left-[30%] w-[480px] h-[230px] text-white/55 drop-shadow-sm" />
          </div>
          <div className={`${isAnimationPaused ? '' : 'animate-cloud-fast'} absolute inset-0`}>
            <Cloud className="absolute top-[2%] left-[60%] w-[600px] h-[280px] text-white/75 drop-shadow-md" />
            <Cloud className="absolute top-[78%] left-[-15%] w-[680px] h-[320px] text-white/70 drop-shadow-lg" />
          </div>
          <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-sky-200/60 via-white/20 to-transparent" />
        </>
      )}
    </div>
  );
};
