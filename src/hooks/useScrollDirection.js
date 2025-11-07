import { useEffect, useRef, useState } from "react";

/**
 * Grąžina:
 * - direction: "up" | "down"
 * - atTop: ar esame labai arti viršaus (visada rodom header)
 */
export default function useScrollDirection({ threshold = 14 } = {}) {
  const [direction, setDirection] = useState("up");
  const [atTop, setAtTop] = useState(true);

  const lastYRef = useRef(0);
  const tickingRef = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y <= 8); // viršuje – visada rodom

      const diff = Math.abs(y - lastYRef.current);
      if (diff < threshold) return;

      const nextDir = y > lastYRef.current ? "down" : "up";
      lastYRef.current = y;

      setDirection(nextDir);
    };

    const onScrollRAF = () => {
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          onScroll();
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    lastYRef.current = window.scrollY;
    setAtTop(window.scrollY <= 8);

    window.addEventListener("scroll", onScrollRAF, { passive: true });
    return () => window.removeEventListener("scroll", onScrollRAF);
  }, [threshold]);

  return { direction, atTop };
}
