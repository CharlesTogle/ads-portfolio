import Link from "next/link";
import { STUDIO } from "@/data/showcase";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-[#1D1D1F]">
      <p className="tabular-nums text-[14px] font-medium text-[#5C5C61]">
        404
      </p>
      <h1 className="mt-2 text-[36px] font-semibold leading-[1.1] sm:text-[44px]">
        Page not found.
      </h1>
      <p className="mt-3 max-w-[400px] text-[16px] leading-[1.5] text-[#6E6E73]">
        This preview link does not exist or has moved. Return to the main{" "}
        {STUDIO.name} portfolio to view current work.
      </p>
      <Link
        href="/"
        className="hig-motion mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0A0A0A] px-7 text-[15px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98]"
      >
        Return to portfolio
      </Link>
    </div>
  );
}
