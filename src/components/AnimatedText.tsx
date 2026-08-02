import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import type { MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

interface AnimatedCharacterProps {
  character: string;
  progress: MotionValue<number>;
  start: number;
  end: number;
}

function AnimatedCharacter({
  character,
  progress,
  start,
  end,
}: AnimatedCharacterProps) {
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0" aria-hidden="true">
        {character === ' ' ? '\u00A0' : character}
      </span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {character === ' ' ? '\u00A0' : character}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  const characters = Array.from(text);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {characters.map((character, index) => {
        const start = index / characters.length;
        const end = Math.min((index + 1) / characters.length + 0.12, 1);

        return (
          <AnimatedCharacter
            key={`${character}-${index}`}
            character={character}
            progress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}
