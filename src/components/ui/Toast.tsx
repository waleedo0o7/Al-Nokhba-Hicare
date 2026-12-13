"use client";

import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { cn } from "@/lib/cn";

export type ToastTone = "success" | "danger" | "info" | "warning";

export interface ToastInput {
  tone: ToastTone;
  title?: string;
  message: string;
  duration?: number;
}

interface ToastItem extends ToastInput {
  id: string;
}

interface ToastContextValue {
  notify: (input: ToastInput) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

const TONE_STYLES: Record<
  ToastTone,
  {
    border: string;
    iconClass: string;
    Icon: React.ComponentType<{
      className?: string;
      strokeWidth?: number;
      "aria-hidden"?: boolean;
    }>;
  }
> = {
  success: {
    border: "border-success-200",
    iconClass: "text-success-600",
    Icon: CheckCircle2,
  },
  danger: {
    border: "border-danger-200",
    iconClass: "text-danger-600",
    Icon: AlertCircle,
  },
  info: {
    border: "border-secondary-200",
    iconClass: "text-brand-secondary",
    Icon: Info,
  },
  warning: {
    border: "border-warning-200",
    iconClass: "text-warning-600",
    Icon: AlertTriangle,
  },
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const timersRef = React.useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map(),
  );

  const dismiss = React.useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const notify = React.useCallback(
    ({ tone, title, message, duration = 4000 }: ToastInput) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      setToasts((prev) => [...prev, { id, tone, title, message, duration }]);

      if (duration > 0) {
        const timer = setTimeout(() => {
          dismiss(id);
        }, duration);
        timersRef.current.set(id, timer);
      }
    },
    [dismiss],
  );

  React.useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const value = React.useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed top-5 end-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2.5"
      >
        {toasts.map((toast) => {
          const { border, iconClass, Icon } = TONE_STYLES[toast.tone];
          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-lg border bg-surface p-4 text-start shadow-elevated",
                border,
              )}
            >
              <Icon
                aria-hidden
                strokeWidth={1.85}
                className={cn("mt-0.5 h-5 w-5 shrink-0", iconClass)}
              />
              <div className="min-w-0 flex-1 space-y-0.5 text-sm">
                {toast.title ? (
                  <p className="font-semibold text-heading">{toast.title}</p>
                ) : null}
                <p className="text-body">{toast.message}</p>
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Close notification"
                className="shrink-0 rounded-sm p-1 text-muted transition-colors hover:bg-neutral-100 hover:text-heading"
              >
                <X aria-hidden="true" strokeWidth={1.85} className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}
