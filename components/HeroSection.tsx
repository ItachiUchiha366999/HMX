"use client"

import React from 'react';
import SciFiUI from './SciFiUI';

const color = {
  light: '#fff',
  dark: '#1a1a2a',
  red: '#ff2d55',
  grey: '#cccccc',
};

const HeroSection = () => {

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@100;400;700;900&display=swap');
        body {
          font-family: 'Orbitron', monospace;
          font-weight: 100;
          background: transparent;
          color: ${color.light};
        }
        .hero {
          position: relative;
          height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          background: transparent;
        }
        .hanumatrix-text {
          font: normal 8vw/1.25 'Orbitron', monospace;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: ${color.light};
          text-shadow: 0 0 10px ${color.light};
          z-index: 20;
          position: relative;
          display: block;
          margin: 0;
          opacity: 1;
        }
      `}</style>
      <SciFiUI />
      <section className="hero">
        <h1 className="hanumatrix-text">HANUMATRIX</h1>
      </section>
    </>
  );
};

export default HeroSection;