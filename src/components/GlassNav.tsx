"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { STUDIO } from "@/data/showcase";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#economics", label: "Economics" },
  { href: "#method", label: "Method" },
  { href: "#pricing", label: "Pricing" },
] as const;

export function GlassNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    function handlePointerOutside(event: MouseEvent | TouchEvent) {
      const target = event.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerOutside);
    document.addEventListener("touchstart", handlePointerOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerOutside);
      document.removeEventListener("touchstart", handlePointerOutside);
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-[1120px]">
        <nav
          aria-label="Primary navigation"
          className="glass-light flex min-h-[60px] items-center justify-between rounded-full px-4 py-2 sm:px-5"
        >
          <Link
            href="/"
            className="hig-motion inline-flex min-h-[44px] items-center rounded-full px-2 text-[17px] font-semibold tracking-[-0.025em] text-[#1D1D1F] hover:opacity-70"
          >
            {STUDIO.wordmark}
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hig-motion inline-flex min-h-[44px] items-center rounded-full px-4 text-[15px] font-medium text-[#424245] hover:bg-black/[0.04] hover:text-[#1D1D1F]"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center md:flex">
            <a
              href="#request"
              className="hig-motion inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0A0A0A] px-5 text-[14px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98]"
            >
              Request a sample
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="hig-motion inline-flex h-11 w-11 items-center justify-center rounded-full text-[#1D1D1F] hover:bg-black/[0.05] active:scale-[0.98] md:hidden"
          >
            {menuOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 8h16" />
                <path d="M4 16h16" />
              </svg>
            )}
          </button>
        </nav>

        {menuOpen && (
          <div
            id="mobile-nav-panel"
            className="mt-2 rounded-[24px] border border-black/[0.08] bg-white p-3 shadow-[0_16px_40px_rgba(0,0,0,0.08)] md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="hig-motion flex min-h-[44px] items-center rounded-[14px] px-4 text-[16px] font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#request"
                onClick={() => setMenuOpen(false)}
                className="hig-motion mt-2 flex min-h-[48px] items-center justify-center rounded-full bg-[#0A0A0A] px-5 text-[15px] font-medium text-white active:scale-[0.98]"
              >
                Request a sample
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
