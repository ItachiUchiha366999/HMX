import { useEffect, useRef, useMemo } from 'react';
import gsap from 'gsap';

type TechStackHUDProps = {
  techStack: string[];
  isVisible: boolean;
  color: string;
};

export const TechStackHUD = ({ techStack, isVisible, color }: TechStackHUDProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hasAnimated = useRef(false);

  // Initialize text refs array
  useEffect(() => {
    textRefs.current = textRefs.current.slice(0, techStack.length);
  }, [techStack]);

  useEffect(() => {
    if (!isVisible || !containerRef.current || hasAnimated.current) return;

    // Clear any existing text
    textRefs.current.forEach((ref, i) => {
      if (ref) ref.textContent = '';
    });

    const tl = gsap.timeline({
      onComplete: () => {
        hasAnimated.current = true;
      }
    });

    // Fade in container
    tl.to(containerRef.current, {
      opacity: 1,
      x: 0,
      duration: 0.5
    });

    // Create typing animation for each tech stack item
    techStack.forEach((tech, index) => {
      const element = textRefs.current[index];
      if (!element) return;
      
      // Set text directly without cursor
      element.textContent = tech;
      
      // Fade in the entire text at once
      tl.to(element, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Add small delay between items
      if (index < techStack.length - 1) {
        tl.to({}, { duration: 0.1 });
      }
    });

    return () => {
      tl.kill();
    };
  }, [isVisible, techStack]);

  useEffect(() => {
    if (!isVisible && hasAnimated.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        x: 20,
        duration: 0.3,
        onComplete: () => {
          hasAnimated.current = false;
        }
      });
    }
  }, [isVisible]);

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        right: '40px',
        top: '50%',
        transform: 'translateY(-50%)',
        opacity: 0,
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '15px',
        fontFamily: "'Courier New', 'Monaco', 'Menlo', monospace",
        fontSize: '0.7rem',
        fontWeight: '500',
        color: '#ffffff',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        textShadow: `
          0 0 10px rgba(0, 255, 255, 0.8),
          0 0 20px rgba(0, 255, 255, 0.5),
          2px 2px 0px rgba(0, 150, 255, 0.5)
        `,
        pointerEvents: 'none',
        maxWidth: '240px',
        background: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(5px)',
        borderRadius: '8px',
        border: '1px solid rgba(0, 255, 255, 0.2)',
        boxShadow: '0 0 20px rgba(0, 255, 255, 0.15)'
      }}
    >
      {techStack.map((tech, index) => {
        // Create a ref callback that handles the ref assignment
        const setRef = (el: HTMLDivElement | null) => {
          if (el) {
            textRefs.current[index] = el;
          }
        };
        
        return (
          <div 
            key={index}
            ref={setRef}
            className="tech-stack-item"
            style={{
              opacity: 0,
              whiteSpace: 'nowrap',
              lineHeight: '1.6',
              position: 'relative',
              padding: '6px 8px',
              background: 'rgba(0, 255, 255, 0.05)',
              border: '1px solid rgba(0, 255, 255, 0.2)',
              borderRadius: '4px',
              transition: 'all 0.3s ease',
              transform: 'translateX(10px)'
            }}
          />
        );
      })}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Share+Tech+Mono&display=swap');
        
        .tech-stack-item {
          position: relative;
          overflow: hidden;
        }
        
        .tech-stack-item::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          height: 100%;
          width: 2px;
          background: linear-gradient(
            to bottom,
            transparent,
            #00ffff,
            transparent
          );
          opacity: 0.7;
          transition: all 0.3s ease;
        }
        
        .tech-stack-item:hover {
          background: rgba(0, 255, 255, 0.1) !important;
          transform: translateX(0) !important;
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
};
