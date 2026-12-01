"use client";

import { useEffect, useState } from "react";

// Bouton « Devis gratuit » qui reste visible sur mobile une fois le haut de page dépassé,
// et qui s'efface quand la section contact est à l'écran.
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const contact = document.getElementById("contact");
    let nearContact = false;
    const update = () => setShow(window.scrollY > 700 && !nearContact);
    const io = new IntersectionObserver(([e]) => {
      nearContact = e.isIntersecting;
      update();
    });
    if (contact) io.observe(contact);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-4 bottom-4 z-30 transition duration-300 md:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <a
        href="#contact"
        tabIndex={show ? 0 : -1}
        aria-hidden={!show}
        className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-white shadow-[0_16px_40px_-12px_rgba(43,68,214,0.8)]"
      >
        Demander un devis gratuit
      </a>
    </div>
  );
}
