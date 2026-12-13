import { ArticleCard } from "@/components/cards";
import {
  AlertNotice,
  Button,
  Container,
  Section,
  SectionHeader,
} from "@/components/ui";

export interface LatestArticlesSectionProps {
  locale: "ar" | "en";
  articles: Array<{
    id: string | number;
    slug: string;
    title: string;
    publishedAt?: string | null;
    excerpt?: string | null;
    imageUrl?: string | null;
  }>;
}

/**
 * Homepage section displaying up to three latest published health articles.
 */
export function LatestArticlesSection({
  locale,
  articles,
}: LatestArticlesSectionProps) {
  const isAr = locale === "ar";
  const visibleArticles = articles.slice(0, 3);

  return (
    <Section surface="white" spacing="lg">
      <Container>
        <SectionHeader
          align="center"
          eyebrow={
            isAr
              ? "أحدث المقالات والنصائح الصحية"
              : "Latest Articles & Health Tips"
          }
          title={
            isAr
              ? "محتوى صحي موثوق لمجتمع أكثر صحة"
              : "Trusted Health Content for a Healthier Community"
          }
          description={
            isAr
              ? "مقالات طبية وإرشادات وقائية يراجعها أطباؤنا لمساعدتك في الحفاظ على صحتك وصحة أسرتك."
              : "Medically reviewed articles and preventive guidance to help you protect your health and your family."
          }
        />

        <div className="mt-12">
          {visibleArticles.length === 0 ? (
            <AlertNotice tone="info" className="mx-auto max-w-2xl">
              {isAr
                ? "لا توجد مقالات منشورة حاليًا."
                : "No published health articles are currently available."}
            </AlertNotice>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  locale={locale}
                  slug={article.slug}
                  title={article.title}
                  publishedAt={article.publishedAt}
                  excerpt={article.excerpt}
                  imageUrl={article.imageUrl}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-center">
          <Button
            appearance="outline"
            tone="primary"
            size="md"
            href={`/${locale}/articles`}
          >
            {isAr ? "عرض جميع المقالات" : "View All Articles"}
          </Button>
        </div>
      </Container>
    </Section>
  );
}
