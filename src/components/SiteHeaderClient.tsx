"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar, ChevronDown, Menu, Phone, X } from "lucide-react";
import { BrandLogo, Button, Container } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { Dictionary, Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

export interface HeaderDepartmentLink {
  slug: string;
  name: string;
}

export interface SiteHeaderClientProps {
  locale: Locale;
  dict: Dictionary;
  hospitalName: string;
  departments: HeaderDepartmentLink[];
}

export function SiteHeaderClient({
  locale,
  dict,
  hospitalName,
  departments,
}: SiteHeaderClientProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [deptMenuPath, setDeptMenuPath] = useState<string | null>(null);
  const [mobileDeptOpen, setMobileDeptOpen] = useState(false);
  const deptWrapperRef = useRef<HTMLDivElement>(null);
  const mobileDrawerId = useId();
  const deptMenuId = useId();

  const mobileOpen = mobileOpenPath === pathname;
  const deptMenuOpen = deptMenuPath === pathname;

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDeptMenuPath(null);
        setMobileOpenPath(null);
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        deptWrapperRef.current &&
        !deptWrapperRef.current.contains(event.target as Node)
      ) {
        setDeptMenuPath(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isRouteActive = (href: string, exact = false) => {
    if (exact) {
      return pathname === href || pathname === `${href}/`;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/about`, label: dict.nav.about },
    {
      href: `/${locale}/departments`,
      label: dict.nav.departments,
      hasDepartments: true,
    },
    { href: `/${locale}/doctors`, label: dict.nav.doctors },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/articles`, label: dict.nav.articles },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    {
      href: `/${locale}/contact`,
      label: locale === "ar" ? "تواصل معنا" : "Contact Us",
    },
  ];

  const isAr = locale === "ar";

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-elevated"
      >
        {dict.site.skipToContent}
      </a>

      <Container>
        <div className="flex h-[84px] items-center justify-between gap-4 lg:h-[92px]">
          {/* Start: Official Brand Logo */}
          <Link
            href={`/${locale}`}
            className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            aria-label={hospitalName}
          >
            <BrandLogo variant="color" size="header" alt={hospitalName} />
          </Link>

          {/* Center: Desktop Single-Line Navigation */}
          <nav
            aria-label={dict.nav.mainLabel}
            className="hidden items-center gap-0.5 xl:flex 2xl:gap-1"
          >
            <ul className="flex items-center gap-0.5 2xl:gap-1">
              {navLinks.map((item) => {
                const active = isRouteActive(item.href, item.exact);

                if (item.hasDepartments && departments.length > 0) {
                  return (
                    <li key={item.href}>
                      <div
                        ref={deptWrapperRef}
                        className="relative flex items-center"
                        onMouseEnter={() => setDeptMenuPath(pathname)}
                        onMouseLeave={() => setDeptMenuPath(null)}
                      >
                        <div
                          className={cn(
                            "inline-flex items-center rounded-lg transition-colors duration-150",
                            active
                              ? "bg-brand-pale text-brand-primary"
                              : "text-heading hover:bg-neutral-100 hover:text-brand-primary",
                          )}
                        >
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            className="py-2 ps-2.5 pe-1 text-[13px] font-semibold whitespace-nowrap 2xl:ps-3 2xl:text-sm"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={deptMenuOpen}
                            aria-controls={deptMenuId}
                            aria-label={
                              isAr
                                ? "عرض قائمة الأقسام الطبية"
                                : "Toggle medical departments menu"
                            }
                            onClick={() =>
                              setDeptMenuPath((prev) =>
                                prev === pathname ? null : pathname,
                              )
                            }
                            className="inline-flex items-center justify-center py-2 ps-0.5 pe-2 text-current focus-visible:outline-2 focus-visible:outline-brand-secondary"
                          >
                            <ChevronDown
                              className={cn(
                                "size-3.5 transition-transform duration-200",
                                deptMenuOpen && "rotate-180",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {deptMenuOpen ? (
                          <div
                            id={deptMenuId}
                            className="absolute start-0 top-full z-50 w-72 pt-2"
                          >
                            <div className="rounded-xl border border-border bg-white p-2 shadow-elevated">
                              <ul className="max-h-80 space-y-0.5 overflow-y-auto">
                                {departments.map((dept) => {
                                  const deptHref = `/${locale}/departments/${dept.slug}`;
                                  const deptActive = isRouteActive(deptHref);
                                  return (
                                    <li key={dept.slug}>
                                      <Link
                                        href={deptHref}
                                        className={cn(
                                          "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                          deptActive
                                            ? "bg-brand-pale font-semibold text-brand-primary"
                                            : "text-heading hover:bg-brand-pale hover:text-brand-primary",
                                        )}
                                      >
                                        {dept.name}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                              <div className="mt-1.5 border-t border-border pt-1.5">
                                <Link
                                  href={item.href}
                                  className="block rounded-lg px-3 py-2 text-xs font-bold text-brand-primary transition-colors hover:bg-brand-pale"
                                >
                                  {dict.home.viewAllDepartments}
                                </Link>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "inline-flex items-center rounded-lg px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 2xl:px-3 2xl:text-sm",
                        active
                          ? "bg-brand-pale text-brand-primary"
                          : "text-heading hover:bg-neutral-100 hover:text-brand-primary",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* End: Desktop CTAs + Language Switcher */}
          <div className="hidden shrink-0 items-center gap-2 xl:flex">
            <Button
              href={`/${locale}/booking`}
              tone="primary"
              appearance="solid"
              size="sm"
              startIcon={<Calendar className="size-4" />}
            >
              {dict.nav.booking}
            </Button>
            <Button
              href={`/${locale}/emergency`}
              tone="danger"
              appearance="solid"
              size="sm"
              startIcon={<Phone className="size-4" />}
            >
              {dict.nav.emergency}
            </Button>
            <LanguageSwitcher
              locale={locale}
              label={dict.site.alternateLanguageLabel}
            />
          </div>

          {/* Mobile/Tablet Controls (< xl) */}
          <div className="flex items-center gap-2 xl:hidden">
            <div className="hidden sm:block">
              <LanguageSwitcher
                locale={locale}
                label={dict.site.alternateLanguageLabel}
              />
            </div>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls={mobileDrawerId}
              aria-label={
                mobileOpen
                  ? isAr
                    ? "إغلاق القائمة"
                    : "Close menu"
                  : isAr
                    ? "فتح القائمة"
                    : "Open menu"
              }
              onClick={() =>
                setMobileOpenPath((prev) =>
                  prev === pathname ? null : pathname,
                )
              }
              className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-white text-heading transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-secondary"
            >
              {mobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {mobileOpen ? (
        <div
          id={mobileDrawerId}
          className="max-h-[calc(100dvh-84px)] overflow-y-auto border-t border-border bg-white shadow-elevated xl:hidden"
        >
          <Container className="py-5">
            <nav aria-label={dict.nav.mainLabel}>
              <ul className="space-y-1">
                {navLinks.map((item) => {
                  const active = isRouteActive(item.href, item.exact);

                  if (item.hasDepartments && departments.length > 0) {
                    return (
                      <li key={item.href}>
                        <div
                          className={cn(
                            "flex items-center justify-between rounded-lg",
                            active
                              ? "bg-brand-pale text-brand-primary"
                              : "text-heading hover:bg-neutral-100",
                          )}
                        >
                          <Link
                            href={item.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setMobileOpenPath(null)}
                            className="flex-1 px-3 py-2.5 text-sm font-semibold"
                          >
                            {item.label}
                          </Link>
                          <button
                            type="button"
                            aria-expanded={mobileDeptOpen}
                            aria-label={
                              isAr ? "توسيع الأقسام" : "Expand departments"
                            }
                            onClick={() => setMobileDeptOpen((prev) => !prev)}
                            className="inline-flex items-center justify-center px-3 py-2.5 text-current"
                          >
                            <ChevronDown
                              className={cn(
                                "size-4 transition-transform duration-200",
                                mobileDeptOpen && "rotate-180",
                              )}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {mobileDeptOpen ? (
                          <ul className="mt-1 space-y-1 border-s-2 border-brand-light ps-3">
                            {departments.map((dept) => {
                              const deptHref = `/${locale}/departments/${dept.slug}`;
                              const deptActive = isRouteActive(deptHref);
                              return (
                                <li key={dept.slug}>
                                  <Link
                                    href={deptHref}
                                    onClick={() => setMobileOpenPath(null)}
                                    className={cn(
                                      "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                      deptActive
                                        ? "bg-brand-pale font-semibold text-brand-primary"
                                        : "text-body hover:bg-neutral-100 hover:text-brand-primary",
                                    )}
                                  >
                                    {dept.name}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        ) : null}
                      </li>
                    );
                  }

                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileOpenPath(null)}
                        className={cn(
                          "block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
                          active
                            ? "bg-brand-pale text-brand-primary"
                            : "text-heading hover:bg-neutral-100 hover:text-brand-primary",
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-5 space-y-2.5 border-t border-border pt-4">
              <Button
                href={`/${locale}/booking`}
                tone="primary"
                appearance="solid"
                size="md"
                fullWidth
                startIcon={<Calendar className="size-4" />}
                onClick={() => setMobileOpenPath(null)}
              >
                {dict.nav.booking}
              </Button>
              <Button
                href={`/${locale}/emergency`}
                tone="danger"
                appearance="solid"
                size="md"
                fullWidth
                startIcon={<Phone className="size-4" />}
                onClick={() => setMobileOpenPath(null)}
              >
                {dict.nav.emergency}
              </Button>
              <LanguageSwitcher
                locale={locale}
                label={dict.site.alternateLanguageLabel}
                fullWidth
                className="h-11"
              />
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
