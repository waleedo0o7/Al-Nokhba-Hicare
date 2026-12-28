"use client";

import { useRef } from "react";

export function MobileNavigation({ label, menuIcon, closeIcon, children }) {
  const details = useRef(null);
  const trigger = useRef(null);

  function dismiss(event) {
    if (event.key === "Escape" && details.current?.open) {
      details.current.open = false;
      trigger.current?.focus();
    }
  }

  return (
    <details className="mobile-nav" ref={details} onKeyDown={dismiss}>
      <summary ref={trigger} aria-label={label}>
        <span className="menu-icon">{menuIcon}</span>
        <span className="close-icon">{closeIcon}</span>
      </summary>
      <div className="mobile-panel">{children}</div>
    </details>
  );
}
