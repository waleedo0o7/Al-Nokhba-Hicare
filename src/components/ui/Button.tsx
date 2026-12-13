import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";

export type ButtonTone =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "neutral"
  | "dark";

export type ButtonAppearance = "solid" | "faded" | "outline" | "ghost";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

export interface ButtonBaseProps {
  tone?: ButtonTone;
  appearance?: ButtonAppearance;
  size?: ButtonSize;
  fullWidth?: boolean;
  iconOnly?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  href?: string;
  disabled?: boolean;
  className?: string;
  children?: ReactNode;
}

export type ButtonProps = ButtonBaseProps &
  Omit<
    ButtonHTMLAttributes<HTMLButtonElement> &
      AnchorHTMLAttributes<HTMLAnchorElement>,
    keyof ButtonBaseProps
  >;

const TONE_APPEARANCE_CLASSES: Record<
  ButtonTone,
  Record<ButtonAppearance, string>
> = {
  primary: {
    solid: "bg-brand-primary text-white hover:bg-primary-700 shadow-soft",
    faded: "bg-brand-pale text-brand-primary hover:bg-brand-light",
    outline:
      "border border-brand-primary text-brand-primary hover:bg-brand-pale",
    ghost: "text-brand-primary hover:bg-brand-pale",
  },
  secondary: {
    solid: "bg-brand-secondary text-white hover:bg-secondary-600 shadow-soft",
    faded: "bg-secondary-50 text-secondary-700 hover:bg-secondary-100",
    outline:
      "border border-brand-secondary text-secondary-700 hover:bg-secondary-50",
    ghost: "text-secondary-700 hover:bg-secondary-50",
  },
  success: {
    solid: "bg-success-600 text-white hover:bg-success-700 shadow-soft",
    faded: "bg-success-50 text-success-700 hover:bg-success-100",
    outline: "border border-success-600 text-success-700 hover:bg-success-50",
    ghost: "text-success-700 hover:bg-success-50",
  },
  danger: {
    solid: "bg-danger-500 text-white hover:bg-danger-600 shadow-soft",
    faded: "bg-danger-50 text-danger-700 hover:bg-danger-100",
    outline: "border border-danger-500 text-danger-600 hover:bg-danger-50",
    ghost: "text-danger-600 hover:bg-danger-50",
  },
  warning: {
    solid: "bg-warning-700 text-white hover:bg-warning-800 shadow-soft",
    faded: "bg-warning-100 text-warning-800 hover:bg-warning-200",
    outline: "border border-warning-600 text-warning-800 hover:bg-warning-50",
    ghost: "text-warning-800 hover:bg-warning-50",
  },
  neutral: {
    solid: "bg-neutral-800 text-white hover:bg-neutral-900 shadow-soft",
    faded: "bg-neutral-100 text-heading hover:bg-neutral-200",
    outline: "border border-border bg-surface text-heading hover:bg-neutral-100",
    ghost: "text-body hover:bg-neutral-100",
  },
  dark: {
    solid: "bg-brand-dark text-white hover:bg-primary-900 shadow-soft",
    faded: "bg-primary-900/10 text-brand-dark hover:bg-primary-900/15",
    outline: "border border-brand-dark text-brand-dark hover:bg-brand-pale",
    ghost: "text-brand-dark hover:bg-brand-pale",
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "h-8 px-3 text-xs rounded-sm",
  sm: "h-9 px-3.5 text-sm rounded-md",
  md: "h-11 px-5 text-sm rounded-md",
  lg: "h-12 px-6 text-base rounded-lg",
};

const ICON_ONLY_SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: "size-8 p-0 rounded-sm",
  sm: "size-9 p-0 rounded-md",
  md: "size-11 p-0 rounded-md",
  lg: "size-12 p-0 rounded-lg",
};

/**
 * Polymorphic action button supporting native <button> and Next.js <Link> navigation.
 */
export function Button({
  tone = "primary",
  appearance = "solid",
  size = "md",
  fullWidth = false,
  iconOnly = false,
  startIcon,
  endIcon,
  href,
  disabled = false,
  className,
  children,
  type,
  ...rest
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap select-none",
    "transition-colors duration-200 cursor-pointer",
    "disabled:opacity-45 disabled:pointer-events-none",
    "focus-visible:outline-2 focus-visible:outline-brand-secondary focus-visible:outline-offset-2",
    TONE_APPEARANCE_CLASSES[tone][appearance],
    iconOnly ? ICON_ONLY_SIZE_CLASSES[size] : SIZE_CLASSES[size],
    fullWidth && "w-full",
    disabled && "opacity-45 pointer-events-none",
    className,
  );

  const content = (
    <>
      {startIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {startIcon}
        </span>
      ) : null}
      {children}
      {endIcon ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {endIcon}
        </span>
      ) : null}
    </>
  );

  if (href !== undefined) {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;

    if (disabled) {
      return (
        <span
          aria-disabled="true"
          className={classes}
          id={anchorProps.id}
          title={anchorProps.title}
        >
          {content}
        </span>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      type={type ?? "button"}
      disabled={disabled}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
