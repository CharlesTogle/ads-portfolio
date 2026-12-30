import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReelPlayer } from "@/components/ReelPlayer";
import {
  BRAND_SLUGS,
  SHOWCASE_BRANDS,
  STUDIO,
  type ShowcaseBrand,
} from "@/data/showcase";

interface BrandPreviewPageProps {
  params: Promise<{ brand: string }>;
}

function getBrandBySlug(slug: string): ShowcaseBrand | undefined {
  return SHOWCASE_BRANDS[slug as ShowcaseBrand["slug"]];
}

export function generateStaticParams() {
  return BRAND_SLUGS.map((brand) => ({ brand }));
}

export async function generateMetadata({
  params,
}: BrandPreviewPageProps): Promise<Metadata> {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return {
      title: "Preview Not Found",
    };
  }

  const defaultVariant =
    brand.variants.find((item) => item.id === brand.defaultVariantId) ??
    brand.variants[0];

  const title = `${brand.brand} | 9:16 Spec Ad Preview`;
  const description = `${brand.brand} (${brand.language}) vertical commercial preview by 6digits Studio. ${brand.summary}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `${STUDIO.domain}/for/${brand.slug}`,
      images: defaultVariant
        ? [
            {
              url: defaultVariant.poster,
              width: 720,
              height: 1280,
              alt: `${brand.brand} 9:16 vertical ad preview`,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: defaultVariant ? [defaultVariant.poster] : [],
    },
  };
}

export default async function BrandPreviewPage({
  params,
}: BrandPreviewPageProps) {
  const { brand: slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <div className="mx-auto max-w-[960px]">
          <nav
            aria-label="Client preview navigation"
            className="glass-light flex min-h-[56px] items-center justify-between rounded-full px-4 py-1.5"
          >
            <Link
              href="/"
              className="hig-motion inline-flex min-h-[44px] items-center gap-2 rounded-full px-2 text-[16px] font-semibold tracking-[-0.025em] text-[#1D1D1F] hover:opacity-70"
            >
              <span>{STUDIO.wordmark}</span>
            </Link>

            <span className="rounded-full border border-black/[0.08] bg-[#F5F5F7] px-3.5 py-1.5 text-[13px] font-medium text-[#1D1D1F]">
              Preview for {brand.brand}
            </span>
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto max-w-[960px] px-5 pt-6 pb-20 sm:px-8 sm:pt-12"
      >
        <div className="grid items-start gap-8 lg:grid-cols-[0.94fr_1.06fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-5">
          {/* Single H1 in DOM: above player on mobile, right column top on desktop */}
          <div className="text-center lg:col-start-2 lg:row-start-1 lg:text-left">
            <p className="text-[13px] font-medium text-[#5C5C61]">
              {brand.category} · {brand.language} · {brand.specLabel}
              {brand.handle ? ` · ${brand.handle}` : ""}
            </p>
            <h1 className="mt-1 text-[30px] font-semibold leading-[1.1] text-[#1D1D1F] lg:mt-1.5 lg:text-[42px] lg:leading-[1.08]">
              {brand.brand}
            </h1>
          </div>

          {/* Mobile-first above-the-fold player column */}
          <div className="flex justify-center lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <ReelPlayer
              brandName={brand.brand}
              variants={brand.variants}
              defaultVariantId={brand.defaultVariantId}
              priority
            />
          </div>

          {/* Production summary, compact specs, optional packshot, single CTA */}
          <div className="space-y-7 lg:col-start-2 lg:row-start-2">
            <p className="text-[16px] leading-[1.52] text-[#424245]">
              {brand.summary}
            </p>

            <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-y border-black/[0.08] py-5">
              {brand.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="text-[12px] font-medium text-[#5C5C61]">
                    {spec.label}
                  </dt>
                  <dd className="tabular-nums mt-0.5 text-[14px] font-medium text-[#1D1D1F]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            {brand.rawPackshot && (
              <div>
                <p className="text-[13px] font-medium text-[#5C5C61]">
                  Source photo
                </p>
                <div className="mt-2.5 w-36 overflow-hidden rounded-[18px] border border-black/[0.08] bg-[#F5F5F7]">
                  <img
                    src={brand.rawPackshot}
                    alt={`${brand.brand} source store photo`}
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col items-start gap-3 pt-1 sm:flex-row sm:items-center sm:gap-5">
              <Link
                href="/?package=starter#request"
                className="hig-motion inline-flex min-h-[50px] w-full items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-[15px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98] sm:w-auto"
              >
                Start a test pack · ₱10,000
              </Link>
              <Link
                href="/#pricing"
                className="hig-motion inline-flex min-h-[44px] items-center justify-center text-[15px] font-medium text-[#424245] underline decoration-black/20 underline-offset-4 hover:text-[#1D1D1F] hover:decoration-black"
              >
                See all packages
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] bg-[#F5F5F7] py-8">
        <div className="mx-auto flex max-w-[960px] flex-wrap items-center justify-between gap-4 px-5 text-[14px] text-[#6E6E73] sm:px-8">
          <Link
            href="/"
            className="hig-motion inline-flex min-h-[44px] items-center font-medium text-[#1D1D1F] hover:opacity-70"
          >
            View full portfolio
          </Link>
          <span>
            {STUDIO.creator} · {STUDIO.location}
          </span>
        </div>
      </footer>
    </div>
  );
}
