"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HeroSection: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const pill = pillRef.current;
    if (!hero || !pill) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=800",
          scrub: true,
          pin: true,
        },
      });

      // STEP 1: expand + morph
      tl.to(pill, {
        width: "55vw",
        height: "45vh",
        borderRadius: "0px",
        ease: "power2.out",
      });

      // STEP 2: slight upward movement (feels like entering next section)
      tl.to(
        pill,
        {
          y: 30,
          ease: "power2.out",
        },
        "<" // runs together with previous
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="h-screen w-full bg-[#faf8f5] flex flex-col items-center justify-center px-6 gap-4 overflow-hidden"
    >
      {/* TOP TEXT */}
      <div className="w-80 h-20 flex items-center justify-center text-5xl">
        <h1>Crafted</h1>
      </div>

      {/* PILL */}
      <div
        ref={pillRef}
        className="overflow-hidden"
        style={{
          width: "320px",
          height: "80px",
          borderRadius: "50px",
        }}
      >
        <img
          src="https://i.pinimg.com/736x/ad/dc/5b/addc5b20a662030008b6196f8ea43da7.jpg"
          className="w-full h-full object-cover object-center"
          alt=""
        />
      </div>

      {/* TEXT */}
      <div className="text-5xl">with</div>
      <div className="text-5xl text-center"><h1>Creativity & love</h1></div>

      <div className="w-80 text-center text-xs">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;