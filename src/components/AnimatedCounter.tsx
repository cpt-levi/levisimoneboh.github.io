import { useEffect, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  delay?: number;
}

const AnimatedCounter = ({ target, suffix = "+", label, sublabel, delay = 0 }: AnimatedCounterProps) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(timeout);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    const duration = target > 100 ? 2000 : 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [started, target]);

  const displayValue = target > 100 ? count.toLocaleString() : `${count}${suffix}`;

  return (
    <div className="flex flex-col gap-1">
      <span className="text-3xl font-bold leading-none text-primary" style={{ fontFamily: "'Syne', sans-serif" }}>
        {displayValue}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </span>
      {sublabel && (
        <span className="font-serif text-[10px] italic text-muted-foreground/70">
          {sublabel}
        </span>
      )}
    </div>
  );
};

export default AnimatedCounter;
