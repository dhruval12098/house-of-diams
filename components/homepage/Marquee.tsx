'use client';

export default function LuxuryMarquee() {
  const phrases = [
    "Timeless Craftsmanship",
    "Fine Diamonds",
    "Modern Elegance",
    "Artisanal Excellence",
    "Eternal Beauty",
    "Heritage in Every Piece",
    "Bespoke Brilliance"
  ];

  return (
    <section className="relative py-10 md:py-14 bg-[#f8f7f5] overflow-hidden border-t border-b border-[#e5e2db]">
      <div className="relative flex items-center">
        
        {/* Left Fade Gradient */}
        <div className="absolute left-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
             style={{
               background: 'linear-gradient(to right, #f8f7f5 0%, rgba(248, 247, 245, 0) 100%)'
             }}
        />
        
        {/* Right Fade Gradient */}
        <div className="absolute right-0 top-0 bottom-0 w-24 md:w-40 z-10 pointer-events-none"
             style={{
               background: 'linear-gradient(to left, #f8f7f5 0%, rgba(248, 247, 245, 0) 100%)'
             }}
        />

        {/* Marquee Container */}
        <div 
          className="flex items-center gap-12 md:gap-16 whitespace-nowrap marquee-track"
          onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'}
          onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}
        >
          {/* First set of phrases */}
          {phrases.map((phrase, index) => (
            <div key={index} className="flex items-center gap-12 md:gap-16 text-[#1a1a1a]">
              <span 
                className="text-2xl md:text-[28px] lg:text-[32px] tracking-[0.08em] font-light"
                style={{ fontFamily: "var(--font-title)" }}
              >
                {phrase}
              </span>
              <span className="text-[#c6a972] text-xl md:text-2xl">•</span>
            </div>
          ))}

          {/* Duplicate for seamless loop */}
          {phrases.map((phrase, index) => (
            <div key={`dup-${index}`} className="flex items-center gap-12 md:gap-16 text-[#1a1a1a]">
              <span 
                className="font-serif text-2xl md:text-[28px] lg:text-[32px] tracking-[0.08em] font-light"
              >
                {phrase}
              </span>
              <span className="text-[#c6a972] text-xl md:text-2xl">•</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          animation: marquee 45s linear infinite;
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}