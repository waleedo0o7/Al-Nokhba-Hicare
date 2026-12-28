import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  HandHeart,
  Handshake,
  MapPin,
  Navigation,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { RichText, type RichTextData } from "@/components/RichText";
import { InnerPageBanner } from "@/components/sections/InnerPageBanner";
import {
  Button,
  Card,
  Container,
  IconBox,
  Section,
  SectionHeader,
} from "@/components/ui";
import { getSiteSettings } from "@/lib/cms";
import { getDictionary, isValidLocale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import receptionImage from "../../../../../resources/hi-care-home-images-complete/about.png";
import { aboutContent } from "./content";

const values = [
  { key: "responsibility", Icon: ShieldCheck },
  { key: "integrity", Icon: Handshake },
  { key: "humanity", Icon: UsersRound },
  { key: "compassion", Icon: HandHeart },
] as const;

const demoContent = /تجريبي|\bdemo\b|\bplaceholder\b/i;
const defaultHospitalCoordinates = "30.0623534,31.3425561";

function publishedText(value: string | null | undefined) {
  const text = value?.trim();
  return text && !demoContent.test(text) ? text : undefined;
}

type RichTextNode = NonNullable<
  NonNullable<RichTextData["root"]>["children"]
>[number];

function readNodeText(node: RichTextNode): string {
  return node.text ?? node.children?.map(readNodeText).join("") ?? "";
}

function publishedDetails(data: RichTextData | null | undefined) {
  const children = data?.root?.children?.filter((node) =>
    publishedText(readNodeText(node)),
  );
  return children?.length
    ? { ...data, root: { ...data?.root, children } }
    : undefined;
}

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    return {};
  }
  const dict = getDictionary(locale);
  const siteRes = await getSiteSettings(locale, false);
  const seo = siteRes.data?.seo;

  return buildPageMetadata({
    locale,
    pathname: "/about",
    title: dict.about.title,
    description:
      publishedText(siteRes.data?.aboutSummary) ||
      seo?.description ||
      aboutContent[locale].bannerDescription,
    canonicalUrl: seo?.canonicalUrl,
    noIndex: seo?.noIndex,
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const copy = aboutContent[locale];
  const { data: site } = await getSiteSettings(locale, false);
  const hospitalName =
    publishedText(site?.hospitalName) ?? dict.site.defaultHospitalName;
  const summary = publishedText(site?.aboutSummary);
  const details = publishedDetails(site?.aboutContent);
  const address = publishedText(site?.address) ?? copy.address;
  const mapDestination =
    address === aboutContent.ar.address || address === aboutContent.en.address
      ? defaultHospitalCoordinates
      : address;
  const mapEmbedUrl = new URL("https://maps.google.com/maps");
  mapEmbedUrl.search = new URLSearchParams({
    q: mapDestination,
    hl: locale,
    z: "16",
    output: "embed",
  }).toString();
  const mapUrl = site?.emergencyMapUrlVerified
    ? site.emergencyMapUrl?.trim()
    : undefined;
  const directionsUrl =
    mapUrl && /^https?:\/\//i.test(mapUrl)
      ? mapUrl
      : `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapDestination)}`;

  return (
    <>
      <InnerPageBanner
        dict={dict}
        breadcrumbs={[
          { label: dict.breadcrumbs.home, href: `/${locale}` },
          { label: dict.nav.about },
        ]}
        title={dict.nav.about}
        description={copy.bannerDescription}
      />

      <Section surface="white" aria-label={dict.about.summaryHeading}>
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeader title={hospitalName} underline />
            <div className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg [&_p+p]:mt-3 [&_p+div]:mt-3">
              {summary || !details ? <p>{summary ?? copy.introduction}</p> : null}
              {details ? <RichText data={details} /> : null}
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-card bg-brand-pale shadow-card lg:col-span-7">
            <Image
              src={receptionImage}
              alt={copy.receptionAlt}
              fill
              sizes="(max-width: 1023px) calc(100vw - 2rem), (max-width: 1536px) 54vw, 790px"
              className="object-cover"
            />
          </div>
        </Container>
      </Section>

      <Section surface="pale" aria-label={dict.about.valuesHeading}>
        <Container>
          <SectionHeader title={dict.about.valuesHeading} align="center" underline />
          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-10 lg:grid-cols-4 lg:gap-6">
            {values.map(({ key, Icon }) => {
              const value = copy.values[key];
              const savedValue = site?.values?.find(
                ({ title }) => title.trim() === value.title,
              );

              return (
                <li key={key}>
                  <Card
                    padding="none"
                    className="flex h-full items-start gap-3 p-4 sm:flex-col sm:gap-4 sm:p-6 xl:p-8"
                  >
                    <IconBox>
                      <Icon aria-hidden="true" strokeWidth={1.8} />
                    </IconBox>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold text-heading">{value.title}</h3>
                      <p className="mt-1 leading-relaxed text-muted sm:mt-2">
                        {publishedText(savedValue?.description) ?? value.description}
                      </p>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      <Section surface="white" id="hospital-location" aria-label={copy.locationTitle}>
        <Container>
          <Card variant="pale" className="grid items-center gap-6 p-5 sm:p-8 lg:grid-cols-2 lg:gap-12 lg:p-10">
            <div className="min-w-0 lg:ps-3">
              <SectionHeader title={copy.locationTitle} underline />
              <p className="mt-5 flex items-start gap-3 text-base leading-relaxed text-body sm:text-lg">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-primary" />
                {address}
              </p>
              <Button
                size="lg"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<Navigation className="size-4" />}
                className="mt-6"
              >
                {copy.directions}
              </Button>
            </div>
            <iframe
              src={mapEmbedUrl.href}
              title={copy.mapTitle}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="block h-72 w-full rounded-card border-0 bg-brand-light sm:h-80"
            />
          </Card>
        </Container>
      </Section>
    </>
  );
}
