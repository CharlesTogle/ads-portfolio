import { GlassNav } from "@/components/GlassNav";
import { ReelPlayer } from "@/components/ReelPlayer";
import { StudioReelGallery } from "@/components/StudioReelGallery";
import { RevenueDiscoverySection } from "@/components/RevenueDiscoverySection";
import { PackageSelectButton } from "@/components/PackageSelectButton";
import { ClientBriefForm } from "@/components/ClientBriefForm";
import {
  METHOD_STEPS,
  PACKAGES,
  SHOWCASE_BRANDS,
  STUDIO,
  TERMS_ITEMS,
} from "@/data/showcase";

export default function HomePage() {
  const velvetSwirl = SHOWCASE_BRANDS["velvet-swirl"];

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F]">
      <GlassNav />

      <main id="main-content">
        {/* Hero */}
        <section className="mx-auto max-w-[1120px] px-6 pt-10 pb-20 sm:px-8 sm:pt-14 sm:pb-24 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <div>
              <h1 className="text-[40px] font-semibold leading-[1.05] text-[#1D1D1F] sm:text-[56px] lg:text-[64px]">
                Vertical product ads for Philippine D2C brands.
              </h1>

              <p className="mt-6 max-w-[540px] text-[18px] leading-[1.5] text-[#6E6E73] sm:text-[20px]">
                You send 5 phone photos. I deliver 5-15s vertical ads for TikTok
                Shop, Shopee Mall, Lazada, and Meta Ads in 3-4 business days.
              </p>

              <p className="tabular-nums mt-6 text-[14px] font-medium text-[#424245]">
                6 vertical reels across 6 niches · EN &amp; Tagalog VO · Starting
                at ₱10,000
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#request"
                  className="hig-motion inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-[15px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98]"
                >
                  Request a 5-second sample
                </a>
                <a
                  href="#work"
                  className="hig-motion inline-flex min-h-[50px] items-center justify-center rounded-full border border-black/[0.12] bg-white px-7 text-[15px] font-medium text-[#1D1D1F] hover:border-black/25 hover:bg-[#F5F5F7] active:scale-[0.98]"
                >
                  Watch all 6 reels
                </a>
              </div>
            </div>

            <div
              id="hero-reel"
              className="flex scroll-mt-24 justify-center lg:justify-end"
            >
              <ReelPlayer
                brandName={velvetSwirl.brand}
                variants={velvetSwirl.variants}
                defaultVariantId={velvetSwirl.defaultVariantId}
                priority
              />
            </div>
          </div>
        </section>

        {/* Studio Reel Gallery */}
        <section
          id="work"
          className="scroll-mt-24 border-y border-black/[0.08] bg-[#F5F5F7] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
            <h2 className="max-w-[700px] text-[32px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[44px]">
              Six vertical commercials across six niches
            </h2>

            <StudioReelGallery />
          </div>
        </section>

        {/* Ad Discovery & Revenue Economics */}
        <RevenueDiscoverySection />

        {/* Production Method */}
        <section
          id="method"
          className="scroll-mt-24 border-t border-black/[0.08] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
            <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
              <div>
                <h2 className="text-[32px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[44px]">
                  From raw photos to paid ads
                </h2>
                <p className="mt-4 text-[17px] leading-[1.47] text-[#6E6E73]">
                  Send your product photos and current offer. I handle
                  animation, voiceover, sound design, and A/B hook cuts.
                </p>
              </div>

              <ol className="divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {METHOD_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="grid gap-3 py-7 sm:grid-cols-[56px_1fr] sm:gap-6"
                  >
                    <span className="tabular-nums text-[14px] font-medium text-[#5C5C61]">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-semibold leading-[1.25] text-[#1D1D1F]">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[16px] leading-[1.52] text-[#6E6E73]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section
          id="pricing"
          className="scroll-mt-24 border-y border-black/[0.08] bg-[#F5F5F7] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
            <h2 className="max-w-[640px] text-[32px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[44px]">
              Flat peso rates
            </h2>

            <div className="mt-10 divide-y divide-black/[0.08] rounded-[28px] border border-black/[0.08] bg-white px-6 sm:px-10">
              {PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className="grid gap-6 py-8 lg:grid-cols-[240px_1fr_auto] lg:items-center lg:gap-8"
                >
                  <div>
                    <h3 className="text-[20px] font-semibold leading-[1.2] text-[#1D1D1F]">
                      {pkg.name}
                    </h3>
                    <div className="mt-2.5 flex items-baseline gap-1.5">
                      <span className="tabular-nums text-[34px] font-semibold leading-none tracking-[-0.03em] text-[#1D1D1F]">
                        {pkg.price}
                      </span>
                      <span className="text-[14px] font-normal text-[#5C5C61]">
                        {pkg.billing}
                      </span>
                    </div>
                  </div>

                  <div>
                    <p className="text-[15px] leading-[1.5] text-[#424245]">
                      {pkg.summary}
                    </p>
                    <ul className="mt-4 grid gap-x-6 gap-y-2 text-[14px] leading-[1.45] text-[#1D1D1F] sm:grid-cols-2">
                      {pkg.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#6E6E73]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:justify-self-end">
                    <PackageSelectButton
                      packageId={pkg.id}
                      label={pkg.cta}
                      primary={pkg.primary}
                    />
                  </div>
                </article>
              ))}
            </div>

            <dl className="mt-8 grid gap-6 border-t border-black/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {TERMS_ITEMS.map((item) => (
                <div key={item.label}>
                  <dt className="text-[13px] font-medium text-[#5C5C61]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-[1.5] text-[#424245]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Request / Brief Composer */}
        <section id="request" className="scroll-mt-24 py-20 sm:py-24">
          <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
            <ClientBriefForm />
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-black/[0.08] bg-[#F5F5F7] py-10">
        <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="text-[15px] font-semibold text-[#1D1D1F]">
              {STUDIO.name}
            </p>
            <p className="mt-1 text-[14px] text-[#6E6E73]">
              {STUDIO.creator} · {STUDIO.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-[14px] font-medium text-[#424245]">
            <a
              href={STUDIO.mainSite}
              target="_blank"
              rel="noreferrer"
              className="hig-motion inline-flex min-h-[44px] items-center hover:text-[#1D1D1F]"
            >
              6digits.dev
            </a>
            <a
              href={STUDIO.github}
              target="_blank"
              rel="noreferrer"
              className="hig-motion inline-flex min-h-[44px] items-center hover:text-[#1D1D1F]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${STUDIO.email}`}
              className="hig-motion inline-flex min-h-[44px] items-center hover:text-[#1D1D1F]"
            >
              Email
            </a>
            <span className="tabular-nums text-[#5C5C61]">{STUDIO.year}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
