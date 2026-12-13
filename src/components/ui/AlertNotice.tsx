import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { cn } from "@/lib/cn";

export interface AlertNoticeProps {
  tone?: "info" | "success" | "warning" | "danger";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const TONE_CONFIG: Record<
  NonNullable<AlertNoticeProps["tone"]>,
  {
    container: string;
    iconClass: string;
    Icon: React.ComponentType<{
      className?: string;
      strokeWidth?: number;
      "aria-hidden"?: boolean;
    }>;
  }
> = {
  info: {
    container: "border-secondary-200 bg-secondary-50 text-secondary-900",
    iconClass: "text-brand-secondary",
    Icon: Info,
  },
  success: {
    container: "border-success-200 bg-success-50 text-success-900",
    iconClass: "text-success-600",
    Icon: CheckCircle2,
  },
  warning: {
    container: "border-warning-200 bg-warning-50 text-warning-900",
    iconClass: "text-warning-600",
    Icon: AlertTriangle,
  },
  danger: {
    container: "border-danger-200 bg-danger-50 text-danger-900",
    iconClass: "text-danger-600",
    Icon: AlertCircle,
  },
};

export function AlertNotice({
  tone = "info",
  title,
  children,
  className,
}: AlertNoticeProps) {
  const { container, iconClass, Icon } = TONE_CONFIG[tone];

  return (
    <div
      role={tone === "danger" || tone === "warning" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-3 rounded-lg border p-4 text-start",
        container,
        className,
      )}
    >
      <Icon
        aria-hidden
        strokeWidth={1.85}
        className={cn("mt-0.5 h-5 w-5 shrink-0", iconClass)}
      />
      <div className="min-w-0 flex-1 space-y-1 text-sm">
        {title ? <p className="font-semibold">{title}</p> : null}
        <div className="leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
