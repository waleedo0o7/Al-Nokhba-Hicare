import Image from "next/image";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";
import { Container } from "@/components/ui";
import type { Dictionary } from "@/lib/i18n";
import bannerBackground from "../../../resources/hi-care-home-images-complete/header-bg.png";

interface InnerPageBannerProps {
  dict: Dictionary;
  breadcrumbs: BreadcrumbItem[];
  title: string;
  description: string;
}

export function InnerPageBanner({
  dict,
  breadcrumbs,
  title,
  description,
}: InnerPageBannerProps) {
  return (
    <header className="relative isolate overflow-hidden border-b border-primary-100 bg-brand-pale">
      <Image
        src={bannerBackground}
        alt=""
        fill
        sizes="100vw"
        loading="eager"
        className="-z-10 object-cover"
      />
      <Container className="flex flex-col items-center py-12 text-center sm:py-16 lg:py-20">
        <Breadcrumbs dict={dict} items={breadcrumbs} variant="banner" />
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-heading sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
          {description}
        </p>
      </Container>
    </header>
  );
}
