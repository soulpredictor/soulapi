export const SITE_NAME = "SoulAI";
export const SITE_URL = "https://soulpredictor.xyz";

export const DEFAULT_KEYWORDS =
  "stake predictor, stake ai predictor, stake mines predictor, stake crash predictor, stake blackjack predictor, stake moles predictor, mines larp, balance larp, soulai, soul predictor, stake tools, stake originals predictor";

export function buildSeoHead({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  noIndex?: boolean;
}) {
  const canonicalPath = path.startsWith("/") ? path : `/${path}`;
  const fullKeywords = keywords ? `${keywords}, ${DEFAULT_KEYWORDS}` : DEFAULT_KEYWORDS;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: fullKeywords },
      {
        name: "robots",
        content: noIndex
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}${canonicalPath}` },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}${canonicalPath}` }],
  };
}
