'use client';

import { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "Wearing their jewelry feels like carrying a piece of art. Every detail is pure elegance and timeless.",
    name: "Sofia Laurent",
    title: "Paris, France"
  },
  {
    quote: "The craftsmanship is extraordinary. Their pieces have become my most cherished heirlooms.",
    name: "Meera Patel",
    title: "Mumbai, India"
  },
  {
    quote: "An experience of quiet luxury. The attention to detail and personal care is unmatched.",
    name: "Isabella Moreau",
    title: "Monaco"
  }
];

export default function LuxuryTestimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-scroll testimonials every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[#f8f7f5]">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wider text-[#1a1a1a]">
            Client Stories
          </h2>
          <div className="w-16 h-px bg-[#c6a972]/30 mx-auto mt-8"></div>
        </div>

        {/* Testimonial Display */}
        <div className="min-h-[320px] md:min-h-[280px] flex items-center justify-center">
          <div className="max-w-3xl text-center transition-all duration-700 ease-out">
            
            {/* Elegant Quote Mark */}
            <div className="text-[#c6a972] text-7xl md:text-8xl leading-none mb-6 opacity-30">
              “
            </div>

            <p 
              className="text-[#1a1a1a] text-2xl md:text-3xl lg:text-[32px] leading-tight md:leading-snug font-light tracking-wide"
              style={{ fontFamily: 'var(--font-title)' }}
            >
              {testimonials[activeIndex].quote}
            </p>

            <div className="mt-12">
              <p 
                className="text-lg tracking-wider text-[#1a1a1a]"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                {testimonials[activeIndex].name}
              </p>
              <p className="text-[#6b6659] text-sm tracking-widest uppercase mt-1">
                {testimonials[activeIndex].title}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-3 mt-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? 'w-8 bg-[#c6a972]' 
                  : 'w-2.5 bg-[#d4d0c8] hover:bg-[#c6a972]/60'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}