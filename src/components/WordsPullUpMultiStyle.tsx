import { useRef } from "react";
import { motion, useInView } from "motion/react";

export interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  className?: string; // Container className
}

export function WordsPullUpMultiStyle({ segments, className = "" }: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  // Map each segment's words, keeping their original styling
  const allWords: { word: string; className: string }[] = [];
  
  segments.forEach((segment) => {
    const words = segment.text.split(" ");
    words.forEach((word) => {
      if (word.length > 0) {
        allWords.push({
          word,
          className: segment.className || "",
        });
      }
    });
  });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1], // Cinematic smooth ease
      },
    },
  };

  return (
    <motion.div
      id="words-pull-up-multi-container"
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap justify-center ${className}`}
    >
      {allWords.map((item, idx) => (
        <motion.span
          key={idx}
          variants={wordVariants}
          className={`inline-block mr-[0.25em] last:mr-0 ${item.className}`}
        >
          {item.word}
        </motion.span>
      ))}
    </motion.div>
  );
}
