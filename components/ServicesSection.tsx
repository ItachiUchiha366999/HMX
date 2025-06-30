"use client"

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
// @ts-ignore
import SplitType from 'split-type';
// @ts-ignore
import Lenis from 'lenis';

const serviceNames = [
  "AI BUSINESS SOLUTIONS",
  "WEBSITE DEVELOPMENT",
  "APP DEVELOPMENT",
  "GAME DEVELOPMENT",
  "SOCIAL MEDIA MARKETING",
  "EVENTS & COMMUNITY",
  "BUSINESS ANALYTICS & MANAGEMENT",
];

const servicesCopy = [
  "Streamline workflows and boost efficiency with intelligent, custom-built AI systems tailored to your business.",
  "Design and build fast, responsive, and visually stunning websites optimized for performance and user experience.",
  "Craft scalable, high-performance mobile and web apps that deliver seamless functionality and modern UI.",
  "Create immersive gaming experiences with engaging mechanics, rich graphics, and cross-platform compatibility.",
  "Grow your brand with strategic campaigns, content creation, and performance-driven social media management.",
  "Plan and execute impactful corporate events while building authentic community engagement both online and offline.",
  "Develop data-backed strategies to scale operations, optimize resources, and achieve long-term business goals.",
];

const serviceImages = [
  "/services/1.jpg",
  "/services/2.jpg",
  "/services/3.jpg",
  "/services/4.jpg",
  "/services/5.jpg",
  "/services/6.jpg",
  "/services/7.jpg",
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const serviceCopyRef = useRef<HTMLParagraphElement>(null);
  const splitInstance = useRef<any>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!sectionRef.current) return;
    const numCards = serviceNames.length;

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 2,
      touchMultiplier: 2,
    });
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.lagSmoothing(0);

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: `+=${(numCards - 1) * 100}vh`,
      pin: true,
      scrub: 1,
      snap: 1 / (numCards - 1),
      onUpdate: (self) => {
        const progress = self.progress;
        let idx = Math.round(progress * (numCards - 1));
        if (idx < 0) idx = 0;
        if (idx > numCards - 1) idx = numCards - 1;
        setActiveIndex(idx);
      },
    });
    return () => {
      st.kill();
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }, [activeIndex]);

  // Animate description text on activeIndex change
  useEffect(() => {
    if (!serviceCopyRef.current) return;
    if (splitInstance.current) splitInstance.current.revert();
    splitInstance.current = new SplitType(serviceCopyRef.current, { types: 'lines' });
    gsap.set(splitInstance.current.lines, { opacity: 0, y: 20 });
    gsap.to(splitInstance.current.lines, {
      opacity: 1,
      y: 0,
      duration: 0.25,
      stagger: 0.025,
      ease: 'power3.out',
    });
    // Cleanup on unmount
    return () => {
      if (splitInstance.current) splitInstance.current.revert();
    };
  }, []);

  return (
    <div ref={sectionRef} className="relative w-full min-h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Progress Bar */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 h-3/4 w-2 flex flex-col items-center z-20">
        <div className="relative w-full h-full bg-gray-200 rounded-full">
          <div
            className="absolute left-0 top-0 w-full bg-black rounded-full transition-all duration-300"
            style={{
              height: `${((activeIndex + 1) / serviceNames.length) * 100}%`
            }}
          />
        </div>
      </div>
      {activeIndex >= 0 && activeIndex < serviceNames.length && (
        <div ref={cardRef} className="w-full h-full flex items-center justify-center">
          <div className="flex w-full h-full max-w-7xl mx-auto items-center justify-between px-12">
            {/* Left: Service Name */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <h1 className="text-white text-5xl md:text-6xl font-extrabold uppercase text-center drop-shadow-lg">
                {serviceNames[activeIndex]}
              </h1>
            </div>
            {/* Right: Image and Description */}
            <div className="flex-1 flex flex-col items-center justify-center">
              <div
                className="w-[400px] h-[300px] overflow-hidden shadow-lg mb-8 bg-black"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 90% 100%, 0 100%)' }}
              >
                <img src={serviceImages[activeIndex]} alt={serviceNames[activeIndex]} className="w-full h-full object-cover" />
              </div>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-[400px] text-base !text-white font-medium mt-4 drop-shadow-lg"
              >
                {servicesCopy[activeIndex]}
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
