import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import "../bones/registry";
import { reportLovableError } from "../lib/lovable-error-reporting";
import soulaiSantaFavicon from "../assets/soulai-logo-santa.png";
import soulaiOgLogo from "../assets/soulai-santa-tree-logo.jpg";
import { DEFAULT_KEYWORDS, SITE_NAME, SITE_URL } from "../lib/seo";

const OG_IMAGE_URL = soulaiOgLogo.startsWith("http") ? soulaiOgLogo : `${SITE_URL}${soulaiOgLogo}`;

const STRUCTURED_DATA_JSON = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: OG_IMAGE_URL,
      email: "soulgenzai@gmail.com",
      sameAs: ["https://t.me/oglibe", "https://t.me/iorpx", "https://youtube.com/@stakepredictorai"],
    },
    {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
      description:
        "Stake AI predictors for Mines, Crash, Blackjack & Moles plus Mines Larp and Balance Larp suites.",
    },
    {
      "@type": "SoftwareApplication",
      name: "SoulAI Stake Predictor & Larp Suite",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web, Chrome Extension",
      url: `${SITE_URL}/stake-tools`,
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
      },
      offers: [
        { "@type": "Offer", name: "Free Trial", price: "0", priceCurrency: "USD" },
        { "@type": "Offer", name: "Diamond Plan (Monthly)", price: "12.99", priceCurrency: "EUR" },
        { "@type": "Offer", name: "Obsidian Plan (Monthly)", price: "15.99", priceCurrency: "EUR" },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What are the prices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Weekly and monthly plans are available across Free, Diamond, and Obsidian tiers in EUR and INR, plus Mines Larp and Balance Larp suites.",
          },
        },
        {
          "@type": "Question",
          name: "How much accuracy does SoulAI have?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SoulAI predictors achieve up to 98.7% accuracy on tested Stake Originals game modes.",
          },
        },
        {
          "@type": "Question",
          name: "Where to do payment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Payments are processed securely via Crypto (OxaPay) and INR through Telegram.",
          },
        },
        {
          "@type": "Question",
          name: "Are free trials available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, free trial access is available on the Free tier and via Telegram at @soulpredictor_bot.",
          },
        },
      ],
    },
  ],
});

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { name: "theme-color", content: "#050608" },
      { title: "SoulAI — Stake AI Predictor, Mines Larp & Balance Larp Suite" },
      {
        name: "description",
        content:
          "SoulAI delivers real-time Stake AI predictors for Mines, Crash, Blackjack & Moles plus Mines Larp and Balance Larp with instant panel sync, Crypto & INR checkout.",
      },
      {
        name: "keywords",
        content: DEFAULT_KEYWORDS,
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "author", content: SITE_NAME },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: "en_US" },
      { property: "og:title", content: "SoulAI — Stake AI Predictor, Mines Larp & Balance Larp" },
      {
        property: "og:description",
        content:
          "Real-time Stake AI predictors for Mines, Crash, Blackjack & Moles, Mines Larp (Popper v4.0), and Balance Larp across Stake Originals & Slots.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: OG_IMAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "SoulAI — Stake AI Predictor, Mines Larp & Balance Larp" },
      {
        name: "twitter:description",
        content:
          "One tool carries whole Stake — AI predictors, Mines Larp, Balance Larp, and custom software built to scale.",
      },
      { name: "twitter:image", content: OG_IMAGE_URL },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: soulaiSantaFavicon, type: "image/png" },
      { rel: "shortcut icon", href: soulaiSantaFavicon, type: "image/png" },
      { rel: "apple-touch-icon", href: soulaiSantaFavicon },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED_DATA_JSON }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
