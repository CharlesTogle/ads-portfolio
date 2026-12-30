"use client";

import { useState } from "react";
import Link from "next/link";
import { ReelPlayer } from "@/components/ReelPlayer";
import {
  SHOWCASE_BRANDS,
  SHOWCASE_LIST,
  type ShowcaseSlug,
  type ShowcaseVerticalGroup,
} from "@/data/showcase";

type FilterGroup = "all" | ShowcaseVerticalGroup;

const FILTER_OPTIONS: { id: FilterGroup; label: string }[] = [
  { id: "all", label: `All (${SHOWCASE_LIST.length})` },
  { id: "food", label: "Food & Dining" },
  { id: "desserts", label: "Desserts" },
  { id: "home", label: "Home & Florals" },
];

export function StudioReelGallery() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("all");
  const [activeSlug, setActiveSlug] = useState<ShowcaseSlug>("frozify");
  const [activeVariantId, setActiveVariantId] = useState<string>(
    SHOWCASE_BRANDS.frozify.defaultVariantId
  );

  const filteredBrands =
    activeGroup === "all"
      ? SHOWCASE_LIST
      : SHOWCASE_LIST.filter((item) => item.verticalGroup === activeGroup);

  const activeBrand = SHOWCASE_BRANDS[activeSlug];

  function handleSelectGroup(group: FilterGroup) {
    setActiveGroup(group);
    const nextList =
      group === "all"
        ? SHOWCASE_LIST
        : SHOWCASE_LIST.filter((item) => item.verticalGroup === group);

    const stillVisible = nextList.some((item) => item.slug === activeSlug);
    if (!stillVisible && nextList[0]) {
      setActiveSlug(nextList[0].slug);
      setActiveVariantId(nextList[0].defaultVariantId);
    }
  }

  function handleSelectBrand(slug: ShowcaseSlug) {
    const nextBrand = SHOWCASE_BRANDS[slug];
    setActiveSlug(slug);
    setActiveVariantId(nextBrand.defaultVariantId);
  }

  return (
    <div className="mt-8 space-y-6">
      {/* Top Monochrome Segmented Filter Bar */}
      <div
        role="group"
        aria-label="Filter commercials by category"
        className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-[22px] bg-[#EBEBF0] p-1 sm:rounded-full"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = option.id === activeGroup;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectGroup(option.id)}
              className={`hig-motion inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-[14px] font-medium active:scale-[0.98] ${
                isSelected
                  ? "bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.1)]"
                  : "text-[#424245] hover:text-[#1D1D1F]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {/* Interactive 7-Brand Poster Selector Strip */}
      <div
        role="region"
        aria-label="Select a commercial"
        className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-7"
      >
        {filteredBrands.map((brand) => {
          const isSelected = brand.slug === activeBrand.slug;
          const defaultVariant =
            brand.variants.find(
              (variant) => variant.id === brand.defaultVariantId
            ) ?? brand.variants[0];

          return (
            <button
              key={brand.slug}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelectBrand(brand.slug)}
              className={`hig-motion group flex w-[132px] shrink-0 snap-start flex-col rounded-[18px] bg-white p-1.5 text-left active:scale-[0.98] sm:w-auto sm:shrink ${
                isSelected
                  ? "border border-[#1D1D1F] ring-1 ring-[#1D1D1F]"
                  : "border border-black/[0.08] hover:border-black/25"
              }`}
            >
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[12px] bg-[#1D1D1F]">
                {defaultVariant && (
                  <img
                    src={defaultVariant.poster}
                    alt={`${brand.brand} vertical commercial frame`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="mt-2 px-1 pb-0.5">
                <p className="text-[12px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#1D1D1F]">
                  {brand.brand}
                </p>
                <p className="mt-0.5 text-[11.5px] font-medium leading-[1.2] text-[#5C5C61]">
                  {brand.language}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Centerpiece Stage: Single Mounted ReelPlayer + Synced Hook Breakdown */}
      <article className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-10">
        <div className="grid items-start gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-12">
          {/* Left Column: Active ReelPlayer */}
          <div className="flex justify-center">
            <ReelPlayer
              key={activeBrand.slug}
              brandName={activeBrand.brand}
              variants={activeBrand.variants}
              defaultVariantId={activeBrand.defaultVariantId}
              controlledVariantId={activeVariantId}
              onVariantChange={(variant) => setActiveVariantId(variant.id)}
            />
          </div>

          {/* Right Column: Brand Metadata, Interactive Hooks, Specs */}
          <div className="flex flex-col">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.08] pb-6">
              <div>
                <p className="text-[13px] font-medium text-[#5C5C61]">
                  {activeBrand.category} · {activeBrand.language} ·{" "}
                  {activeBrand.specLabel}
                </p>
                <h3 className="mt-1.5 text-[28px] font-semibold leading-[1.12] text-[#1D1D1F] sm:text-[34px]">
                  {activeBrand.brand}
                </h3>
              </div>

              <Link
                href={`/for/${activeBrand.slug}`}
                className="hig-motion inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-black/[0.12] px-4 text-[14px] font-medium text-[#1D1D1F] hover:border-black/25 hover:bg-[#F5F5F7] active:scale-[0.98]"
              >
                <span>Open client preview</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </Link>
            </div>

            <p className="mt-5 text-[16px] leading-[1.52] text-[#424245]">
              {activeBrand.summary}
            </p>

            {/* Interactive Cut / Hook Selector Rows */}
            <div className="mt-6">
              <p className="text-[13px] font-medium text-[#5C5C61]">
                Select a cut or opening hook
              </p>

              <div
                role="group"
                aria-label={`${activeBrand.brand} opening hook cuts`}
                className="mt-2.5 space-y-2.5"
              >
                {activeBrand.variants.map((variant) => {
                  const isActive = variant.id === activeVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveVariantId(variant.id)}
                      className={`hig-motion flex min-h-[60px] w-full flex-col gap-1 rounded-[18px] border px-4 py-3.5 text-left active:scale-[0.99] ${
                        isActive
                          ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                          : "border-black/[0.08] bg-white text-[#1D1D1F] hover:border-black/20 hover:bg-[#F5F5F7]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-3">
                        <span
                          className={`text-[12px] font-medium ${
                            isActive ? "text-[#D2D2D7]" : "text-[#5C5C61]"
                          }`}
                        >
                          {variant.label} · {variant.angle}
                        </span>
                        <span
                          className={`shrink-0 text-[12px] font-medium ${
                            isActive ? "text-[#D2D2D7]" : "text-[#5C5C61]"
                          }`}
                        >
                          {isActive ? "Active" : "Play"}
                        </span>
                      </div>
                      <p
                        className={`text-[15px] font-semibold leading-[1.3] tracking-[-0.01em] ${
                          isActive ? "text-white" : "text-[#1D1D1F]"
                        }`}
                      >
                        &ldquo;{variant.openingLine}&rdquo;
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom 4-item Spec Grid (+ Compact Raw Packshot for Frozify) */}
            <div className="mt-7 border-t border-black/[0.08] pt-6">
              {activeBrand.rawPackshot ? (
                <div className="grid items-center gap-6 sm:grid-cols-[104px_1fr]">
                  <div className="w-[104px] overflow-hidden rounded-[16px] border border-black/[0.08] bg-[#F5F5F7]">
                    <img
                      src={activeBrand.rawPackshot}
                      alt={`${activeBrand.brand} source store cup photo`}
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>

                  <dl className="grid grid-cols-2 gap-x-6 gap-y-4">
                    {activeBrand.specs.map((spec) => (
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
                </div>
              ) : (
                <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
                  {activeBrand.specs.map((spec) => (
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
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
