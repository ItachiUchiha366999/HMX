"use client"

import { motion } from 'framer-motion';
import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import { CompanyMarquee } from './CompanyMarquee';

gsap.registerPlugin(ScrollTrigger);

const textVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8,
      ease: "easeOut"
    }
  }
};

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLImageElement | null>(null);
  const figureRef = useRef<HTMLImageElement | null>(null);
  const bgTextRef = useRef<HTMLSpanElement | null>(null);

  useLayoutEffect(() => {
    let floatTween: gsap.core.Tween | undefined, blurTween: gsap.core.Tween | undefined, figScroll: gsap.core.Tween | undefined, bgTextScroll: gsap.core.Tween | undefined;

    if (figureRef.current) {
      blurTween = gsap.fromTo(
        figureRef.current,
        { filter: 'blur(24px) drop-shadow(0 8px 32px rgba(0,0,0,0.7))' },
        { filter: 'blur(0px) drop-shadow(0 8px 32px rgba(0,0,0,0.7))', duration: 1.2, ease: 'power2.out' }
      );

      floatTween = gsap.to(figureRef.current, {
        y: '+=30',
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    }

    if (heroRef.current && figureRef.current && bgRef.current) {
      figScroll = gsap.to(figureRef.current, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top+=300',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }

    if (heroRef.current && bgTextRef.current) {
      bgTextScroll = gsap.to(bgTextRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top+=300',
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });
    }

    return () => {
      if (floatTween) floatTween.kill();
      if (blurTween) blurTween.kill();
      if (figScroll) figScroll.kill();
      if (bgTextScroll) bgTextScroll.kill();
      ScrollTrigger.getAll().forEach((trigger: any) => trigger.kill());
    };
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-[110vh] w-full overflow-x-hidden bg-black">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        src="/hero-bg2.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <img
        ref={figureRef}
        src="/hanu.png"
        alt="Hero Figure"
        className="pointer-events-none select-none absolute top-1/2 left-1/2 z-10 w-[500px] max-w-[80vw] -translate-x-1/2 -translate-y-1/2 opacity-90"
        style={{ filter: 'drop-shadow(0 8px 32px rgba(0,0,0,0.7)) blur(0px)' }}
        aria-hidden="true"
        draggable={false}
      />

      {/* SCROLL DOWN text below mascot */}
      <div className="absolute left-1/2 top-[78%] z-20 -translate-x-1/2 flex justify-center items-center w-full pointer-events-none select-none">
        <span className="font-extrabold text-white text-base md:text-lg tracking-widest orbitron" style={{ fontFamily: 'Orbitron, sans-serif', letterSpacing: '0.2em' }}>SCROLL DOWN</span>
      </div>

      {/* HANUMATRIX background text */}
      <div className="absolute top-1/2 left-1/2 z-0 -translate-x-1/2 -translate-y-1/2 w-full flex justify-center items-center pointer-events-none select-none">
        <span ref={bgTextRef} className="font-extrabold text-[8vw] text-white opacity-50 tracking-widest orbitron" style={{ fontFamily: 'Orbitron, sans-serif' }}>HANUMATRIX</span>
      </div>

      {/* Removed heading, subheading, and buttons */}
      {/* Removed BUSINESSes text */}

      {/* 
      <div className="absolute bottom-[20%] left-0 w-full z-30">
        <CompanyMarquee />
      </div> 
      */}
    </div>
  );
} 