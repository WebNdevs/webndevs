import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getArticleCollection } from "@/data/content";
import { ContentCardProps } from "@/components/cards/content-card";
import { ArticleDetail } from "@/components/sections/article-detail";
import { generateSEO } from "@/data/seo";

function findMatchingStudy(studies: ContentCardProps[], slugParam: string): ContentCardProps | undefined {
  const target = slugParam.trim().replace(/^\/+/, "").replace(/^case-studies\//, "");
  return studies.find((s) => {
    const itemSlug = (s.slug || "").trim().replace(/^\/+/, "").replace(/^case-studies\//, "");
    return itemSlug === target;
  });
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const studies = await getArticleCollection("case-studies");
  return studies
    .filter((s) => Boolean(s.slug))
    .map((s) => ({
      slug: (s.slug || "").trim().replace(/^\/+/, "").replace(/^case-studies\//, ""),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const studies = await getArticleCollection("case-studies");
  const study = findMatchingStudy(studies, slug);

  if (!study) {
    return generateSEO({
      title: "Case Study Not Found",
      description: "The requested case study could not be found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }

  const cleanSlug = (study.slug || slug).trim().replace(/^\/+/, "").replace(/^case-studies\//, "");
  const seo = generateSEO({
    title: study.title || "Case Study",
    description: study.excerpt || study.title || "Explore client results with WebNDevs.",
    path: `/case-studies/${cleanSlug}`,
    image: study.image || "/og-image.jpg",
    keywords: study.tags || ["case study", "client success", "software engineering"],
  });

  return {
    ...seo,
    openGraph: {
      ...seo.openGraph,
      type: "article",
      publishedTime: study.date,
      authors: study.author ? [study.author] : undefined,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const studies = await getArticleCollection("case-studies");
  const study = findMatchingStudy(studies, slug);

  if (!study) {
    notFound();
  }

  return <ArticleDetail article={study} category="case-studies" />;
}
