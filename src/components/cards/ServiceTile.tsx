import Link from "next/link";
import {
  Activity,
  Building2,
  HeartPulse,
  Scissors,
  Siren,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { IconBox } from "@/components/ui";

export type ServiceTileIconName =
  | "stethoscope"
  | "building"
  | "activity"
  | "heart"
  | "scissors"
  | "siren";

export interface ServiceTileProps {
  name: string;
  shortDescription?: string | null;
  href?: string;
  iconName?: ServiceTileIconName;
}

const ICONS: Record<ServiceTileIconName, LucideIcon> = {
  stethoscope: Stethoscope,
  building: Building2,
  activity: Activity,
  heart: HeartPulse,
  scissors: Scissors,
  siren: Siren,
};

/**
 * Compact translucent service or capability tile with an outline icon box.
 */
export function ServiceTile({
  name,
  href,
  iconName = "stethoscope",
}: ServiceTileProps) {
  const Icon = ICONS[iconName];

  const cardClasses =
    "flex flex-col items-center gap-3 rounded-[18px] border border-border/60 bg-white/95 p-5 text-center shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card";

  const content = (
    <>
      <IconBox variant="pale" size="md">
        <Icon aria-hidden="true" />
      </IconBox>

      <h3 className="text-sm font-bold leading-snug text-heading md:text-base">
        {name}
      </h3>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={cardClasses}>
        {content}
      </Link>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}
