"use client"

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface HexagonHUDProps {
  width: number;
  height: number;
  position: 'left' | 'right';
  isVisible: boolean;
}

const HexagonHUD = ({ width, height, position, isVisible }: HexagonHUDProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const hexSize = 30;
  const gap = 10;
  const glowIntensity = useRef(0.3);
  const targetGlow = useRef(0.7);
  const isIncreasing = useRef(true);

  useEffect(() => {
    if (!isVisible) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = width;
    canvas.height = height;

    const drawHexagon = (x: number, y: number, size: number, alpha: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI * 2) / 6;
        const xPos = x + size * Math.cos(angle);
        const yPos = y + size * Math.sin(angle);
        if (i === 0) {
          ctx.moveTo(xPos, yPos);
        } else {
          ctx.lineTo(xPos, yPos);
        }
      }
      ctx.closePath();

      // Reduced glow effect for transparency
      const gradient = ctx.createRadialGradient(
        x, y, 0,
        x, y, size * 1.5
      );
      gradient.addColorStop(0, `rgba(0, 255, 255, ${alpha * 0.4})`);
      gradient.addColorStop(1, 'rgba(0, 255, 255, 0)');

      ctx.fillStyle = gradient;
      ctx.fill();

      // Border with reduced opacity
      ctx.strokeStyle = `rgba(0, 200, 255, ${alpha * 0.3})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    };

    const drawGrid = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const deltaTime = time - lastTimeRef.current;
      lastTimeRef.current = time;

      // Animate glow intensity
      if (isIncreasing.current) {
        glowIntensity.current += deltaTime * 0.001;
        if (glowIntensity.current >= targetGlow.current) {
          isIncreasing.current = false;
          targetGlow.current = 0.2 + Math.random() * 0.5;
        }
      } else {
        glowIntensity.current -= deltaTime * 0.0005;
        if (glowIntensity.current <= 0.2) {
          isIncreasing.current = true;
          targetGlow.current = 0.7 + Math.random() * 0.3;
        }
      }

      ctx.clearRect(0, 0, width, height);

      const hexWidth = (Math.sqrt(3) * hexSize) + gap;
      const hexHeight = (2 * hexSize) + gap;

      const cols = Math.ceil(width / (hexWidth * 0.75)) + 1;
      const rows = Math.ceil(height / (hexSize * 1.5)) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = (col * hexWidth * 0.75) + (row % 2 === 0 ? 0 : hexWidth * 0.375);
          const y = row * (hexSize * 0.75 + gap * 0.5);

          // Add some randomness to the animation
          const offsetX = Math.sin((time * 0.001) + (row * 0.5) + (col * 0.3)) * 5;
          const offsetY = Math.cos((time * 0.001) + (row * 0.4) + (col * 0.2)) * 5;

          // Vary the alpha based on position and time for a scanning effect
          const distance = Math.sqrt(Math.pow(x - width/2, 2) + Math.pow(y - height/2, 2));
          const scanPos = ((time * 0.08) % (Math.max(width, height) * 1.5)) - (Math.max(width, height) * 0.25);
          const scanWidth = Math.max(width, height) * 0.2;
          const scanEffect = Math.max(0, 1 - Math.abs(scanPos - distance) / scanWidth);

          // Reduced base alpha for transparency
          const alpha = 0.02 + (scanEffect * 0.15 * glowIntensity.current);

          drawHexagon(x + offsetX, y + offsetY, hexSize * 0.8, alpha);
        }
      }

      // Draw HUD elements with reduced opacity
      if (position === 'left') {
        drawHudElements(ctx, width, height, time, 0.05);
      } else {
        drawHudElements(ctx, width, height, time, 0.95);
      }

      animationFrameRef.current = requestAnimationFrame(drawGrid);
    };

    const drawHudElements = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number, xPosRatio: number) => {
      const x = width * xPosRatio;
      const segmentHeight = height / 8;

      // Draw vertical line with reduced opacity
      ctx.beginPath();
      const lineAlpha = 0.08 + Math.sin(time * 0.002) * 0.03;
      ctx.strokeStyle = `rgba(0, 200, 255, ${lineAlpha})`;
      ctx.lineWidth = 1.5;
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();

      // Draw horizontal segments with reduced opacity
      for (let i = 0; i < 8; i++) {
        const y = i * segmentHeight;
        const segmentGlow = 0.3 + (Math.sin(time * 0.001 + i) * 0.5 + 0.5) * 0.7;

        // Draw solid horizontal line
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0, 200, 255, ${0.05 + segmentGlow * 0.08})`;
        ctx.lineWidth = 1.2;
        ctx.moveTo(x - 50, y + segmentHeight * 0.5);
        ctx.lineTo(x + 50, y + segmentHeight * 0.5);
        ctx.stroke();

        // Add connection points at ends with reduced glow
        const pointSize = 1.5 + segmentGlow * 1.5;
        const gradient = ctx.createRadialGradient(
          x - 50, y + segmentHeight * 0.5, 0,
          x - 50, y + segmentHeight * 0.5, pointSize * 1.5
        );
        gradient.addColorStop(0, `rgba(0, 200, 255, ${0.35 + segmentGlow * 0.15})`);
        gradient.addColorStop(1, 'rgba(0, 200, 255, 0)');

        // Left point
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(x - 50, y + segmentHeight * 0.5, pointSize, 0, Math.PI * 2);
        ctx.fill();

        // Right point
        gradient.addColorStop(0, `rgba(0, 200, 255, ${0.25 + segmentGlow * 0.1})`);
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(x + 50, y + segmentHeight * 0.5, pointSize * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Add some random data points with reduced opacity
        if (i % 2 === 0) {
          const dataValue = Math.floor(Math.random() * 100);
          ctx.font = '10px monospace';
          ctx.fillStyle = `rgba(0, 255, 255, ${0.25 + segmentGlow * 0.25})`;
          const textX = position === 'left' ? x + 50 : x - 50 - 30;
          const textY = y + segmentHeight * 0.5 + 3;
          ctx.textAlign = position === 'left' ? 'left' : 'right';
          ctx.fillText(`${dataValue}%`, textX, textY);
        }
      }
    };

    animationFrameRef.current = requestAnimationFrame(drawGrid);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [width, height, position, isVisible]);

  return (
    <motion.canvas
      ref={canvasRef}
      className={`absolute top-0 ${position === 'left' ? 'left-0' : 'right-0'} pointer-events-none`}
      style={{
        width: `${width}px`,
        height: `${height}px`,
        opacity: isVisible ? 0.6 : 0,
        transition: 'opacity 0.5s ease-in-out',
      }}
    />
  );
};

export default HexagonHUD;