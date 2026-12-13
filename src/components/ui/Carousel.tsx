"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CarouselProps {
  items: React.ReactNode[];
  visibleDesktop?: 3 | 4;
  ariaLabel?: string;
  showDots?: boolean;
  className?: string;
}

export function Carousel({
  items,
  visibleDesktop = 3,
  ariaLabel = "Carousel",
  showDots = true,
  className,
}: CarouselProps) {
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [canScroll, setCanScroll] = React.useState(false);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(false);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const scrollable = el.scrollWidth > el.clientWidth + 4;
    setCanScroll(scrollable);

    const absScroll = Math.abs(el.scrollLeft);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    setCanPrev(scrollable && absScroll > 2);
    setCanNext(scrollable && absScroll < maxScroll - 2);

    const firstChild = el.firstElementChild as HTMLElement | null;
    if (firstChild && items.length > 0) {
      const step = firstChild.getBoundingClientRect().width + 20;
      if (step > 0) {
        const computed = Math.round(absScroll / step);
        setActiveIndex(Math.min(items.length - 1, Math.max(0, computed)));
      }
    }
  }, [items.length]);

  React.useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);

    const el = trackRef.current;
    const resizeObserver =
      typeof ResizeObserver !== "undefined" && el
        ? new ResizeObserver(() => updateScrollState())
        : null;
    if (resizeObserver && el) {
      resizeObserver.observe(el);
    }

    return () => {
      window.removeEventListener("resize", updateScrollState);
      resizeObserver?.disconnect();
    };
  }, [updateScrollState]);

  const scrollByDirection = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;

    const isRtl = getComputedStyle(el).direction === "rtl";
    const firstChild = el.firstElementChild as HTMLElement | null;
    const step = firstChild
      ? firstChild.getBoundingClientRect().width + 20
      : el.clientWidth * 0.8;

    const sign = direction === "next" ? (isRtl ? -1 : 1) : isRtl ? 1 : -1;
    el.scrollBy({ left: sign * step, behavior: "smooth" });
  };

  const scrollToIndex = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const child = el.children.item(index) as HTMLElement | null;
    if (!child) return;

    const isRtl = getComputedStyle(el).direction === "rtl";
    const elRect = el.getBoundingClientRect();
    const childRect = child.getBoundingClientRect();
    const delta = isRtl
      ? childRect.right - elRect.right
      : childRect.left - elRect.left;

    el.scrollBy({ left: delta, behavior: "smooth" });
    setActiveIndex(index);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    const isRtl = getComputedStyle(el).direction === "rtl";

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByDirection(isRtl ? "prev" : "next");
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByDirection(isRtl ? "next" : "prev");
    }
  };

  if (items.length === 0) {
    return null;
  }

  const desktopBasisClass =
    visibleDesktop === 4
      ? "lg:w-[calc(25%-0.9375rem)]"
      : "lg:w-[calc(33.333333%-0.833333rem)]";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={cn("relative w-full focus:outline-none", className)}
    >
      <div className="relative">
        {canScroll ? (
          <button
            type="button"
            onClick={() => scrollByDirection("prev")}
            disabled={!canPrev}
            aria-label="Previous slide"
            className="absolute start-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-pill border border-border bg-surface text-brand-secondary shadow-card transition-colors duration-200 hover:bg-brand-pale disabled:pointer-events-none disabled:opacity-40 md:flex"
          >
            <ChevronLeft
              aria-hidden="true"
              strokeWidth={1.85}
              className="h-5 w-5 rtl:rotate-180"
            />
          </button>
        ) : null}

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex snap-x snap-mandatory touch-pan-x gap-5 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => (
            <div
              key={index}
              className={cn(
                "w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.625rem)]",
                desktopBasisClass,
              )}
            >
              {item}
            </div>
          ))}
        </div>

        {canScroll ? (
          <button
            type="button"
            onClick={() => scrollByDirection("next")}
            disabled={!canNext}
            aria-label="Next slide"
            className="absolute end-2 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-pill border border-border bg-surface text-brand-secondary shadow-card transition-colors duration-200 hover:bg-brand-pale disabled:pointer-events-none disabled:opacity-40 md:flex"
          >
            <ChevronRight
              aria-hidden="true"
              strokeWidth={1.85}
              className="h-5 w-5 rtl:rotate-180"
            />
          </button>
        ) : null}
      </div>

      {canScroll ? (
        <div className="mt-4 flex items-center justify-center gap-3 md:hidden">
          <button
            type="button"
            onClick={() => scrollByDirection("prev")}
            disabled={!canPrev}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-surface text-brand-secondary shadow-soft transition-colors duration-200 hover:bg-brand-pale disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronLeft
              aria-hidden="true"
              strokeWidth={1.85}
              className="h-5 w-5 rtl:rotate-180"
            />
          </button>

          {showDots && items.length > 1 ? (
            <div className="flex items-center justify-center gap-2">
              {items.map((_, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Slide ${index + 1}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => scrollToIndex(index)}
                    className={cn(
                      "h-2.5 rounded-pill transition-all duration-200",
                      isActive
                        ? "w-6 bg-brand-secondary"
                        : "w-2.5 bg-neutral-300 hover:bg-primary-300",
                    )}
                  />
                );
              })}
            </div>
          ) : null}

          <button
            type="button"
            onClick={() => scrollByDirection("next")}
            disabled={!canNext}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center rounded-pill border border-border bg-surface text-brand-secondary shadow-soft transition-colors duration-200 hover:bg-brand-pale disabled:pointer-events-none disabled:opacity-40"
          >
            <ChevronRight
              aria-hidden="true"
              strokeWidth={1.85}
              className="h-5 w-5 rtl:rotate-180"
            />
          </button>
        </div>
      ) : null}

      {canScroll && showDots && items.length > 1 ? (
        <div className="mt-4 hidden items-center justify-center gap-2 md:flex">
          {items.map((_, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                aria-label={`Slide ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => scrollToIndex(index)}
                className={cn(
                  "h-2.5 rounded-pill transition-all duration-200",
                  isActive
                    ? "w-6 bg-brand-secondary"
                    : "w-2.5 bg-neutral-300 hover:bg-primary-300",
                )}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
