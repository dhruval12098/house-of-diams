'use client';

import { useEffect, useRef } from 'react';

const metrics = [
  {
    number: "25",
    suffix: "+",
    label: "Years of Craftsmanship"
  },
  {
    number: "10000",
    suffix: "+",
    label: "Happy Clients"
  },
  {
    number: "50",
    suffix: "+",
    label: "Exclusive Designs"
  },
  {
    number: "100",
    suffix: "%",
    label: "Certified Diamonds"
  },
];

export default function BrandMetrics() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.metric-card');
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add('animate-in');
              }, index * 120);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="py-20 md:py-28 lg:py-32 bg-[#f8f7f5]"
    >
      <style jsx>{`
        .metric-card.animate-in {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
      <div className="max-w-6xl mx-auto px-6 md:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wider text-[#1a1a1a]">
            Our Legacy
          </h2>
          <p className="mt-4 text-[#6b6659] text-sm md:text-base tracking-widest uppercase font-light">
            Excellence in Every Detail
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
          {metrics.map((metric, index) => (
            <div 
              key={index}
              className="metric-card text-center opacity-0 translate-y-8 transition-all duration-1000 ease-out"
            >
              <div className="flex items-baseline justify-center gap-1">
                <span 
                  className="text-[68px] md:text-[80px] lg:text-[92px] leading-none font-light text-[#1a1a1a] tracking-tighter"
                  style={{ fontFamily: 'var(--font-metrics)' }}
                >
                  {metric.number}
                </span>
                <span 
                  className="text-4xl md:text-5xl text-[#c6a972] font-light"
                  style={{ fontFamily: 'var(--font-metrics)' }}
                >
                  {metric.suffix}
                </span>
              </div>

              <p 
                className="mt-3 text-[#4a4639] uppercase text-xs md:text-sm tracking-[0.125em] font-medium"
                style={{ fontFamily: 'var(--font-metrics)' }}
              >
                {metric.label}
              </p>

              {/* Subtle divider */}
              {index !== metrics.length - 1 && (
                <div className="hidden lg:block w-px h-12 bg-[#e5e2db] mx-auto mt-10" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}