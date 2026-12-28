import { notFound } from "next/navigation";
import { getDirection, isValidLocale } from "../../../../src/lib/i18n";
import "../../../../src/styles/tokens.css";
import "./preview.css";

export const metadata = {
  title: "Hi-Care | Header & Hero Preview",
  robots: { index: false, follow: false },
};

export default async function PreviewLayout({ children, params }) {
  const { locale } = await params;

  if (process.env.NODE_ENV !== "development" || !isValidLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale} dir={getDirection(locale)}>
      <body>{children}</body>
    </html>
  );
}
