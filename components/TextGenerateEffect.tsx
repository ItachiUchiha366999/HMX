"use client";
import { useEffect, useRef } from "react";
import { motion, useAnimationControls } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
  inView = false,
  onCompleteScrollLock,
  hasAnimated = false,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  inView?: boolean;
  onCompleteScrollLock?: () => void;
  hasAnimated?: boolean;
}) => {
  const controls = useAnimationControls();
  const scope = useRef(null);
  let wordsArray = words.split(" ");
  useEffect(() => {
    if (inView) {
      controls.start(i => ({
        opacity: 1,
        filter: filter ? "blur(0px)" : "none",
        transition: {
          duration: duration ? duration : 1,
          delay: i * 0.2,
          onComplete: () => {
            if (onCompleteScrollLock && i === wordsArray.length - 1) {
              onCompleteScrollLock();
            }
          }
        }
      }));
    } else {
      controls.start({ opacity: 0, filter: filter ? "blur(10px)" : "none" });
    }
  }, [controls, filter, duration, words, inView, onCompleteScrollLock]);

  const renderWords = () => {
    if (hasAnimated && !inView) {
      // After first animation, just show all words visible, no animation
      return (
        <div>
          {wordsArray.map((word, idx) => (
            <span key={word + idx} className="opacity-100" style={{ filter: "none" }}>{word + " "}</span>
          ))}
        </div>
      );
    }
    return (
      <div ref={scope}>
        {wordsArray.map((word, idx) => (
          <motion.span
            key={word + idx}
            className="opacity-0"
            style={{ filter: filter ? "blur(10px)" : "none" }}
            custom={idx}
            animate={controls}
            initial={{ opacity: 0, filter: filter ? "blur(10px)" : "none" }}
          >
            {word + " "}
          </motion.span>
        ))}
      </div>
    );
  };

  return (
    <div className={cn("font-bold", className)}>
      <div className="mt-4">
        <div className="text-white text-2xl leading-snug tracking-wide">
          {renderWords()}
        </div>
      </div>
    </div>
  );
}; 