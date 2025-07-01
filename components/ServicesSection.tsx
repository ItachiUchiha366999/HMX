"use client"

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
// @ts-ignore
import SplitType from 'split-type';
// @ts-ignore
import Lenis from 'lenis';
import StarBorder from './StarBorder';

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
      {activeIndex >= 0 && activeIndex < serviceNames.length && (
        <div ref={cardRef} className="w-full h-full flex items-center justify-center">
          <div className="flex flex-col md:flex-row w-full h-full max-w-7xl mx-auto items-center justify-between px-4 md:px-12 gap-8 md:gap-0">
            {/* Left: Service Name */}
            <motion.div
              className="flex-1 flex flex-col items-center justify-center mb-6 md:mb-0"
              key={`left-${activeIndex}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <h1 className="text-white text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase text-center drop-shadow-lg orbitron">
                {serviceNames[activeIndex]}
              </h1>
            </motion.div>
            {/* Progress Bar Between Columns */}
            <div className="h-16 w-2 md:h-3/4 md:w-3 flex flex-col items-center justify-center my-4 md:my-0">
              <StarBorder as="div" className="relative w-full h-full rounded-full" color="cyan" speed="5s" thickness={3}>
                <div className="w-full h-full rounded-full bg-gray-200/70 relative overflow-hidden">
                  <motion.div
                    className="absolute left-0 top-0 w-full bg-black rounded-full"
                    initial={false}
                    animate={{ height: `${((activeIndex + 1) / serviceNames.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 22 }}
                    style={{
                      position: 'absolute',
                      left: 0,
                      top: 0,
                      width: '100%',
                      background: 'black',
                    }}
                  />
                </div>
              </StarBorder>
            </div>
            {/* Right: Image and Description */}
            <motion.div
              className="flex-1 flex flex-col items-center justify-center"
              key={`right-${activeIndex}`}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            >
              <motion.div
                className="w-full max-w-xs sm:max-w-md md:max-w-lg h-48 sm:h-64 md:h-[300px] overflow-hidden shadow-lg mb-6 md:mb-8 bg-black"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 90% 100%, 0 100%)' }}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                <img src={serviceImages[activeIndex]} alt={serviceNames[activeIndex]} className="w-full h-full object-cover" />
              </motion.div>
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
                className="w-full max-w-xs sm:max-w-md md:max-w-lg text-sm sm:text-base md:text-lg !text-white font-medium mt-2 md:mt-4 drop-shadow-lg orbitron text-center"
              >
                {servicesCopy[activeIndex]}
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
