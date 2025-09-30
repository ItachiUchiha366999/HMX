'use client';

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "../app/ServicesSpotlight.module.css";

const spotlightItems = [
  { name: "AI Business Solutions", img: "/img_1.jpg" },
  { name: "Website Development", img: "/img_2.jpg" },
  { name: "App Development", img: "/img_3.jpg" },
  { name: "Game Development", img: "/img_4.jpg" },
  { name: "Social Media Marketing", img: "/img_5.jpg" },
  { name: "Event & Community", img: "/img_6.jpg" },
  { name: "Business Analytics & Management", img: "/img_7.jpg" },
];

export default function ServicesSpotlight() {
  const titlesContainerRef = useRef<HTMLDivElement>(null);
  const imagesContainerRef = useRef<HTMLDivElement>(null);
  const spotlightHeaderRef = useRef<HTMLDivElement>(null);
  const titlesContainerElementRef = useRef<HTMLDivElement>(null);
  const introTextRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];
  const bgImgRef = useRef<HTMLDivElement>(null);
  const bgImgImgRef = useRef<HTMLImageElement>(null);
  const bgImgImg2Ref = useRef<HTMLImageElement>(null);
  const spotlightSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Config
    const config = {
      gap: 0.1, // Reduced gap for more even spacing
      speed: 0.35, // Adjusted speed for smoother transitions
      arcRadius: 500,
    };

    // Lenis smooth scroll
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // DOM elements
    const titlesContainer = titlesContainerRef.current!;
    const imagesContainer = imagesContainerRef.current!;
    const spotlightHeader = spotlightHeaderRef.current!;
    const titlesContainerElement = titlesContainerElementRef.current!;
    const introTextElements = introTextRefs.map(ref => ref.current!);
    const bgImg = bgImgRef.current!;
    const bgImgImg = bgImgImgRef.current!;
    const bgImgImg2 = bgImgImg2Ref.current!;
    
    // Set up crossfade system with transition tracking
    let currentImageRef = bgImgImg;
    let nextImageRef = bgImgImg2;
    let isTransitioning = false;
    gsap.set(bgImgImg2, { opacity: 0 });

    // Clear containers
    titlesContainer.innerHTML = "";
    imagesContainer.innerHTML = "";

    // Create elements
    const imageElements: HTMLDivElement[] = [];
    spotlightItems.forEach((item, index) => {
      const titleElement = document.createElement("h1");
      titleElement.textContent = item.name;
      if (index === 0) titleElement.style.opacity = "1";
      titlesContainer.appendChild(titleElement);

      const imgWrapper = document.createElement("div");
      imgWrapper.className = styles["spotlight-img"];
      const imgElement = document.createElement("img");
      imgElement.src = item.img;
      imgElement.alt = "";
      imgWrapper.appendChild(imgElement);
      imagesContainer.appendChild(imgWrapper);
      imageElements.push(imgWrapper);
    });

    const titleElements = titlesContainer.querySelectorAll("h1");
    let currentActiveIndex = 0;

    const containerWidth = window.innerWidth * 0.3;
    const containerHeight = window.innerHeight;
    const arcStartX = containerWidth - 220;
    const arcStartY = -200;
    const arcEndY = containerHeight + 200;
    const arcControlPointX = arcStartX + config.arcRadius;
    const arcControlPointY = containerHeight / 2;

    function getBezierPosition(t: number) {
      const x =
        (1 - t) * (1 - t) * arcStartX +
        2 * (1 - t) * t * arcControlPointX +
        t * t * arcStartX;
      const y =
        (1 - t) * (1 - t) * arcStartY +
        2 * (1 - t) * t * arcControlPointY +
        t * t * arcEndY;
      return { x, y };
    }

    function getImgProgressState(index: number, overallProgress: number) {
      const startTime = index * config.gap;
      const endTime = startTime + config.speed;

      if (overallProgress < startTime) return -1;
      if (overallProgress > endTime) return 2;

      return (overallProgress - startTime) / config.speed;
    }

    imageElements.forEach((img) => gsap.set(img, { opacity: 0 }));

    // Ensure section starts fully visible
    gsap.set(spotlightSectionRef.current, { opacity: 1 });

    ScrollTrigger.create({
      trigger: spotlightSectionRef.current,
      start: "top top",
      end: `+=${window.innerHeight * 8}px`,
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      onUpdate: (self) => {
        const progress = self.progress;

        if (progress <= 0.15) {
          const animationProgress = progress / 0.15;

          const moveDistance = window.innerWidth * 0.6;
          gsap.set(introTextElements[0], {
            x: -animationProgress * moveDistance,
          });
          gsap.set(introTextElements[1], {
            x: animationProgress * moveDistance,
          });
          gsap.set(introTextElements[0], { opacity: 1 });
          gsap.set(introTextElements[1], { opacity: 1 });

          gsap.set(bgImg, {
            transform: `scale(${animationProgress})`,
          });
          gsap.set(bgImgImg, {
            transform: `scale(${1.5 - animationProgress * 0.5})`,
          });

          imageElements.forEach((img) => gsap.set(img, { opacity: 0 }));
          spotlightHeader.style.opacity = "0";
          gsap.set(titlesContainerElement, {
            "--before-opacity": "0",
            "--after-opacity": "0",
          });
          gsap.set(titlesContainer, { opacity: 0, pointerEvents: 'none' });
        } else if (progress > 0.15 && progress <= 0.2) {
          gsap.set(bgImg, { transform: "scale(1)" });
          gsap.set(bgImgImg, { transform: "scale(1)" });

          gsap.set(introTextElements[0], { opacity: 0 });
          gsap.set(introTextElements[1], { opacity: 0 });

          imageElements.forEach((img) => gsap.set(img, { opacity: 0 }));
          spotlightHeader.style.opacity = "1";
          gsap.set(titlesContainerElement, {
            "--before-opacity": "1",
            "--after-opacity": "1",
          });
          gsap.set(titlesContainer, { opacity: 0, pointerEvents: 'none' });
        } else if (progress > 0.2 && progress <= 0.85) {
          gsap.set(bgImg, { transform: "scale(1)" });
          gsap.set(bgImgImg, { transform: "scale(1)" });

          gsap.set(introTextElements[0], { opacity: 0 });
          gsap.set(introTextElements[1], { opacity: 0 });

          spotlightHeader.style.opacity = "1";
          gsap.set(titlesContainerElement, {
            "--before-opacity": "1",
            "--after-opacity": "1",
          });
          gsap.set(titlesContainer, { opacity: 1, pointerEvents: 'auto' });

          // Synchronize text scrolling with image animations
          const switchProgress = (progress - 0.2) / 0.65;
          const viewportHeight = window.innerHeight;
          const titlesContainerHeight = titlesContainer.scrollHeight;
          const startPosition = viewportHeight;
          const targetPosition = -titlesContainerHeight;
          const totalDistance = startPosition - targetPosition;
          const currentY = startPosition - switchProgress * totalDistance;

          gsap.set(titlesContainer, {
            transform: `translateY(${currentY}px)`,
          });

          // Synchronize image animations with text position
          imageElements.forEach((img, index) => {
            const imageProgress = getImgProgressState(index, switchProgress);

            if (imageProgress < 0 || imageProgress > 1) {
              gsap.set(img, { opacity: 0 });
            } else {
              const pos = getBezierPosition(imageProgress);
              gsap.set(img, {
                x: pos.x - 100,
                y: pos.y - 75,
                opacity: 1,
              });
            }
          });

          // Update active title based on scroll position
          const viewportMiddle = viewportHeight / 2;
          let closestIndex = 0;
          let closestDistance = Infinity;

          titleElements.forEach((title, index) => {
            const titleRect = title.getBoundingClientRect();
            const titleCenter = titleRect.top + titleRect.height / 2;
            const distanceFromCenter = Math.abs(titleCenter - viewportMiddle);

            if (distanceFromCenter < closestDistance) {
              closestDistance = distanceFromCenter;
              closestIndex = index;
            }
          });

          // Update background image and title with smooth crossfade - prevent jittery fast scrolling
          if (closestIndex !== currentActiveIndex && !isTransitioning) {
            isTransitioning = true;
            
            // Smooth title transitions using Lenis scroll timing
            const titleTransitionDuration = 0.4; // Faster for responsiveness
            
            if (titleElements[currentActiveIndex]) {
              gsap.to(titleElements[currentActiveIndex] as HTMLElement, {
                opacity: 0.25,
                duration: titleTransitionDuration,
                ease: "power2.out"
              });
            }
            
            // Smooth new title opacity with slight delay for better flow
            gsap.to(titleElements[closestIndex] as HTMLElement, {
              opacity: 1,
              duration: titleTransitionDuration,
              delay: 0.05,
              ease: "power2.out"
            });
            
            // Crossfade between images with interconnected transitions
            const crossfadeDuration = 0.5; // Faster for fast scrolling
            
            // Kill any existing image animations to prevent overlap
            gsap.killTweensOf([currentImageRef, nextImageRef]);
            
            // Preload next image
            nextImageRef.src = spotlightItems[closestIndex].img;
            
            // Simultaneous crossfade - both animations start together
            const timeline = gsap.timeline({
              onComplete: () => {
                // Swap references for next crossfade
                const temp = currentImageRef;
                currentImageRef = nextImageRef;
                nextImageRef = temp;
                isTransitioning = false;
              }
            });
            
            timeline.to(currentImageRef, {
              opacity: 0,
              duration: crossfadeDuration,
              ease: "power2.inOut"
            }, 0); // Start at time 0
            
            timeline.to(nextImageRef, {
              opacity: 1,
              duration: crossfadeDuration,
              ease: "power2.inOut"
            }, 0); // Start at time 0 (simultaneous)
            
            currentActiveIndex = closestIndex;
          }
        } else if (progress > 0.85) {
          spotlightHeader.style.opacity = "0";
          gsap.set(titlesContainerElement, {
            "--before-opacity": "0",
            "--after-opacity": "0",
          });
          // Hide all images at the end
          imageElements.forEach((img) => gsap.set(img, { opacity: 0 }));
          gsap.set(titlesContainer, { opacity: 0, pointerEvents: 'none' });
        }
      },
    });

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);

  return (
    <section ref={spotlightSectionRef} className={styles.spotlight} id="services">
      <div className={styles["spotlight-intro-text-wrapper"]}>
        <div className={styles["spotlight-intro-text"]} ref={introTextRefs[0]}><p>Our</p></div>
        <div className={styles["spotlight-intro-text"]} ref={introTextRefs[1]}><p>Services</p></div>
      </div>

      <div className={styles["spotlight-bg-img"]} ref={bgImgRef}>
        <img ref={bgImgImgRef} src="/img_1.jpg" alt="" />
        <img ref={bgImgImg2Ref} src="/img_1.jpg" alt="" />
      </div>

      <div className={styles["spotlight-titles-container"]} ref={titlesContainerElementRef}>
        <div className={styles["spotlight-titles"]} ref={titlesContainerRef}></div>
      </div>

      <div className={styles["spotlight-images"]} ref={imagesContainerRef}></div>

      <div className={styles["spotlight-header"]} ref={spotlightHeaderRef}>
        <p>Discover</p>
      </div>
    </section>
  );
}