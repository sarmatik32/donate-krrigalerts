import React from 'react';

export const Snowfall: React.FC = () => {
  const flakes = Array.from({ length: 42 }, (_, index) => {
    const size = 3 + ((index * 5) % 7);
    return {
      left: `${(index * 37 + 11) % 100}%`,
      width: `${size}px`,
      height: `${size}px`,
      duration: `${8 + (index % 9)}s`,
      delay: `${-((index * 1.7) % 12)}s`,
      opacity: 0.45 + (index % 5) * 0.11,
    };
  });

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-[5] select-none"
      aria-hidden="true"
    >
      {flakes.map((flake, index) => (
        <span
          key={index}
          className={`snowflake snowflake-${index % 3}`}
          style={{
            left: flake.left,
            width: flake.width,
            height: flake.height,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
        />
      ))}
    </div>
  );
};
