'use client';

import Image from 'next/image';
import { useEffect } from 'react';

const collections = [
  {
    id: 1,
    title: "Eternal Bloom",
    description: "Diamond & Floral Motifs",
    image: "https://i.pinimg.com/474x/5b/ad/d5/5badd5d8835a04c49a3dfadddafb2ee2.jpg", // Replace with your images
  },
  {
    id: 2,
    title: "Heritage Lumière",
    description: "18K Gold & Sapphires",
    image: "https://i.pinimg.com/1200x/4b/e8/31/4be831f8cc9f6b8b05a6fec0deabd4ac.jpg",
  },
  {
    id: 3,
    title: "Midnight Veil",
    description: "Black Diamonds & Onyx",
    image: "https://i.pinimg.com/736x/d3/13/c9/d313c95fdb7c9e82cbed0d094046268f.jpg",
  },
  {
    id: 4,
    title: "Celestial Threads",
    description: "Pearl & Platinum",
    image: "https://i.pinimg.com/1200x/ec/8c/0a/ec8c0a8d93db5bee148a863564e6017e.jpg",
  },
];

export default function FeaturedCollections() {
  useEffect(() => {
    const cards = document.querySelectorAll('.collection-card');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            (entry.target as HTMLElement).style.opacity = '1';
            (entry.target as HTMLElement).style.transform = 'translateY(0)';
          }, index * 100);
        }
      });
    }, { threshold: 0.15 });

    cards.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 lg:py-40 bg-[#f8f7f5] px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-20">
          <span className="tracking-[0.125em] text-xs md:text-sm font-medium text-[#6b6659] uppercase mb-3">
            Collections
          </span>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-wider text-[#1a1a1a] leading-none font-serif">
            Featured Collections
          </h2>
          <div className="w-16 h-px bg-[#c6a972]/30 mt-8"></div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              className="collection-card group cursor-pointer"
              style={{
                opacity: 0,
                transform: 'translateY(40px)',
                transition: 'all 0.9s cubic-bezier(0.25, 0.1, 0.25, 1)',
              }}
            >
              <div className="relative overflow-hidden aspect-[4/5] rounded-3xl">
                <Image
                  src={collection.image}
                  alt={collection.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                {/* Text Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 text-white translate-y-8 group-hover:translate-y-0 transition-all duration-700">
                  <h3 className="text-3xl md:text-4xl font-light tracking-wider font-serif">
                    {collection.title}
                  </h3>
                  <p className="text-sm md:text-base mt-2 opacity-90">
                    {collection.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Explore All Button */}
        <div className="flex justify-center mt-16">
          <a
            href="/collections"
            className="group inline-flex items-center gap-3 px-10 py-4 rounded-full border border-[#c6a972]/40 hover:border-[#c6a972]/70 text-[#1a1a1a] text-sm tracking-widest uppercase transition-all duration-300 hover:bg-[#c6a972]/5"
          >
            Explore All Collections
            <span className="text-[#c6a972] group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}