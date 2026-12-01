"use client";

import { useEffect } from "react";

// Pose --mx / --my (de -20 à 20) sur la page selon la position de la souris.
// Les formes .shape s'en servent pour bouger légèrement, chacune selon sa profondeur.
export default function Parallax() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--mx", ((e.clientX / innerWidth - 0.5) * 40).toFixed(1));
        root.style.setProperty("--my", ((e.clientY / innerHeight - 0.5) * 40).toFixed(1));
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return null;
}
