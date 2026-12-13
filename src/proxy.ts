import { NextResponse, type NextRequest } from "next/server";
import { hasPublishedDetail } from "@/lib/cms";
import {
  getDictionary,
  getDirection,
  isValidLocale,
  type Locale,
} from "@/lib/i18n";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function localizedNotFound(locale: Locale, headOnly: boolean) {
  const { notFoundTitle, notFoundBody, backHome } =
    getDictionary(locale).states;
  const title = escapeHtml(notFoundTitle);

  const body = headOnly
    ? null
    : `<!doctype html>
<html lang="${locale}" dir="${getDirection(locale)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${title}</title>
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${escapeHtml(notFoundBody)}</p>
    <p><a href="/${locale}">${escapeHtml(backHome)}</a></p>
  </main>
</body>
</html>`;

  return new Response(body, {
    status: 404,
    headers: {
      "Cache-Control": "private, no-store",
      "Content-Language": locale,
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}

export async function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const [, locale, collection, encodedSlug] =
    request.nextUrl.pathname.split("/");
  if (
    !isValidLocale(locale) ||
    !encodedSlug ||
    (collection !== "departments" &&
      collection !== "doctors" &&
      collection !== "articles")
  ) {
    return NextResponse.next();
  }

  let slug: string;
  try {
    slug = decodeURIComponent(encodedSlug);
  } catch {
    return NextResponse.next();
  }

  const result = await hasPublishedDetail(collection, locale, slug);
  if (request.nextUrl.searchParams.get("languageSwitch") === "1") {
    const destination = request.nextUrl.clone();
    destination.searchParams.delete("languageSwitch");
    if (!result.sourceUnavailable && !result.data) {
      destination.pathname = `/${locale}/${collection}`;
      destination.searchParams.set("translation", "unavailable");
    }
    return NextResponse.redirect(destination);
  }
  if (result.sourceUnavailable || result.data) {
    return NextResponse.next();
  }

  // The App Router's HTTP 404 recovery can emit an empty HTML shell for these pages.
  return localizedNotFound(locale, request.method === "HEAD");
}

export const config = {
  matcher: ["/:locale(ar|en)/:collection(departments|doctors|articles)/:slug"],
};
