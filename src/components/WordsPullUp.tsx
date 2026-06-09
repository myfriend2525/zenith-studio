import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className = "", showAsterisk = false }: WordsPullUpProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-50px" });

  const words = text.split(" ");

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
        ease: [0.16, 1, 0.3, 1], // Custom dramatic ease
      },
    },
  };

  return (
    <motion.div
      id="words-pull-up-container"
      ref={containerRef}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className={`inline-flex flex-wrap justify-center items-center ${className}`}
    >
      {words.map((word, idx) => {
        const isLastWord = idx === words.length - 1;
        return (
          <motion.span
            key={idx}
            variants={wordVariants}
            className={`inline-block whitespace-nowrap mr-[0.2em] last:mr-0 ${isLastWord && showAsterisk ? "relative" : ""}`}
            style={{ color: "#E1E0CC" }}
          >
            {word}
            {isLastWord && showAsterisk && (
              <span 
                id="asterisk"
                className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] font-light leading-none"
                style={{ color: "#E1E0CC" }}
              >
                *
              </span>
            )}
          </motion.span>
        );
      })}
    </motion.div>
  );
}
