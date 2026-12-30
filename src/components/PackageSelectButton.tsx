"use client";

import type { PricingPackage } from "@/data/showcase";

interface PackageSelectButtonProps {
  packageId: PricingPackage["id"];
  label: string;
  primary?: boolean;
}

export function PackageSelectButton({
  packageId,
  label,
  primary = false,
}: PackageSelectButtonProps) {
  function handleClick() {
    window.dispatchEvent(
      new CustomEvent("ads:select-package", { detail: packageId })
    );
    const target = document.getElementById("request");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`hig-motion inline-flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-[15px] font-medium whitespace-nowrap active:scale-[0.98] lg:w-auto ${
        primary
          ? "bg-[#0A0A0A] text-white hover:bg-[#1D1D1F]"
          : "border border-black/[0.14] bg-white text-[#1D1D1F] hover:border-black/25 hover:bg-[#F5F5F7]"
      }`}
    >
      {label}
    </button>
  );
}
