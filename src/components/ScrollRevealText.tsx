import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";

interface ScrollRevealTextProps {
  text: string;
  className?: string;
}

export function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom scroll tracking with requested offsets
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");
  const totalChars = characters.length;

  return (
    <div 
      id="scroll-reveal-text-container"
      ref={containerRef} 
      className={`leading-relaxed ${className}`}
    >
      {characters.map((char, idx) => (
        <AnimatedLetter
          key={idx}
          char={char}
          index={idx}
          totalChars={totalChars}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </div>
  );
}

interface AnimatedLetterProps {
  key?: number | string;
  char: string;
  index: number;
  totalChars: number;
  scrollYProgress: MotionValue<number>;
}

function AnimatedLetter({ char, index, totalChars, scrollYProgress }: AnimatedLetterProps) {
  const charProgress = index / totalChars;
  
  // Custom staggered boundaries: [charProgress - 0.1, charProgress + 0.05]
  const start = Math.max(0, charProgress - 0.1);
  const end = Math.min(1, charProgress + 0.05);
  const safeEnd = end <= start ? start + 0.001 : end;

  // Map scroll value to opacity from 0.2 to 1.0 (subtle to bright)
  const opacity = useTransform(scrollYProgress, [start, safeEnd], [0.2, 1]);

  return (
    <motion.span style={{ opacity }} className="inline">
      {char}
    </motion.span>
  );
}
