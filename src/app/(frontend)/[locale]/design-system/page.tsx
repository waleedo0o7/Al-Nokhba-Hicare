import { notFound } from "next/navigation";
import { isValidLocale } from "@/lib/i18n";
import { DesignSystemShowcase } from "./DesignSystemShowcase";

export default async function DesignSystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  return <DesignSystemShowcase locale={locale} />;
}
