import Image from "next/image";
import { company } from "@/data/company";

/** Logo officiel FANGA (image avec fond transparent, à placer sur fond clair ; `light` = version blanche pour fond foncé). */
export function Logo({ className = "h-14 sm:h-16", light = false }: { className?: string; light?: boolean }) {
  return (
    <Image
      src={light ? "/logo-blanc.png" : company.logoSrc}
      alt="FANGA – Ingénierie & Infrastructures Multitechniques"
      width={720}
      height={196}
      priority
      className={`w-auto ${className}`}
    />
  );
}
