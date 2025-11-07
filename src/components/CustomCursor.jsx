import { useEffect, useRef } from "react";

export default function CustomCursor() {
  // Disable on touch / reduced motion
  if (
    typeof window !== "undefined" &&
    (window.matchMedia("(pointer: coarse)").matches ||
     window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  ) {
    return null;
  }

  const ref = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(0);
  const idleT = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    el.style.opacity = "0";

    const onMove = (e) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      idleT.current = performance.now();
      el.style.opacity = "1";
      if (!raf.current) loop();
    };

    const loop = () => {
      raf.current = requestAnimationFrame(loop);
      // LERP – sklandus vijimasis
      pos.current.x += (target.current.x - pos.current.x) * 0.18;
      pos.current.y += (target.current.y - pos.current.y) * 0.18;
      el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      // pasislėpti jei 1.2s nėra judesio
      if (performance.now() - idleT.current > 1200) el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        top: 0, left: 0,
        width: 12, height: 12,
        borderRadius: 9999,
        // paprastas kontūras (stabiliau nei mix-blend-mode)
        border: "2px solid rgba(255,255,255,.9)",
        background: "transparent",
        pointerEvents: "none",
        transform: "translate3d(-50%,-50%,0)",
        willChange: "transform",
        backfaceVisibility: "hidden",
        zIndex: 9999,
        transition: "opacity .25s ease",
      }}
    />
  );
}
