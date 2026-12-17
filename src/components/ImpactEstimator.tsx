"use client";

import * as m from "motion/react-m";
import { Calculator } from "lucide-react";
import { formatCapacityCurrency } from "@/lib/blueprint/estimator";
import { TRANSITION_SMOOTH } from "@/lib/motion/presets";
import type {
  CurrencyCode,
  ImpactEstimatorInputs,
  ImpactEstimatorResult,
} from "@/types/blueprint";
import { useMotionPreference } from "./MotionProvider";

interface ImpactEstimatorProps {
  inputs: ImpactEstimatorInputs;
  result: ImpactEstimatorResult;
  onChangeInputs: (next: ImpactEstimatorInputs) => void;
}

export function ImpactEstimator({
  inputs,
  result,
  onChangeInputs,
}: ImpactEstimatorProps) {
  const { prefersReducedMotion } = useMotionPreference();
  const activeCurrency: CurrencyCode =
    inputs.currency === "USD" ? "USD" : "INR";

  function updateNumeric(
    key: Exclude<keyof ImpactEstimatorInputs, "currency">,
    rawValue: string
  ) {
    const parsed = rawValue === "" ? Number.NaN : Number(rawValue);
    onChangeInputs({ ...inputs, [key]: parsed });
  }

  function updateCurrency(nextCurrency: CurrencyCode) {
    // Only updates the selected unit label; never silently converts the user's entered number.
    onChangeInputs({ ...inputs, currency: nextCurrency });
  }

  const remainingPercent = result.valid
    ? Math.max(0, 100 - result.reductionPercent)
    : 100;

  return (
    <section
      id="result-estimator"
      aria-labelledby="impact-estimator-heading"
      className="scroll-mt-24 rounded-2xl border border-[#006067]/25 bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded bg-[#ffddb3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#291800]">
            <Calculator className="h-3 w-3" aria-hidden="true" />
            Optional Capacity Calculator
          </span>
          <h5
            id="impact-estimator-heading"
            className="mt-2 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]"
          >
            Automation Impact Estimator (User Assumptions)
          </h5>
          <p className="mt-0.5 text-xs text-[#3e494a]">
            Explore illustrative capacity hours based on your own workload
            assumptions. Included only for automation-relevant blueprints.
          </p>
        </div>

        <div className="min-w-[160px]">
          <label
            htmlFor="est-currency"
            className="block text-[11px] font-bold text-[#181c1d]"
          >
            Rate Currency Unit
          </label>
          <select
            id="est-currency"
            value={activeCurrency}
            onChange={(e) => updateCurrency(e.target.value as CurrencyCode)}
            className="mt-1 min-h-[38px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-1.5 text-xs font-bold text-[#181c1d]"
          >
            <option value="INR">INR (₹) — Indian Rupee</option>
            <option value="USD">USD ($) — US Dollar</option>
          </select>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label
            htmlFor="est-employees"
            className="block text-xs font-bold text-[#181c1d]"
          >
            Operators / Staff
          </label>
          <input
            id="est-employees"
            type="number"
            min={1}
            max={10000}
            step={1}
            value={Number.isNaN(inputs.employees) ? "" : inputs.employees}
            onChange={(e) => updateNumeric("employees", e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-2 text-sm text-[#181c1d]"
          />
        </div>

        <div>
          <label
            htmlFor="est-hours-day"
            className="block text-xs font-bold text-[#181c1d]"
          >
            Manual Hrs / Person / Day
          </label>
          <input
            id="est-hours-day"
            type="number"
            min={0.25}
            max={16}
            step={0.25}
            value={Number.isNaN(inputs.hoursPerDay) ? "" : inputs.hoursPerDay}
            onChange={(e) => updateNumeric("hoursPerDay", e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-2 text-sm text-[#181c1d]"
          />
        </div>

        <div>
          <label
            htmlFor="est-days-month"
            className="block text-xs font-bold text-[#181c1d]"
          >
            Working Days / Month
          </label>
          <input
            id="est-days-month"
            type="number"
            min={1}
            max={31}
            step={1}
            value={
              Number.isNaN(inputs.workingDaysPerMonth)
                ? ""
                : inputs.workingDaysPerMonth
            }
            onChange={(e) =>
              updateNumeric("workingDaysPerMonth", e.target.value)
            }
            className="mt-1 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-2 text-sm text-[#181c1d]"
          />
        </div>

        <div>
          <label
            htmlFor="est-hourly-cost"
            className="block text-xs font-bold text-[#181c1d]"
          >
            Hourly Labor Rate ({activeCurrency})
          </label>
          <input
            id="est-hourly-cost"
            type="number"
            min={0}
            max={50000}
            step={10}
            value={
              Number.isNaN(inputs.hourlyLaborCost) ? "" : inputs.hourlyLaborCost
            }
            onChange={(e) => updateNumeric("hourlyLaborCost", e.target.value)}
            className="mt-1 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-2 text-sm text-[#181c1d]"
          />
        </div>

        <div>
          <label
            htmlFor="est-reduction"
            className="block text-xs font-bold text-[#181c1d]"
          >
            Assumed Reduction (
            {Number.isNaN(inputs.assumedReductionPercent)
              ? 0
              : inputs.assumedReductionPercent}
            %)
          </label>
          <input
            id="est-reduction"
            type="number"
            min={5}
            max={90}
            step={5}
            value={
              Number.isNaN(inputs.assumedReductionPercent)
                ? ""
                : inputs.assumedReductionPercent
            }
            onChange={(e) =>
              updateNumeric("assumedReductionPercent", e.target.value)
            }
            className="mt-1 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-[#f7fafa] px-3 py-2 text-sm text-[#181c1d]"
          />
        </div>
      </div>

      {!result.valid ? (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800"
        >
          {result.error}
        </p>
      ) : (
        <div className="mt-5 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-[#f1f4f4] p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Current Manual Effort
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]">
                {result.currentMonthlyHours} hrs/mo
              </p>
            </div>
            <div className="rounded-xl bg-[#006067]/10 p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#006067]">
                Monthly Hours Recovered
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#006067]">
                {result.monthlyHoursRecovered} hrs/mo
              </p>
              <span className="text-[11px] text-[#3e494a]">
                {result.annualHoursRecovered} hrs/yr
              </span>
            </div>
            <div className="rounded-xl bg-[#f7fafa] p-3.5 ring-1 ring-[#bdc9ca]/50">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#3e494a]">
                Remaining Manual Effort
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#181c1d]">
                {result.remainingMonthlyHours} hrs/mo
              </p>
            </div>
            <div className="rounded-xl bg-[#ffddb3]/45 p-3.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#774e00]">
                Illustrative Capacity Value ({result.currency})
              </span>
              <p className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-lg font-extrabold text-[#291800]">
                {formatCapacityCurrency(
                  result.monthlyCapacityValue,
                  result.currency
                )}
                /mo
              </p>
              <span className="text-[11px] text-[#291800]/80">
                {formatCapacityCurrency(
                  result.annualCapacityValue,
                  result.currency
                )}
                /yr gross capacity
              </span>
            </div>
          </div>

          {/* Accessible Before / After Visual Comparison with Animated Transitions */}
          <div className="space-y-2 rounded-xl bg-[#f7fafa] p-4">
            <p className="text-xs font-bold text-[#181c1d]">
              Before vs. After Manual Effort Comparison
            </p>
            <div>
              <div className="flex justify-between text-[11px] text-[#3e494a]">
                <span>Baseline Manual Effort (100%)</span>
                <span>{result.currentMonthlyHours} hrs/mo</span>
              </div>
              <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-[#bdc9ca]/50">
                <div className="h-full w-full rounded-full bg-[#3e494a]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[11px] text-[#3e494a]">
                <span>
                  Remaining ({remainingPercent}%) vs. Recovered (
                  {result.reductionPercent}%)
                </span>
                <span>
                  {result.remainingMonthlyHours} hrs remaining /{" "}
                  {result.monthlyHoursRecovered} hrs recovered
                </span>
              </div>
              <div className="mt-1 flex h-3 w-full overflow-hidden rounded-full bg-[#e6e9e9]">
                <m.div
                  className="h-full bg-[#3e494a]"
                  initial={false}
                  animate={{ width: `${remainingPercent}%` }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : TRANSITION_SMOOTH
                  }
                />
                <m.div
                  className="h-full bg-[#006067]"
                  initial={false}
                  animate={{ width: `${result.reductionPercent}%` }}
                  transition={
                    prefersReducedMotion ? { duration: 0 } : TRANSITION_SMOOTH
                  }
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <p className="mt-3 text-[11px] leading-relaxed text-[#3e494a]">
        {result.disclaimer}
      </p>
    </section>
  );
}
