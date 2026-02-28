import { useEffect, useState } from "react";

export function useCountUp(target: string, isActive: boolean, duration = 1500) {
  const [display, setDisplay] = useState(target.replace(/[\d,.]+/, "0"));

  useEffect(() => {
    if (!isActive) return;

    // Extract numeric part (remove commas first for matching)
    const cleaned = target.replace(/,/g, "");
    const numMatch = cleaned.match(/(\d+)/);
    if (!numMatch) {
      setDisplay(target);
      return;
    }

    const numericTarget = parseInt(numMatch[1], 10);
    const matchIndex = cleaned.indexOf(numMatch[1]);
    const prefix = cleaned.substring(0, matchIndex);
    const suffix = cleaned.substring(matchIndex + numMatch[1].length);
    const hasCommas = target.includes(",");

    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numericTarget * eased);

      let formatted = current.toString();
      if (hasCommas) {
        formatted = current.toLocaleString("en-US");
      }

      setDisplay(prefix + formatted + suffix);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplay(target);
      }
    };

    requestAnimationFrame(animate);
  }, [isActive, target, duration]);

  return display;
}
