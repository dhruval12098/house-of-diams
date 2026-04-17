'use client';

import Link from 'next/link';

export default function LuxuryFooter() {
  return (
    <footer className="bg-[#f1efec] text-[#1a1a1a]">
      
      {/* Top Statement */}
      <div className="pt-20 pb-16 border-b border-[#e5e2db]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p 
            className="text-5xl md:text-6xl lg:text-7xl leading-tight font-light tracking-wider"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Crafted for<br />Timeless Elegance
          </p>
          <div className="w-20 h-px bg-[#c6a972]/40 mx-auto mt-12"></div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="mb-6">
              <span 
                className="text-3xl tracking-[0.15em] font-light"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                House of Diams
              </span>
            </div>
            <p className="max-w-xs text-[#4a4639] leading-relaxed text-[15px] tracking-wide">
              Premium diamonds and exquisite jewelry pieces crafted with perfection for those who appreciate true excellence.
            </p>
            
            <div className="mt-8 flex gap-6 text-sm">
              <Link href="#" className="hover:text-[#c6a972] transition-colors">Instagram</Link>
              <Link href="#" className="hover:text-[#c6a972] transition-colors">Pinterest</Link>
              <Link href="#" className="hover:text-[#c6a972] transition-colors">Contact</Link>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-2">
            <p className="uppercase text-xs tracking-[0.125em] text-[#6b6659] mb-6">Collections</p>
            <ul className="space-y-3 text-[15px]">
              <li><Link href="/collections/rings" className="hover:text-[#c6a972] transition-colors">Rings</Link></li>
              <li><Link href="/collections/necklaces" className="hover:text-[#c6a972] transition-colors">Necklaces</Link></li>
              <li><Link href="/collections/earrings" className="hover:text-[#c6a972] transition-colors">Earrings</Link></li>
              <li><Link href="/collections/bracelets" className="hover:text-[#c6a972] transition-colors">Bracelets</Link></li>
              <li><Link href="/collections/pendants" className="hover:text-[#c6a972] transition-colors">Pendants</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <p className="uppercase text-xs tracking-[0.125em] text-[#6b6659] mb-6">Company</p>
            <ul className="space-y-3 text-[15px]">
              <li><Link href="/about" className="hover:text-[#c6a972] transition-colors">Our Story</Link></li>
              <li><Link href="/craftsmanship" className="hover:text-[#c6a972] transition-colors">Craftsmanship</Link></li>
              <li><Link href="/journal" className="hover:text-[#c6a972] transition-colors">Journal</Link></li>
              <li><Link href="/atelier" className="hover:text-[#c6a972] transition-colors">The Atelier</Link></li>
              <li><Link href="/careers" className="hover:text-[#c6a972] transition-colors">Careers</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="lg:col-span-3">
            <p className="uppercase text-xs tracking-[0.125em] text-[#6b6659] mb-6">Support</p>
            <ul className="space-y-3 text-[15px]">
              <li><Link href="/shipping" className="hover:text-[#c6a972] transition-colors">Shipping &amp; Delivery</Link></li>
              <li><Link href="/returns" className="hover:text-[#c6a972] transition-colors">Returns &amp; Exchanges</Link></li>
              <li><Link href="/care-guide" className="hover:text-[#c6a972] transition-colors">Jewelry Care Guide</Link></li>
              <li><Link href="/faq" className="hover:text-[#c6a972] transition-colors">FAQs</Link></li>
              <li><Link href="/contact" className="hover:text-[#c6a972] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

        </div>

        {/* Newsletter */}
        <div className="mt-20 pt-12 border-t border-[#e5e2db]">
          <div className="max-w-md">
            <p className="uppercase text-xs tracking-[0.125em] text-[#6b6659] mb-2">Stay in our world</p>
            <p className="text-[#4a4639] text-sm mb-6">
              Receive stories of craftsmanship, private collection previews, and seasonal inspirations.
            </p>
            
            <form className="relative group">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-transparent border-b border-[#c6a972]/30 pb-3 text-[#1a1a1a] placeholder:text-[#9c9586] focus:outline-none focus:border-[#c6a972] transition-colors text-sm tracking-wide"
              />
              <button 
                type="submit"
                className="absolute right-0 bottom-3 text-[#c6a972] hover:text-[#1a1a1a] transition-colors text-xl leading-none"
              >
                →
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#e5e2db] py-8">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-[#6b6659]">
            © {new Date().getFullYear()} Luméra. All rights reserved.
          </p>
          
          <div className="flex gap-6 text-xs uppercase tracking-widest text-[#6b6659]">
            <Link href="/privacy" className="hover:text-[#1a1a1a] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1a1a1a] transition-colors">Terms</Link>
            <Link href="/accessibility" className="hover:text-[#1a1a1a] transition-colors">Accessibility</Link>
          </div>

          <p className="text-[#6b6659] text-xs">Handcrafted in India</p>
        </div>
      </div>
    </footer>
  );
}