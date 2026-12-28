import Image from "next/image";
import { ArrowUpRight, CalendarDays, Globe2, Menu, X } from "lucide-react";
import { notFound } from "next/navigation";
import logo from "../../../../public/brand/logo-color.png";
import team from "../../../../public/images/home/services-medical-team.webp";
import { getAlternateLocale, getDictionary, isValidLocale } from "../../../../src/lib/i18n";
import { MobileNavigation } from "./mobile-navigation";

const publicSite = "http://127.0.0.1:3000";

const copy = {
  ar: {
    title: ["رعاية فائقة", "لصحة أفضل"],
    intro: "رعاية طبية متكاملة لك ولأسرتك، مع أطباء في تخصصات متعددة.",
    contact: "تواصل معنا",
    menu: "القائمة الرئيسية",
  },
  en: {
    title: ["Superior care", "for better health"],
    intro: "Coordinated medical care for you and your family, with doctors across specialties.",
    contact: "Contact us",
    menu: "Main menu",
  },
};

export default async function PreviewPage({ params }) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const { nav, site } = getDictionary(locale);
  const words = copy[locale];
  const localePath = `${publicSite}/${locale}`;
  const language = getAlternateLocale(locale);
  const links = [
    ["", nav.home], ["/about", nav.about], ["/departments", nav.departments],
    ["/doctors", nav.doctors], ["/services", nav.services], ["/articles", nav.articles],
    ["/faq", nav.faq], ["/contact", words.contact],
  ];
  const navigation = (
    <nav aria-label={nav.mainLabel}>
      <ul>
        {links.map(([path, label]) => (
          <li key={path}>
            <a href={path ? `${localePath}${path}` : `/${locale}`} aria-current={path ? undefined : "page"}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      <header className="site-header">
        <a className="skip-link" href="#main-content">{site.skipToContent}</a>
        <div className="site-header-inner shell">
          <a href={`/${locale}`} className="brand" aria-label={site.defaultHospitalName}>
            <Image src={logo} alt="" sizes="(max-width: 720px) 145px, 177px" preload />
          </a>
          <div className="desktop-nav">{navigation}</div>
          <div className="header-actions">
            <a className="language" href={`/${language}`} lang={language} hrefLang={language} aria-label={site.alternateLanguageLabel}>
              <Globe2 aria-hidden="true" size={17} />
              <span>{language === "en" ? "EN" : "العربية"}</span>
            </a>
            <a className="button header-booking" href={`${localePath}/booking`}>{nav.booking}</a>
            <MobileNavigation label={words.menu} menuIcon={<Menu aria-hidden="true" size={23} />} closeIcon={<X aria-hidden="true" size={23} />}>
              {navigation}
            </MobileNavigation>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-inner shell">
            <div className="hero-copy">
              <h1 id="hero-title">{words.title[0]} <span>{words.title[1]}</span></h1>
              <p>{words.intro}</p>
              <div className="hero-actions">
                <a className="button" href={`${localePath}/booking`}>
                  <CalendarDays aria-hidden="true" size={20} />
                  {nav.booking}
                </a>
                <a className="emergency" href={`${localePath}/emergency`}>
                  {nav.emergency}
                  <ArrowUpRight className="action-arrow" aria-hidden="true" size={19} />
                </a>
              </div>
            </div>
            <div className="hero-visual">
              <Image src={team} alt="" preload sizes="(max-width: 680px) 100vw, (max-width: 860px) 60vw, 800px" />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
