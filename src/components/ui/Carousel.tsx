"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import {
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type CarouselProps = {
  children: ReactNode;
  className?: string;
  viewportClassName?: string;
  containerClassName?: string;
  options?: EmblaOptionsType;
  autoplay?: boolean;
  autoplayDelay?: number;
  showDots?: boolean;
  showArrows?: boolean;
  tone?: "light" | "dark";
};

export function Carousel({
  children,
  className = "",
  viewportClassName = "",
  containerClassName = "",
  options,
  autoplay = true,
  autoplayDelay = 4500,
  showDots = true,
  showArrows = false,
  tone = "light",
}: CarouselProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      skipSnaps: false,
      ...options,
    },
    autoplay && !reducedMotion
      ? [
          Autoplay({
            delay: autoplayDelay,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
            stopOnFocusIn: true,
          }),
        ]
      : [],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("reInit", onSelect);
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("reInit", onSelect);
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  const isDark = tone === "dark";

  return (
    <div className={`relative ${className}`}>
      <div className={`overflow-hidden ${viewportClassName}`} ref={emblaRef}>
        <div className={`flex ${containerClassName}`}>{children}</div>
      </div>

      {(showDots || showArrows) && scrollSnaps.length > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          {showArrows && (
            <button
              type="button"
              aria-label="Previous slide"
              className={`text-sm font-medium transition ${
                isDark
                  ? "text-white/70 hover:text-white"
                  : "text-muted hover:text-brand"
              }`}
              onClick={scrollPrev}
            >
              ←
            </button>
          )}
          {showDots && (
            <div
              className={`flex items-center gap-2 rounded-full px-3 py-2 ${
                isDark ? "bg-white/10" : "bg-ink/5"
              }`}
            >
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === selectedIndex ? "true" : undefined}
                  className={`h-2 w-2 rounded-full transition ${
                    index === selectedIndex
                      ? isDark
                        ? "scale-110 bg-white"
                        : "scale-110 bg-brand"
                      : isDark
                        ? "bg-white/35 hover:bg-white/55"
                        : "bg-line hover:bg-muted/40"
                  }`}
                  onClick={() => scrollTo(index)}
                />
              ))}
            </div>
          )}
          {showArrows && (
            <button
              type="button"
              aria-label="Next slide"
              className={`text-sm font-medium transition ${
                isDark
                  ? "text-white/70 hover:text-white"
                  : "text-muted hover:text-brand"
              }`}
              onClick={scrollNext}
            >
              →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function CarouselSlide({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 shrink-0 grow-0 ${className}`}>{children}</div>
  );
}
