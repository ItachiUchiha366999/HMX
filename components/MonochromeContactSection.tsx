"use client"
import { MonochromeBackground } from "./monochrome-background"
import { MonochromeHero } from "./monochrome-hero"
import { MonochromeCursor } from "./monochrome-cursor"

export default function MonochromeContactSection() {
  return (
    <div className="relative min-h-screen overflow-hidden monochrome" id="contact">
      <style jsx global>{`
        body.monochrome {
          font-family: "Inter", "Helvetica Neue", Arial, sans-serif;
          overflow-x: hidden;
          cursor: none;
        }

        @keyframes beacon-spin {
          0% {
            transform: rotate(0deg) scale(0.3);
            opacity: 0;
          }
          50% {
            transform: rotate(180deg) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: rotate(360deg) scale(1.5);
            opacity: 0;
          }
        }

        @keyframes beacon-expand {
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @keyframes beacon-core {
          0% {
            transform: scale(1);
            opacity: 0.8;
          }
          100% {
            transform: scale(3);
            opacity: 0;
          }
        }

        @keyframes energy-burst {
          0% {
            transform: rotate(var(--rotation, 0deg)) translateY(-25px) scale(1);
            opacity: 1;
          }
          100% {
            transform: rotate(var(--rotation, 0deg)) translateY(-60px) scale(0);
            opacity: 0;
          }
        }

        .monochrome-button {
          position: relative;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          overflow: hidden;
        }

        .monochrome-button::before {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }

        .monochrome-button:hover::before {
          transform: translateX(100%);
        }

        .monochrome-button:active {
          transform: scale(0.98);
          box-shadow: 0 0 25px rgba(255, 255, 255, 0.5), 0 0 50px rgba(255, 255, 255, 0.3), inset 0 0 15px
            rgba(255, 255, 255, 0.1);
          animation: monochrome-electrify-pulse 0.4s ease-out;
        }

        .monochrome-button:hover {
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.4), 0 0 40px rgba(255, 255, 255, 0.2);
          transform: translateY(-2px);
        }

        @keyframes monochrome-electrify-pulse {
          0% {
            box-shadow: 0 0 25px rgba(255, 255, 255, 0.5), 0 0 50px rgba(255, 255, 255, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(255, 255, 255, 0.7), 0 0 80px rgba(255, 255, 255, 0.4), 0 0 120px rgba(255, 255, 255, 0.2);
          }
          100% {
            box-shadow: 0 0 25px rgba(255, 255, 255, 0.5), 0 0 50px rgba(255, 255, 255, 0.3);
          }
        }

        .monochrome-input:focus {
          transform: scale(1.02);
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.4), 0 0 40px rgba(255, 255, 255, 0.2);
        }
      `}</style>
      <MonochromeBackground />
      <MonochromeCursor />
      <MonochromeHero />
    </div>
  )
}
