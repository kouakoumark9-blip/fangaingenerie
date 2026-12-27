"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TARGETS = "h2, p, img, ul.grid > li, ul.border > li, dl > div, ol > li, dl.grid > div";

/**
 * Apparition discrète des blocs au défilement.
 * Rien n'est jamais masqué dans le HTML ni le CSS : l'animation se joue une fois, à l'entrée dans l'écran,
 * puis disparaît. Sans JavaScript ou avec « réduire les animations », le contenu s'affiche simplement.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = [...document.querySelectorAll<HTMLElement>("#contenu :is(" + TARGETS + ")")];
    const items = all.filter(
      (el) =>
        !el.closest("form") &&
        !el.parentElement?.closest("#contenu :is(" + TARGETS + ")") &&
        el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          observer.unobserve(e.target);
          const photo = e.target.tagName === "IMG";
          e.target.animate(
            photo
              ? [{ opacity: 0, scale: "1.06" }, { opacity: 1, scale: "1" }]
              : [{ opacity: 0, translate: "0 22px" }, { opacity: 1, translate: "0 0" }],
            { duration: photo ? 900 : 550, delay: Math.min(i, 5) * 80, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" },
          );
        });
    });
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
