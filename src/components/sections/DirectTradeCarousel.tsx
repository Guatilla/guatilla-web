"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLocale } from "@/i18n/LocaleProvider";

const slides = [
  { src: "/assets/freddy-lote-202602-01.jpg", position: "center", fit: "contain" },
  { src: "/assets/freddy-lote-202602-02.jpg", position: "center 64%", fit: "cover" },
  { src: "/assets/freddy-lote-202602-03.jpg", position: "center 37%", fit: "cover" },
  { src: "/assets/freddy-lote-202602-04.jpg", position: "center 53%", fit: "cover" },
] as const;

const copyByLocale = {
  es: {
    region: "Fotos de Freddy Rodríguez",
    carousel: "carrusel",
    choose: "Elegir foto",
    caption: "Freddy Rodríguez · Lote 202602",
    alt: [
      "Freddy Rodríguez, con chaqueta verde, recolecta café entre las ramas.",
      "Cerezas de café en un recipiente junto a dos sacos.",
      "Cafetos entre plataneras.",
      "Vista panorámica de la vegetación y los cafetos."
    ],
    image: "Foto",
    play: "Reproducir",
    pause: "Pausa",
    manual: "Manual",
    playLabel: "Reproducir fotos",
    pauseLabel: "Pausar rotación de fotos",
    reduced: "Rotación desactivada por la preferencia de movimiento reducido"
  },
  no: {
    region: "Bilder fra Freddy Rodríguez",
    carousel: "karusell",
    choose: "Velg bilde",
    caption: "Freddy Rodríguez · Parti 202602",
    alt: [
      "Freddy Rodríguez i grønn jakke plukker kaffe mellom grenene.",
      "Kaffebær i en beholder ved siden av to sekker.",
      "Kaffeplanter mellom bananplanter.",
      "Panoramautsikt over vegetasjonen og kaffeplantene."
    ],
    image: "Bilde",
    play: "Spill av",
    pause: "Pause",
    manual: "Manuell",
    playLabel: "Spill av bildene",
    pauseLabel: "Sett bildefremvisningen på pause",
    reduced: "Automatisk bildefremvisning er slått av ved redusert bevegelse"
  },
  en: {
    region: "Photos from Freddy Rodríguez",
    carousel: "carousel",
    choose: "Choose a photo",
    caption: "Freddy Rodríguez · Lot 202602",
    alt: [
      "Freddy Rodríguez, in a green jacket, picks coffee among the branches.",
      "Coffee cherries in a container beside two sacks.",
      "Coffee plants among banana plants.",
      "Panoramic view of the vegetation and coffee plants."
    ],
    image: "Photo",
    play: "Play",
    pause: "Pause",
    manual: "Manual",
    playLabel: "Play slideshow",
    pauseLabel: "Pause slideshow",
    reduced: "Automatic playback is off in reduced motion"
  }
} as const;

const motionQuery = "(prefers-reduced-motion: reduce)";
const rotationMs = 7_000;

function subscribeToMotion(change: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
}

export default function DirectTradeCarousel() {
  const copy = copyByLocale[useLocale()];
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const playButton = useRef<HTMLButtonElement>(null);
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  useEffect(() => {
    if (reduced || paused || hovered) return;
    const timer = window.setTimeout(() => setActive((index) => (index + 1) % slides.length), rotationMs);
    return () => window.clearTimeout(timer);
  }, [active, hovered, paused, reduced]);

  const select = (index: number) => {
    setPaused(true);
    setActive(index);
  };
  const slide = slides[active];

  return (
    <div
      className="dt-photo"
      aria-label={copy.region}
      aria-roledescription={copy.carousel}
      role="region"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onFocusCapture={(event) => {
        if (!playButton.current?.contains(event.target) && !event.currentTarget.contains(event.relatedTarget)) {
          setPaused(true);
        }
      }}
    >
      <div className="dt-picture" aria-live={paused || reduced ? "polite" : "off"}>
        <Image
          src={slide.src}
          alt={copy.alt[active]}
          fill
          priority={active === 0}
          sizes="(max-width: 860px) 100vw, 55vw"
          style={{ objectFit: slide.fit, objectPosition: slide.position }}
        />
      </div>
      <div className="dt-caption-bar">
        <p className="dt-caption">{copy.caption}</p>
        <div
          className="dt-photo-controls"
          role="group"
          aria-label={copy.choose}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const step = event.key === "ArrowLeft" ? -1 : 1;
            const index = (active + step + slides.length) % slides.length;
            select(index);
            event.currentTarget.querySelectorAll<HTMLButtonElement>(".dt-dot")[index]?.focus();
          }}
        >
          {slides.map(({ src }, index) => (
            <button
              key={src}
              type="button"
              className="dt-dot"
              aria-label={copy.image + " " + (index + 1) + " / " + slides.length}
              aria-current={index === active ? "true" : undefined}
              onClick={() => select(index)}
            />
          ))}
          <button
            ref={playButton}
            type="button"
            className="dt-play"
            aria-label={reduced ? copy.reduced : paused ? copy.playLabel : copy.pauseLabel}
            disabled={reduced}
            onClick={() => setPaused((value) => !value)}
          >
            {reduced ? copy.manual : paused ? copy.play : copy.pause}
          </button>
        </div>
      </div>
    </div>
  );
}
