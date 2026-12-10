const ARTICLES_API_URL = "https://api-aviralforreal.ctrlbits.com/api/posts/";

export type BlogArticle = {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover_image: string | null;
  category: { name: string; slug: string } | null;
  published_at: string;
  reading_time: number;
};

type ArticlesResponse = { results?: unknown };

function isBlogArticle(value: unknown): value is BlogArticle {
  if (!value || typeof value !== "object") return false;

  const article = value as Record<string, unknown>;
  const category = article.category;

  return (
    typeof article.id === "number" &&
    typeof article.title === "string" &&
    typeof article.slug === "string" &&
    typeof article.excerpt === "string" &&
    (typeof article.cover_image === "string" || article.cover_image === null) &&
    (category === null ||
      (typeof category === "object" &&
        category !== null &&
        typeof (category as Record<string, unknown>).name === "string" &&
        typeof (category as Record<string, unknown>).slug === "string")) &&
    typeof article.published_at === "string" &&
    typeof article.reading_time === "number"
  );
}

export async function getRecentArticles(): Promise<BlogArticle[]> {
  try {
    const response = await fetch(ARTICLES_API_URL, {
      headers: { Accept: "application/json" },
      next: { revalidate: 3600 },
    });

    if (!response.ok) return [];

    const payload = (await response.json()) as ArticlesResponse;
    if (!Array.isArray(payload.results)) return [];

    return payload.results
      .filter(isBlogArticle)
      .sort(
        (a, b) =>
          new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
      )
      .slice(0, 3);
  } catch {
    return [];
  }
}
