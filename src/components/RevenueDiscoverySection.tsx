"use client";

import { useMemo, useState } from "react";

const DEFAULT_SPEND = 120_000;
const MIN_SPEND = 30_000;
const MAX_SPEND = 500_000;
const SPEND_STEP = 10_000;

const DEFAULT_ROAS = 2.2;
const MIN_ROAS = 1.5;
const MAX_ROAS = 4.5;
const ROAS_STEP = 0.1;

const DEFAULT_LIFT = 25;
const MIN_LIFT = 10;
const MAX_LIFT = 45;
const LIFT_STEP = 5;

const GROWTH_RETAINER_COST = 25_000;
const MONTH_TICKS = [1, 3, 6, 9, 12] as const;

const PESO_CEILINGS = [
  400_000,
  600_000,
  800_000,
  1_000_000,
  1_500_000,
  2_000_000,
  3_000_000,
  4_000_000,
  6_000_000,
  8_000_000,
  10_000_000,
  14_000_000,
] as const;

interface FatiguePoint {
  day: number;
  score: number;
}

const STATIC_PACKSHOT_CURVE: readonly FatiguePoint[] = [
  { day: 1, score: 100 },
  { day: 7, score: 78 },
  { day: 14, score: 54 },
  { day: 21, score: 36 },
  { day: 28, score: 28 },
];

const DUAL_HOOK_BATCH_CURVE: readonly FatiguePoint[] = [
  { day: 1, score: 100 },
  { day: 4, score: 93 },
  { day: 7, score: 86 },
  { day: 8, score: 98 },
  { day: 11, score: 92 },
  { day: 14, score: 85 },
  { day: 15, score: 97 },
  { day: 18, score: 91 },
  { day: 21, score: 84 },
  { day: 22, score: 98 },
  { day: 25, score: 92 },
  { day: 28, score: 86 },
];

const HOOK_REFRESH_DAYS = [8, 15, 22] as const;
const FATIGUE_DAY_TICKS = [1, 7, 14, 21, 28] as const;

interface ComparisonRow {
  id: string;
  metric: string;
  studioValue: string;
  studioPercent: number;
  batchValue: string;
  batchPercent: number;
}

const PRODUCTION_ROWS: readonly ComparisonRow[] = [
  {
    id: "cost",
    metric: "Cost per batch",
    studioValue: "₱80,000 - ₱150,000",
    studioPercent: 100,
    batchValue: "₱10,000 - ₱25,000",
    batchPercent: 17,
  },
  {
    id: "turnaround",
    metric: "Turnaround",
    studioValue: "14 - 21 business days",
    studioPercent: 100,
    batchValue: "3 - 4 business days",
    batchPercent: 19,
  },
  {
    id: "variations",
    metric: "Usable ad variations",
    studioValue: "1 - 2 cuts",
    studioPercent: 17,
    batchValue: "4 - 12 cuts + A/B hooks",
    batchPercent: 100,
  },
];

function formatPeso(amount: number): string {
  return `₱${Math.round(amount).toLocaleString("en-PH")}`;
}

function formatCompactPeso(amount: number): string {
  if (amount <= 0) return "₱0";
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const formatted = Number.isInteger(millions)
      ? millions.toFixed(0)
      : millions.toFixed(1);
    return `₱${formatted}M`;
  }
  return `₱${Math.round(amount / 1_000)}k`;
}

function getNiceCeiling(value: number): number {
  const padded = value * 1.1;
  for (const ceiling of PESO_CEILINGS) {
    if (ceiling >= padded) return ceiling;
  }
  return Math.ceil(padded / 2_000_000) * 2_000_000;
}

function buildMonotonePath(points: readonly { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) {
    return `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  }

  const n = points.length;
  const dx: number[] = [];
  const slopes: number[] = [];

  for (let i = 0; i < n - 1; i += 1) {
    const deltaX = points[i + 1].x - points[i].x;
    dx.push(deltaX);
    slopes.push((points[i + 1].y - points[i].y) / deltaX);
  }

  const tangents: number[] = new Array(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (slopes[i - 1] + slopes[i]) / 2;
    }
  }

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const step = dx[i] / 3;
    const cp1x = points[i].x + step;
    const cp1y = points[i].y + tangents[i] * step;
    const cp2x = points[i + 1].x - step;
    const cp2y = points[i + 1].y - tangents[i + 1] * step;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${points[i + 1].x.toFixed(1)} ${points[i + 1].y.toFixed(1)}`;
  }

  return d;
}

export function RevenueDiscoverySection() {
  const [spend, setSpend] = useState<number>(DEFAULT_SPEND);
  const [roas, setRoas] = useState<number>(DEFAULT_ROAS);
  const [lift, setLift] = useState<number>(DEFAULT_LIFT);

  const isModified =
    spend !== DEFAULT_SPEND || roas !== DEFAULT_ROAS || lift !== DEFAULT_LIFT;

  function handleResetDefaults() {
    setSpend(DEFAULT_SPEND);
    setRoas(DEFAULT_ROAS);
    setLift(DEFAULT_LIFT);
  }

  function handleStartTestPack() {
    window.dispatchEvent(
      new CustomEvent("ads:select-package", { detail: "starter" })
    );
    const target = document.getElementById("request");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const currentRevenuePerMonth = Math.round(spend * roas);
  const addedPerMonth = Math.round(spend * roas * (lift / 100));
  const addedPerYear = addedPerMonth * 12;
  const retainerMultiple = addedPerMonth / GROWTH_RETAINER_COST;

  const spendPercent = ((spend - MIN_SPEND) / (MAX_SPEND - MIN_SPEND)) * 100;
  const roasPercent = ((roas - MIN_ROAS) / (MAX_ROAS - MIN_ROAS)) * 100;
  const liftPercent = ((lift - MIN_LIFT) / (MAX_LIFT - MIN_LIFT)) * 100;

  // Chart 1 geometry: 12-Month Cumulative Added Revenue
  const revenueChart = useMemo(() => {
    const width = 520;
    const height = 224;
    const padLeft = 64;
    const padRight = 24;
    const padTop = 28;
    const padBottom = 34;
    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;

    const retainerPerYear = GROWTH_RETAINER_COST * 12;
    const yMax = getNiceCeiling(Math.max(addedPerYear, retainerPerYear));

    const xForMonth = (month: number) =>
      padLeft + ((month - 1) / 11) * plotWidth;
    const yForValue = (val: number) =>
      padTop + plotHeight - (val / yMax) * plotHeight;

    const baseY = yForValue(0);

    const addedPoints = Array.from({ length: 12 }, (_, idx) => {
      const month = idx + 1;
      const value = addedPerMonth * month;
      return {
        month,
        value,
        x: xForMonth(month),
        y: yForValue(value),
      };
    });

    const retainerStart = {
      x: xForMonth(1),
      y: yForValue(GROWTH_RETAINER_COST),
    };
    const retainerEnd = {
      x: xForMonth(12),
      y: yForValue(retainerPerYear),
    };

    const linePath = addedPoints
      .map(
        (pt, idx) =>
          `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      )
      .join(" ");

    const areaPath = `${linePath} L ${addedPoints[11].x.toFixed(1)} ${baseY.toFixed(1)} L ${addedPoints[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`;

    const yTicks = [0, yMax / 2, yMax].map((value) => ({
      value,
      label: formatCompactPeso(value),
      y: yForValue(value),
    }));

    const xTicks = MONTH_TICKS.map((month) => ({
      month,
      label: `M${month}`,
      x: xForMonth(month),
      point: addedPoints[month - 1],
    }));

    return {
      width,
      height,
      padLeft,
      padRight,
      baseY,
      plotEndX: padLeft + plotWidth,
      linePath,
      areaPath,
      retainerStart,
      retainerEnd,
      yTicks,
      xTicks,
      m12Point: addedPoints[11],
    };
  }, [addedPerMonth, addedPerYear]);

  // Chart 2 geometry: 28-Day Creative Discovery & Ad Fatigue Curve
  const fatigueChart = useMemo(() => {
    const width = 460;
    const height = 220;
    const padLeft = 40;
    const padRight = 28;
    const padTop = 22;
    const padBottom = 34;
    const plotWidth = width - padLeft - padRight;
    const plotHeight = height - padTop - padBottom;

    const xForDay = (day: number) => padLeft + ((day - 1) / 27) * plotWidth;
    const yForScore = (score: number) =>
      padTop + plotHeight - (score / 100) * plotHeight;

    const staticCoords = STATIC_PACKSHOT_CURVE.map((pt) => ({
      ...pt,
      x: xForDay(pt.day),
      y: yForScore(pt.score),
    }));

    const batchCoords = DUAL_HOOK_BATCH_CURVE.map((pt) => ({
      ...pt,
      x: xForDay(pt.day),
      y: yForScore(pt.score),
    }));

    const staticPath = buildMonotonePath(staticCoords);
    const batchPath = batchCoords
      .map(
        (pt, idx) =>
          `${idx === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`
      )
      .join(" ");

    const baseY = yForScore(0);
    const batchAreaPath = `${batchPath} L ${batchCoords[batchCoords.length - 1].x.toFixed(1)} ${baseY.toFixed(1)} L ${batchCoords[0].x.toFixed(1)} ${baseY.toFixed(1)} Z`;

    const refreshGuides = HOOK_REFRESH_DAYS.map((day) => {
      const peak = batchCoords.find((pt) => pt.day === day);
      return {
        day,
        x: xForDay(day),
        peakY: peak ? peak.y : padTop,
      };
    });

    const peakMarkers = batchCoords.filter(
      (pt) => pt.day === 1 || pt.day === 8 || pt.day === 15 || pt.day === 22
    );

    const yTicks = [0, 50, 100].map((score) => ({
      score,
      y: yForScore(score),
    }));

    const xTicks = FATIGUE_DAY_TICKS.map((day) => ({
      day,
      label: `Day ${day}`,
      x: xForDay(day),
    }));

    return {
      width,
      height,
      padLeft,
      padTop,
      baseY,
      plotEndX: padLeft + plotWidth,
      staticCoords,
      batchCoords,
      staticPath,
      batchPath,
      batchAreaPath,
      refreshGuides,
      peakMarkers,
      yTicks,
      xTicks,
    };
  }, []);

  return (
    <section id="economics" className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-8">
        <div className="max-w-[660px]">
          <h2 className="text-[32px] font-semibold leading-[1.1] text-[#1D1D1F] sm:text-[44px]">
            Ad discovery and revenue math
          </h2>
          <p className="mt-4 text-[17px] leading-[1.47] text-[#6E6E73]">
            Model added revenue from your own ad spend, inspect 28-day creative
            fatigue, and compare batch output against a studio shoot.
          </p>
        </div>

        {/* Module 1: Interactive Ad Revenue & Discovery Model */}
        <article className="mt-10 rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-black/[0.08] pb-6">
            <div>
              <h3 className="text-[22px] font-semibold leading-[1.2] text-[#1D1D1F] sm:text-[26px]">
                Interactive ad revenue model
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.48] text-[#5C5C61]">
                Move each slider to match your current paid campaign numbers.
              </p>
            </div>

            {isModified && (
              <button
                type="button"
                onClick={handleResetDefaults}
                className="hig-motion inline-flex min-h-[44px] items-center rounded-full border border-black/[0.12] bg-white px-4 text-[14px] font-medium text-[#1D1D1F] hover:border-black/25 hover:bg-[#F5F5F7] active:scale-[0.98]"
              >
                Reset inputs
              </button>
            )}
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-12">
            {/* Live Client Sliders */}
            <div className="space-y-6">
              {/* Slider 1: Monthly Paid Ad Spend */}
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="slider-ad-spend"
                    className="text-[14px] font-medium text-[#1D1D1F]"
                  >
                    Monthly Paid Ad Spend
                  </label>
                  <span className="tabular-nums text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {formatPeso(spend)}
                  </span>
                </div>

                <div className="relative mt-1 flex items-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[4px] -translate-y-1/2 overflow-hidden rounded-full bg-[#E8E8ED]"
                  >
                    <div
                      className="h-full bg-[#1D1D1F]"
                      style={{ width: `${spendPercent}%` }}
                    />
                  </div>
                  <input
                    id="slider-ad-spend"
                    type="range"
                    min={MIN_SPEND}
                    max={MAX_SPEND}
                    step={SPEND_STEP}
                    value={spend}
                    onChange={(event) => setSpend(Number(event.target.value))}
                    aria-valuetext={`${formatPeso(spend)} per month`}
                    className="hig-range relative z-10"
                  />
                </div>

                <div className="tabular-nums -mt-1 flex justify-between text-[12px] text-[#5C5C61]">
                  <span>₱30,000</span>
                  <span>₱500,000</span>
                </div>
              </div>

              {/* Slider 2: Current Ad Account ROAS */}
              <div className="border-t border-black/[0.08] pt-6">
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="slider-roas"
                    className="text-[14px] font-medium text-[#1D1D1F]"
                  >
                    Current Ad Account ROAS
                  </label>
                  <span className="tabular-nums text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    {roas.toFixed(1)}x
                  </span>
                </div>

                <div className="relative mt-1 flex items-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[4px] -translate-y-1/2 overflow-hidden rounded-full bg-[#E8E8ED]"
                  >
                    <div
                      className="h-full bg-[#1D1D1F]"
                      style={{ width: `${roasPercent}%` }}
                    />
                  </div>
                  <input
                    id="slider-roas"
                    type="range"
                    min={MIN_ROAS}
                    max={MAX_ROAS}
                    step={ROAS_STEP}
                    value={roas}
                    onChange={(event) => setRoas(Number(event.target.value))}
                    aria-valuetext={`${roas.toFixed(1)}x return on ad spend`}
                    className="hig-range relative z-10"
                  />
                </div>

                <div className="tabular-nums -mt-1 flex justify-between text-[12px] text-[#5C5C61]">
                  <span>1.5x</span>
                  <span>4.5x</span>
                </div>
              </div>

              {/* Slider 3: Modeled Hook & Creative Lift */}
              <div className="border-t border-black/[0.08] pt-6">
                <div className="flex items-baseline justify-between gap-3">
                  <label
                    htmlFor="slider-lift"
                    className="text-[14px] font-medium text-[#1D1D1F]"
                  >
                    Modeled Hook &amp; Creative Lift
                  </label>
                  <span className="tabular-nums text-[18px] font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                    +{lift}%
                  </span>
                </div>

                <div className="relative mt-1 flex items-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 h-[4px] -translate-y-1/2 overflow-hidden rounded-full bg-[#E8E8ED]"
                  >
                    <div
                      className="h-full bg-[#1D1D1F]"
                      style={{ width: `${liftPercent}%` }}
                    />
                  </div>
                  <input
                    id="slider-lift"
                    type="range"
                    min={MIN_LIFT}
                    max={MAX_LIFT}
                    step={LIFT_STEP}
                    value={lift}
                    onChange={(event) => setLift(Number(event.target.value))}
                    aria-valuetext={`Plus ${lift} percent creative lift`}
                    className="hig-range relative z-10"
                  />
                </div>

                <div className="tabular-nums -mt-1 flex justify-between text-[12px] text-[#5C5C61]">
                  <span>+10%</span>
                  <span>+45%</span>
                </div>
              </div>
            </div>

            {/* Live Computed Metrics + 12-Month Cumulative Chart */}
            <div className="space-y-6">
              <dl className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-black/[0.08] bg-[#F5F5F7]">
                <div className="border-r border-b border-black/[0.08] p-4 sm:p-5">
                  <dt className="text-[12px] font-medium text-[#5C5C61]">
                    Current Monthly Ad Revenue
                  </dt>
                  <dd className="tabular-nums mt-1.5 text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#1D1D1F] sm:text-[26px]">
                    {formatPeso(currentRevenuePerMonth)}
                  </dd>
                </div>

                <div className="border-b border-black/[0.08] p-4 sm:p-5">
                  <dt className="text-[12px] font-medium text-[#5C5C61]">
                    Modeled Added Revenue / Month
                  </dt>
                  <dd className="tabular-nums mt-1.5 text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#1D1D1F] sm:text-[26px]">
                    +{formatPeso(addedPerMonth)}
                  </dd>
                </div>

                <div className="border-r border-black/[0.08] p-4 sm:p-5">
                  <dt className="text-[12px] font-medium text-[#5C5C61]">
                    Modeled Added Revenue / Year
                  </dt>
                  <dd className="tabular-nums mt-1.5 text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#1D1D1F] sm:text-[26px]">
                    +{formatPeso(addedPerYear)}
                  </dd>
                </div>

                <div className="p-4 sm:p-5">
                  <dt className="text-[12px] font-medium text-[#5C5C61]">
                    Growth Retainer Multiple
                  </dt>
                  <dd className="tabular-nums mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[22px] font-semibold leading-none tracking-[-0.025em] text-[#1D1D1F] sm:text-[26px]">
                      {retainerMultiple.toFixed(1)}x
                    </span>
                    <span className="text-[12px] text-[#5C5C61]">
                      vs ₱25,000 / mo
                    </span>
                  </dd>
                </div>
              </dl>

              {/* 12-Month Cumulative Added Revenue SVG Chart */}
              <div className="rounded-[20px] border border-black/[0.08] bg-[#F5F5F7] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-[13px] font-semibold text-[#1D1D1F]">
                    12-Month Cumulative Added Revenue
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-[12px] text-[#5C5C61]">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block h-[2px] w-3.5 bg-[#1D1D1F]"
                      />
                      <span>Added revenue</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="inline-block w-3.5 border-t border-dashed border-[#6E6E73]"
                      />
                      <span>Growth Retainer (₱25k/mo)</span>
                    </span>
                  </div>
                </div>

                <div className="mt-3">
                  <svg
                    viewBox={`0 0 ${revenueChart.width} ${revenueChart.height}`}
                    role="img"
                    aria-label={`12-month cumulative added revenue chart reaching ${formatPeso(addedPerYear)} at month 12 compared to ₱300,000 in Growth Retainer fees.`}
                    className="h-auto w-full overflow-visible"
                  >
                    {/* Horizontal gridlines & Peso Y-axis labels */}
                    {revenueChart.yTicks.map((tick) => (
                      <g key={tick.value}>
                        <line
                          x1={revenueChart.padLeft}
                          x2={revenueChart.plotEndX}
                          y1={tick.y}
                          y2={tick.y}
                          stroke={tick.value === 0 ? "#D2D2D7" : "#E8E8ED"}
                          strokeWidth="1"
                          strokeDasharray={tick.value === 0 ? "4 4" : undefined}
                        />
                        <text
                          x={revenueChart.padLeft - 10}
                          y={tick.y + 4}
                          textAnchor="end"
                          fill="#5C5C61"
                          fontSize="11"
                          fontWeight="500"
                          className="tabular-nums"
                        >
                          {tick.label}
                        </text>
                      </g>
                    ))}

                    {/* Dashed cumulative Growth Retainer reference */}
                    <line
                      x1={revenueChart.retainerStart.x}
                      y1={revenueChart.retainerStart.y}
                      x2={revenueChart.retainerEnd.x}
                      y2={revenueChart.retainerEnd.y}
                      stroke="#6E6E73"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />

                    {/* Subtle 8% solid monochrome area fill */}
                    <path
                      d={revenueChart.areaPath}
                      fill="#1D1D1F"
                      fillOpacity={0.08}
                    />

                    {/* Primary solid black line */}
                    <path
                      d={revenueChart.linePath}
                      fill="none"
                      stroke="#1D1D1F"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Milestone nodes and M1, M3, M6, M9, M12 ticks */}
                    {revenueChart.xTicks.map((tick) => (
                      <g key={tick.month}>
                        <circle
                          cx={tick.point.x}
                          cy={tick.point.y}
                          r={tick.month === 12 ? 4.2 : 3}
                          fill={tick.month === 12 ? "#1D1D1F" : "#FFFFFF"}
                          stroke="#1D1D1F"
                          strokeWidth="2"
                        />
                        <text
                          x={tick.x}
                          y={revenueChart.baseY + 20}
                          textAnchor="middle"
                          fill="#5C5C61"
                          fontSize="11"
                          fontWeight="500"
                          className="tabular-nums"
                        >
                          {tick.label}
                        </text>
                      </g>
                    ))}

                    {/* M12 live peso callout */}
                    <text
                      x={revenueChart.m12Point.x}
                      y={Math.max(14, revenueChart.m12Point.y - 11)}
                      textAnchor="end"
                      fill="#1D1D1F"
                      fontSize="12"
                      fontWeight="600"
                      className="tabular-nums"
                    >
                      +{formatCompactPeso(addedPerYear)}
                    </text>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-between gap-4 border-t border-black/[0.08] pt-6 sm:flex-row sm:items-center">
            <p className="max-w-[620px] text-[13px] leading-[1.5] text-[#5C5C61]">
              Scenario model based on your own ad spend and ROAS inputs. Results
              vary by offer, product margin, and landing page.
            </p>
            <button
              type="button"
              onClick={handleStartTestPack}
              className="hig-motion inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] px-5 text-[14px] font-medium text-white hover:bg-[#1D1D1F] active:scale-[0.98]"
            >
              Start a test pack
            </button>
          </div>
        </article>

        {/* Modules 2 & 3 Side-by-Side */}
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {/* Module 2: 28-Day Creative Discovery & Ad Fatigue Curve */}
          <article className="flex flex-col justify-between rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8">
            <div>
              <h3 className="text-[22px] font-semibold leading-[1.2] text-[#1D1D1F]">
                28-day creative discovery curve
              </h3>
              <p className="mt-1.5 text-[14px] text-[#5C5C61]">
                Relative thumbstop retention index (Day 1 = 100)
              </p>

              {/* Inline Monochrome Legend */}
              <div className="mt-5 flex flex-col gap-2 text-[13px] text-[#424245]">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block h-[2.5px] w-5 shrink-0 bg-[#1D1D1F]"
                  />
                  <span className="font-medium text-[#1D1D1F]">
                    Weekly dual-hook batch (2 new hooks every 7 days)
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-block w-5 shrink-0 border-t-2 border-dashed border-[#6E6E73]"
                  />
                  <span>Static packshot (1 creative, no refresh)</span>
                </div>
              </div>

              {/* 28-Day SVG Line Chart */}
              <div className="mt-5 rounded-[20px] border border-black/[0.08] bg-[#F5F5F7] p-4">
                <svg
                  viewBox={`0 0 ${fatigueChart.width} ${fatigueChart.height}`}
                  role="img"
                  aria-label="28-day creative fatigue comparison: static packshot drops from 100 on Day 1 to 28 on Day 28, while rotating two new hooks every 7 days keeps retention between 84 and 100."
                  className="h-auto w-full overflow-visible"
                >
                  {/* Horizontal gridlines */}
                  {fatigueChart.yTicks.map((tick) => (
                    <g key={tick.score}>
                      <line
                        x1={fatigueChart.padLeft}
                        x2={fatigueChart.plotEndX}
                        y1={tick.y}
                        y2={tick.y}
                        stroke={tick.score === 0 ? "#D2D2D7" : "#E8E8ED"}
                        strokeWidth="1"
                      />
                      <text
                        x={fatigueChart.padLeft - 10}
                        y={tick.y + 4}
                        textAnchor="end"
                        fill="#5C5C61"
                        fontSize="11"
                        fontWeight="500"
                        className="tabular-nums"
                      >
                        {tick.score}
                      </text>
                    </g>
                  ))}

                  {/* Vertical hairline guides on Hook Refresh Days (8, 15, 22) */}
                  {fatigueChart.refreshGuides.map((guide) => (
                    <line
                      key={guide.day}
                      x1={guide.x}
                      x2={guide.x}
                      y1={guide.peakY}
                      y2={fatigueChart.baseY}
                      stroke="#D2D2D7"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                    />
                  ))}

                  {/* Subtle area fill under Weekly dual-hook curve */}
                  <path
                    d={fatigueChart.batchAreaPath}
                    fill="#1D1D1F"
                    fillOpacity={0.05}
                  />

                  {/* Static packshot dashed decay curve */}
                  <path
                    d={fatigueChart.staticPath}
                    fill="none"
                    stroke="#6E6E73"
                    strokeWidth="2"
                    strokeDasharray="5 5"
                    strokeLinecap="round"
                  />

                  {/* Static packshot anchor markers */}
                  {fatigueChart.staticCoords.map((pt) => (
                    <circle
                      key={`static-${pt.day}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="2.6"
                      fill="#6E6E73"
                    />
                  ))}

                  {/* Weekly dual-hook solid black curve */}
                  <path
                    d={fatigueChart.batchPath}
                    fill="none"
                    stroke="#1D1D1F"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Fresh hook peak markers (Days 1, 8, 15, 22) */}
                  {fatigueChart.peakMarkers.map((pt) => (
                    <circle
                      key={`peak-${pt.day}`}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.4"
                      fill="#FFFFFF"
                      stroke="#1D1D1F"
                      strokeWidth="2"
                    />
                  ))}

                  {/* Day 28 endpoints & values */}
                  <circle
                    cx={
                      fatigueChart.batchCoords[
                        fatigueChart.batchCoords.length - 1
                      ].x
                    }
                    cy={
                      fatigueChart.batchCoords[
                        fatigueChart.batchCoords.length - 1
                      ].y
                    }
                    r="3.6"
                    fill="#1D1D1F"
                  />
                  <text
                    x={
                      fatigueChart.batchCoords[
                        fatigueChart.batchCoords.length - 1
                      ].x + 7
                    }
                    y={
                      fatigueChart.batchCoords[
                        fatigueChart.batchCoords.length - 1
                      ].y + 4
                    }
                    fill="#1D1D1F"
                    fontSize="11"
                    fontWeight="600"
                    className="tabular-nums"
                  >
                    86
                  </text>
                  <text
                    x={
                      fatigueChart.staticCoords[
                        fatigueChart.staticCoords.length - 1
                      ].x + 7
                    }
                    y={
                      fatigueChart.staticCoords[
                        fatigueChart.staticCoords.length - 1
                      ].y + 4
                    }
                    fill="#5C5C61"
                    fontSize="11"
                    fontWeight="600"
                    className="tabular-nums"
                  >
                    28
                  </text>

                  {/* Day ticks */}
                  {fatigueChart.xTicks.map((tick) => (
                    <text
                      key={tick.day}
                      x={tick.x}
                      y={fatigueChart.baseY + 20}
                      textAnchor="middle"
                      fill="#5C5C61"
                      fontSize="11"
                      fontWeight="500"
                      className="tabular-nums"
                    >
                      {tick.label}
                    </text>
                  ))}
                </svg>
              </div>

              <p className="mt-5 text-[15px] leading-[1.52] text-[#424245]">
                Paid feeds burn out a single static ad in under two weeks.
                Rotating two new 3-second opening hooks every week resets
                thumbstop discovery without reshooting the whole commercial.
              </p>
            </div>

            <p className="mt-6 border-t border-black/[0.08] pt-4 text-[12px] font-medium text-[#5C5C61]">
              Illustrative 28-day creative fatigue pattern
            </p>
          </article>

          {/* Module 3: Production Economics Comparison */}
          <article className="flex flex-col justify-between rounded-[28px] border border-black/[0.08] bg-white p-6 sm:p-8">
            <div>
              <h3 className="text-[22px] font-semibold leading-[1.2] text-[#1D1D1F]">
                Production economics
              </h3>
              <p className="mt-1.5 text-[14px] text-[#5C5C61]">
                Traditional PH Studio Shoot vs 6digits Batch System
              </p>

              {/* Legend */}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#424245]">
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[#D2D2D7]"
                  />
                  <span>Traditional PH Studio Shoot</span>
                </span>
                <span className="inline-flex items-center gap-2 font-medium text-[#1D1D1F]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2.5 w-2.5 rounded-full bg-[#1D1D1F]"
                  />
                  <span>6digits Batch System</span>
                </span>
              </div>

              {/* Horizontal Monochrome Bar Rows */}
              <div className="mt-6 divide-y divide-black/[0.08] border-y border-black/[0.08]">
                {PRODUCTION_ROWS.map((row) => (
                  <div key={row.id} className="py-5">
                    <h4 className="text-[15px] font-semibold text-[#1D1D1F]">
                      {row.metric}
                    </h4>

                    <div className="mt-3.5 space-y-3">
                      {/* Traditional PH Studio Shoot Bar */}
                      <div>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <span className="text-[#5C5C61]">
                            Traditional PH Studio Shoot
                          </span>
                          <span className="tabular-nums font-medium text-[#424245]">
                            {row.studioValue}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F5F7]">
                          <div
                            className="h-full rounded-full bg-[#D2D2D7]"
                            style={{ width: `${row.studioPercent}%` }}
                          />
                        </div>
                      </div>

                      {/* 6digits Batch System Bar */}
                      <div>
                        <div className="flex items-baseline justify-between gap-3 text-[13px]">
                          <span className="font-medium text-[#1D1D1F]">
                            6digits Batch System
                          </span>
                          <span className="tabular-nums font-semibold text-[#1D1D1F]">
                            {row.batchValue}
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#F5F5F7]">
                          <div
                            className="h-full rounded-full bg-[#1D1D1F]"
                            style={{ width: `${row.batchPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 text-[13px] leading-[1.5] text-[#5C5C61]">
              Built from 5 to 10 phone photos using batch animation, voiceover,
              and Foley audio.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
