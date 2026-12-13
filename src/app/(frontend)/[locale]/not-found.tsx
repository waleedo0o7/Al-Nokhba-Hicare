"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getDictionary, type Locale } from "@/lib/i18n";

export default function LocaleNotFound() {
  const pathname = usePathname() || "";
  const locale: Locale = pathname.startsWith("/en") ? "en" : "ar";
  const dict = getDictionary(locale);

  return (
    <section>
      <h1>{dict.states.notFoundTitle}</h1>
      <p>{dict.states.notFoundBody}</p>
      <p>
        <Link href={`/${locale}`}>{dict.states.backHome}</Link>
      </p>
    </section>
  );
}
