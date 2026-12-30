"use client";

import { useEffect, useMemo, useState } from "react";
import { BRIEF_OPTIONS, STUDIO, type BriefOption } from "@/data/showcase";

type LanguageOption = "Taglish" | "English" | "Bilingual";

const LANGUAGES: LanguageOption[] = ["Taglish", "English", "Bilingual"];

export function ClientBriefForm() {
  const [selectedPackage, setSelectedPackage] =
    useState<BriefOption["id"]>("sample");
  const [brandName, setBrandName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [language, setLanguage] = useState<LanguageOption>("Taglish");
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preset = params.get("package");
    if (
      preset === "sample" ||
      preset === "starter" ||
      preset === "growth" ||
      preset === "scale"
    ) {
      setSelectedPackage(preset);
    }

    function handleSelectPackage(event: Event) {
      const customEvent = event as CustomEvent<BriefOption["id"]>;
      if (customEvent.detail) {
        setSelectedPackage(customEvent.detail);
      }
    }

    window.addEventListener("ads:select-package", handleSelectPackage);
    return () =>
      window.removeEventListener("ads:select-package", handleSelectPackage);
  }, []);

  const currentOption =
    BRIEF_OPTIONS.find((option) => option.id === selectedPackage) ??
    BRIEF_OPTIONS[0];

  const formattedBrief = useMemo(() => {
    const cleanBrand = brandName.trim() || "[Brand Name]";
    const cleanUrl = productUrl.trim() || "[Store or Product URL]";
    const cleanNotes =
      notes.trim() || "[Current promo angle or top customer objection]";
    const photoLine =
      selectedPackage === "sample"
        ? "You can pull our packshot from the store link above for the 5-second sample."
        : "I have 5-10 product photos ready to share once confirmed.";

    return [
      `Request: ${currentOption.subjectLabel}`,
      `Brand: ${cleanBrand}`,
      `Store / Product Link: ${cleanUrl}`,
      `Voiceover Language: ${language}`,
      `Promo / Buyer Objection: ${cleanNotes}`,
      "",
      photoLine,
    ].join("\n");
  }, [
    brandName,
    currentOption.subjectLabel,
    language,
    notes,
    productUrl,
    selectedPackage,
  ]);

  const mailtoHref = useMemo(() => {
    const brandSuffix = brandName.trim() ? ` - ${brandName.trim()}` : "";
    const subject = encodeURIComponent(
      `${currentOption.subjectLabel}${brandSuffix}`
    );
    const body = encodeURIComponent(formattedBrief);
    return `mailto:${STUDIO.email}?subject=${subject}&body=${body}`;
  }, [brandName, currentOption.subjectLabel, formattedBrief]);

  async function handleCopyBrief() {
    const fullText = `To: ${STUDIO.email}\nSubject: ${currentOption.subjectLabel}\n\n${formattedBrief}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = fullText;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => {
      setCopied(false);
    }, 2500);
  }

  return (
    <div className="rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-10">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div>
          <h2 className="text-[32px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[40px]">
            Request a 5-second sample or book a batch
          </h2>
          <p className="mt-4 text-[17px] leading-[1.47] text-[#6E6E73]">
            Add your product link and promo angle. Send the pre-filled email or
            copy the brief for Instagram or LinkedIn.
          </p>

          <dl className="mt-8 space-y-4 border-t border-black/[0.08] pt-6">
            <div>
              <dt className="text-[13px] font-medium text-[#5C5C61]">Email</dt>
              <dd className="mt-0.5 text-[15px] font-medium text-[#1D1D1F]">
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="hig-motion inline-flex min-h-[44px] items-center underline decoration-black/25 underline-offset-4 hover:decoration-black"
                >
                  {STUDIO.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[13px] font-medium text-[#5C5C61]">
                After you reach out
              </dt>
              <dd className="mt-1 text-[15px] text-[#424245]">
                Share clear front-label photos and your current offer.
              </dd>
            </div>
            <div>
              <dt className="text-[13px] font-medium text-[#5C5C61]">
                Response time
              </dt>
              <dd className="mt-1 text-[15px] text-[#424245]">
                Same day in Metro Manila (PHT).
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6">
          <fieldset>
            <legend className="text-[13px] font-medium text-[#1D1D1F]">
              Package
            </legend>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {BRIEF_OPTIONS.map((option) => {
                const active = option.id === selectedPackage;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedPackage(option.id)}
                    aria-pressed={active}
                    className={`hig-motion flex min-h-[48px] items-center justify-between gap-2 rounded-[14px] border px-4 py-2.5 text-left active:scale-[0.98] ${
                      active
                        ? "border-[#1D1D1F] bg-[#1D1D1F] text-white"
                        : "border-black/[0.1] bg-[#F5F5F7] text-[#1D1D1F] hover:border-black/25"
                    }`}
                  >
                    <span className="text-[14px] font-medium">
                      {option.label}
                    </span>
                    <span
                      className={`tabular-nums shrink-0 text-[13px] font-medium ${
                        active ? "text-white/80" : "text-[#5C5C61]"
                      }`}
                    >
                      {option.priceTag}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="brief-brand"
                className="block text-[13px] font-medium text-[#1D1D1F]"
              >
                Brand name
              </label>
              <input
                id="brief-brand"
                type="text"
                value={brandName}
                onChange={(event) => setBrandName(event.target.value)}
                placeholder="SkinLab PH, Kape Co., Brew Haus"
                className="hig-motion mt-2 min-h-[48px] w-full rounded-[14px] border border-black/[0.12] bg-[#F5F5F7] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#5C5C61] focus:border-[#1D1D1F] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="brief-url"
                className="block text-[13px] font-medium text-[#1D1D1F]"
              >
                Store or product link
              </label>
              <input
                id="brief-url"
                type="url"
                value={productUrl}
                onChange={(event) => setProductUrl(event.target.value)}
                placeholder="https://shopee.ph/... or @handle"
                className="hig-motion mt-2 min-h-[48px] w-full rounded-[14px] border border-black/[0.12] bg-[#F5F5F7] px-4 text-[15px] text-[#1D1D1F] placeholder:text-[#5C5C61] focus:border-[#1D1D1F] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <fieldset>
            <legend className="text-[13px] font-medium text-[#1D1D1F]">
              Voiceover language
            </legend>
            <div className="mt-2 grid grid-cols-3 gap-1.5 rounded-[14px] border border-black/[0.08] bg-[#F5F5F7] p-1">
              {LANGUAGES.map((lang) => {
                const active = lang === language;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setLanguage(lang)}
                    aria-pressed={active}
                    className={`hig-motion min-h-[44px] rounded-[10px] text-[14px] font-medium active:scale-[0.98] ${
                      active
                        ? "bg-white text-[#1D1D1F] shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                        : "text-[#5C5C61] hover:text-[#1D1D1F]"
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="brief-notes"
              className="block text-[13px] font-medium text-[#1D1D1F]"
            >
              Current promo angle or top buyer objection
            </label>
            <textarea
              id="brief-notes"
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Example: Buy 1 Take 1 payday bundle. Shoppers ask if the serum feels sticky in humid weather."
              className="hig-motion mt-2 w-full rounded-[14px] border border-black/[0.12] bg-[#F5F5F7] px-4 py-3 text-[15px] leading-[1.45] text-[#1D1D1F] placeholder:text-[#5C5C61] focus:border-[#1D1D1F] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row">
            <a
              href={mailtoHref}
              className="hig-motion inline-flex min-h-[50px] flex-1 items-center justify-center rounded-full bg-[#0A0A0A] px-6 text-[15px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98]"
            >
              Send brief by email
            </a>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="hig-motion inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-black/[0.14] bg-white px-6 text-[15px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7] active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span>Copied brief</span>
                </>
              ) : (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="9" width="13" height="13" rx="2" />
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                  </svg>
                  <span>Copy brief</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
