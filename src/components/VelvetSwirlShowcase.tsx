"use client";

import Link from "next/link";
import type { ShowcaseBrand } from "@/data/showcase";

interface VelvetSwirlShowcaseProps {
  brand: ShowcaseBrand;
}

export function VelvetSwirlShowcase({ brand }: VelvetSwirlShowcaseProps) {
  function handlePlayHookInHero(variantId: string) {
    window.dispatchEvent(
      new CustomEvent("ads:hero-velvet-variant", { detail: variantId })
    );
    const heroTarget = document.getElementById("hero-reel");
    if (heroTarget) {
      heroTarget.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <article className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-black/[0.08] pb-6">
        <div>
          <p className="text-[13px] font-medium text-[#5C5C61]">
            {brand.category}
          </p>
          <h3 className="mt-1 text-[28px] font-semibold leading-[1.14] text-[#1D1D1F] sm:text-[32px]">
            {brand.brand}
          </h3>
        </div>

        <Link
          href={`/for/${brand.slug}`}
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

      <p className="mt-5 max-w-[680px] text-[16px] leading-[1.52] text-[#424245]">
        {brand.summary}
      </p>

      {/* Side-by-side 3-second opening hook comparison */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {brand.variants.map((variant) => (
          <button
            key={variant.id}
            type="button"
            onClick={() => handlePlayHookInHero(variant.id)}
            className="hig-motion group flex min-h-[112px] flex-col justify-between rounded-[20px] border border-black/[0.08] bg-[#F5F5F7] p-5 text-left hover:border-black/20 hover:bg-[#EBEBF0]/60 active:scale-[0.99]"
          >
            <div>
              <p className="text-[13px] font-medium text-[#5C5C61]">
                {variant.label} · {variant.angle}
              </p>
              <p className="mt-2 text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#1D1D1F]">
                &ldquo;{variant.openingLine}&rdquo;
              </p>
            </div>

            <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-[#424245] group-hover:text-[#1D1D1F]">
              <span>Play {variant.label} in top reel</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5" />
                <path d="M5 12l7-7 7 7" />
              </svg>
            </span>
          </button>
        ))}
      </div>

      {/* Concise runtime & audio metadata */}
      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-black/[0.08] pt-5 sm:grid-cols-4">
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
    </article>
  );
}
