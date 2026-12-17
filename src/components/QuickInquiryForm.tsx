"use client";

import { useState } from "react";
import { CheckCircle2, Send, X } from "lucide-react";
import type { DemoInquiryReceipt, EntryContext } from "@/types/blueprint";

interface QuickInquiryFormProps {
  entryContext?: EntryContext;
  onClearContext: () => void;
  onSwitchToGuided: () => void;
}

export function QuickInquiryForm({
  entryContext,
  onClearContext,
  onSwitchToGuided,
}: QuickInquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [industry, setIndustry] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | undefined>();
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [receipt, setReceipt] = useState<DemoInquiryReceipt | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(undefined);
    setFieldErrors({});
    setReceipt(null);

    try {
      const response = await fetch("/api/blueprint/demo-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quick-inquiry",
          fullName,
          email,
          company: company || undefined,
          industry: industry || undefined,
          message,
          entryContext,
          selectedRecommendations: entryContext ? [entryContext.label] : [],
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        setErrorMessage(
          payload.error || "Please correct the highlighted inquiry fields."
        );
        setFieldErrors(payload.fieldErrors ?? {});
        return;
      }

      setReceipt(payload.receipt);
    } catch {
      setErrorMessage(
        "Unable to reach the simulated inquiry endpoint. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#774e00]">
            Quick Inquiry Alternative
          </p>
          <h3 className="mt-1 font-[family-name:var(--font-plus-jakarta)] text-xl font-extrabold text-[#181c1d] sm:text-2xl">
            Prefer a direct 5-field message?
          </h3>
          <p className="mt-1 text-sm text-[#3e494a]">
            Preserves Cynbit&apos;s streamlined inquiry structure while keeping
            originating service/product context intact. Use fictional test
            details — requests validate statelessly per request without server
            storage or transmission to Cynbit.
          </p>
        </div>

        <button
          type="button"
          onClick={onSwitchToGuided}
          className="inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-[#006067] bg-white px-4 py-1.5 text-xs font-bold text-[#006067] transition hover:bg-[#006067]/5"
        >
          Switch to Guided Discovery
        </button>
      </div>

      {entryContext ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#006067]/25 bg-[#006067]/5 px-4 py-3 text-xs">
          <p className="font-semibold text-[#181c1d]">
            Carried context:{" "}
            <span className="font-bold text-[#006067]">
              {entryContext.label}
            </span>{" "}
            ({entryContext.kind})
          </p>
          <button
            type="button"
            onClick={onClearContext}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 font-bold text-[#3e494a] hover:text-[#181c1d]"
          >
            <X className="h-3.5 w-3.5" />
            Remove
          </button>
        </div>
      ) : null}

      <div
        role="note"
        className="rounded-2xl border border-[#774e00]/25 bg-[#ffddb3]/50 px-4 py-3 text-xs font-medium text-[#291800]"
      >
        <strong>Safe Simulation Notice:</strong> Submitting this form runs
        server-side Zod validation and generates a mock receipt.{" "}
        <strong>No data is sent to Cynbit Technologies, emailed, or stored.</strong>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="quick-full-name"
              className="block text-sm font-bold text-[#181c1d]"
            >
              Full Name *
            </label>
            <input
              id="quick-full-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Alex Rivera (Demo)"
              aria-invalid={Boolean(fieldErrors.fullName?.length)}
              aria-describedby={
                fieldErrors.fullName?.[0] ? "quick-full-name-error" : undefined
              }
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
            />
            {fieldErrors.fullName?.[0] ? (
              <p
                id="quick-full-name-error"
                role="alert"
                className="mt-1 text-xs font-medium text-red-700"
              >
                {fieldErrors.fullName[0]}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="quick-email"
              className="block text-sm font-bold text-[#181c1d]"
            >
              Email Address *
            </label>
            <input
              id="quick-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.demo@example.com"
              aria-invalid={Boolean(fieldErrors.email?.length)}
              aria-describedby={
                fieldErrors.email?.[0] ? "quick-email-error" : undefined
              }
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
            />
            {fieldErrors.email?.[0] ? (
              <p
                id="quick-email-error"
                role="alert"
                className="mt-1 text-xs font-medium text-red-700"
              >
                {fieldErrors.email[0]}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="quick-company"
              className="block text-sm font-bold text-[#181c1d]"
            >
              Company (Optional)
            </label>
            <input
              id="quick-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Your Organization (Optional)"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
            />
          </div>

          <div>
            <label
              htmlFor="quick-industry"
              className="block text-sm font-bold text-[#181c1d]"
            >
              Industry (Optional)
            </label>
            <input
              id="quick-industry"
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. Fintech, Real Estate, Healthcare"
              className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="quick-message"
            className="block text-sm font-bold text-[#181c1d]"
          >
            Project Message *
          </label>
          <textarea
            id="quick-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Describe what you want to build, automate, or modernize (at least 10 characters)."
            aria-invalid={Boolean(fieldErrors.message?.length)}
            aria-describedby={
              fieldErrors.message?.[0] ? "quick-message-error" : undefined
            }
            className="mt-1.5 w-full rounded-xl border border-[#bdc9ca] bg-white px-3.5 py-2.5 text-sm text-[#181c1d]"
          />
          {fieldErrors.message?.[0] ? (
            <p
              id="quick-message-error"
              role="alert"
              className="mt-1 text-xs font-medium text-red-700"
            >
              {fieldErrors.message[0]}
            </p>
          ) : null}
        </div>

        {errorMessage ? (
          <p
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-800"
          >
            {errorMessage}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#bdc9ca]/35 pt-4">
          <p className="text-xs text-[#3e494a]">
            Need help clarifying scope first? Use{" "}
            <button
              type="button"
              onClick={onSwitchToGuided}
              className="cursor-pointer font-bold text-[#006067] underline"
            >
              Guided Discovery
            </button>
            .
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[#006067] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#007b83] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {submitting
              ? "Simulating Inquiry..."
              : "Simulate Quick Inquiry (Demo)"}
          </button>
        </div>
      </form>

      {receipt ? (
        <div
          role="status"
          aria-live="polite"
          className="rounded-2xl border border-[#006067]/35 bg-[#006067]/5 p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#006067]" />
            <div className="space-y-1.5 text-sm">
              <p className="font-[family-name:var(--font-plus-jakarta)] font-extrabold text-[#181c1d]">
                Simulated Quick Inquiry Receipt — {receipt.referenceId}
              </p>
              <p className="text-xs text-[#3e494a]">{receipt.notice}</p>
              <p className="text-xs font-semibold text-[#181c1d]">
                Flags: transmittedToCynbit ={" "}
                {String(receipt.transmittedToCynbit)} | storedInDatabase ={" "}
                {String(receipt.storedInDatabase)}
                {receipt.payloadSummary.originatingContext
                  ? ` | Context = ${receipt.payloadSummary.originatingContext}`
                  : ""}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
