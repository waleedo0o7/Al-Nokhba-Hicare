"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenIds?: string[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  defaultOpenIds = [],
  allowMultiple = false,
  className,
}: AccordionProps) {
  const baseId = React.useId();
  const [openIds, setOpenIds] = React.useState<string[]>(() =>
    allowMultiple ? defaultOpenIds : defaultOpenIds.slice(0, 1),
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => {
      const isCurrentlyOpen = prev.includes(id);
      if (allowMultiple) {
        return isCurrentlyOpen
          ? prev.filter((item) => item !== id)
          : [...prev, id];
      }
      return isCurrentlyOpen ? [] : [id];
    });
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      className={cn(
        "divide-y divide-border overflow-hidden rounded-lg border border-border bg-surface text-start",
        className,
      )}
    >
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const buttonId = `${baseId}-btn-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <button
              type="button"
              id={buttonId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggleItem(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-heading transition-colors duration-200 hover:bg-neutral-50"
            >
              <span>{item.title}</span>
              <ChevronDown
                aria-hidden="true"
                strokeWidth={1.85}
                className={cn(
                  "h-5 w-5 shrink-0 text-brand-secondary transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-5 pt-1 pb-4 text-sm leading-relaxed text-body"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
