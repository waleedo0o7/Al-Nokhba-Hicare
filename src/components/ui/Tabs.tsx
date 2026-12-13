"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  variant?: "underline" | "pill" | "pill-outline";
  items: TabItem[];
  defaultTab?: string;
  className?: string;
}

export function Tabs({
  variant = "underline",
  items,
  defaultTab,
  className,
}: TabsProps) {
  const baseId = React.useId();
  const initialId =
    defaultTab && items.some((item) => item.id === defaultTab)
      ? defaultTab
      : (items[0]?.id ?? "");

  const [selectedId, setSelectedId] = React.useState<string>(initialId);
  const tabRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const activeId = items.some((item) => item.id === selectedId)
    ? selectedId
    : (items[0]?.id ?? "");

  if (items.length === 0) {
    return null;
  }

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLDivElement>,
    currentIndex: number,
  ) => {
    const isRtl =
      typeof window !== "undefined" &&
      getComputedStyle(event.currentTarget).direction === "rtl";

    let nextIndex: number | null = null;
    if (event.key === "ArrowRight") {
      nextIndex = isRtl
        ? (currentIndex - 1 + items.length) % items.length
        : (currentIndex + 1) % items.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = isRtl
        ? (currentIndex + 1) % items.length
        : (currentIndex - 1 + items.length) % items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetItem = items[nextIndex];
      if (targetItem) {
        setSelectedId(targetItem.id);
        tabRefs.current[targetItem.id]?.focus();
      }
    }
  };

  const tabListClasses: Record<
    NonNullable<TabsProps["variant"]>,
    string
  > = {
    underline: "flex items-center gap-6 overflow-x-auto border-b border-border",
    pill: "inline-flex flex-wrap items-center gap-1.5 rounded-pill bg-neutral-100 p-1",
    "pill-outline": "flex flex-wrap items-center gap-2",
  };

  const getTabButtonClasses = (isActive: boolean) => {
    if (variant === "underline") {
      return cn(
        "relative whitespace-nowrap pb-3 text-sm font-medium transition-colors duration-200 focus:outline-none",
        isActive
          ? "text-brand-primary after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-brand-secondary"
          : "text-muted hover:text-heading",
      );
    }

    if (variant === "pill") {
      return cn(
        "rounded-pill px-4 py-2 text-sm font-medium transition-all duration-200 focus:outline-none",
        isActive
          ? "bg-brand-primary text-white shadow-soft"
          : "text-muted hover:text-heading",
      );
    }

    return cn(
      "rounded-pill border px-4 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none",
      isActive
        ? "border-brand-primary bg-brand-pale text-brand-primary"
        : "border-border bg-surface text-body hover:border-primary-300 hover:text-heading",
    );
  };

  return (
    <div className={cn("w-full text-start", className)}>
      <div
        role="tablist"
        className={tabListClasses[variant]}
        onKeyDown={(event) => {
          const activeIdx = items.findIndex((item) => item.id === activeId);
          handleKeyDown(event, activeIdx === -1 ? 0 : activeIdx);
        }}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setSelectedId(item.id)}
              className={getTabButtonClasses(isActive)}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {items.map((item) => {
        const isActive = item.id === activeId;
        const tabId = `${baseId}-tab-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId}
            tabIndex={0}
            hidden={!isActive}
            className="pt-4 focus:outline-none"
          >
            {item.content}
          </div>
        );
      })}
    </div>
  );
}
