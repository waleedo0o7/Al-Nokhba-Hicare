"use client";

import type { ReactNode } from "react";
import { type AnalyticsEventName, trackInteractionIntent } from "@/lib/analytics";
import type { Locale } from "@/lib/i18n";

interface TrackedActionLinkProps {
  href: string;
  event: AnalyticsEventName;
  locale: Locale;
  external?: boolean;
  children: ReactNode;
}

export function TrackedActionLink({
  href,
  event,
  locale,
  external = false,
  children,
}: TrackedActionLinkProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => {
        trackInteractionIntent(event, locale);
      }}
    >
      {children}
    </a>
  );
}
