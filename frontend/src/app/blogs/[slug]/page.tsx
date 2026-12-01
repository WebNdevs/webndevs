import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getArticleCollection } from "@/data/content";
import { ContentCardProps } from "@/components/cards/content-card";
import { ArticleDetail } from "@/components/sections/article-detail";
import { generateSEO } from "@/data/seo";

function findMatchingArticle(articles: ContentCardProps[], slugParam: string): ContentCardProps | undefined {
  const target = slugParam.trim().replace(/^\/+/, "").replace(/^blogs\//, "");
  return articles.find((a) => {
    const itemSlug = (a.slug || "").trim().replace(/^\/+/, "").replace(/^blogs\//, "");
    return itemSlug === target;
  });
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  const articles = await getArticleCollection("blogs");
  return articles
    .filter((a) => Boolean(a.slug))
    .map((a) => ({
      slug: (a.slug || "").trim().replace(/^\/+/, "").replace(/^blogs\//, ""),
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticleCollection("blogs");
  const article = findMatchingArticle(articles, slug);

  if (!article) {
    return generateSEO({
      title: "Article Not Found",
      description: "The requested article could not be found.",
      path: `/blogs/${slug}`,
      noIndex: true,
    });
  }

  const cleanSlug = (article.slug || slug).trim().replace(/^\/+/, "").replace(/^blogs\//, "");
  const seo = generateSEO({
    title: article.title || "Blog Article",
    description: article.excerpt || article.title || "Read insights from WebNDevs.",
    path: `/blogs/${cleanSlug}`,
    image: article.image || "/og-image.jpg",
    keywords: article.tags || ["web development", "software", "tech blog"],
  });

  return {
    ...seo,
    openGraph: {
      ...seo.openGraph,
      type: "article",
      publishedTime: article.date,
      authors: article.author ? [article.author] : undefined,
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const articles = await getArticleCollection("blogs");
  const article = findMatchingArticle(articles, slug);

  if (!article) {
    notFound();
  }

  return <ArticleDetail article={article} category="blogs" />;
}
